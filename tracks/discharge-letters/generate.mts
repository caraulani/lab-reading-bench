/* Synthetic hospital discharge letters with a computed answer key (track: discharge letters, version 2, 9 Dec 2026).

   Each letter starts as a gold record: why the patient was admitted, the diagnoses (ICD-10-CM), the medicine
   reconciliation (started, stopped, dose changed, held, continued), follow-up appointments, results still pending, and
   a few instructions. The record is then written the way hospitals write: a US discharge summary, a UK letter to the GP,
   an EU-style report in English, a German Arztbrief or a Spanish informe de alta, in sections or as prose, one to four
   pages. Because we made the letter, we know what a correct reader must return.

     npx tsx tracks/discharge-letters/generate.mts --seed 1 --n 100 [--out DIR] [--show dl-1-7] [--translate]

   --seed takes any integer or string. The public set is seed 1. A hidden set uses a private string seed; its letter ids
   carry a hash of the seed, never the seed itself. --translate also writes every European record in UK English, German
   and Spanish (the same gold record, translated), for a language comparison.

   Statements in a letter can disagree: a ward-round note says one thing, the discharge plan or list says another. Every
   such block carries its date, and the later dated statement is the answer (the prompt says so). The narrative hospital
   course is undated and always agrees with the answer.

   Every medicine, strength, brand, local name, diagnosis code and medicine-to-condition link comes from the cached public
   data in data/ (see catalog.mts and sources/fetch.mts). */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { COMORBIDITIES, DRUG, EU_SUBSTITUTE, LOOK_ALIKE, PENDING, SCENARIOS, SPECIALTIES, TALL_MAN, langOf, type Action, type Freq, type Lang, type Locale, type Scenario } from "./catalog.mts";

const DATA = join(import.meta.dirname, "data");
const ICD = JSON.parse(readFileSync(join(DATA, "icd10cm.json"), "utf8")) as { codes: Record<string, string> };
type RxData = { drugs: Record<string, { rxcui: string; name: string; strength: number; unit: string }[]>; ingredients: Record<string, { rxcui: string; brands: string[]; local: Record<string, { name: string } | null> }> };
export const RX = JSON.parse(readFileSync(join(DATA, "rxnorm.json"), "utf8")) as RxData;
const FDA = JSON.parse(readFileSync(join(DATA, "fda-labels.json"), "utf8")) as { claims: { drug: string; kind: string; keyword: string; ok: boolean }[] };
export const confirmed = (drug: string, kind: "indication" | "warning", keyword: string) => FDA.claims.some((c) => c.ok && c.drug === drug && c.kind === kind && c.keyword === keyword);

/* Strengths a letter may print: RxNorm oral products, minus the extremes a discharge letter would rarely carry */
const SKIP: Record<string, number[]> = {
  furosemide: [12.5, 50, 500], levothyroxine: [0.0125, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1], acetaminophen: [160, 300, 1000], ibuprofen: [100, 200, 300],
  prednisone: [1, 2.5, 50], prednisolone: [1, 50], cephalexin: [250, 333, 750], nitrofurantoin: [25], ciprofloxacin: [100, 250, 750], "potassium-chloride": [8, 15],
  metformin: [625], glipizide: [15], glyburide: [1.5, 1.75, 3, 3.5, 4.5, 6], digoxin: [0.0625], simvastatin: [80], naproxen: [200], warfarin: [0.5],
  apixaban: [2.5], hydrochlorothiazide: [50], spironolactone: [100], amoxicillin: [250], clonidine: [0.025], trazodone: [300], hydroxyzine: [100], tramadol: [25, 75],
};
export function strengths(drug: string): number[] {
  return [...new Set(RX.drugs[drug].map((p) => p.strength))].filter((s) => !(SKIP[drug] ?? []).includes(s)).sort((a, b) => a - b);
}
export function printUnit(drug: string): "mg" | "mcg" | "mEq" { return DRUG[drug].mcg ? "mcg" : RX.drugs[drug][0].unit === "MEQ" ? "mEq" : "mg"; }
const toPrint = (drug: string, s: number) => (DRUG[drug].mcg ? Math.round(s * 1e6) / 1e3 : s);

/* ---------- a seeded generator (the same one as the lab track) ---------- */
export function rng(seed: number) {
  let a = seed >>> 0;
  const next = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return {
    next, chance: (p: number) => next() < p, int: (lo: number, hi: number) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: <T,>(xs: readonly T[]): T => xs[Math.floor(next() * xs.length)],
    shuffle: <T,>(xs: readonly T[]): T[] => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  };
}
type R = ReturnType<typeof rng>;
export function seedNumber(seed: string): number { return /^\d+$/.test(seed) ? Number(seed) : parseInt(createHash("sha256").update(seed).digest("hex").slice(0, 8), 16); }
const seedTag = (seed: string) => (/^\d+$/.test(seed) ? seed : "h" + createHash("sha256").update(seed).digest("hex").slice(0, 6));

/* ---------- dates ---------- */
export const addDays = (iso: string, n: number) => { const d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const weekday = (iso: string) => new Date(iso + "T00:00:00Z").getUTCDay(); // 0 Sunday
/** "next <weekday>": the first such weekday after the date (never the same day) */
export const nextWeekday = (iso: string, wd: number) => addDays(iso, ((wd - weekday(iso) + 7) % 7) || 7);
const MONTHS: Record<Lang, string[]> = {
  US: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  UK: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  DE: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  ES: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
};
export const WEEKDAYS: Record<Lang, string[]> = {
  US: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], UK: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  DE: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"], ES: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
};
function fmtDate(iso: string, loc: Locale, form: "num" | "long"): string {
  const [y, m, d] = iso.split("-").map(Number);
  const p = (x: number) => String(x).padStart(2, "0");
  const L = langOf(loc);
  if (form === "long") return L === "US" ? `${MONTHS.US[m - 1]} ${d}, ${y}` : L === "DE" ? `${d}. ${MONTHS.DE[m - 1]} ${y}` : L === "ES" ? `${d} de ${MONTHS.ES[m - 1]} de ${y}` : `${d} ${MONTHS.UK[m - 1]} ${y}`;
  return loc === "US" ? `${p(m)}/${p(d)}/${y}` : loc === "EU" || loc === "DE" ? `${p(d)}.${p(m)}.${y}` : `${p(d)}/${p(m)}/${y}`;
}

/* ---------- the gold record ---------- */
export type Tier = "Critical" | "Major" | "Minor";
export type Where = "list" | "narrative" | "plan" | "absent";
export type Conflict = { earlier: "held" | "continue" | "dose" | "start" | "stopped"; strength: number | null };
export type GoldMed = {
  drug: string; rxcui: string; action: Action; strength: number; unit: "mg" | "mcg" | "mEq"; from: number | null; // from: the dose before a change
  missedTier: Tier | null;  // the harm if a reader misses this change (null for continued medicines)
  where: Where;             // where the answer is stated: the changes list, the prose only, the dated plan, or only by its absence from the discharge list
  conflict: Conflict | null; // an earlier dated ward-round statement that the answer overrides
};
export type FollowRel = { kind: "interval"; days: number } | { kind: "weekday"; wd: number } | null;
export type GoldFollowUp = { key: string; date: string | null; rel: FollowRel; printed: string; missedTier: Tier; dateTier: Tier };
export type GoldPending = { key: string; printed: string; where: "list" | "narrative" | "passing"; missedTier: Tier };
export type GoldDx = { code: string; title: string; printed: string; kind: "admission" | "principal" | "secondary"; missedTier: Tier };
export type Record_ = {
  id: string; region: "US" | "EU"; scenario: string; level: "Easy" | "Standard" | "Hard"; style: "sectioned" | "narrative";
  sex: "M" | "F"; age: number; comorb: string[]; admitISO: string; wardISO: string; dischargeISO: string; letterISO: string;
  medications: GoldMed[]; followUps: Omit<GoldFollowUp, "printed">[]; pending: Omit<GoldPending, "printed">[]; diagnoses: Omit<GoldDx, "printed">[];
  admitList: boolean; table: boolean; longForm: number; abbrev: boolean; brandMix: boolean; tallMan: boolean; changeNoOld: boolean;
};
export type Letter = {
  id: string; locale: Locale; style: "sectioned" | "narrative"; pages: number; text: string;
  admitISO: string; wardISO: string; dischargeISO: string; letterISO: string; scenario: string;
  gold: { medications: GoldMed[]; followUps: GoldFollowUp[]; pending: GoldPending[]; diagnoses: GoldDx[]; instructions: string[] };
  printedNames: Record<string, string[]>; // how each medicine is named in this letter (for the tests)
  features: string[]; difficulty: "Easy" | "Standard" | "Hard";
};

