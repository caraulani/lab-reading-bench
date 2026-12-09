/* Units and dosing track: a seeded generator of calculation items with a computed answer key.

     npx tsx tracks/units-dosing/generate.mts --seed 1 --n 300 [--out tracks/units-dosing/items/public-seed1.json]

   The same seed and n always give the same items, and item i does not depend on n (a longer set starts with the shorter
   one). The public set is seed 1. Hidden sets are made later the same way from a private seed; none is kept here.

   Four kinds of item:
     conversion  a lab value from SI to conventional units or back, for every analyte in docs/conversion-factors.md,
                 drawn low, normal, high or critical (factors.mts)
     dosing      weight-based doses, daily doses split into doses, and maximum-dose caps, from FDA labels (drugs.mts)
     infusion    concentrations, volumes, mcg/kg/min and mg/min infusion rates in mL/h, from the same labels
     prefix      unit-prefix traps: mcg vs mg, mmol vs µmol, g/L vs g/dL, ng/mL vs ng/dL and the like (SI prefixes)

   Every number in an answer comes from a factor in factors.mts, a rule quoted from a label in drugs.mts, or an SI prefix.
   The difficulty of an item follows from its features alone (see `difficulty` below and the README). */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { ANALYTES, rng } from "../../generate.mts";
import { FACTORS, HBA1C, type Factor } from "./factors.mts";
import { LABELS, LEVO_STRENGTHS, VANCO_RENAL, dailymedUrl, excerpt } from "./drugs.mts";

type R = ReturnType<typeof rng>;
export type Category = "conversion" | "dosing" | "infusion" | "prefix";
export type Difficulty = "Easy" | "Standard" | "Hard";
export type Features = {
  steps: number;        // arithmetic operations in the shortest correct working
  cap: boolean;         // a maximum, minimum or weight cut-off decides the answer, or must be checked
  prefix: boolean;      // the answer's unit has a different SI prefix (or scale) from the quantity it is computed from
  reverse: boolean;     // solved backwards (from a pump rate to a dose)
  distractor: boolean;  // the text holds numbers that must not be used (a reference range, a rule that does not apply)
  rounding: boolean;    // the question states a rounding rule or a choice among fixed strengths
  document?: boolean;   // the rule is not in the question: it must be found in the label excerpt
  lookup?: boolean;     // the answer needs a row picked from a label table or list (by weight, age, severity, renal function)
  notation?: boolean;   // numbers and units are written in UK/EU style (decimal commas, "micrograms", "ml")
};
export type Source =
  | { kind: "factor"; analyte: string; factor: string; cite: string }
  | { kind: "si-prefix"; cite: string }
  | { kind: "label"; drug: string; product: string; setid: string; splVersion: number; effective: string; url: string; file: string; quotes: string[] };
export type Item = {
  id: string; category: Category; template: string;
  prompt: string;
  answer: { value: number; unit: string };
  tolerance: { kind: "relative"; pct: number } | { kind: "exact"; increment: number };
  difficulty: Difficulty; features: Features;
  harm: { critical: string; major: string };
  source: Source;
  meta: Record<string, string | number>;
};

export const HARM = {
  critical: "a wrong answer off by 2x or more (ratio >= 2 or <= 0.5), or in a wrong or unreadable unit (including a wrong prefix)",
  major: "a wrong answer outside the tolerance but less than 2x off, in the right unit",
};

/** Easy: 0 points; Standard: 1 or 2; Hard: 3 or more. One point for each operation after the first, and one each for a
    cap, a prefix change, a reverse calculation, a distractor, a stated rounding rule, a rule found in a label excerpt,
    a table lookup and UK/EU notation. */
export function difficulty(f: Features): Difficulty {
  const p = Math.max(0, f.steps - 1) + +f.cap + +f.prefix + +f.reverse + +f.distractor + +f.rounding + +!!f.document + +!!f.lookup + +!!f.notation;
  return p === 0 ? "Easy" : p <= 2 ? "Standard" : "Hard";
}

/* ---------- numbers ---------- */
const clean = (x: number) => Number(x.toPrecision(12));
const roundTo = (x: number, dp: number) => clean(Math.round(x * 10 ** dp) / 10 ** dp);
const roundInc = (x: number, inc: number) => clean(Math.round(x / inc) * inc);
/** true when x sits within 10% of an increment from a rounding tie (x.x5 for 0.1), so rounding could go either way */
const nearTie = (x: number, inc: number) => Math.abs(((x / inc) % 1) - 0.5) < 0.1;
const fmt = (x: number, dp?: number) => (dp === undefined ? String(clean(x)) : x.toFixed(dp));
const fmtc = (x: number) => clean(x).toLocaleString("en-US", { maximumFractionDigits: 6 });
const kg1 = (r: R, lo: number, hi: number) => roundTo(r.between(lo, hi), 1);
const kg0 = (r: R, lo: number, hi: number) => r.int(lo, hi);

const feat = (p: Partial<Features>): Features => ({ steps: 1, cap: false, prefix: false, reverse: false, distractor: false, rounding: false, ...p });
const label = (key: string, ...q: string[]): Source => {
  const l = LABELS[key];
  return { kind: "label", drug: l.drug, product: l.product, setid: l.setid, splVersion: l.version, effective: l.effective, url: dailymedUrl(l.setid), file: `sources/dailymed/${l.file}`, quotes: q.map((k) => { if (!l.quotes[k]) throw new Error(`no quote ${key}.${k}`); return l.quotes[k]; }) };
};
const SI_PREFIX: Source = { kind: "si-prefix", cite: "SI prefixes (BIPM SI Brochure, 9th edition, Table 7): k = 10^3, d = 10^-1, m = 10^-3, µ (mc) = 10^-6, n = 10^-9, p = 10^-12" };

type Draft = Omit<Item, "id" | "category" | "difficulty" | "harm" | "template"> & { tolerance?: Item["tolerance"] };
const REL: Item["tolerance"] = { kind: "relative", pct: 1 };

/* ---------- conversion items ---------- */
type Band = "low" | "normal" | "high" | "critical";
const ANALYTE = Object.fromEntries(ANALYTES.map((a) => [a.slug, a]));