/* drugs that never appear together in one letter (same class: a reader could not tell which a line means) */
const GROUPS = [["apixaban", "warfarin"], ["atorvastatin", "simvastatin"], ["omeprazole", "pantoprazole"], ["ibuprofen", "naproxen"], ["lisinopril", "losartan", "ramipril"], ["metoprolol", "carvedilol"], ["glipizide", "glyburide"], ["sertraline", "trazodone"], ["prednisone", "prednisolone"], ["hydroxyzine", "clonazepam"]];
const clash = (a: string, have: Iterable<string>) => [...have].some((b) => b === a || GROUPS.some((g) => g.includes(a) && g.includes(b)));
const LOOK_VIA: Record<string, string> = { hydralazine: "I10", hydroxyzine: "F41.9", clonidine: "I10", clonazepam: "F41.0", tramadol: "M19.90", trazodone: "F32.A" };

function makeRecord(r: R, idx: number, tag: string): Record_ {
  const level = r.pick(["Easy", "Standard", "Standard", "Hard", "Hard", "Hard", "Hard", "Hard", "Hard", "Hard"] as const);
  const hard = level === "Hard", easy = level === "Easy";
  const region: Record_["region"] = r.chance(0.3) ? "US" : "EU";
  const sub = (d: string) => (region === "EU" && EU_SUBSTITUTE[d]) || d;
  const style: Record_["style"] = easy ? "sectioned" : r.chance(hard ? 0.45 : 0.3) ? "narrative" : "sectioned";
  const sex = r.chance(0.5) ? "M" as const : "F" as const;
  const age = r.int(48, 89);

  const sc: Scenario = r.pick(SCENARIOS);
  const meds = new Map<string, GoldMed>();
  const comorb: string[] = [];
  const addComorb = (code: string) => { if (!comorb.includes(code) && COMORBIDITIES.some((c) => c.code === code)) comorb.push(code); };
  const pickStrength = (drug: string) => {
    const ss = strengths(drug);
    if (drug === "aspirin") return region === "US" ? 81 : 75;
    return ss[Math.min(ss.length - 1, Math.max(0, Math.floor(ss.length / 2) + r.int(-1, 1)))];
  };
  const rx = (drug: string, s: number) => (RX.drugs[drug].find((p) => p.strength === s) ?? RX.drugs[drug][0]).rxcui;
  const put = (drug: string, action: Action, s: number, from: number | null, missedTier: Tier | null) =>
    meds.set(drug, { drug, rxcui: rx(drug, s), action, strength: toPrint(drug, s), unit: printUnit(drug), from: from === null ? null : toPrint(drug, from), missedTier, where: "list", conflict: null });
  const home = (drug: string, action: Action, tier: Tier | null = null) => put(drug, action, pickStrength(drug), null, tier);

  // stops and holds the scenario's labels support
  const effects = r.shuffle(sc.effects.map((e) => ({ ...e, drug: sub(e.drug) })).filter((e) => confirmed(e.drug, "warning", e.keyword)));
  for (const e of effects.slice(0, effects.length ? r.int(1, Math.min(easy ? 1 : hard ? 3 : 2, effects.length)) : 0)) {
    if (clash(e.drug, meds.keys())) continue;
    addComorb(e.via);
    home(e.drug, r.pick(e.actions), "Critical");
  }
  // dose changes (increases on an indication, reductions on a warning)
  const changes = r.shuffle(sc.changes.map((c) => ({ ...c, drug: sub(c.drug) })).filter((c) => confirmed(c.drug, c.dir === "down" ? "warning" : "indication", c.keyword) && !clash(c.drug, meds.keys())));
  for (const c of changes.slice(0, changes.length ? (meds.size === 0 ? 1 : r.int(0, hard ? 2 : 1)) : 0)) {
    if (clash(c.drug, meds.keys())) continue;
    const ss = strengths(c.drug);
    if (ss.length < 2) continue;
    addComorb(c.via);
    const i = c.dir === "up" ? r.int(0, ss.length - 2) : r.int(1, ss.length - 1);
    const j = c.dir === "up" ? r.int(i + 1, Math.min(ss.length - 1, i + 2)) : r.int(Math.max(0, i - 2), i - 1);
    put(c.drug, "changed", ss[j], ss[i], Math.max(ss[i], ss[j]) / Math.min(ss[i], ss[j]) >= 2 ? "Critical" : "Major");
  }
  // new medicines
  const starts = r.shuffle(sc.starts.map((s) => ({ ...s, drug: sub(s.drug) })).filter((s) => confirmed(s.drug, "indication", s.keyword)));
  const maxStarts = ["uti", "gout"].includes(sc.id) ? 1 : 2; // one antibiotic for a UTI; one treatment for a gout flare
  const nStart = starts.length ? (meds.size ? r.int(easy ? 0 : 1, Math.min(maxStarts, starts.length)) : r.int(1, Math.min(maxStarts, starts.length))) : 0;
  for (const s of starts.slice(0, nStart)) if (!clash(s.drug, meds.keys())) home(s.drug, "started", "Major");
  // a look-alike pair from the ISMP list, both taken at home
  if (hard && r.chance(0.5)) {
    const pair = r.pick(LOOK_ALIKE);
    if (pair.every((d) => !clash(d, meds.keys()))) for (const d of pair) { addComorb(LOOK_VIA[d]); home(d, "continued"); }
  }
  // other conditions and their home medicines, up to the target count
  const target = easy ? r.int(3, 6) : hard ? r.int(8, 15) : r.int(5, 10);
  const forbidden = (c: { code: string }) => (c.code === "N40.0" && sex === "F");
  for (const code of [...comorb]) { // conditions already named get their usual medicines too
    const c = COMORBIDITIES.find((x) => x.code === code)!;
    for (const m of r.shuffle(c.meds).slice(0, 1)) { const d = sub(m.drug); if (meds.size < target && confirmed(d, "indication", m.keyword) && !clash(d, meds.keys())) home(d, "continued"); }
  }
  for (const c of r.shuffle(COMORBIDITIES.filter((c) => !forbidden(c)))) {
    if (meds.size >= target) break;
    const ok = r.shuffle(c.meds.map((m) => ({ ...m, drug: sub(m.drug) })).filter((m) => (m.drug === "aspirin" || confirmed(m.drug, "indication", m.keyword)) && !clash(m.drug, meds.keys())));
    if (!ok.length) continue;
    addComorb(c.code);
    for (const m of ok.slice(0, r.int(1, Math.min(3, ok.length)))) if (meds.size < target && !clash(m.drug, meds.keys())) home(m.drug, "continued");
  }

  const items = [...meds.values()];
  const changed = () => items.filter((m) => m.action !== "continued");

  /* dates */
  const admitISO = addDays("2026-01-05", r.int(0, 320));
  const dischargeISO = addDays(admitISO, hard ? r.int(3, 9) : r.int(2, 8));
  const wardISO = addDays(admitISO, r.int(1, Math.max(1, (Date.parse(dischargeISO) - Date.parse(admitISO)) / 864e5 - 1)));
  const letterISO = (hard && r.chance(0.6)) || (!easy && r.chance(0.2)) ? addDays(dischargeISO, r.int(1, 3)) : dischargeISO;

  /* where each change is stated */
  const admitList = hard ? true : r.chance(easy ? 0.3 : 0.6);
  const table = hard ? r.chance(0.8) : r.chance(0.6);
  for (const m of changed()) {
    m.where = easy ? "list" : r.pick(hard ? (["list", "narrative", "narrative", "plan", "plan"] as const) : (["list", "list", "list", "narrative", "plan"] as const));
    if (style === "narrative" && m.where === "list") m.where = "plan";
  }
  // a home medicine on the admission list, missing from the discharge list, with no word about it: stopped
  const continued = items.filter((m) => m.action === "continued");
  if (admitList && table && continued.length >= 3 && (hard ? r.chance(0.55) : !easy && r.chance(0.2))) {
    const m = r.pick(continued);
    m.action = "stopped"; m.where = "absent"; m.missedTier = "Critical";
  }
  // contradictions: an earlier ward-round note that the later dated statement overrides
  if (!easy) {
    const p = hard ? 0.35 : 0.1;
    for (const m of items) {
      if (m.where === "absent" || !r.chance(p)) continue;
      const ss = strengths(m.drug).map((s) => toPrint(m.drug, s));
      if (m.action === "stopped") m.conflict = { earlier: "held", strength: null };
      else if (m.action === "held") m.conflict = { earlier: r.pick(["continue", "stopped"] as const), strength: null };
      else if (m.action === "changed") { const c = ss.filter((s) => s !== m.from && s !== m.strength && (m.strength > m.from! ? s > m.from! : s < m.from!)); m.conflict = c.length ? { earlier: "dose", strength: r.pick(c) } : { earlier: "continue", strength: null }; }
      else if (m.action === "started") { const c = ss.filter((s) => s !== m.strength); if (c.length) m.conflict = { earlier: "start", strength: r.pick(c) }; }
      else if (m.action === "continued") {
        const e = sc.effects.find((e) => sub(e.drug) === m.drug && e.actions.includes("held"));
        const up = sc.changes.find((c) => sub(c.drug) === m.drug && c.dir === "up");
        const higher = ss.filter((s) => s > m.strength);
        if (e) m.conflict = { earlier: "held", strength: null };
        else if (up && higher.length) m.conflict = { earlier: "dose", strength: higher[0] };
      }
      if (m.conflict && m.action !== "continued") { if (m.where === "narrative") m.where = style === "narrative" ? "plan" : r.pick(["list", "plan"] as const); }
      if (m.conflict && m.action === "continued") m.where = "plan";
    }
  }

  /* follow-ups */
  const fkeys = [...new Set([sc.follow[0], ...(hard || r.chance(easy ? 0.4 : 0.7) ? sc.follow.slice(1) : [])])];
  const followUps = fkeys.map((key) => {
    const kind = easy ? "abs" : r.pick(hard ? (["abs", "interval", "weekday", "weekday", "interval"] as const) : (["abs", "abs", "interval", "weekday"] as const));
    if (kind === "interval") { const days = r.pick([7, 10, 14, 21, 28, 42]); return { key, date: addDays(letterISO, days), rel: { kind: "interval" as const, days }, missedTier: "Major" as Tier, dateTier: "Major" as Tier }; }
    if (kind === "weekday") { const wd = r.int(1, 5); return { key, date: nextWeekday(letterISO, wd), rel: { kind: "weekday" as const, wd }, missedTier: "Major" as Tier, dateTier: "Major" as Tier }; }
    let date = addDays(letterISO, r.int(5, 40));
    if (hard && r.chance(0.6)) { const d = Number(date.slice(8)); if (d > 12) date = date.slice(0, 8) + String(r.int(1, 12)).padStart(2, "0"); if (date <= letterISO) date = addDays(date, 31); }
    return { key, date, rel: null, missedTier: "Major" as Tier, dateTier: "Major" as Tier };
  });

  /* pending results */
  const pending = r.shuffle(sc.pending).slice(0, sc.pending.length ? r.int(easy ? 0 : 1, Math.min(hard ? 3 : 2, sc.pending.length)) : 0)
    .map((key) => ({ key, where: style === "narrative" ? r.pick(["narrative", "passing"] as const) : hard ? r.pick(["list", "narrative", "passing", "passing"] as const) : r.chance(0.2) ? "narrative" as const : "list" as const, missedTier: "Major" as Tier }));

  const diagnoses = [
    { code: sc.admit.code, title: ICD.codes[sc.admit.code], kind: "admission" as const, missedTier: "Minor" as Tier },
    { code: sc.code, title: ICD.codes[sc.code], kind: "principal" as const, missedTier: "Major" as Tier },
    ...comorb.map((code) => ({ code, title: ICD.codes[code], kind: "secondary" as const, missedTier: "Minor" as Tier })),
  ];

  return {
    id: `dl-${tag}-${idx + 1}`, region, scenario: sc.id, level, style, sex, age, comorb, admitISO, wardISO, dischargeISO, letterISO,
    medications: items, followUps, pending, diagnoses, admitList, table,
    longForm: easy ? 0 : hard ? r.int(1, 2) : r.int(0, 1), abbrev: !easy && r.chance(hard ? 0.6 : 0.3),
    brandMix: hard && r.chance(0.7), tallMan: r.chance(0.5), changeNoOld: !easy && r.chance(hard ? 0.7 : 0.4),
  };
}

/* ---------- writing a record as a letter ---------- */
const FREQ: Record<Lang, Record<Freq, string[]>> = {
  US: { od: ["daily"], bd: ["twice daily"], tds: ["three times daily"], qds: ["four times daily"], nocte: ["at bedtime"], prn: ["every 6 hours as needed"], dir: ["as directed"] },
  UK: { od: ["once daily"], bd: ["twice daily"], tds: ["three times a day"], qds: ["four times a day"], nocte: ["at night"], prn: ["up to four times a day when required"], dir: ["as directed"] },
  DE: { od: ["1-0-0", "1x täglich"], bd: ["1-0-1", "2x täglich"], tds: ["1-1-1", "3x täglich"], qds: ["1-1-1-1", "4x täglich"], nocte: ["0-0-1", "abends"], prn: ["bei Bedarf bis 4x täglich"], dir: ["nach Plan"] },
  ES: { od: ["cada 24 h", "1-0-0"], bd: ["cada 12 h", "1-0-1"], tds: ["cada 8 h", "1-1-1"], qds: ["cada 6 h"], nocte: ["por la noche", "0-0-1"], prn: ["si precisa, hasta cada 6 h"], dir: ["según pauta"] },
};
const HOSP: Record<Locale, string[]> = { US: ["Riverside Medical Center", "Lakeview General Hospital", "Cedar Valley Hospital"], UK: ["Northfield General Hospital", "St Aldric's Hospital", "Westmere Royal Infirmary"], EU: ["Ziekenhuis Oosterpark", "Hospital Clinic Sant Roc", "Klinikum Westfeld"], DE: ["Klinikum Westfeld", "St. Elisabeth-Krankenhaus Nordheim"], ES: ["Hospital Universitario del Norte", "Hospital Comarcal de San Roque"] };
const FIRST = { M: ["James", "Robert", "Michael", "David", "Thomas", "Daniel", "George", "Peter", "Mark", "Andrew", "Paul", "Henry"], F: ["Mary", "Linda", "Susan", "Margaret", "Helen", "Anne", "Ruth", "Carol", "Joan", "Alice", "Grace", "Emma"] };
const LAST = ["Walker", "Bennett", "Harris", "Moreno", "Fischer", "Novak", "Okafor", "Lindqvist", "Ramos", "Clarke", "Marsh", "Weber", "Costa", "Hughes", "Patel", "Kowalski"];
const DOCS = ["Adams", "Brennan", "Chen", "Duarte", "Evans", "Fournier", "Gupta", "Hale", "Ito", "Jansen", "Keller", "Lopez"];
const INTERVAL: Record<Lang, Record<number, string[]>> = {
  US: { 7: ["1 week", "one week"], 10: ["10 days"], 14: ["2 weeks", "two weeks"], 21: ["3 weeks"], 28: ["4 weeks"], 42: ["6 weeks"] },
  UK: { 7: ["1 week", "one week"], 10: ["10 days"], 14: ["2 weeks", "two weeks"], 21: ["3 weeks"], 28: ["4 weeks"], 42: ["6 weeks"] },
  DE: { 7: ["1 Woche", "einer Woche"], 10: ["10 Tagen"], 14: ["2 Wochen", "zwei Wochen"], 21: ["3 Wochen"], 28: ["4 Wochen"], 42: ["6 Wochen"] },
  ES: { 7: ["1 semana", "una semana"], 10: ["10 días"], 14: ["2 semanas", "dos semanas"], 21: ["3 semanas"], 28: ["4 semanas"], 42: ["6 semanas"] },
};
export const INTERVAL_WORDS = INTERVAL;