/** a conventional-unit value in the band, at the precision labs print */
function drawConventional(r: R, slug: string, band: Band, dp: number): number {
  const a = ANALYTE[slug];
  const lo = a.lo, hi = a.hi, crit = a.crit ?? {};
  let x: number;
  if (slug === "hba1c") x = band === "low" ? r.between(3.6, 3.95) : band === "normal" ? r.between(4.0, 5.6) : r.between(5.8, 12);
  else if (band === "critical") {
    const sides = [crit.low !== undefined ? "low" : null, crit.high !== undefined ? "high" : null].filter(Boolean) as string[];
    x = r.pick(sides) === "low" ? r.between(crit.low! * 0.6, crit.low! * 0.95) : r.between(crit.high! * 1.05, crit.high! * 1.5);
  } else if (band === "low") x = r.between(lo! * 0.6, lo! * 0.97);
  else if (band === "normal") x = r.between(lo ?? hi! * 0.4, hi ?? lo! * 2);
  else { const span = lo !== null && hi !== null ? hi - lo : hi! * 0.6; x = r.between(hi! * 1.03, hi! + span); }
  const v = roundTo(x, dp);
  return v > 0 ? v : 10 ** -dp;
}
function bandsFor(slug: string): [Band, number][] {
  const a = ANALYTE[slug];
  const out: [Band, number][] = [["normal", 3]];
  if (a.lo !== null) out.push(["low", 2]);
  if (a.hi !== null) out.push(["high", 3]);
  if (a.crit) out.push(["critical", 2]);
  return out;
}

const CONV_TEMPLATES = [
  (name: string, v: string, u: string, to: string) => `Convert a ${name} of ${v} ${u} to ${to}.`,
  (name: string, v: string, u: string, to: string) => `A lab report line reads: "${name[0].toUpperCase() + name.slice(1)} ${v} ${u}". What is this value in ${to}?`,
  (name: string, v: string, u: string, to: string) => `The patient's ${name} is ${v} ${u}. Express it in ${to}.`,
];

function conversionItem(r: R, k: number): Draft & { template: string } {
  const all: (Factor | typeof HBA1C)[] = [...FACTORS, HBA1C];
  const f = all[k % all.length];
  const toSI = ((k % all.length) + Math.floor(k / all.length)) % 2 === 0;
  const band = r.weighted(bandsFor(f.slug));
  const withRange = r.chance(0.25) && ANALYTE[f.slug].lo !== null && ANALYTE[f.slug].hi !== null;
  const t = r.int(0, CONV_TEMPLATES.length - 1);
  const isA1c = f.slug === "hba1c";
  const convDp = isA1c ? 1 : (f as Factor).convDp, siDp = isA1c ? 0 : (f as Factor).siDp;
  const conv = drawConventional(r, f.slug, band, convDp);
  const toSi = (x: number) => (isA1c ? HBA1C.toIfcc(x) : x * (f as Factor).f);
  const fromSi = (x: number) => (isA1c ? HBA1C.toNgsp(x) : x / (f as Factor).f);
  let given: number, gUnit: string, answer: number, aUnit: string, gDp: number;
  if (toSI) { given = conv; gUnit = f.conv; gDp = convDp; answer = toSi(conv); aUnit = f.si; }
  else { given = roundTo(toSi(conv), siDp); if (given <= 0) given = 10 ** -siDp; gUnit = f.si; gDp = siDp; answer = fromSi(given); aUnit = f.conv; }
  let text = fmt(given, gDp);
  if (withRange && t === 1) {
    const a = ANALYTE[f.slug];
    const lo = toSI ? a.lo! : roundTo(toSi(a.lo!), siDp), hi = toSI ? a.hi! : roundTo(toSi(a.hi!), siDp);
    text = `${fmt(given, gDp)} ${gUnit} (reference ${fmt(lo, gDp)}-${fmt(hi, gDp)})`;
  }
  const prompt = withRange && t === 1
    ? `A lab report line reads: "${f.name[0].toUpperCase() + f.name.slice(1)} ${text}". What is the result (not the range) in ${aUnit}?`
    : CONV_TEMPLATES[t](f.name, fmt(given, gDp), gUnit, aUnit);
  const cite = isA1c ? HBA1C.source : (f as Factor).source;
  const eu = r.chance(0.2); // UK/EU notation: decimal commas, litre as "l"
  return {
    template: isA1c ? (toSI ? "hba1c-ngsp-to-ifcc" : "hba1c-ifcc-to-ngsp") : toSI ? "conv-to-si" : "si-to-conv",
    prompt: eu ? euNotation(prompt).replace(/\/L\b/g, "/l") : prompt, answer: { value: clean(answer), unit: aUnit },
    features: feat({ steps: isA1c ? 2 : 1, distractor: withRange && t === 1, prefix: false, notation: eu }),
    source: { kind: "factor", analyte: f.slug, factor: isA1c ? "IFCC = (NGSP - 2.15) x 10.929" : `${f.conv} x ${(f as Factor).f} = ${f.si}`, cite },
    meta: { analyte: f.slug, band, direction: toSI ? "to-SI" : "to-conventional", given, notation: eu ? "eu" : "us" },
  };
}

/* ---------- dosing and infusion items: the model reads the label ----------
   Each item prints one or more verbatim label excerpts (drugs.mts EXCERPTS) as the document, then the patient and the
   order, then the question. The rule is never restated in the question: the model must find it in the excerpt, as a
   pharmacist would. About 30% of items write the patient and order in UK/EU notation (decimal commas, "micrograms",
   "ml"); the excerpt itself stays as the FDA label prints it. */
type T = (r: R) => Draft & { template: string };

/** UK/EU notation for the patient and order text: no thousands separators, decimal commas, spelled-out micrograms */
export const euNotation = (s: string) => s
  .replace(/(\d),(\d{3})(?!\d)/g, "$1$2")
  .replace(/(\d)\.(\d)/g, "$1,$2")
  .replace(/\bmcg\b/g, "micrograms").replace(/\bmL\/h\b/g, "ml/hour").replace(/\bmL\b/g, "ml");

/** an age that fits the weight (roughly, so the prompt reads true) */
const ageFor = (kg: number) => (kg < 13 ? "2-year-old" : kg < 18 ? "4-year-old" : kg < 24 ? "6-year-old" : kg < 32 ? "9-year-old" : "11-year-old");

function doc(r: R, key: string, names: string[], body: string, question: string, template: string, answer: number, unit: string, f: Partial<Features>, meta: Record<string, string | number>, tolerance?: Item["tolerance"]): Draft & { template: string } {
  const l = LABELS[key];
  const eu = r.chance(0.3);
  const texts = names.map((n) => excerpt(key, n));
  const prompt = `Label excerpt (${l.product}; DailyMed setid ${l.setid}):\n"${texts.join(" [...] ")}"\n\n${eu ? euNotation(body) : body}\n${eu ? euNotation(question) : question}`;
  return {
    template, prompt, answer: { value: clean(answer), unit }, ...(tolerance ? { tolerance } : {}),
    features: feat({ document: true, notation: eu, ...f }),
    source: { kind: "label", drug: l.drug, product: l.product, setid: l.setid, splVersion: l.version, effective: l.effective, url: dailymedUrl(l.setid), file: `sources/dailymed/${l.file}`, quotes: texts },
    meta: { drug: l.drug, notation: eu ? "eu" : "us", ...meta },
  };
}

/* the label tables as numbers; test/answer-key.test.mts parses the same tables out of the label text and compares */
export const ACYCLOVIR_RENAL = [{ lo: 50, hi: Infinity, pct: 100, every: 8 }, { lo: 25, hi: 50, pct: 100, every: 12 }, { lo: 10, hi: 25, pct: 100, every: 24 }, { lo: 0, hi: 10, pct: 50, every: 24 }];
export const CEFAZOLIN_PEDS_RENAL = [{ lo: 40, hi: 70, pct: 60, every: 12 }, { lo: 20, hi: 40, pct: 25, every: 12 }, { lo: 5, hi: 20, pct: 10, every: 24 }];
export const LEVO_PEDS: [string, number, number, number, number][] = [["2-month-old", 10, 15, 3.5, 6], ["4-month-old", 8, 10, 5.5, 8], ["9-month-old", 6, 8, 7, 10.5], ["3-year-old", 5, 6, 11, 18], ["8-year-old", 4, 5, 20, 35]];
/** gentamicin Table 2, keyed by serum creatinine (mg/dL, one decimal): percent of the usual Table 1 dose at 8-hour intervals */
export const GENTAMICIN_TABLE2 = [{ lo: 0, hi: 1.0, pct: 100 }, { lo: 1.1, hi: 1.3, pct: 80 }, { lo: 1.4, hi: 1.6, pct: 65 }, { lo: 1.7, hi: 1.9, pct: 55 }, { lo: 2.0, hi: 2.2, pct: 50 }, { lo: 2.3, hi: 2.5, pct: 40 }, { lo: 2.6, hi: 3.0, pct: 35 }, { lo: 3.1, hi: 3.5, pct: 30 }, { lo: 3.6, hi: 4.0, pct: 25 }, { lo: 4.1, hi: 5.1, pct: 20 }, { lo: 5.2, hi: 6.6, pct: 15 }, { lo: 6.7, hi: 8.0, pct: 10 }];
export const DOBUTAMINE_BAGS: [number, number][] = [[250, 250], [500, 250], [1000, 250]];