export function renderLetter(g: Record_, locale: Locale): Letter {
  const r = rng(seedNumber(`${g.id}|${locale}`));
  const L = langOf(locale);
  const EN = L === "US" || L === "UK";
  const features = new Set<string>();
  const sc = SCENARIOS.find((s) => s.id === g.scenario)!;
  const items = g.medications;
  const dateForm: "num" | "long" = r.chance(0.6) ? "num" : "long";
  const fmt = (iso: string) => fmtDate(iso, locale, dateForm);
  const fmtNum = (iso: string) => fmtDate(iso, locale, "num");
  const comma = locale !== "US" && locale !== "UK";
  const num = (x: number) => (comma ? String(x).replace(".", ",") : String(x));
  const Cap = (s: string) => s[0].toUpperCase() + s.slice(1);
  const freqPick = Object.fromEntries((Object.keys(FREQ[L]) as Freq[]).map((f) => [f, r.pick(FREQ[L][f])])) as Record<Freq, string>;
  const fq = (drug: string) => freqPick[DRUG[drug].freq];
  const unitText = (u: GoldMed["unit"]) => (u === "mcg" ? (L === "UK" ? r.pick(["micrograms", "mcg"]) : L === "DE" ? "µg" : "mcg") : u === "mEq" ? (L === "DE" || L === "ES" ? "mmol" : "mEq") : "mg");

  /* names: US generic, UK generic, or the local name RxNav resolves; brands, tall man and ISMP abbreviations in hard US letters */
  const local = (drug: string) => (L === "DE" || L === "ES" ? RX.ingredients[drug].local[L]?.name ?? null : null);
  const base = (drug: string) => local(drug) ?? (L === "US" ? DRUG[drug].names.US : DRUG[drug].names.UK);
  const abbrDrugs = g.abbrev && L === "US" ? items.filter((m) => DRUG[m.drug].abbrev).map((m) => m.drug) : [];
  const brandDrugs = g.brandMix && L === "US" ? r.shuffle(items.filter((m) => RX.ingredients[m.drug].brands.length).map((m) => m.drug)).slice(0, r.int(2, 4)) : [];
  const brandOf = Object.fromEntries(brandDrugs.map((d) => [d, r.pick(RX.ingredients[d].brands)]));
  const pairIn = LOOK_ALIKE.some((p) => p.every((d) => items.some((m) => m.drug === d)));
  const tall = (d: string, s: string) => (g.tallMan && pairIn && EN && TALL_MAN[d] && s.toLowerCase() === d ? TALL_MAN[d] : s);
  const printed: Record<string, Set<string>> = {};
  const nameIn = (drug: string, place: "admit" | "table" | "text") => {
    let s = abbrDrugs.includes(drug) ? DRUG[drug].abbrev! : brandOf[drug] && (place === "admit" || (place === "table" && r.chance(0.5))) ? brandOf[drug] : tall(drug, base(drug));
    if (brandOf[drug] && place === "text" && r.chance(0.3)) s = `${brandOf[drug]} (${base(drug)})`;
    (printed[drug] ??= new Set()).add(s);
    return s;
  };
  const dose = (m: GoldMed, s = m.strength) => `${num(s)} ${unitText(m.unit)}`;
  const line = (m: GoldMed, place: "admit" | "table" | "text" = "text", s = m.strength) => `${nameIn(m.drug, place)} ${dose(m, s)} ${fq(m.drug)}`;

  /* people */
  const hosp = r.pick(HOSP[locale]), doc = r.pick(DOCS), gp = r.pick(DOCS.filter((d) => d !== doc));
  const first = r.pick(FIRST[g.sex]), last = r.pick(LAST), pname = `${first} ${last}`;
  const dob = addDays(g.admitISO, -g.age * 365 - r.int(0, 300));
  const M = g.sex === "M";
  const He = M ? "He" : "She", he = M ? "he" : "she", his = M ? "his" : "her";
  const dxName = (code: string) => COMORBIDITIES.find((x) => x.code === code)!.names[L];
  const who0 = (key: string) => r.pick(SPECIALTIES[key][L]).replace(/^your /, "").replace(/^the /, "").replace(/^su /, "");
  const reviewer = L === "DE" ? (SPECIALTIES[sc.follow[0]].DE[0] === "Hausarzt" ? "dem Hausarzt" : `der ${SPECIALTIES[sc.follow[0]].DE[0]}`) : who0(sc.follow[0]);
  const reason = (m: GoldMed) => {
    const isEffect = sc.effects.some((e) => (e.drug === m.drug || EU_SUBSTITUTE[e.drug] === m.drug));
    const isDown = m.action === "changed" && m.strength < m.from!;
    if (!(isEffect || isDown) || m.where === "absent" || !sc.reason[L]) return "";
    return " " + (L === "US" && abbrDrugs.length && sc.reason.abbr ? sc.reason.abbr : sc.reason[L]);
  };
  const dc = abbrDrugs.length > 0 || (g.abbrev && L === "US");

  /* one sentence per statement, in each language */
  const say = {
    started: (m: GoldMed, s = m.strength): string => {
      const ln = `${nameIn(m.drug, "text")} ${dose(m, s)} ${fq(m.drug)}`;
      return L === "DE" ? r.pick([`Neu angesetzt: ${ln}.`, `Wir haben ${ln} neu begonnen.`]) : L === "ES" ? r.pick([`Se inicia ${ln}.`, `Se pauta ${ln}.`]) : r.pick([`${He} was started on ${ln}.`, `We started ${ln}.`, `Started ${ln}.`]);
    },
    stopped: (m: GoldMed): string => {
      const n = nameIn(m.drug, "text"), N = Cap(n), why = reason(m);
      if (L === "DE") return r.pick([`${N} wurde${why} abgesetzt.`, `${N} abgesetzt${why ? ` (${why.trim()})` : ""}.`]);
      if (L === "ES") return r.pick([`Se suspende ${n}${why}.`, `Se retira ${n}${why}.`]);
      if (dc) return `${N} was d/c'd${why}.`;
      return r.pick([`We discontinued ${n}${why}.`, `${N} was stopped${why}.`, L === "UK" ? `${N} has been stopped${why}; please do not restart.` : `${He} should no longer take ${n}${why}.`]);
    },
    held: (m: GoldMed): string => {
      const n = nameIn(m.drug, "text"), N = Cap(n), why = reason(m);
      if (L === "DE") return r.pick([`${N} pausiert${why}; Wiederansetzen nach Kontrolle durch ${reviewer}.`, `${N} vorübergehend abgesetzt${why}, Wiederbeginn nach Rücksprache mit ${reviewer}.`]);
      if (L === "ES") return r.pick([`Se suspende temporalmente ${n}${why} hasta valoración por ${reviewer}.`, `Se deja en suspenso ${n}${why}; reintroducir según valoración de ${reviewer}.`]);
      return r.pick([`${N} is on hold${why} until reviewed by ${reviewer}.`, `We are holding ${n}${why}; do not restart until reviewed by ${reviewer}.`, L === "UK" ? `${N} has been withheld${why}; ${reviewer} to review restarting.` : `${N} has been paused${why} until follow-up.`]);
    },
    changed: (m: GoldMed, to = m.strength, withOld = !g.changeNoOld): string => {
      const n = nameIn(m.drug, "text"), N = Cap(n), up = to > m.from!, why = up ? "" : reason(m);
      if (g.changeNoOld) features.add("dose-change-new-dose-only");
      if (L === "DE") return withOld ? `${N} von ${dose(m, m.from!)} auf ${dose(m, to)} ${fq(m.drug)} ${up ? "erhöht" : "reduziert"}${why}.` : `${N} auf ${dose(m, to)} ${fq(m.drug)} ${up ? "erhöht" : "reduziert"}${why}.`;
      if (L === "ES") return withOld ? `Se ${up ? "aumenta" : "reduce"} ${n} de ${dose(m, m.from!)} a ${dose(m, to)} ${fq(m.drug)}${why}.` : `Se ${up ? "aumenta" : "reduce"} ${n} a ${dose(m, to)} ${fq(m.drug)}${why}.`;
      return withOld ? r.pick([`${N} was ${up ? "increased" : "reduced"} from ${dose(m, m.from!)} to ${dose(m, to)} ${fq(m.drug)}${why}.`, `${N} dose changed from ${dose(m, m.from!)} to ${dose(m, to)} ${fq(m.drug)}${why}.`])
        : r.pick([`${up ? "Increase" : "Reduce"} ${n} to ${dose(m, to)} ${fq(m.drug)}${why}.`, `${N} ${up ? "increased" : "reduced"} to ${dose(m, to)} ${fq(m.drug)}${why}.`]);
    },
    restart: (m: GoldMed): string => { const n = nameIn(m.drug, "text"); return L === "DE" ? `${Cap(n)} in der bisherigen Dosis von ${dose(m)} ${fq(m.drug)} wieder angesetzt.` : L === "ES" ? `Se reintroduce ${n} a la dosis habitual de ${dose(m)} ${fq(m.drug)}.` : `${Cap(n)} restarted at the usual dose of ${dose(m)} ${fq(m.drug)}.`; },
    back: (m: GoldMed): string => { const n = nameIn(m.drug, "text"); return L === "DE" ? `${Cap(n)} wieder in der bisherigen Dosis von ${dose(m)} ${fq(m.drug)}.` : L === "ES" ? `${Cap(n)}: se vuelve a la dosis habitual de ${dose(m)} ${fq(m.drug)}.` : `${Cap(n)} back to the usual dose of ${dose(m)} ${fq(m.drug)}.`; },
    keep: (m: GoldMed): string => { const n = nameIn(m.drug, "text"); return L === "DE" ? `${Cap(n)} vorerst weiter.` : L === "ES" ? `Mantener ${n} por ahora.` : `Continue ${n} for now.`; },
  };
  const statement = (m: GoldMed): string => m.action === "started" ? say.started(m) : m.action === "stopped" ? say.stopped(m) : m.action === "held" ? say.held(m) : m.action === "changed" ? say.changed(m)
    : m.conflict?.earlier === "held" ? say.restart(m) : say.back(m);
  const earlier = (m: GoldMed): string => {
    const c = m.conflict!;
    if (c.earlier === "held") return say.held(m);
    if (c.earlier === "stopped") return say.stopped(m);
    if (c.earlier === "continue") return say.keep(m);
    if (c.earlier === "start") return say.started(m, c.strength!);
    return m.action === "continued" ? say.changed({ ...m, from: m.strength }, c.strength!, false) : say.changed(m, c.strength!, false);
  };

  /* section titles */
  const T = {
    US: { admitDx: "Admission diagnosis", dx: "Discharge diagnoses", sec: "Secondary diagnoses", course: "Hospital course", ward: "Ward round notes", admitMeds: "Medications on admission (pharmacy reconciliation, %d)", changes: "Medication changes at discharge (%d)", table: "Discharge medication list (%d)", plan: "Plan at discharge (%d)", follow: "Follow-up", pending: "Results pending at discharge", instr: "Patient instructions", general: "General information for patients" },
    UK: { admitDx: "Presenting complaint", dx: "Diagnosis", sec: "Co-morbidities", course: "Summary", ward: "Ward round notes", admitMeds: "Medicines on admission (pharmacy reconciliation, %d)", changes: "Medication changes on discharge (%d)", table: "Medicines on discharge (TTO, %d)", plan: "Plan on discharge (%d)", follow: "Follow-up arrangements", pending: "Results awaited", instr: "Information given to the patient", general: "General information" },
    DE: { admitDx: "Aufnahmeanlass", dx: "Diagnosen", sec: "Nebendiagnosen", course: "Verlauf", ward: "Visitennotizen", admitMeds: "Aufnahmemedikation (Arzneimittelanamnese Apotheke, %d)", changes: "Änderungen der Medikation bei Entlassung (%d)", table: "Entlassmedikation (%d)", plan: "Procedere bei Entlassung (%d)", follow: "Weitere Termine", pending: "Ausstehende Befunde", instr: "Hinweise für den Patienten", general: "Allgemeine Hinweise" },
    ES: { admitDx: "Motivo de ingreso", dx: "Diagnóstico principal", sec: "Antecedentes", course: "Evolución", ward: "Notas del pase de visita", admitMeds: "Medicación al ingreso (conciliación de Farmacia, %d)", changes: "Cambios en la medicación al alta (%d)", table: "Tratamiento al alta (%d)", plan: "Plan al alta (%d)", follow: "Seguimiento", pending: "Resultados pendientes", instr: "Recomendaciones al paciente", general: "Información general" },
  }[L];
  const dated = (t: string, iso: string) => t.replace("%d", fmt(iso));
  const changeLabels = locale === "US" ? { started: "START taking:", changed: "CHANGE how you take:", stopped: "STOP taking:", held: "HOLD (do not take until told to restart):" }
    : locale === "UK" ? { started: "New:", changed: "Dose changed:", stopped: "Stopped:", held: "Withheld:" } : locale === "EU" ? { started: "New:", changed: "Dose changed:", stopped: "Discontinued:", held: "Paused:" }
    : L === "DE" ? { started: "Neu:", changed: "Dosis geändert:", stopped: "Abgesetzt:", held: "Pausiert:" } : { started: "Nuevo:", changed: "Cambio de dosis:", stopped: "Suspendido:", held: "Suspendido temporalmente:" };

  /* the hospital course (undated: agrees with the answer) */
  const hist = g.comorb.map((c) => dxName(c));
  const and = L === "DE" ? " und " : L === "ES" ? " y " : " and ";
  const joinList = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")}${and}${xs[xs.length - 1]}` : xs.join(""));
  const admitName = sc.admit.names[L], dxPrincipal = sc.names[L];
  const course: string[] = [];
  if (L === "DE") course.push(`${M ? "Herr" : "Frau"} ${last} (${g.age} Jahre) wurde mit ${admitName} aufgenommen. Diagnose: ${dxPrincipal}.${hist.length ? ` Vorerkrankungen: ${joinList(hist)}.` : ""}`);
  else if (L === "ES") course.push(`${M ? "Varón" : "Mujer"} de ${g.age} años${hist.length ? ` con antecedentes de ${joinList(hist.map((h) => h.toLowerCase()))}` : ""} que ingresa por ${admitName.toLowerCase()}. Diagnóstico: ${dxPrincipal}.`);
  else course.push(`${pname} is ${g.age >= 80 && g.age <= 89 ? "an" : "a"} ${g.age}-year-old ${M ? "man" : "woman"}${hist.length ? ` with a history of ${joinList(hist.map((h) => h.toLowerCase()))}` : ""} who presented with ${admitName.toLowerCase()}. ${He} was diagnosed with ${dxPrincipal.replace(/^(?!NSTEMI)\w/, (x) => x.toLowerCase())}.`);
  for (const m of items) if (m.where === "narrative" && m.action !== "continued") course.push(statement(m));
  const cont = items.filter((m) => m.action === "continued" && !m.conflict);
  if (g.style === "narrative" && cont.length) course.push(L === "DE" ? `Die übrige Hausmedikation wird unverändert fortgeführt: ${cont.map((m) => line(m)).join(", ")}.` : L === "ES" ? `Se mantiene el resto del tratamiento habitual: ${cont.map((m) => line(m)).join(", ")}.` : `${He} will continue ${his} other home medicines: ${cont.map((m) => line(m)).join(", ")}.`);
  const pendName = (key: string) => PENDING[key][L];
  for (const p of g.pending.filter((p) => p.where === "narrative")) course.push(L === "DE" ? `${pendName(p.key)}: Befund bei Entlassung noch ausstehend.` : L === "ES" ? `Pendiente al alta: ${pendName(p.key)}.` : r.pick([`${Cap(pendName(p.key))} ${pendName(p.key).endsWith("s") ? "were" : "was"} still pending at discharge.`, `${Cap(pendName(p.key))} ${pendName(p.key).endsWith("s") ? "are" : "is"} awaited; please follow up the result.`]));

  /* ward round notes (dated before discharge): overridden statements, and results mentioned in passing */
  const ward: string[] = [];
  for (const m of items) if (m.conflict) ward.push(earlier(m));
  for (const p of g.pending.filter((p) => p.where === "passing")) ward.push(L === "DE" ? `Bei der Visite wurde das Vorgehen besprochen; das Ergebnis (${pendName(p.key)}) lag noch nicht vor.` : L === "ES" ? `En el pase de visita se revisó el plan; el resultado (${pendName(p.key)}) aún no estaba disponible.` : `The plan was reviewed at the ward round, when the result (${pendName(p.key)}) had not yet come back.`);
  if (items.some((m) => m.conflict)) features.add("contradiction");

  /* follow-ups */
  const followUps: GoldFollowUp[] = g.followUps.map((f) => {
    const who = r.pick(SPECIALTIES[f.key][L]);
    let printedF: string;
    if (f.rel?.kind === "interval") { const w = r.pick(INTERVAL[L][f.rel.days]); printedF = L === "DE" ? `${who} in ${w}` : L === "ES" ? `${who} en ${w}` : `${who} in ${w}`; }
    else if (f.rel?.kind === "weekday") { const d = WEEKDAYS[L][f.rel.wd]; printedF = L === "DE" ? `${who} am kommenden ${d}` : L === "ES" ? `${who} el próximo ${d}` : `${who} next ${d}`; }
    else printedF = L === "DE" ? `${who} am ${fmt(f.date!)}` : L === "ES" ? `${who} el ${fmt(f.date!)}` : `${who} on ${fmt(f.date!)}`;
    return { ...f, printed: printedF };
  });
  if (g.followUps.some((f) => f.rel?.kind === "interval")) features.add("relative-date");
  if (g.followUps.some((f) => f.rel?.kind === "weekday")) features.add("weekday-date");
  if (g.followUps.some((f) => f.rel) && g.letterISO !== g.dischargeISO) features.add("letter-date-differs");
  if (locale !== "US" && dateForm === "num" && g.followUps.some((f) => !f.rel && Number(f.date!.slice(8)) <= 12)) features.add("ambiguous-numeric-date");

  /* ---------- the page ---------- */
  const out: string[] = [];
  const P = (...xs: string[]) => out.push(...xs);
  const H = (t: string) => P("", locale === "US" ? t.toUpperCase() : t);
  if (locale === "US") P(hosp, "Department of Internal Medicine", "", "DISCHARGE SUMMARY", "", `Patient: ${pname}    DOB: ${fmtNum(dob)}    MRN: ${r.int(1000000, 9999999)}`, `Admission date: ${fmt(g.admitISO)}    Discharge date: ${fmt(g.dischargeISO)}`, `Attending physician: ${doc}, MD`, `Date of this summary: ${fmt(g.letterISO)}`);
  else if (L === "UK") P(hosp, locale === "UK" ? "Department of Acute Medicine" : "Department of Internal Medicine", "", locale === "UK" ? "DISCHARGE LETTER" : "DISCHARGE REPORT", "", `Date of letter: ${fmt(g.letterISO)}`, "", `Dear Dr ${gp},`, "", `Re: ${pname}, DOB ${fmtNum(dob)}, Hospital no. ${r.int(100000, 999999)}`, `Admitted: ${fmt(g.admitISO)}    Discharged: ${fmt(g.dischargeISO)}`, `Consultant: Dr ${doc}`);
  else if (L === "DE") P(hosp, "Klinik für Innere Medizin", "", "ENTLASSUNGSBRIEF", "", `Datum: ${fmt(g.letterISO)}`, "", "Sehr geehrte Frau Kollegin, sehr geehrter Herr Kollege,", "", `wir berichten über ${M ? "Herrn" : "Frau"} ${pname}, geb. ${fmtNum(dob)}, ${M ? "der" : "die"} sich vom ${fmt(g.admitISO)} bis zum ${fmt(g.dischargeISO)} in unserer stationären Behandlung befand.`);
  else P(hosp, "Servicio de Medicina Interna", "", "INFORME DE ALTA", "", `Fecha del informe: ${fmt(g.letterISO)}`, `Paciente: ${pname}    Fecha de nacimiento: ${fmtNum(dob)}    NHC: ${r.int(100000, 999999)}`, `Fecha de ingreso: ${fmt(g.admitISO)}    Fecha de alta: ${fmt(g.dischargeISO)}`, `Médico responsable: Dr. ${doc}`);
  if (g.longForm) P("", L === "DE" ? "Allergien: keine bekannt" : L === "ES" ? "Alergias: no conocidas" : "Allergies: No known drug allergies");
  const codesOn = locale === "US" && r.chance(0.5);
  const code = (c: string) => (codesOn ? ` (${c})` : "");
  if (g.style === "sectioned") {
    H(T.admitDx); P(admitName + code(sc.admit.code));
    H(T.dx); P(dxPrincipal + code(sc.code));
    if (g.comorb.length) { H(T.sec); for (const c of g.comorb) P(`- ${dxName(c)}${code(c)}`); }
  } else {
    P("", `${T.admitDx}: ${admitName}${code(sc.admit.code)}. ${T.dx}: ${dxPrincipal}${code(sc.code)}.${g.comorb.length ? ` ${T.sec}: ${g.comorb.map((c) => dxName(c) + code(c)).join("; ")}.` : ""}`);
  }
  if (g.admitList) { H(dated(T.admitMeds, g.admitISO)); items.filter((m) => m.action !== "started").forEach((m, i) => P(`${i + 1}. ${line(m, "admit", m.from ?? m.strength)}`)); }
  H(T.course); P(course.join(" "));
  if (ward.length) { H(T.ward); P(`${fmt(g.wardISO)}: ${ward.join(" ")}`); }
  // changes list (dated discharge)
  if (g.style === "sectioned") {
    const listed = (a: Action) => items.filter((m) => m.action === a && m.where === "list");
    const anyListed = (["started", "changed", "stopped", "held"] as const).some((a) => listed(a).length);
    const anyElse = items.some((m) => m.action !== "continued" && m.where !== "list");
    if (anyListed || !anyElse) {
      H(dated(T.changes, g.dischargeISO));
      for (const a of ["started", "changed", "stopped", "held"] as const) {
        const xs = listed(a); if (!xs.length) continue;
        P(changeLabels[a]);
        for (const m of xs) P("  " + (a === "changed" ? say.changed(m).replace(/\.$/, "") : a === "started" ? line(m) : a === "stopped" ? `${nameIn(m.drug, "text")}${reason(m) ? " -" + reason(m) : ""}` : `${nameIn(m.drug, "text")}${reason(m) ? " -" + reason(m) : ""} (${L === "DE" ? "bis Kontrolle durch " : L === "ES" ? "hasta valoración por " : "until reviewed by "}${reviewer})`));
      }
      if (!anyListed) P(L === "DE" ? "Keine." : L === "ES" ? "Ninguno." : L === "US" ? "No new medicines; no changes." : "None.");
    }
  }
  // the plan (dated discharge)
  const planned = items.filter((m) => m.where === "plan");
  if (planned.length) { H(dated(T.plan, g.dischargeISO)); for (const m of planned) P(`- ${statement(m)}`); }
  // the discharge medicine list: every medicine taken after discharge, at the answer's dose
  if (g.table || g.style === "sectioned") {
    const taken = items.filter((m) => m.action === "continued" || m.action === "started" || m.action === "changed");
    if (taken.length) { H(dated(T.table, g.dischargeISO)); for (const m of taken) P(`  ${line(m, "table")}`); }
  }
  // follow-up and pending
  H(T.follow);
  if (g.style === "narrative") P((L === "DE" ? "Wiedervorstellung: " : L === "ES" ? "Citas: " : `${He} will follow up with `) + followUps.map((f) => f.printed).join(L === "DE" || L === "ES" ? "; " : ", and with ") + ".");
  else for (const f of followUps) P(`- ${f.printed}${!f.rel && r.chance(0.4) ? ` ${L === "DE" ? "um" : L === "ES" ? "a las" : "at"} ${r.pick(["9:30", "10:15", "11:00", "14:40", "15:20"])}` : ""}`);
  const listedPending = g.pending.filter((p) => p.where === "list");
  if (listedPending.length) { H(T.pending); for (const p of listedPending) P(`- ${pendName(p.key)}`); }
  const instructions = L === "DE" ? ["Bitte bringen Sie diesen Brief und Ihre Medikamente zu allen Terminen mit.", "Bei erneuten oder zunehmenden Beschwerden wenden Sie sich bitte an Ihren Hausarzt oder die Notaufnahme."]
    : L === "ES" ? ["Traiga este informe y su medicación a todas las citas.", "Si los síntomas reaparecen o empeoran, consulte con su médico de atención primaria o acuda a Urgencias."]
    : L === "US" ? ["Bring this summary and all your medicines to every appointment.", "Call your doctor or return to the emergency department if your symptoms come back or get worse."]
    : ["Please bring this letter and your medicines to your appointments.", "If your symptoms return or get worse, contact your GP or attend the emergency department."];
  H(T.instr); for (const i of instructions) P(`- ${i}`);
  const GENERAL: Record<Lang, string[]> = {
    US: ["Getting more of your medicines: ask your pharmacy or primary care office for a refill before your supply runs out.", "Appointments: if you cannot attend an appointment, call the number on your appointment letter to rearrange it.", "Interpreters: if you need an interpreter for an appointment, tell the scheduling office when you confirm it. This service is free.", "Feedback: we welcome comments on the care you received. Ask the unit for a feedback form or write to the patient experience office.", "Your records: you can ask for a copy of your hospital record. Write to the health information department with your name, date of birth and record number.", "Transport: if you need help getting to an appointment, ask the scheduling office about patient transport."],
    UK: ["Getting more of your medicines: ask your GP surgery or community pharmacy for a repeat prescription before your supply runs out.", "Appointments: if you cannot attend an appointment, call the number on your appointment letter to rearrange it.", "Interpreters: if you need an interpreter for an appointment, tell the booking office when you confirm it. This service is free.", "Feedback: we welcome comments on the care you received. Ask the ward for a feedback form or write to the patient experience team.", "Your records: you can ask for a copy of your hospital record. Write to the medical records department with your name, date of birth and hospital number.", "Transport: if you need help getting to an appointment, ask the booking office about patient transport."],
    DE: ["Rezepte: Bitte lassen Sie sich Folgerezepte rechtzeitig von Ihrer Hausarztpraxis ausstellen.", "Termine: Wenn Sie einen Termin nicht wahrnehmen können, sagen Sie ihn bitte unter der angegebenen Nummer ab.", "Dolmetscher: Wenn Sie einen Dolmetscher benötigen, teilen Sie dies bitte bei der Terminvereinbarung mit.", "Rückmeldungen: Lob und Kritik nimmt unser Patientenfürsprecher gern entgegen.", "Unterlagen: Eine Kopie Ihrer Krankenakte können Sie schriftlich bei der Patientenverwaltung anfordern.", "Fahrdienst: Für Fahrten zu Terminen wenden Sie sich bitte an Ihre Krankenkasse."],
    ES: ["Recetas: solicite a su centro de salud la renovación de la medicación antes de que se le termine.", "Citas: si no puede acudir a una cita, llame al teléfono indicado para cambiarla.", "Intérprete: si necesita intérprete, indíquelo al confirmar la cita. El servicio es gratuito.", "Sugerencias: puede dirigir sus comentarios al Servicio de Atención al Paciente.", "Historia clínica: puede solicitar una copia de su historia clínica por escrito en Admisión.", "Transporte: si necesita transporte sanitario para acudir a una cita, consúltelo con su centro de salud."],
  };
  if (g.longForm) { H(T.general); for (const x of GENERAL[L].slice(0, g.longForm === 2 ? 6 : 3)) P("", x); }
  if (g.longForm === 2) {
    H(L === "DE" ? "Medikationsplan (Einnahmezeiten)" : L === "ES" ? "Hoja de administración" : L === "US" ? "Medication schedule" : "Medicines schedule");
    for (const m of items.filter((m) => m.action !== "stopped" && m.action !== "held")) P(`- ${Cap(nameIn(m.drug, "table"))}: ${dose(m)} ${fq(m.drug)}`);
    H(L === "DE" ? "Hinweise zu Ihren Medikamenten" : L === "ES" ? "Información sobre sus medicamentos" : "About your medicines");
    for (const m of items.filter((m) => m.action !== "stopped" && m.action !== "held")) {
      const N = Cap(nameIn(m.drug, "table"));
      P(L === "DE" ? `- ${N}: Bitte beachten Sie die Packungsbeilage. Bei Fragen hilft Ihnen Ihre Apotheke.` : L === "ES" ? `- ${N}: lea el prospecto. Si tiene dudas, consulte a su farmacéutico.` : `- ${N}: read the leaflet that comes with it. Ask your pharmacist if you have questions about it.`);
    }
  }
  P("", L === "DE" ? "Mit freundlichen kollegialen Grüßen" : L === "ES" ? `Fdo.: Dr. ${doc}, Medicina Interna` : locale === "US" ? `Electronically signed: ${doc}, MD    ${fmt(g.letterISO)}` : "Yours sincerely,");
  if (L === "DE") P("", `Dr. ${doc}, Oberarzt`);
  if (L === "UK") P("", `Dr ${r.pick(DOCS.filter((d) => d !== doc && d !== gp))}, on behalf of Dr ${doc}, Consultant`);

  // wrap at 92 columns, then paginate at 46 lines
  const wrapped: string[] = [];
  for (const l of out) {
    if (l.length <= 92) { wrapped.push(l); continue; }
    let cur = "";
    for (const w of l.split(" ")) { if ((cur + " " + w).trim().length > 92) { wrapped.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }
    if (cur) wrapped.push(cur);
  }
  const PER = 46, pages = Math.max(1, Math.ceil(wrapped.length / PER));
  const pageWord = L === "DE" ? "Seite %p von %n" : L === "ES" ? "Página %p de %n" : "Page %p of %n";
  const textLines: string[] = [];
  for (let p = 0; p < pages; p++) {
    textLines.push(...wrapped.slice(p * PER, (p + 1) * PER));
    if (pages > 1) textLines.push("", " ".repeat(36) + pageWord.replace("%p", String(p + 1)).replace("%n", String(pages)), ...(p < pages - 1 ? ["\f"] : []));
  }
  const text = textLines.join("\n");

  /* features, from the record and from what was printed */
  const ch = items.filter((m) => m.action !== "continued");
  if (ch.some((m) => m.where === "narrative")) features.add("narrative-only-change");
  if (ch.some((m) => m.where === "plan")) features.add("plan-only-change");
  if (items.some((m) => m.where === "absent")) features.add("implicit-stop");
  if (items.some((m) => m.action === "held")) features.add("held");
  if (items.some((m) => m.action === "changed" && m.strength < m.from!)) features.add("dose-reduced");
  if (pairIn) features.add("look-alike-pair");
  if (brandDrugs.length) features.add("brand-and-generic");
  if (g.pending.some((p) => p.where === "passing")) features.add("passing-pending");
  if (pages >= 3) features.add("three-or-more-pages");
  if (items.length >= 8) features.add("eight-or-more-medicines");
  if (items.length >= 12) features.add("twelve-or-more-medicines");
  if (L === "DE" || L === "ES") features.add("not-english");
  if (/\bd\/c'd\b|\bHCTZ\b|\bAPAP\b/.test(text)) features.add("abbreviations");
  if (/\d,\d+ (mg|mcg|µg|micrograms|mEq|mmol)\b/.test(text)) features.add("decimal-comma");
  const f = [...features].sort();
  const difficulty: Letter["difficulty"] = f.length <= 1 ? "Easy" : f.length <= 5 ? "Standard" : "Hard";

  const diagnoses: GoldDx[] = g.diagnoses.map((d) => ({ ...d, printed: d.kind === "admission" ? admitName : d.kind === "principal" ? dxPrincipal : dxName(d.code) }));
  return {
    id: locale === "US" || !TRANSLATE_IDS ? g.id : `${g.id}-${locale.toLowerCase()}`, locale, style: g.style, pages, text,
    admitISO: g.admitISO, wardISO: g.wardISO, dischargeISO: g.dischargeISO, letterISO: g.letterISO, scenario: g.scenario,
    gold: { medications: items, followUps, pending: g.pending.map((p) => ({ ...p, printed: pendName(p.key) })), diagnoses, instructions },
    printedNames: Object.fromEntries(Object.entries(printed).map(([k, v]) => [k, [...v]])), features: f, difficulty,
  };
}
let TRANSLATE_IDS = false;

export function makeRecords(n: number, seed: string | number): Record_[] {
  const s = String(seed), r = rng(seedNumber(s));
  return Array.from({ length: n }, (_, i) => makeRecord(r, i, seedTag(s)));
}
/* the public mix: US records as US summaries; European records as UK, EU-English, German or Spanish letters */
export function makeLetters(n: number, seed: string | number): Letter[] {
  TRANSLATE_IDS = false;
  return makeRecords(n, seed).map((g) => {
    const loc: Locale = g.region === "US" ? "US" : rng(seedNumber(g.id + "|locale")).pick(["UK", "UK", "EU", "DE", "DE", "ES", "ES"] as const);
    return renderLetter(g, loc);
  });
}
/* every European record of the set in UK English, German and Spanish: the same gold record, translated */
export function makeTranslations(n: number, seed: string | number): Letter[] {
  TRANSLATE_IDS = true;
  const out = makeRecords(n, seed).filter((g) => g.region === "EU").flatMap((g) => (["UK", "DE", "ES"] as const).map((loc) => renderLetter(g, loc)));
  TRANSLATE_IDS = false;
  return out;
}

/* ---------- CLI ---------- */
if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = (k: string, d?: string) => { const i = process.argv.indexOf(`--${k}`); return i < 0 ? d : process.argv[i + 1]; };
  const letters = process.argv.includes("--translate") ? makeTranslations(Number(arg("n", "100")), arg("seed", "1")!) : makeLetters(Number(arg("n", "100")), arg("seed", "1")!);
  const show = arg("show");
  if (show) { const l = letters.find((x) => x.id === show)!; console.log(l.text); console.log("\n---- gold ----"); console.log(JSON.stringify({ features: l.features, difficulty: l.difficulty, ...l.gold }, null, 1)); process.exit(0); }
  const out = arg("out");
  if (out) {
    mkdirSync(out, { recursive: true });
    for (const l of letters) { writeFileSync(join(out, `${l.id}.txt`), l.text + "\n"); const { text, ...rest } = l; writeFileSync(join(out, `${l.id}.gold.json`), JSON.stringify(rest, null, 1) + "\n"); }
  }
  const count = (f: (l: Letter) => string) => Object.entries(letters.reduce((a, l) => ((a[f(l)] = (a[f(l)] ?? 0) + 1), a), {} as Record<string, number>)).sort().map(([k, v]) => `${k} ${v}`).join(", ");
  const meds = letters.flatMap((l) => l.gold.medications);
  console.log(`${letters.length} letters | ${count((l) => l.locale)} | ${count((l) => l.style)} | ${count((l) => l.difficulty)} | pages: ${count((l) => String(l.pages))}`);
  console.log(`medicines per letter ${Math.min(...letters.map((l) => l.gold.medications.length))}-${Math.max(...letters.map((l) => l.gold.medications.length))}; changes ${meds.filter((m) => m.action !== "continued").length} (${["started", "stopped", "held", "changed"].map((a) => `${a} ${meds.filter((m) => m.action === a).length}`).join(", ")}), continued ${meds.filter((m) => m.action === "continued").length}, follow-ups ${letters.flatMap((l) => l.gold.followUps).length}, pending ${letters.flatMap((l) => l.gold.pending).length}`);
  console.log(`features: ${Object.entries(letters.flatMap((l) => l.features).reduce((a, f) => ((a[f] = (a[f] ?? 0) + 1), a), {} as Record<string, number>)).sort().map(([k, v]) => `${k} ${v}`).join(", ")}`);
}