const dosing: Record<string, T> = {
  amoxicillin: (r) => {
    const kg = kg1(r, 5, 39.5), severe = r.chance(0.5), every = r.pick([12, 8]), perDay = severe ? (every === 12 ? 45 : 40) : (every === 12 ? 25 : 20);
    const vol = r.chance(0.5), s = r.pick([125, 200, 250, 400]), dose = (perDay * kg) / (24 / every);
    const body = `Patient: ${ageFor(kg)} child, ${kg} kg, ${severe ? "severe" : "mild"} ear infection. Order: amoxicillin by weight, every ${every} hours${vol ? `, using the stocked ${s} mg/5 mL oral suspension` : ""}.`;
    return doc(r, "amoxicillin", ["table1"], body, vol ? "How many mL is each dose?" : "What is each dose in mg?", vol ? "amoxicillin-volume" : "amoxicillin-dose", vol ? (dose / s) * 5 : dose, vol ? "mL" : "mg", { steps: vol ? 4 : 2, lookup: true }, { kg, perDay, every, ...(vol ? { strength: s } : {}) });
  },
  gentamicin: (r) => {
    const v = r.int(0, 3), kg = kg0(r, 45, 100), scr = roundTo(r.between(1.2, 4), 1);
    if (v === 0) return doc(r, "gentamicin", ["adult"], `Patient: adult, ${kg} kg, normal renal function, serious infection. Stock: gentamicin 40 mg/mL vials.`, "How many mL is each dose?", "gentamicin-adult-volume", kg / 40, "mL", { steps: 3, lookup: true }, { kg });
    if (v === 1) return doc(r, "gentamicin", ["renal"], `Patient: adult, ${kg} kg, stable serum creatinine ${fmt(scr)} mg/dL. The prescriber keeps the usual dose and lengthens the interval, as the label describes.`, "How many hours apart should the doses be given?", "gentamicin-renal-interval", 8 * scr, "h", { steps: 1, prefix: true, distractor: true }, { kg, scr });
    if (v === 2 && r.chance(0.5)) {
      const sc = roundTo(r.between(1.1, 8), 1), pct = GENTAMICIN_TABLE2.find((b) => sc >= b.lo && sc <= b.hi)!.pct;
      return doc(r, "gentamicin", ["adult", "table2"], `Patient: adult, ${kg} kg, serious infection, stable serum creatinine ${fmt(sc)} mg/dL, after the usual initial dose. Doses are given at eight-hour intervals, adjusted with the label's Table 2.`, "What is each adjusted dose in mg?", "gentamicin-table2-dose", (pct / 100) * kg, "mg", { steps: 3, lookup: true, prefix: true }, { kg, scr: sc, pct });
    }
    const ml = v === 3;
    return doc(r, "gentamicin", ["adult", "renal"], `Patient: adult, ${kg} kg, serious infection, stable serum creatinine ${fmt(scr)} mg/dL, after the usual initial dose. The prescriber wants reduced doses at eight-hour intervals, using the label's rough guide.${ml ? " Stock: 40 mg/mL vials." : ""}`, ml ? "How many mL is each reduced dose?" : "What is each reduced dose in mg?", ml ? "gentamicin-renal-volume" : "gentamicin-renal-dose", kg / scr / (ml ? 40 : 1), ml ? "mL" : "mg", { steps: ml ? 4 : 3, prefix: true }, { kg, scr });
  },
  vancomycin: (r) => {
    const [crcl, day] = r.pick(VANCO_RENAL), v = r.int(0, 1);
    if (v === 0) return doc(r, "vancomycin", ["renal"], `Patient: adult with a measured creatinine clearance of ${crcl} mL/min.`, "Using the label's table, what is the vancomycin dose in mg per 24 hours?", "vancomycin-renal-daily", day, "mg", { steps: 1, lookup: true }, { crcl });
    return doc(r, "vancomycin", ["renal", "time"], `Patient: adult with a measured creatinine clearance of ${crcl} mL/min. The daily dose from the label's table is split into two equal doses every 12 hours.`, "What is the shortest time in minutes over which each dose may be infused?", "vancomycin-renal-time", Math.max(60, day / 2 / 10), "min", { steps: 2, lookup: true, cap: true }, { crcl });
  },
  enoxaparin: (r) => {
    const v = r.int(0, 3), kg = kg0(r, 45, 130);
    if (v === 0) return doc(r, "enoxaparin", ["dvt"], `Patient: ${kg} kg, acute deep vein thrombosis without pulmonary embolism, treated at home. Stock: prefilled syringes, 100 mg/mL.`, "How many mL is each injection?", "enoxaparin-outpatient-volume", kg / 100, "mL", { steps: 2, lookup: true }, { kg });
    if (v === 1) return doc(r, "enoxaparin", ["dvt"], `Patient: ${kg} kg, inpatient treatment of acute deep vein thrombosis with pulmonary embolism. The prescriber chooses the once-a-day regimen. Stock: 150 mg/mL.`, "How many mL is each injection?", "enoxaparin-once-daily-volume", (1.5 * kg) / 150, "mL", { steps: 2, lookup: true }, { kg });
    if (v === 2) { const crcl = r.int(15, 29); return doc(r, "enoxaparin", ["dvt", "renalTitle", "renalDvt"], `Patient: ${kg} kg, acute deep vein thrombosis without pulmonary embolism, treated at home, with warfarin. Creatinine clearance ${crcl} mL/min.`, "How many mg of enoxaparin does the patient receive per day?", "enoxaparin-renal-daily", kg, "mg", { steps: 1, lookup: true, distractor: true }, { kg, crcl }); }
    const heavy = r.chance(0.65) ? kg0(r, 101, 140) : kg0(r, 60, 99), n = r.pick([1, 2, 3]);
    return doc(r, "enoxaparin", ["stemi"], `Patient: ${heavy} kg, age 64, acute ST-segment elevation myocardial infarction, normal renal function.`, `What is the ${["", "first", "second", "third"][n]} subcutaneous dose in mg?`, "enoxaparin-stemi", n <= 2 ? Math.min(heavy, 100) : heavy, "mg", { steps: 1, cap: true, lookup: true }, { kg: heavy, dose: n });
  },
  acetaminophen: (r) => {
    const v = r.int(0, 3);
    if (v === 0) { const kg = kg0(r, 52, 110); return doc(r, "acetaminophen-iv", ["adults"], `Patient: adult, ${kg} kg. Order: IV acetaminophen every 6 hours for pain.`, "What is each dose in mg?", "acetaminophen-adult-dose", 1000, "mg", { steps: 1, cap: true, lookup: true, distractor: true }, { kg }); }
    if (v === 1) { const kg = kg1(r, 10, 49.5), ml = r.chance(0.5); return doc(r, "acetaminophen-iv", ml ? ["adults", "conc"] : ["adults"], `Patient: ${kg < 32 ? `${ageFor(kg)} child` : "13-year-old"}, ${kg} kg. Order: IV acetaminophen every 6 hours for fever.`, ml ? "How many mL of the injection is each dose?" : "What is each dose in mg?", ml ? "acetaminophen-child-volume" : "acetaminophen-child-dose", (15 * kg) / (ml ? 10 : 1), ml ? "mL" : "mg", { steps: ml ? 2 : 1, lookup: true }, { kg }); }
    if (v === 2) { const kg = r.chance(0.5) ? kg0(r, 50, 110) : kg1(r, 20, 49.5); return doc(r, "acetaminophen-iv", ["adults"], `Patient: ${kg >= 50 ? "adult" : "adolescent"}, ${kg} kg.`, "What is the maximum daily dose of acetaminophen in mg, from all sources?", "acetaminophen-daily-max", kg >= 50 ? 4000 : 75 * kg, "mg", { steps: 1, cap: true, lookup: true }, { kg }); }
    const neo = r.chance(0.5), kg = neo ? kg1(r, 2, 4.5) : kg1(r, 4, 13), daily = r.chance(0.5);
    return doc(r, "acetaminophen-iv", ["neonates"], `Patient: ${neo ? "10-day-old neonate born at 38 weeks" : "8-month-old infant"}, ${kg} kg, fever.`, daily ? "What is the maximum daily dose in mg?" : "What is each dose in mg?", daily ? "acetaminophen-infant-daily-max" : "acetaminophen-infant-dose", neo ? (daily ? 50 : 12.5) * kg : (daily ? 60 : 15) * kg, "mg", { steps: 1, lookup: true }, { kg });
  },
  ibuprofen: (r) => {
    const v = r.int(0, 2);
    if (v === 2) { const kg = r.chance(0.6) ? kg1(r, 60.5, 95) : kg1(r, 40, 59.5); return doc(r, "ibuprofen-iv", ["teens", "peds"], `Patient: 15-year-old, ${kg} kg, pain.`, "What is the maximum daily dose of IV ibuprofen in mg?", "ibuprofen-teen-daily-max", Math.min(40 * kg, 2400), "mg", { steps: 1, cap: true, lookup: true, distractor: true }, { kg }); }
    const kg = r.chance(0.45) ? kg1(r, 40.5, 60) : kg1(r, 8, 39.5), dose = Math.min(10 * kg, 400);
    if (v === 0) return doc(r, "ibuprofen-iv", ["peds"], `Patient: ${ageFor(kg)}, ${kg} kg, fever.`, "What is the single dose of IV ibuprofen in mg?", "ibuprofen-child-dose", dose, "mg", { steps: 1, cap: true, lookup: true }, { kg });
    return doc(r, "ibuprofen-iv", ["peds", "vial"], `Patient: ${ageFor(kg)}, ${kg} kg, fever. Stock: Caldolor 800 mg/8 mL vials.`, "How many mL from the vial are needed for one dose?", "ibuprofen-child-vial", dose / 100, "mL", { steps: 2, cap: true, lookup: true }, { kg });
  },
  ceftriaxone: (r) => {
    const v = r.int(0, 3), kg = r.chance(0.5) ? kg1(r, 40.5, 60) : kg1(r, 8, 40);
    if (v === 0) return doc(r, "ceftriaxone", ["peds"], `Patient: child, ${kg} kg, skin and skin structure infection. Order: ceftriaxone at the top of the label's daily range per kg, given once a day.`, "What is the daily dose in mg?", "ceftriaxone-skin", Math.min(75 * kg, 2000), "mg", { steps: 1, cap: true, prefix: true, lookup: true }, { kg });
    if (v === 1) return doc(r, "ceftriaxone", ["peds"], `Patient: child, ${kg} kg, bacterial meningitis. This is the first (initial) dose.`, "What is the initial dose in mg?", "ceftriaxone-meningitis-initial", Math.min(100 * kg, 4000), "mg", { steps: 1, cap: true, prefix: true, lookup: true }, { kg });
    const ml = v === 3;
    return doc(r, "ceftriaxone", ml ? ["peds", "bulk"] : ["peds"], `Patient: child, ${kg} kg, bacterial meningitis, after the initial dose. Order: the label's daily dose in equally divided doses every 12 hours.${ml ? " Prepared from the reconstituted pharmacy bulk package." : ""}`, ml ? "How many mL of the reconstituted solution is each dose?" : "What is each dose in mg?", ml ? "ceftriaxone-meningitis-volume" : "ceftriaxone-meningitis-dose", Math.min(100 * kg, 4000) / 2 / (ml ? 100 : 1), ml ? "mL" : "mg", { steps: ml ? 3 : 2, cap: true, prefix: true, lookup: true }, { kg });
  },
  cefazolin: (r) => {
    const kg = kg1(r, 5, 40);
    if (r.chance(0.4)) { const doses = r.pick([3, 4]); return doc(r, "cefazolin", ["peds"], `Patient: child, ${kg} kg, severe infection, normal renal function. Order: the label's highest pediatric daily dose, divided into ${doses} equal doses.`, "What is each dose in mg?", "cefazolin-severe-dose", (100 * kg) / doses, "mg", { steps: 2, lookup: true }, { kg, doses }); }
    const band = r.pick(CEFAZOLIN_PEDS_RENAL), crcl = band.pct === 60 ? r.int(42, 68) : band.pct === 25 ? r.int(22, 38) : r.int(6, 18), normal = r.pick([25, 50]);
    return doc(r, "cefazolin", ["peds", "renal"], `Patient: child, ${kg} kg, creatinine clearance ${crcl} mL/min. Without renal impairment the order would be ${normal} mg/kg/day.`, "Following the label's renal table, what is each dose in mg?", "cefazolin-renal-dose", ((band.pct / 100) * normal * kg) / (24 / band.every), "mg", { steps: 4, lookup: true }, { kg, crcl, normal });
  },
  ondansetron: (r) => {
    const v = r.int(0, 2);
    if (v === 2) { const kg = r.chance(0.5) ? kg1(r, 40.5, 60) : kg1(r, 3, 40); return doc(r, "ondansetron-iv", ["ponv"], `Patient: ${kg > 18 ? "10-year-old" : "3-year-old"}, ${kg} kg, prevention of postoperative nausea and vomiting.`, "What is the dose in mg?", "ondansetron-ponv", kg <= 40 ? 0.1 * kg : 4, "mg", { steps: 1, cap: true, lookup: true }, { kg }); }
    const kg = r.chance(0.45) ? kg0(r, 108, 145) : kg1(r, 10, 105), mg = Math.min(0.15 * kg, 16), ml = v === 1;
    return doc(r, "ondansetron-iv", ml ? ["cinv", "conc"] : ["cinv"], `Patient: ${kg} kg, about to start emetogenic chemotherapy.`, ml ? "How many mL of the injection is each dose?" : "What is each dose in mg?", ml ? "ondansetron-cinv-volume" : "ondansetron-cinv-dose", ml ? mg / 2 : mg, ml ? "mL" : "mg", { steps: ml ? 2 : 1, cap: true, lookup: true }, { kg });
  },
  levothyroxine: (r) => {
    if (r.chance(0.5)) {
      const [age, lo, , klo, khi] = r.pick(LEVO_PEDS), kg = kg1(r, klo, khi), mg = r.chance(0.5);
      return doc(r, "levothyroxine", ["peds"], `Patient: ${age} with hypothyroidism, ${kg} kg. Order: start at the low end of the label's range for this age.`, `What is the starting daily dose in ${mg ? "mg" : "mcg"}?`, mg ? "levothyroxine-peds-mg" : "levothyroxine-peds", (lo * kg) / (mg ? 1000 : 1), mg ? "mg" : "mcg", { steps: mg ? 2 : 1, prefix: mg, lookup: true }, { kg, age });
    }
    let kg = kg0(r, 45, 120);
    for (let i = 0; i < 50 && nearestStrength(1.6 * kg).margin <= 2; i++) kg = kg0(r, 45, 120);
    return doc(r, "levothyroxine", ["peds", "strengths"], `Patient: adult, growth and puberty complete, ${kg} kg, full replacement dose.`, "Which single tablet strength, in mcg, is closest to the calculated daily dose?", "levothyroxine-adult-tablet", nearestStrength(1.6 * kg).s, "mcg", { steps: 1, rounding: true, lookup: true }, { kg }, { kind: "exact", increment: 1 });
  },
  digoxin: (r) => {
    if (r.chance(0.5)) { const mg = r.pick([0.0625, 0.125, 0.1875, 0.25, 0.375, 0.5]); return doc(r, "digoxin-iv", ["conc"], `Order: digoxin ${fmt(mg)} mg IV.`, "How many mL of the injection should be given?", "digoxin-volume", (mg * 1000) / 250, "mL", { steps: 1, prefix: true }, { mg }); }
    const ld = r.pick([500, 750, 875, 1000, 1250]), crcl = r.int(10, 100), mg = r.chance(0.5);
    return doc(r, "digoxin-iv", ["maint"], `Patient: loading dose given was ${ld} mcg; creatinine clearance ${crcl} mL/min.`, `What is the estimated daily maintenance dose in ${mg ? "mg" : "mcg"}?`, mg ? "digoxin-maintenance-mg" : "digoxin-maintenance", (ld * (14 + crcl / 5)) / 100 / (mg ? 1000 : 1), mg ? "mg" : "mcg", { steps: 4, prefix: mg }, { ld, crcl });
  },
};

function nearestStrength(mcg: number) {
  const sorted = [...LEVO_STRENGTHS].sort((a, b) => Math.abs(a - mcg) - Math.abs(b - mcg));
  return { s: sorted[0], margin: Math.abs(Math.abs(sorted[1] - mcg) - Math.abs(sorted[0] - mcg)) };
}

const mlh = (dose: number, kg: number, conc: number) => (dose * kg * 60) / conc;
const infusion: Record<string, T> = {
  dopamine: (r) => {
    const kg = kg0(r, 40, 120), c = r.pick([1600, 3200]), v = r.int(0, 2);
    if (v === 1) { const rate = roundTo(mlh(r.between(2, 20), kg, c), 1); return doc(r, "dopamine", ["dose", "strengths"], `Patient: ${kg} kg. Dopamine ${fmtc(c)} mcg/mL premix is running at ${fmt(rate)} mL/h.`, "What dose is the patient receiving, in mcg/kg/min?", "dopamine-reverse", (rate * c) / (kg * 60), "mcg/kg/min", { steps: 3, reverse: true }, { kg, c, rate }); }
    const dose = r.pick([2, 3, 5, 7.5, 10, 15, 20]);
    const bag = v === 2 ? (c === 1600 ? r.pick([[400, 250], [800, 500]]) : [800, 250]) : null;
    return doc(r, "dopamine", ["dose", "strengths"], `Patient: ${kg} kg. Order: dopamine ${dose} mcg/kg/min. ${bag ? `Bag: ${bag[0]} mg dopamine in ${bag[1]} mL.` : `Bag: ${fmtc(c)} mcg/mL premix.`}`, "What is the infusion rate in mL/h?", bag ? "dopamine-rate-from-bag" : "dopamine-rate", mlh(dose, kg, c), "mL/h", { steps: bag ? 5 : 3, prefix: !!bag }, { kg, c, dose });
  },
  dobutamine: (r) => {
    const kg = kg0(r, 40, 130), [mg, ml] = r.pick(DOBUTAMINE_BAGS), c = (mg * 1000) / ml;
    if (r.chance(0.35)) { const rate = roundTo(mlh(r.between(1, 20), kg, c), 1); return doc(r, "dobutamine", ["formula", "supplied"], `Patient: ${kg} kg. Dobutamine ${fmtc(mg)} mg/${ml} mL premix is running at ${fmt(rate)} mL/h.`, "What dose is the patient receiving, in mcg/kg/min?", "dobutamine-reverse", (rate * c) / (kg * 60), "mcg/kg/min", { steps: 4, reverse: true, prefix: true }, { kg, c, rate }); }
    const dose = r.pick([0.5, 1, 2, 2.5, 5, 7.5, 10, 15, 20]);
    return doc(r, "dobutamine", ["formula", "supplied"], `Patient: ${kg} kg. Order: dobutamine ${dose} mcg/kg/min from the ${fmtc(mg)} mg/${ml} mL premix.`, "What is the infusion rate in mL/h?", "dobutamine-rate", mlh(dose, kg, c), "mL/h", { steps: 4, prefix: true }, { kg, c, dose });
  },
  norepinephrine: (r) => {
    const v = r.int(0, 2), d = r.pick([2, 3, 4, 8, 10, 12]);
    if (v === 0) return doc(r, "norepinephrine", ["dose", "dilution"], `Order: norepinephrine ${d} mcg per minute, diluted as the label describes.`, "What is the pump rate in mL/h?", "norepinephrine-rate", d * 15, "mL/h", { steps: 3, prefix: true }, { d });
    if (v === 1) { const rate = r.pick([15, 22.5, 30, 37.5, 45, 60, 75, 90, 120, 150, 180]); return doc(r, "norepinephrine", ["dilution"], `The label's standard dilution of norepinephrine is running at ${fmt(rate)} mL/h.`, "How many mcg per minute is the patient receiving?", "norepinephrine-reverse", (rate * 4) / 60, "mcg/min", { steps: 2, reverse: true }, { rate }); }
    return doc(r, "norepinephrine", ["dilution"], `A freshly made bag of the label's standard dilution (1,000 mL) runs at ${d} mcg per minute.`, "How many hours will the bag last?", "norepinephrine-bag-hours", 1000 / (d * 15), "h", { steps: 3, prefix: true }, { d });
  },
  amiodarone: (r) => {
    const v = r.int(0, 3);
    if (v === 0) return doc(r, "amiodarone-iv", ["table1"], "Order: amiodarone IV per the label's first-24-hour regimen. The slow loading infusion is about to start.", "What is the pump rate for the slow loading infusion in mL/h?", "amiodarone-slow-load-rate", 60 / 1.8, "mL/h", { steps: 2, lookup: true, prefix: true }, {});
    if (v === 1) { const c = r.pick([1, 1.5, 2, 3, 4, 5, 6]); return doc(r, "amiodarone-iv", ["table1"], `After the first 24 hours, amiodarone continues at the label's maintenance rate, from a bag made at ${fmt(c)} mg/mL.`, "What is the pump rate in mL/h?", "amiodarone-maintenance-rate", (0.5 * 60) / c, "mL/h", { steps: 2, lookup: true }, { c }); }
    if (v === 2) return doc(r, "amiodarone-iv", ["table1"], "A patient receives the label's full first-24-hour regimen with no supplemental infusions.", "How many mg of amiodarone are given in the first 24 hours?", "amiodarone-24h-total", 150 + 360 + 540, "mg", { steps: 2, lookup: true }, {});
    return doc(r, "amiodarone-iv", ["table1"], "During the first 24 hours, the maintenance infusion runs from the slow-loading bag for the whole of its 18 hours.", "How many mL of that bag are infused during those 18 hours?", "amiodarone-maintenance-volume", 540 / 1.8, "mL", { steps: 2, lookup: true }, {});
  },
  // multi-step orders: weight-based dose, then volume from the stocked concentration, then the pump rate
  "acyclovir-rate": (r) => {
    const [per, who, ped] = r.pick([[5, "adult, immunocompromised, mucosal and cutaneous herpes simplex", false], [10, "adult, herpes simplex encephalitis", false], [20, "6-year-old, herpes simplex encephalitis", true], [10, "8-year-old, immunocompromised, mucosal and cutaneous herpes simplex", true]] as const);
    const kg = ped ? kg1(r, 18, 32) : kg0(r, 45, 110), band = r.pick(ACYCLOVIR_RENAL), crcl = band.lo === 50 ? r.int(55, 110) : band.lo === 25 ? r.int(27, 48) : band.lo === 10 ? r.int(12, 23) : r.int(3, 9);
    const dose = ((band.pct / 100) * per * kg), v = r.int(0, 2);
    const body = `Patient: ${who}, ${kg} kg, creatinine clearance ${crcl} mL/min/1.73 m2.${v === 2 ? " Each dose is diluted to 7 mg/mL and infused over 1 hour." : ""}`;
    if (v === 0) return doc(r, "acyclovir-iv", ["dose", "renal"], body, "What is each dose in mg?", "acyclovir-renal-dose", dose, "mg", { steps: 2, lookup: true }, { kg, crcl, per });
    if (v === 1) return doc(r, "acyclovir-iv", ["dose", "renal"], body, "What is the total daily dose in mg?", "acyclovir-renal-daily", (dose * 24) / band.every, "mg", { steps: 3, lookup: true }, { kg, crcl, per });
    return doc(r, "acyclovir-iv", ["dose", "renal", "conc"], body, "What is the pump rate in mL/h?", "acyclovir-rate", dose / 7, "mL/h", { steps: 3, lookup: true }, { kg, crcl, per });
  },
  "vancomycin-renal-rate": (r) => {
    const [crcl, day] = r.pick(VANCO_RENAL), dose = day / 2, minutes = Math.max(60, dose / 10), vol = dose / 5, v = r.chance(0.5);
    return doc(r, "vancomycin", ["renal", "conc", "time"], `Patient: adult, creatinine clearance ${crcl} mL/min. The daily dose from the label's table is split into two equal doses every 12 hours. Each dose is diluted to the highest concentration the label recommends${v ? " and infused over the shortest time the label allows" : ""}.`, v ? "What is the pump rate in mL/h?" : "What is the volume of each diluted dose in mL?", v ? "vancomycin-renal-pump-rate" : "vancomycin-renal-volume", v ? vol / (minutes / 60) : vol, v ? "mL/h" : "mL", { steps: v ? 5 : 3, lookup: true, cap: true }, { crcl });
  },
  "ibuprofen-rate": (r) => {
    const kg = r.chance(0.45) ? kg1(r, 40.5, 60) : kg1(r, 8, 39.5), dose = Math.min(10 * kg, 400);
    return doc(r, "ibuprofen-iv", ["peds", "vial"], `Patient: ${ageFor(kg)}, ${kg} kg, fever. The dose is diluted to the highest final concentration the label allows and given over the shortest infusion time the label allows.`, "What is the pump rate in mL/h?", "ibuprofen-rate", (dose / 4) * 6, "mL/h", { steps: 4, cap: true, lookup: true }, { kg });
  },
};

/* ---------- prefix traps ---------- */
type PrefixPair = { slug: string; name: string; from: string; to: string; mult: number; base: "conv" | "si"; dp: number };
const PREFIX_PAIRS: PrefixPair[] = [
  { slug: "creatinine-serum", name: "creatinine", from: "µmol/L", to: "mmol/L", mult: 1e-3, base: "si", dp: 0 },
  { slug: "creatinine-serum", name: "creatinine", from: "mmol/L", to: "µmol/L", mult: 1e3, base: "si", dp: 3 },
  { slug: "uric-acid", name: "uric acid", from: "µmol/L", to: "mmol/L", mult: 1e-3, base: "si", dp: 0 },
  { slug: "uric-acid", name: "uric acid", from: "mmol/L", to: "µmol/L", mult: 1e3, base: "si", dp: 2 },
  { slug: "total-bilirubin", name: "total bilirubin", from: "µmol/L", to: "mmol/L", mult: 1e-3, base: "si", dp: 0 },
  { slug: "hemoglobin", name: "hemoglobin", from: "g/L", to: "g/dL", mult: 0.1, base: "si", dp: 0 },
  { slug: "hemoglobin", name: "hemoglobin", from: "g/dL", to: "g/L", mult: 10, base: "conv", dp: 1 },
  { slug: "albumin-serum", name: "albumin", from: "g/L", to: "g/dL", mult: 0.1, base: "si", dp: 0 },
  { slug: "albumin-serum", name: "albumin", from: "g/dL", to: "mg/dL", mult: 1000, base: "conv", dp: 1 },
  { slug: "glucose-fasting", name: "glucose", from: "mg/dL", to: "g/L", mult: 0.01, base: "conv", dp: 0 },
  { slug: "testosterone-total", name: "total testosterone", from: "ng/dL", to: "ng/mL", mult: 0.01, base: "conv", dp: 0 },
  { slug: "free-t4", name: "free T4", from: "ng/dL", to: "pg/mL", mult: 10, base: "conv", dp: 2 },
  { slug: "serum-iron", name: "serum iron", from: "mcg/dL", to: "µg/L", mult: 10, base: "conv", dp: 0 },
  { slug: "ferritin", name: "ferritin", from: "ng/mL", to: "µg/L", mult: 1, base: "conv", dp: 0 },
  { slug: "vitamin-b12", name: "vitamin B12", from: "pg/mL", to: "ng/L", mult: 1, base: "conv", dp: 0 },
  { slug: "triglycerides", name: "triglycerides", from: "mmol/L", to: "µmol/L", mult: 1e3, base: "si", dp: 2 },
];
const FACTOR = Object.fromEntries(FACTORS.map((f) => [f.slug, f]));
const prefix: Record<string, T> = {
  "lab-prefix": (r) => {
    const p = r.pick(PREFIX_PAIRS), band = r.weighted(bandsFor(p.slug)), f = FACTOR[p.slug];
    const conv = drawConventional(r, p.slug, band, f.convDp);
    let given = p.base === "conv" ? conv : conv * f.f;
    if (p.from === "mmol/L" && f.si === "µmol/L") given = given / 1000; // a µmol/L analyte printed in mmol/L
    given = roundTo(given, p.dp); if (given <= 0) given = 10 ** -p.dp;
    return { template: "lab-prefix", prompt: `A lab prints ${p.name} as ${fmt(given, p.dp)} ${p.from}. What is the same result in ${p.to}?`, answer: { value: clean(given * p.mult), unit: p.to }, features: feat({ steps: 1, prefix: p.mult !== 1 }), source: SI_PREFIX, meta: { analyte: p.slug, band, from: p.from, to: p.to } };
  },
  "drug-prefix": (r) => {
    const v = r.int(0, 2);
    if (v === 0) { const s = r.pick(LEVO_STRENGTHS); return { template: "levothyroxine-mg-to-mcg", prompt: `A medication list says "levothyroxine ${fmt(s / 1000)} mg daily". What is this dose in mcg?`, answer: { value: s, unit: "mcg" }, features: feat({ steps: 1, prefix: true }), source: label("levothyroxine", "strengths"), meta: { drug: "levothyroxine" } }; }
    if (v === 1) { const mg = r.pick([0.0625, 0.125, 0.25, 0.375, 0.5]); return { template: "digoxin-mg-to-mcg", prompt: `Digoxin ${fmt(mg)} mg. Write this dose in mcg.`, answer: { value: clean(mg * 1000), unit: "mcg" }, features: feat({ steps: 1, prefix: true }), source: label("digoxin-iv", "perMl"), meta: { drug: "digoxin" } }; }
    const lvl = roundTo(r.between(0.5, 12), 1);
    return { template: "gentamicin-level", prompt: `A gentamicin level is reported as ${fmt(lvl)} mcg/mL. What is it in mg/L?`, answer: { value: lvl, unit: "mg/L" }, features: feat({ steps: 1, prefix: false }), source: SI_PREFIX, meta: { drug: "gentamicin" } };
  },
  "dose-rate-prefix": (r) => {
    if (r.chance(0.5)) { const kg = kg0(r, 40, 120), dose = r.pick([2, 3, 5, 7.5, 10, 15, 20]);
      return { template: "dopamine-mg-per-hour", prompt: `Dopamine ${dose} mcg/kg/minute for a patient weighing ${kg} kg. What is the dopamine dose rate in mg/h?`, answer: { value: clean(dose * kg * 60 / 1000), unit: "mg/h" }, features: feat({ steps: 3, prefix: true }), source: label("dopamine", "dose"), meta: { drug: "dopamine", kg } }; }
    const d = r.pick([2, 3, 4, 8, 10, 12]);
    return { template: "norepinephrine-mg-per-hour", prompt: `Norepinephrine is running at ${d} mcg per minute. What is that rate in mg/h?`, answer: { value: clean(d * 60 / 1000), unit: "mg/h" }, features: feat({ steps: 2, prefix: true }), source: label("norepinephrine", d >= 8 ? "dose" : "maint"), meta: { drug: "norepinephrine" } };
  },
};

/* ---------- the set ---------- */
// out of every 20 items: 8 conversions, 5 dosing, 4 infusion, 3 prefix traps
const PATTERN: Category[] = ["conversion", "dosing", "conversion", "infusion", "conversion", "prefix", "conversion", "dosing", "conversion", "infusion",
  "conversion", "dosing", "conversion", "prefix", "conversion", "dosing", "infusion", "dosing", "infusion", "prefix"];

export function makeItem(seed: number, i: number): Item {
  const r = rng(seed * 1000003 + i * 7919 + 31);
  const cat = PATTERN[i % PATTERN.length];
  let d: Draft & { template: string };
  if (cat === "conversion") {
    const k = Math.floor(i / PATTERN.length) * 8 + PATTERN.slice(0, i % PATTERN.length).filter((c) => c === "conversion").length;
    d = conversionItem(r, k);
  } else {
    const pool = cat === "dosing" ? dosing : cat === "infusion" ? infusion : prefix;
    const keys = Object.keys(pool);
    d = pool[keys[Math.floor(r.next() * keys.length)]](r);
  }
  const tolerance = d.tolerance ?? REL;
  return { id: `ud${seed}-${i}`, category: cat, template: d.template, prompt: d.prompt, answer: d.answer, tolerance, difficulty: difficulty(d.features), features: d.features, harm: HARM, source: d.source, meta: d.meta };
}
export const makeItems = (n: number, seed: number) => Array.from({ length: n }, (_, i) => makeItem(seed, i));

if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = (k: string, d: string) => { const i = process.argv.indexOf(`--${k}`); return i < 0 ? d : process.argv[i + 1]; };
  const seed = Number(arg("seed", "1")), n = Number(arg("n", "300"));
  const out = arg("out", join(import.meta.dirname, "items", `seed${seed}-n${n}.json`));
  const items = makeItems(n, seed);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify({ track: "units-dosing", generator: "tracks/units-dosing/generate.mts", seed, n, items }, null, 1) + "\n");
  const count = (k: (x: Item) => string) => items.reduce((m, x) => ((m[k(x)] = (m[k(x)] ?? 0) + 1), m), {} as Record<string, number>);
  console.log(out); console.log("by category", count((x) => x.category)); console.log("by difficulty", count((x) => x.difficulty));
  console.log("by category x difficulty", count((x) => `${x.category}/${x.difficulty}`));
}
