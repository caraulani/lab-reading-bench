/* Synthetic prescriptions and medication lists with a computed answer key (track: prescriptions, 9 Dec 2026).

   Each document starts as a list of true medication lines. Every drug, strength, unit and dose form is a product in
   RxNorm's Current Prescribable Content (data/rxnorm-<date>.json and data/rxnorm-combos-<date>.json); injectable routes
   come from the FDA label. The lines are printed the way they are printed in practice: a printed prescription, a pharmacy
   label, a clinic medication list or an e-prescription, in US, UK or EU style. Hard documents (at least half) plant:
   ISMP error-prone abbreviations and dose designations, ISMP look-alike pairs on the same list, brand-only names,
   combination products, tapers, split tablets, liquid doses given in mg, weekly methotrexate, as-needed medicines with a
   daily maximum, handwritten-style shorthand, and UK/EU notation. Every abbreviation maps to its meaning through a sourced
   list (data/lists-<date>.json for Minnesota and Western Australia entries; the private ISMP folder for ISMP entries).
   Because the document is made from known lines, the right reading of every field is known; nothing is graded by a
   person or a model.

     npx tsx tracks/prescriptions/generate.mts --seed 1 --n 150             writes sets/seed-1/ (the public set)
     npx tsx tracks/prescriptions/generate.mts --seed <private> --n 300 --out <a folder outside the repository>

   The same seed always gives the same documents. Nothing here is real patient data. */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const HERE = import.meta.dirname;
export const RXNORM_FILE = join(HERE, "data", "rxnorm-2026-12-09.json");
export const LISTS_FILE = join(HERE, "data", "lists-2026-12-09.json");
/* The ISMP entries (error-prone abbreviations, dose designations, look-alike pairs) are not in this repository: the ISMP
   licence does not allow the lists to be redistributed. fetch-lists.mts checks them against the ISMP PDFs and writes them to
   ISMP_DIR (a private folder). Without it the generator cannot make new documents; the public set is in sets/seed-1/. */
export const ISMP_DIR = process.env.ISMP_DIR ?? "/Volumes/BIG VAULT/lifefrom-bench/private/ismp";
export const ISMP_FILE = join(ISMP_DIR, "ismp-2026-12-09.json");
export const ISMP_AVAILABLE = existsSync(ISMP_FILE);

/* ---------- the cached sources ---------- */
export type Product = { rxcui: string; tty: "SCD" | "SBD"; name: string; salt: string; strength: number; unitRx: string; unit: string; doseForm: string; form: string; route: string; brand: string | null; volumeMl: number | null };
export type Ingredient = { name: string; rxcui: string; products: Product[]; brands: string[]; salts: string[] };
export type Abbrev = { token: string; field: "frequency" | "route" | "unit" | "drug"; value: string; source: string; ismp: boolean; evidence: string[] };
export type Lasa = { a: string; b: string; ia: string; ib: string; brand: boolean };
export const RX: { fetched: string; ingredients: Ingredient[] } = JSON.parse(readFileSync(RXNORM_FILE, "utf8"));
const PUBLIC_LISTS: { fetched: string; abbreviations: Abbrev[]; nte: { token: string } } = JSON.parse(readFileSync(LISTS_FILE, "utf8"));
const PRIVATE_ISMP: { abbreviations: Abbrev[]; designations: { id: string }[]; lasa: Lasa[] } = ISMP_AVAILABLE ? JSON.parse(readFileSync(ISMP_FILE, "utf8")) : { abbreviations: [], designations: [], lasa: [] };
export const LISTS = { fetched: PUBLIC_LISTS.fetched, nte: PUBLIC_LISTS.nte, abbreviations: [...PUBLIC_LISTS.abbreviations, ...PRIVATE_ISMP.abbreviations], designations: PRIVATE_ISMP.designations, lasa: PRIVATE_ISMP.lasa };
const ING = new Map(RX.ingredients.map((i) => [i.name, i]));
export const COMBOS_FILE = join(HERE, "data", "rxnorm-combos-2026-12-09.json");
export type ComboProduct = { rxcui: string; tty: "SCD" | "SBD"; name: string; ingredients: string[]; salts: string[]; strengths: number[]; unit: string; form: string; route: string; brand: string | null };
export type Combo = { name: string; ingredients: string[]; products: ComboProduct[] };
export const COMBOS: { fetched: string; combinations: Combo[] } = JSON.parse(readFileSync(COMBOS_FILE, "utf8"));

/* ---------- the answer key ---------- */
/* Ten fields per line. strength is an array for a combination product (in RxNorm's ingredient order, the order of the
   names in drug). dose is the amount given each time (2 for "Take 2 tablets"; per nostril or per eye for sprays and drops)
   in dose_unit; max_per_day is a printed maximum per 24 hours, in dose_unit; taper is the first and last daily dose in mg
   of a reducing schedule (duration is then the whole schedule's days). max_per_day and taper are null when not printed. */
export const FIELDS = ["drug", "strength", "unit", "form", "route", "frequency", "duration", "dose", "max_per_day", "taper"] as const;
export type Field = (typeof FIELDS)[number];
export type Tier = "Critical" | "Major" | "Minor";
/* Harm tier of an error in each field, fixed when the line is made (rules in the README). The scorer downgrades a
   strength, dose, maximum or taper error smaller than 2x to Major, and raises a frequency error to Critical when a weekly
   schedule is read as daily or more often (FDA methotrexate label, data/fda-<date>.json). */
export const TIERS: Record<Field, Tier> = { drug: "Critical", strength: "Critical", unit: "Critical", form: "Major", route: "Critical", frequency: "Major", duration: "Major", dose: "Critical", max_per_day: "Critical", taper: "Critical" };
export const DOSE_UNITS = ["tablet", "capsule", "puff", "spray", "drop", "mL", "units", "vial"] as const;
export type Gold = {
  drug: string; strength: number | number[]; unit: string; form: string; route: string; frequency: string; duration: number | null;
  dose: number; dose_unit: string; max_per_day: number | null; taper: { first_mg: number; last_mg: number } | null;
};
export type Line = { gold: Gold; rxcui: string; rxnormName: string; printed: string; printedOrder?: string[]; tags: string[]; tiers: Record<Field, Tier>; tokens: { token: string; field: string; value: string }[] };
export type DocType = "rx" | "label" | "medlist" | "erx";
export type Locale = "US" | "UK" | "EU";
export type Difficulty = "Easy" | "Standard" | "Hard";
export type Doc = { id: string; seed: number; index: number; type: DocType; locale: Locale; text: string; lines: Line[]; difficulty: Difficulty; features: string[] };

/* features that make a line Hard, and those that make it at least Standard (README: Difficulty) */
export const HARD = ["ismp-abbreviation", "ismp-designation", "look-alike", "mcg-for-mg", "decimal-comma", "uk-notation", "handwritten", "combination", "taper", "split-tablet", "liquid-dose-from-mg", "weekly-trap", "prn-max"];
export const STANDARD = ["sig-shorthand", "brand-only", "salt-name", "concentration-per-volume", "many-lines"];
export function difficultyOf(lines: { tags: string[] }[]): { difficulty: Difficulty; features: string[] } {
  const features = [...new Set(lines.flatMap((l) => l.tags.map((t) => t.split(":")[0])))];
  if (lines.length >= 4) features.push("many-lines");
  features.sort();
  if (features.some((f) => HARD.includes(f))) return { difficulty: "Hard", features };
  if (features.some((f) => STANDARD.includes(f))) return { difficulty: "Standard", features };
  return { difficulty: "Easy", features };
}

/* ---------- a seeded generator (the same one as track 1) ---------- */
export function rng(seed: number) {
  let a = seed >>> 0;
  const next = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return {
    next, chance: (p: number) => next() < p,
    int: (lo: number, hi: number) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: <T,>(xs: readonly T[]): T => xs[Math.floor(next() * xs.length)],
    weighted: <T,>(xs: readonly (readonly [T, number])[]): T => { let r = next() * xs.reduce((s, x) => s + x[1], 0); for (const [v, w] of xs) { r -= w; if (r <= 0) return v; } return xs[xs.length - 1][0]; },
  };
}
type R = ReturnType<typeof rng>;

/* ---------- which products and regimens are drawn ---------- */
const ANTIBIOTICS = new Set(["amoxicillin", "azithromycin", "cephalexin", "doxycycline", "nitrofurantoin", "metronidazole"]);
const PRN_DRUGS = new Set(["tramadol", "oxycodone", "ibuprofen", "naproxen", "hydroxyzine", "alprazolam", "lorazepam", "ondansetron", "cyclobenzaprine", "albuterol"]);
// regimens per drug or form: [frequency, weight]. A product whose drug and form have no rule here is never drawn.
function regimens(ing: string, p: Product): (readonly [string, number])[] | null {
  if (p.route === "intravenous") return null;
  if (ing === "methotrexate") return p.form === "tablet" ? [["weekly", 1]] : null;
  if (ing === "insulin glargine") return [["daily", 2], ["qhs", 1]];
  if (ing === "enoxaparin") return [["daily", 1], ["q12h", 1]];
  if (ing === "testosterone") return p.route === "intramuscular" ? [["weekly", 1]] : [["bid", 1]];
  if (p.route === "subcutaneous" || p.route === "intramuscular") return null; // medroxyprogesterone, risperidone depot
  if (p.form === "inhaler" || p.form === "inhalation solution") return ing === "albuterol" ? [["q4h prn", 2], ["q6h prn", 2], ["qid", 1]] : [["bid", 2], ["daily", 1]];
  if (p.form === "nasal spray") return [["daily", 2], ["bid", 1]];
  if (p.form === "eye drops") return ing === "latanoprost" ? [["qhs", 1]] : [["daily", 1], ["bid", 2], ["qid", 1]];
  if (PRN_DRUGS.has(ing)) return [["q4h prn", 1], ["q6h prn", 2], ["q8h prn", 1], ["prn", 1], ["tid", 1], ["bid", 1]];
  if (ANTIBIOTICS.has(ing)) return [["bid", 2], ["tid", 1], ["qid", 1], ["daily", 1], ["q12h", 1], ["q8h", 1]];
  return [["daily", 6], ["bid", 3], ["qhs", 2], ["tid", 1], ["qid", 0.3], ["qod", 0.3], ["tiw", 0.2], ["biw", 0.2], ["as directed", 0.2]];
}
function durationFor(ing: string, freq: string, r: R): number | null {
  if (ANTIBIOTICS.has(ing)) return r.pick([5, 7, 10, 14]);
  if (ing === "prednisone" || ing === "prednisolone") return r.chance(0.6) ? r.pick([5, 7, 10]) : null;
  if (freq.endsWith("prn")) return r.chance(0.35) ? r.pick([3, 5, 7]) : null;
  return r.chance(0.08) ? r.pick([14, 30]) : null;
}
// one product per distinct (form, strength, unit, route) of an ingredient, clinical drugs only
function productsOf(ing: Ingredient): Product[] {
  const seen = new Set<string>(), out: Product[] = [];
  for (const p of ing.products) {
    if (p.tty !== "SCD") continue;
    const k = `${p.form}|${p.strength}|${p.unit}|${p.route}|${p.volumeMl ?? ""}`;
    if (seen.has(k) || !regimens(ing.name, p)) continue;
    seen.add(k); out.push(p);
  }
  return out;
}

/* ---------- printing ---------- */
const abbr = (field: string, value: string) => LISTS.abbreviations.filter((a) => a.field === field && a.value === value);
const fmtNum = (v: number) => String(Number(v.toPrecision(12)));

type Mode = "plain" | "standard" | "hard"; // how hard the document is drawn to be; the recorded difficulty is computed from what was printed
type Ctx = { r: R; locale: Locale; mode: Mode; tags: string[]; tokens: Line["tokens"] };
// record a printed token: ISMP error-prone, UK and Australian notation (Western Australia list, nocte), or standard shorthand
const isUk = (a: Abbrev) => a.source === "WA" || a.token === "nocte";
function useToken(c: Ctx, a: Abbrev): string {
  c.tags.push(a.ismp ? `ismp-abbreviation:${a.token}` : isUk(a) ? `uk-notation:${a.token}` : `sig-shorthand:${a.token}`);
  c.tokens.push({ token: a.token, field: a.field, value: a.value });
  return a.token;
}

function numText(v: number, c: Ctx, allowDesignation: boolean): string {
  let s = fmtNum(v);
  if (allowDesignation && c.mode === "hard") {
    if (Number.isInteger(v) && c.r.chance(0.25)) { s = `${s}.0`; c.tags.push("ismp-designation:trailing-zero"); }
    else if (v < 1 && c.r.chance(0.35)) { s = s.replace(/^0\./, "."); c.tags.push("ismp-designation:no-leading-zero"); }
  }
  if (c.locale === "EU" && s.includes(".")) { s = s.replace(".", ","); c.tags.push("decimal-comma"); }
  return s;
}
function unitText(unit: string, c: Ctx): string {
  const pick = (tokens: string[]) => { const t = c.r.pick(tokens); return useToken(c, LISTS.abbreviations.find((a) => a.field === "unit" && a.token === t)!); };
  if (unit === "mcg") {
    if (c.mode === "hard" && c.r.chance(0.3)) return pick(["µg"]);
    if (c.locale !== "US" && c.r.chance(c.mode === "plain" ? 0 : 0.7)) return pick(["microgram", "micrograms", "microg"]);
    return "mcg";
  }
  if (unit === "units") return c.mode === "hard" && c.r.chance(0.5) ? pick(["U", "u", "IU"]) : "units";
  if (unit === "mL") return c.mode === "hard" && c.r.chance(0.3) ? pick(["ml", "cc"]) : "mL";
  return unit;
}
/* the strength as printed. Returns the text; the gold stays the RxNorm strength and unit. */
function strengthText(p: Product, c: Ctx): string {
  const r = c.r;
  let value = p.strength, per = "";
  const [mass, perPart] = p.unit.includes("/") ? [p.unit.split("/")[0], p.unit.split("/")[1]] : [p.unit, ""];
  let m = mass;
  // an mg strength below 1 printed in micrograms (normal for levothyroxine, digoxin and inhalers; a trap for the reader)
  if (m === "mg" && value < 1 && Number.isInteger(Math.round(value * 1000 * 1e6) / 1e6) && (perPart === "actuation" || c.mode === "hard" || r.chance(0.3))) {
    value = Math.round(value * 1000 * 1e6) / 1e6; m = "mcg"; c.tags.push("mcg-for-mg");
  }
  if (perPart === "mL") {
    // a liquid per 5 mL, a syringe or pen per its volume
    if (p.form === "oral suspension" || p.form === "oral solution") {
      if (c.mode !== "plain" && r.chance(0.6) && Number.isInteger(value * 5)) { per = `/${numText(5, c, false)} ${unitText("mL", c)}`; value = value * 5; c.tags.push("concentration-per-volume"); }
    } else if (p.volumeMl && c.mode !== "plain" && r.chance(0.6)) {
      per = `/${numText(p.volumeMl, c, false)} ${unitText("mL", c)}`; value = Math.round(value * p.volumeMl * 1e6) / 1e6; c.tags.push("concentration-per-volume");
    }
    if (!per) per = `/${unitText("mL", c)}`;
  } else if (perPart === "actuation") per = r.pick(["/actuation", "/puff", " per actuation", "/spray"].filter((x) => (p.form === "nasal spray" ? x !== "/puff" : x !== "/spray")));
  const num = numText(value, c, true);
  let u = unitText(m, c);
  if (c.mode === "hard" && !per && r.chance(0.2) && /^[a-z]/i.test(u)) { c.tags.push("ismp-designation:period-after-unit"); u = `${u}.`; }
  const runTogether = c.mode === "hard" && r.chance(0.2);
  if (runTogether) c.tags.push("ismp-designation:dose-unit-run-together");
  return `${num}${runTogether ? "" : " "}${u}${per}`;
}
const FORM_TEXT: Record<string, string[]> = {
  tablet: ["tablet", "tab", "tablets", "Tablet"], "extended-release tablet": ["extended-release tablet", "ER tablet", "tab ER"],
  "delayed-release tablet": ["delayed-release tablet", "DR tablet"], "chewable tablet": ["chewable tablet"],
  "orally disintegrating tablet": ["orally disintegrating tablet", "ODT"], capsule: ["capsule", "cap", "capsules"],
  "extended-release capsule": ["extended-release capsule", "ER capsule"], "delayed-release capsule": ["delayed-release capsule", "DR capsule"],
  "oral solution": ["oral solution"], "oral suspension": ["oral suspension", "suspension"], "sublingual tablet": ["sublingual tablet"],
  inhaler: ["inhaler", "metered-dose inhaler"], "inhalation solution": ["inhalation solution", "nebulizer solution"], "nasal spray": ["nasal spray"],
  "eye drops": ["eye drops", "ophthalmic solution"], injection: ["injection", "solution for injection"],
  "prefilled syringe": ["prefilled syringe", "pre-filled syringe"], "pen injector": ["pen injector", "prefilled pen"],
};
const formText = (form: string, doseForm: string, c: Ctx) => {
  if (form === "inhaler" && doseForm === "Dry Powder Inhaler") return "dry powder inhaler";
  if (form === "inhalation solution" && c.locale !== "US") return c.r.pick(["inhalation solution", "nebuliser solution"]);
  return c.mode === "plain" ? FORM_TEXT[form][0] : c.r.pick(FORM_TEXT[form]);
};
const ISMP_DRUG = new Map(LISTS.abbreviations.filter((a) => a.field === "drug").map((a) => [a.value, a]));

function nameText(ing: Ingredient, p: Product, c: Ctx, lasa: { name: string; brand: boolean } | null, strength: string): string {
  const r = c.r;
  let name: string;
  const brands = ing.products.filter((b) => b.tty === "SBD" && b.brand && b.form === p.form && b.strength === p.strength && b.unit === p.unit).map((b) => b.brand!);
  if (lasa) {
    if (lasa.brand) { name = lasa.name; c.tags.push("brand-only"); }
    else name = r.chance(c.mode === "hard" ? 0.7 : 0.5) ? lasa.name : ing.name; // ISMP tall man letters, or plain
  } else if (c.mode === "hard" && ISMP_DRUG.has(ing.name) && r.chance(0.6)) {
    name = useToken(c, ISMP_DRUG.get(ing.name)!);
  } else if (c.mode !== "plain" && brands.length && r.chance(c.mode === "hard" ? 0.45 : 0.3)) {
    const b = r.pick(brands);
    if (r.chance(c.mode === "hard" ? 0.8 : 0.5)) { name = b; c.tags.push("brand-only"); } else name = `${ing.name} (${b})`;
  } else if (c.mode !== "plain" && p.salt !== ing.name && r.chance(0.4)) { name = p.salt; c.tags.push("salt-name"); }
  else name = ing.name;
  if (c.mode === "hard" && /l$/i.test(name) && r.chance(0.5) && /^\d/.test(strength)) {
    c.tags.push("ismp-designation:name-dose-run-together");
    return `${name}${strength}`;
  }
  return `${name} ${strength}`;
}

/* frequency, route and duration as printed */
const PLAIN_FREQ: Record<string, Record<Locale, string[]>> = {
  daily: { US: ["once daily", "once a day", "every morning", "daily"], UK: ["once daily", "once a day", "each morning"], EU: ["once daily", "1x daily"] },
  bid: { US: ["twice daily", "twice a day"], UK: ["twice a day", "twice daily"], EU: ["twice daily", "2x daily"] },
  tid: { US: ["three times daily", "three times a day"], UK: ["three times a day"], EU: ["three times daily", "3x daily"] },
  qid: { US: ["four times daily", "four times a day"], UK: ["four times a day"], EU: ["four times daily", "4x daily"] },
  qhs: { US: ["at bedtime", "nightly at bedtime"], UK: ["at night", "at bedtime"], EU: ["at bedtime", "in the evening at bedtime"] },
  qod: { US: ["every other day"], UK: ["on alternate days", "every other day"], EU: ["every other day"] },
  weekly: { US: ["once weekly", "once a week", "once a week on Mondays", "every Monday"], UK: ["once a week", "once weekly on Fridays", "every Friday"], EU: ["once weekly", "1x weekly", "once a week on Sundays"] },
  biw: { US: ["twice weekly", "2 times a week"], UK: ["twice a week"], EU: ["twice weekly"] },
  tiw: { US: ["three times weekly", "3 times a week"], UK: ["three times a week"], EU: ["three times weekly"] },
  q4h: { US: ["every 4 hours"], UK: ["every 4 hours"], EU: ["every 4 hours"] },
  q6h: { US: ["every 6 hours"], UK: ["every 6 hours"], EU: ["every 6 hours"] },
  q8h: { US: ["every 8 hours"], UK: ["every 8 hours"], EU: ["every 8 hours"] },
  q12h: { US: ["every 12 hours"], UK: ["every 12 hours"], EU: ["every 12 hours"] },
  "as directed": { US: ["as directed"], UK: ["as directed"], EU: ["as directed"] },
};
// the shorthand each locale uses (ISMP tokens only in hard documents)
const LOCALE_SHORT: Record<Locale, string[]> = {
  US: ["QD", "qd", "q.d.", "q1d", "q6PM", "QOD", "qod", "q.o.d.", "Qhs", "Qn", "TIW", "tiw", "BIW", "biw", "UD", "bid", "BID", "b.i.d.", "tid", "TID", "t.i.d.", "qid", "QID", "q.i.d.", "qhs", "QHS", "q.h.s.", "hs", "h.s.", "QWK", "q.a.m.", "q4h", "q6h", "q8h", "q12h", "q.6h", "q.4h", "q.8h", "q.12h", "prn", "PRN", "p.r.n."],
  UK: ["OD", "o.d.", "BD", "b.d.", "TDS", "t.d.s.", "QDS", "q.d.s.", "nocte", "mane", "4 hrly", "6 hrly", "8 hrly", "4 hourly", "6 hourly", "8 hourly", "q4h", "q6h", "q8h", "q12h", "prn", "PRN", "p.r.n."],
  EU: ["OD", "o.d.", "bid", "b.i.d.", "tid", "t.i.d.", "qid", "q.i.d.", "nocte", "mane", "q4h", "q6h", "q8h", "q12h", "prn", "p.r.n."],
};
function freqToken(value: string, c: Ctx): string | null {
  const opts = abbr("frequency", value).filter((a) => LOCALE_SHORT[c.locale].includes(a.token) && (c.mode === "hard" || !a.ismp));
  if (!opts.length) return null;
  const pref = c.mode === "hard" ? opts.filter((a) => a.ismp || isUk(a)) : opts;
  return useToken(c, c.r.pick(pref.length && c.r.chance(0.75) ? pref : opts));
}
function freqText(freq: string, c: Ctx, forceShort = false): string {
  const [base, prn] = freq === "prn" ? ["", true] : [freq.replace(/ prn$/, ""), freq.endsWith(" prn")];
  const short = forceShort || (c.mode !== "plain" && c.r.chance(c.mode === "hard" ? 0.8 : 0.6));
  let s = "";
  if (base) s = (short && freqToken(base, c)) || c.r.pick(PLAIN_FREQ[base][c.locale]);
  if (prn) {
    const pt = short ? freqToken("prn", c) : null;
    s = `${s}${s ? " " : ""}${pt ?? "as needed"}`;
  }
  return s;
}
function routeText(route: string, c: Ctx): string {
  const r = c.r;
  const short = c.mode !== "plain" && r.chance(c.mode === "hard" ? 0.7 : 0.5);
  const tok = (ismpOk: boolean) => {
    const opts = abbr("route", route).filter((a) => ismpOk || !a.ismp).filter((a) => route !== "ophthalmic" || ["OU", "OD", "OS"].includes(a.token));
    if (!opts.length) return null;
    const pref = c.mode === "hard" ? opts.filter((a) => a.ismp || isUk(a)) : [];
    return useToken(c, r.pick(pref.length && r.chance(0.6) ? pref : opts));
  };
  switch (route) {
    case "oral": return short ? tok(c.mode === "hard") ?? "by mouth" : r.pick(["by mouth", "orally", c.locale === "US" ? "by mouth" : ""]);
    case "subcutaneous": return short ? tok(c.mode === "hard") ?? "subcutaneously" : r.pick(["subcutaneously", "under the skin"]);
    case "intramuscular": return short ? tok(false) ?? "intramuscularly" : r.pick(["intramuscularly", "into the muscle"]);
    case "nasal": return short && c.mode === "hard" ? tok(true) ?? "in each nostril" : "in each nostril";
    case "ophthalmic": return short && c.mode === "hard" ? tok(true) ?? "in both eyes" : r.pick(["in both eyes", "in the affected eye", "in the right eye", "in the left eye"]);
    case "sublingual": return short ? tok(c.mode === "hard") ?? "under the tongue" : "under the tongue";
    case "inhalation": return r.pick(["by inhalation", ""]);
    default: return route;
  }
}
const N_WORD = ["zero", "one", "two", "three", "four", "five"];
const plural = (w: string, n: number) => (w === "mL" || w === "units" ? w : n === 1 ? w : `${w}s`);
type DoseOut = { verb: string; dose: string; amount: number; unit: string };
/* the dose per administration. Hard documents split tablets (ISMP lists "1/2 tablet" as error-prone) and give liquid doses
   in mg, which the reader must turn into mL from the printed concentration. */
function doseText(p: Product, c: Ctx, strengthPlain: string): DoseOut {
  const r = c.r, n = r.weighted([[1, 6], [2, 1]] as const);
  const uk = c.locale === "UK";
  const count = (w: string) => (uk && r.chance(0.5) ? `${N_WORD[n].toUpperCase()} ${plural(w, n)}` : `${n} ${plural(w, n)}`);
  const D = (verb: string, unit: string): DoseOut => ({ verb, dose: count(unit), amount: n, unit });
  switch (p.form) {
    case "inhaler": return D("Inhale", "puff");
    case "inhalation solution": return { verb: "Inhale", dose: `the contents of 1 vial via nebulizer`, amount: 1, unit: "vial" };
    case "nasal spray": return D("Use", "spray");
    case "eye drops": return D("Instill", "drop");
    case "injection": case "prefilled syringe": case "pen injector": {
      if (p.unit === "units/mL") { const u = r.pick([10, 12, 15, 20, 24, 30]); return { verb: "Inject", dose: `${u} ${unitText("units", c)}`, amount: u, unit: "units" }; }
      const v = p.volumeMl ?? 1;
      return { verb: "Inject", dose: `${numText(v, c, false)} ${unitText("mL", c)}`, amount: v, unit: "mL" };
    }
    case "oral solution": case "oral suspension": {
      const v = r.pick([2.5, 5, 7.5, 10]);
      if (c.mode === "hard" && p.unit === "mg/mL" && r.chance(0.8)) {
        c.tags.push("liquid-dose-from-mg");
        return { verb: "Take", dose: `${numText(Math.round(v * p.strength * 1e6) / 1e6, c, false)} mg`, amount: v, unit: "mL" };
      }
      return { verb: "Take", dose: `${numText(v, c, false)} mL`, amount: v, unit: "mL" };
    }
    case "sublingual tablet": return D("Dissolve", "tablet");
    case "tablet":
      if (c.mode === "hard" && r.chance(0.18)) {
        c.tags.push("split-tablet");
        const how = r.pick(["fraction", "half", "half-of"]);
        if (how === "fraction") c.tags.push("ismp-designation:fraction-dose");
        return { verb: "Take", dose: how === "fraction" ? "1/2 tablet" : how === "half" ? "half a tablet" : `half of a ${strengthPlain} tablet`, amount: 0.5, unit: "tablet" };
      }
      return D("Take", "tablet");
    default: return D("Take", p.form.includes("capsule") ? "capsule" : "tablet");
  }
}
function durText(d: number | null, c: Ctx): string {
  if (d === null) return "";
  if (d % 7 === 0 && c.r.chance(0.4)) { const w = d / 7; return ` for ${w === 1 ? "1 week" : `${w} weeks`}`; }
  return c.r.pick([` for ${d} days`, ` x ${d} days`, ` for ${d} days`]);
}
/* a printed maximum per 24 hours for an as-needed medicine: the most doses the interval allows, times the dose */
const PER_DAY: Record<string, number> = { q4h: 6, q6h: 4, q8h: 3 };
function maxText(freq: string, dose: DoseOut, c: Ctx): { text: string; max: number } | null {
  if (!freq.endsWith("prn") || dose.unit === "vial") return null;
  if (!c.r.chance(c.mode === "hard" ? 0.65 : c.mode === "standard" ? 0.2 : 0)) return null;
  const doses = PER_DAY[freq.replace(/ prn$/, "")] ?? c.r.pick([3, 4]);
  const max = Math.round(doses * dose.amount * 1e6) / 1e6;
  c.tags.push("prn-max");
  const w = plural(dose.unit, max), num = numText(max, c, false);
  const nte = LISTS.nte as { token: string } | undefined;
  const style = c.r.pick(["max", "not-more", "nte"]);
  if (style === "nte" && nte) { c.tags.push(`sig-shorthand:${nte.token}`); return { text: `, ${nte.token} ${num} ${w}/24 h`, max }; }
  return { text: style === "max" ? `, max ${num} ${w} per day` : `; not more than ${num} ${w} in 24 hours`, max };
}

/* ---------- one medication line ---------- */
type Parts = { name: string; form: string; sig: string; dose: string };
type Made = { line: Line; parts: Parts };
const blankTiers = () => ({ ...TIERS });
function finish(c: Ctx, gold: Gold, rxcui: string, rxnormName: string, parts: Parts, printedOrder?: string[]): Made {
  return { line: { gold, rxcui, rxnormName, printed: "", ...(printedOrder ? { printedOrder } : {}), tags: [...new Set(c.tags)], tiers: blankTiers(), tokens: c.tokens }, parts };
}
function makeLine(ing: Ingredient, c0: Omit<Ctx, "tags" | "tokens">, lasa: { name: string; brand: boolean } | null): Made {
  const c: Ctx = { ...c0, tags: lasa ? ["look-alike"] : [], tokens: [] };
  const r = c.r;
  if (ing.name === "methotrexate") c.tags.push("weekly-trap");
  let prods = productsOf(ing);
  const branded = lasa?.brand ? prods.filter((p) => ing.products.some((b) => b.tty === "SBD" && b.brand?.toLowerCase() === lasa.name.toLowerCase() && b.form === p.form && b.strength === p.strength && b.unit === p.unit)) : [];
  if (lasa?.brand) { if (branded.length) prods = branded; else lasa = { ...lasa, brand: false, name: ing.name }; }
  // draw the form first (so one drug's many liquids do not crowd out its tablets), then the strength
  const forms = [...new Set(prods.map((p) => p.form))];
  const oral = forms.filter((f) => f === "tablet" || f === "capsule");
  const liquid = (f: string) => f === "oral solution" || f === "oral suspension";
  const form = c.mode === "plain" && oral.length ? r.pick(oral) : r.weighted(forms.map((f) => [f, f === "tablet" || f === "capsule" ? 4 : c.mode === "hard" && liquid(f) ? 2 : 1] as const));
  const p = r.pick(prods.filter((x) => x.form === form));
  const freq = r.weighted(regimens(ing.name, p)!);
  const duration = durationFor(ing.name, freq, r);
  const strengthPlain = `${fmtNum(p.strength)} ${p.unit}`;
  const strength = strengthText(p, c);
  const name = nameText(ing, p, c, lasa ? { ...lasa, name: lasa.brand ? lasa.name.charAt(0) + lasa.name.slice(1).toLowerCase() : lasa.name } : null, strength);
  const formT = formText(p.form, p.doseForm, c);
  const dose = doseText(p, c, strengthPlain);
  let sig: string;
  // handwritten-style shorthand: "1po bid x7 days", "ii tabs po tid" (oral tablets and capsules, hard documents)
  if (c.mode === "hard" && p.route === "oral" && /tablet|capsule/.test(p.form) && Number.isInteger(dose.amount) && r.chance(0.3)) {
    c.tags.push("handwritten");
    const word = p.form.includes("capsule") ? "cap" : "tab", words = dose.amount === 1 ? word : `${word}s`;
    const po = useToken(c, LISTS.abbreviations.find((a) => a.field === "route" && a.token === "po")!);
    let head: string;
    if (dose.amount <= 3 && r.chance(0.3)) {
      // a Roman numeral dose (ISMP: use only Arabic numerals), always with its unit word
      head = `${["i", "ii", "iii"][dose.amount - 1]} ${words} ${po}`; c.tags.push("ismp-designation:roman-numerals");
    } else head = r.pick([`${dose.amount}${po}`, `${dose.amount}${word} ${po}`, `${dose.amount} ${words} ${po}`]);
    const dur = duration === null ? "" : r.pick([` x${duration}days`, ` x ${duration} days`, ` x${duration} days`]);
    sig = `${head} ${freqText(freq, c, true)}${dur}`;
  } else {
    const route = routeText(p.route, c);
    sig = [dose.verb, dose.dose, route, freqText(freq, c)].filter(Boolean).join(" ") + durText(duration, c);
  }
  const mx = maxText(freq, dose, c);
  if (mx) sig += mx.text;
  const gold: Gold = { drug: ing.name, strength: p.strength, unit: p.unit, form: p.form, route: p.route, frequency: freq, duration, dose: dose.amount, dose_unit: dose.unit, max_per_day: mx?.max ?? null, taper: null };
  return finish(c, gold, p.rxcui, p.name, { name, form: formT, sig, dose: dose.dose });
}

/* a reducing schedule: prednisone or prednisolone 5 mg tablets, from a starting daily dose down by a fixed step every few
   days to the step itself, which is the last dose. Total days = (start / step) x interval. */
function makeTaperLine(ing: Ingredient, c0: Omit<Ctx, "tags" | "tokens">): Made {
  const c: Ctx = { ...c0, tags: ["taper"], tokens: [] };
  const r = c.r;
  const p = productsOf(ing).find((x) => x.form === "tablet" && x.strength === 5 && x.unit === "mg")!;
  const start = r.pick([20, 30, 40, 50, 60]);
  const step = start % 10 === 0 && r.chance(0.4) ? 10 : 5;
  const interval = r.int(2, 7);
  const total = (start / step) * interval;
  const tabs = (mg: number) => `${fmtNum(mg / 5)} ${plural("tablet", mg / 5)}`;
  const style = r.int(0, 2);
  const mane = style < 2 && c.locale !== "US" && c.mode === "hard" && r.chance(0.5) ? useToken(c, LISTS.abbreviations.find((a) => a.token === "mane")!) : "once daily";
  const sig = [
    `Take ${start} mg (${tabs(start)}) ${mane} for ${interval} days, then reduce by ${step} mg every ${interval} days down to ${step} mg daily for the final ${interval} days, then stop`,
    `${start} mg ${mane} for ${interval} days, then reduce the dose by ${step} mg every ${interval} days; the last dose is ${step} mg daily for ${interval} days, then stop`,
    `Take ${tabs(start)} daily x ${interval} days, then decrease by ${tabs(step)} every ${interval} days to ${tabs(step)} daily for ${interval} days, then stop`,
  ][style];
  const name = c.mode === "hard" && r.chance(0.5) && LISTS.lasa.some((x) => x.ia === ing.name || x.ib === ing.name) ? LISTS.lasa.find((x) => x.ia === ing.name)?.a ?? LISTS.lasa.find((x) => x.ib === ing.name)!.b : ing.name;
  const gold: Gold = { drug: ing.name, strength: 5, unit: "mg", form: "tablet", route: "oral", frequency: "daily", duration: total, dose: start / 5, dose_unit: "tablet", max_per_day: null, taper: { first_mg: start, last_mg: step } };
  return finish(c, gold, p.rxcui, p.name, { name: `${name} ${numText(5, c, true)} mg`, form: formText("tablet", p.doseForm, c), sig, dose: `${start} mg` });
}

/* a two-ingredient combination product, with both strengths printed (in either order), or its brand alone */
function comboProducts(cb: Combo): ComboProduct[] {
  const seen = new Set<string>();
  return cb.products.filter((p) => p.tty === "SCD" && !seen.has(`${p.form}|${p.strengths}`) && seen.add(`${p.form}|${p.strengths}`));
}
function makeComboLine(cb: Combo, c0: Omit<Ctx, "tags" | "tokens">): Made {
  const c: Ctx = { ...c0, tags: ["combination"], tokens: [] };
  const r = c.r;
  const p = r.pick(comboProducts(cb));
  const brands = cb.products.filter((b) => b.tty === "SBD" && b.brand && b.form === p.form && String(b.strengths) === String(p.strengths)).map((b) => b.brand!);
  const order = r.chance(0.5) ? [0, 1] : [1, 0];
  const nums = order.map((i) => numText(p.strengths[i], c, false));
  const brandOnly = brands.length > 0 && c.mode !== "plain" && r.chance(c.mode === "hard" ? 0.45 : 0.3);
  const names = brandOnly ? [] : order.map((i) => {
    const ing = p.ingredients[i];
    if (c.mode === "hard" && ISMP_DRUG.has(ing) && r.chance(0.5)) return useToken(c, ISMP_DRUG.get(ing)!);
    return ing;
  });
  let label: string;
  if (brandOnly) {
    c.tags.push("brand-only");
    label = `${r.pick(brands)} ${nums.join(r.pick(["/", "-"]))} mg`;
  } else label = r.pick([`${names.join("/")} ${nums.join("/")} mg`, `${names[0]} ${nums[0]} mg / ${names[1]} ${nums[1]} mg`, `${names.join("-")} ${nums.join("-")} mg`]);
  const isOpioid = cb.ingredients.includes("hydrocodone"), isAbx = cb.ingredients.includes("clavulanate");
  const freq = isOpioid ? r.pick(["q4h prn", "q6h prn"]) : isAbx ? r.pick(["bid", "tid"]) : r.weighted([["daily", 3], ["bid", 1]] as const);
  const duration = isAbx ? r.pick([5, 7, 10]) : isOpioid && r.chance(0.4) ? r.pick([3, 5]) : null;
  const dose = doseText({ form: p.form } as Product, c, "");
  const route = routeText("oral", c);
  let sig = [dose.verb, dose.dose, route, freqText(freq, c)].filter(Boolean).join(" ") + durText(duration, c);
  const mx = maxText(freq, dose, c);
  if (mx) sig += mx.text;
  const gold: Gold = { drug: cb.name, strength: p.strengths, unit: "mg", form: p.form, route: "oral", frequency: freq, duration, dose: dose.amount, dose_unit: dose.unit, max_per_day: mx?.max ?? null, taper: null };
  return finish(c, gold, p.rxcui, p.name, { name: label, form: formText(p.form, "", c), sig, dose: dose.dose }, order.map((i) => p.ingredients[i]));
}

/* ---------- people, places and numbers that are not medications ---------- */
const FIRST = ["Maria", "James", "Aisha", "Tomasz", "Elena", "David", "Grace", "Samuel", "Lucia", "Omar", "Hannah", "Victor", "Priya", "Liam", "Ana", "Noah"];
const LAST = ["Alvarez", "Brennan", "Chen", "Dobrescu", "Evans", "Fischer", "Garcia", "Haddad", "Ivanova", "Jensen", "Kowalski", "Lindqvist", "Moreau", "Novak", "Okafor", "Patel"];
const CLINIC = ["Riverside Family Medicine", "Northgate Medical Practice", "Lakeview Internal Medicine", "Hillcrest Health Centre", "Oakfield Primary Care", "Westbrook Clinic"];
const PHARM = ["Main Street Pharmacy", "Corner Chemist", "Parkside Pharmacy", "Central Apotheke", "Harbor Drug", "Elm Road Pharmacy"];
const person = (r: R) => `${r.pick(FIRST)} ${r.pick(LAST)}`;
const digits = (r: R, n: number) => Array.from({ length: n }, (_, i) => (i === 0 ? r.int(1, 9) : r.int(0, 9))).join("");
function date(r: R, locale: Locale, year = 2026): string {
  const m = r.int(1, 12), d = r.int(1, 28), p = (x: number) => String(x).padStart(2, "0");
  return locale === "US" ? `${p(m)}/${p(d)}/${year}` : locale === "UK" ? `${p(d)}/${p(m)}/${year}` : `${p(d)}.${p(m)}.${year}`;
}
const dob = (r: R, locale: Locale) => date(r, locale, r.int(1940, 2004));
function quantity(m: Made, r: R): string {
  const f = m.line.gold.form;
  if (f.includes("tablet") || f.includes("capsule")) return String(r.pick([14, 28, 30, 56, 60, 90]));
  if (f === "inhaler") return "1 inhaler";
  if (f === "eye drops") return "5 mL";
  if (f === "nasal spray") return "1 bottle";
  if (f === "oral solution" || f === "oral suspension") return `${r.pick([100, 150, 200])} mL`;
  return `${r.pick([1, 2, 5, 10])} ${f === "pen injector" ? "pens" : f === "prefilled syringe" ? "syringes" : "vials"}`;
}

/* ---------- documents ---------- */
function printRx(ms: Made[], locale: Locale, r: R): string {
  const out: string[] = [r.pick(CLINIC), `${r.int(10, 990)} ${r.pick(["Market", "High", "Station", "Church", "Mill"])} ${locale === "US" ? "St" : "Road"}   Tel ${locale === "US" ? `(555) ${digits(r, 3)}-${digits(r, 4)}` : `0${digits(r, 3)} ${digits(r, 3)} ${digits(r, 4)}`}`, ""];
  out.push(`Patient: ${person(r)}    DOB: ${dob(r, locale)}`, `Date: ${date(r, locale)}`, "");
  if (locale === "US") out.push("Rx");
  ms.forEach((m, i) => {
    const p = m.parts, head = `${ms.length > 1 ? `${i + 1}. ` : ""}${p.name} ${p.form}`;
    m.line.printed = head;
    if (locale === "US") out.push(head, `   Sig: ${p.sig}`, `   Disp: #${quantity(m, r)}   Refills: ${r.int(0, 5)}`, "");
    else out.push(head, `   ${p.sig}`, `   Supply: ${quantity(m, r)}`, "");
  });
  out.push(`Prescriber: Dr ${person(r)}${locale === "US" ? `, MD   NPI ${digits(r, 10)}` : `   Reg. no. ${digits(r, 7)}`}`, "Signature: ____________________");
  return out.join("\n");
}
function printLabel(ms: Made[], locale: Locale, r: R): string {
  const m = ms[0], p = m.parts;
  if (locale === "US") {
    const up = (x: string) => x.toUpperCase().replace(/\u039C/g, "µ"); // keep the micro sign (its upper case is Greek capital mu)
    m.line.printed = up(`${p.name} ${p.form}`);
    return [`${r.pick(PHARM).toUpperCase()}   (555) ${digits(r, 3)}-${digits(r, 4)}`, `RX# ${digits(r, 7)}   DATE FILLED: ${date(r, locale)}`, person(r).toUpperCase(), "", up(p.sig), "", m.line.printed, `QTY: ${quantity(m, r)}   REFILLS: ${r.int(0, 5)} BEFORE ${date(r, locale, 2027)}`, `DR. ${person(r).toUpperCase()}`].join("\n");
  }
  m.line.printed = `${p.name} ${p.form}`;
  return [m.line.printed, p.sig, "", `${person(r)}    ${date(r, locale)}`, `${r.pick(PHARM)}, ${r.int(1, 200)} ${r.pick(["High Street", "Hauptstrasse", "Rue Centrale", "Calle Mayor"])}   ${quantity(m, r)}`, "Keep out of the reach and sight of children"].join("\n");
}
function printMedList(ms: Made[], locale: Locale, r: R): string {
  const out = [r.pick(CLINIC), `${locale === "US" ? "Medication list" : r.pick(["Current medication", "Medication plan"])}  printed ${date(r, locale)}`, `Patient: ${person(r)}   DOB ${dob(r, locale)}   MRN ${digits(r, 8)}`, ""];
  const table = r.chance(0.6);
  if (table) out.push("Medication | Dose | How to take | Started");
  for (const m of ms) {
    const p = m.parts;
    if (table) {
      const how = p.sig.replace(/^(Take|Inhale|Use|Instill|Inject|Dissolve) /, "");
      m.line.printed = `${p.name} ${p.form} | ${p.dose} | ${how} | ${date(r, locale, r.int(2015, 2026))}`;
    } else m.line.printed = `- ${p.name} ${p.form}: ${p.sig}`;
    out.push(m.line.printed);
  }
  out.push("", `Allergies: ${r.pick(["none known", "penicillin (rash)", "sulfa", "none recorded"])}`, `Reviewed by ${person(r)}`);
  return out.join("\n");
}
function printErx(ms: Made[], locale: Locale, r: R): string {
  const out = ["NewRx message", `Message ID: ${digits(r, 12)}   Sent: ${date(r, locale)} ${r.int(8, 18)}:${String(r.int(0, 59)).padStart(2, "0")}`, `Prescriber: ${person(r)}   ${locale === "US" ? `NPI: ${digits(r, 10)}` : `ID: ${digits(r, 7)}`}`, `Patient: ${person(r)}   DOB: ${dob(r, locale)}`, ""];
  ms.forEach((m) => {
    const p = m.parts;
    m.line.printed = `Drug Description: ${p.name} ${p.form}`;
    out.push(m.line.printed, `Quantity: ${quantity(m, r)}`, `Directions: ${p.sig}`, `Refills: ${r.int(0, 11)}`, `Substitutions: ${r.pick(["Allowed", "Not allowed"])}`, "");
  });
  return out.join("\n").trim();
}

// a document id names the set without giving away a private seed: "s<seed>" for the public seed 1, a hash otherwise
const setTag = (seed: number) => (seed === 1 ? "s1" : `h${createHash("sha256").update(`prescriptions:${seed}`).digest("hex").slice(0, 8)}`);
type Pick = { kind: "single"; ing: Ingredient; lasa: { name: string; brand: boolean } | null } | { kind: "combo"; combo: Combo } | { kind: "taper"; ing: Ingredient };
const keyOf = (x: Pick) => (x.kind === "combo" ? x.combo.ingredients : [x.ing.name]);
export function makeDoc(seed: number, index: number): Doc {
  if (!ISMP_AVAILABLE) throw new Error(`the private ISMP entries are not at ${ISMP_FILE} (set ISMP_DIR); new documents cannot be made without them. The public set is in sets/seed-1/documents.jsonl`);
  const r = rng(seed * 1000003 + index * 7919 + 101);
  const type = r.weighted([["rx", 3], ["label", 2], ["medlist", 3], ["erx", 2]] as const);
  const locale = r.weighted([["US", 5], ["UK", 3], ["EU", 2]] as const);
  const mode = r.weighted([["plain", 3], ["standard", 2.5], ["hard", 4.5]] as const);
  let n = type === "label" ? 1 : type === "erx" ? r.int(1, 2) : type === "rx" ? r.int(1, 3) : r.int(3, 8);
  if (mode === "plain") n = Math.min(n, 3);
  // planted cases first (hard documents): a look-alike pair on the same list, a combination product, a taper, a weekly drug
  const chosen: Pick[] = [];
  if (mode === "hard") {
    if (r.chance(0.6)) {
      const pair = r.pick(LISTS.lasa);
      const [a, b] = r.chance(0.5) ? [[pair.ia, pair.a], [pair.ib, pair.b]] : [[pair.ib, pair.b], [pair.ia, pair.a]];
      // a side is a brand when its ISMP name is not the ingredient itself
      chosen.push({ kind: "single", ing: ING.get(a[0])!, lasa: { name: a[1], brand: a[1].toLowerCase() !== a[0] } });
      if (r.chance(0.85)) chosen.push({ kind: "single", ing: ING.get(b[0])!, lasa: { name: b[1], brand: b[1].toLowerCase() !== b[0] } });
    }
    if (r.chance(0.35)) chosen.push({ kind: "combo", combo: r.pick(COMBOS.combinations) });
    if (r.chance(0.2)) chosen.push({ kind: "taper", ing: ING.get(r.pick(["prednisone", "prednisolone"]))! });
    if (r.chance(0.15)) chosen.push({ kind: "single", ing: ING.get("methotrexate")!, lasa: null });
  } else if (mode === "standard" && r.chance(0.15)) chosen.push({ kind: "combo", combo: r.pick(COMBOS.combinations) });
  // keep one line per ingredient, then trim to the document's size (a label holds one medicine) and fill with random drugs
  const uniq: Pick[] = [];
  for (const x of chosen) if (!uniq.some((y) => keyOf(y).some((k) => keyOf(x).includes(k)))) uniq.push(x);
  const picks = uniq.slice(0, Math.max(n, type === "label" ? 1 : Math.min(uniq.length, 6)));
  n = Math.max(n, picks.length);
  while (picks.length < n) {
    const ing = r.pick(RX.ingredients);
    if (!picks.some((x) => keyOf(x).includes(ing.name)) && productsOf(ing).length) picks.push({ kind: "single", ing, lasa: null });
  }
  for (let i = picks.length - 1; i > 0; i--) { const j = r.int(0, i); [picks[i], picks[j]] = [picks[j], picks[i]]; }
  const c0 = { r, locale, mode };
  const made = picks.map((x) => (x.kind === "combo" ? makeComboLine(x.combo, c0) : x.kind === "taper" ? makeTaperLine(x.ing, c0) : makeLine(x.ing, c0, x.lasa)));
  const text = type === "rx" ? printRx(made, locale, r) : type === "label" ? printLabel(made, locale, r) : type === "medlist" ? printMedList(made, locale, r) : printErx(made, locale, r);
  const lines = made.map((m) => m.line);
  const { difficulty, features } = difficultyOf(lines);
  return { id: `rx-${setTag(seed)}-${String(index).padStart(4, "0")}`, seed, index, type, locale, text, lines, difficulty, features };
}
export const makeDocs = (n: number, seed: number): Doc[] => Array.from({ length: n }, (_, i) => makeDoc(seed, i));
export const PUBLIC_SET = join(HERE, "sets", "seed-1", "documents.jsonl");
/* the documents to score: the committed public set for seed 1 (needs no private files), otherwise generated */
export function loadDocs(n: number, seed: number): Doc[] {
  if (seed === 1 && existsSync(PUBLIC_SET)) {
    const docs: Doc[] = readFileSync(PUBLIC_SET, "utf8").trim().split("\n").map((l) => JSON.parse(l));
    if (docs.length >= n) return docs.slice(0, n);
  }
  return makeDocs(n, seed);
}

export function summary(docs: Doc[]) {
  const count = <K extends string>(f: (d: Doc) => K) => docs.reduce((m, d) => ((m[f(d)] = (m[f(d)] ?? 0) + 1), m), {} as Record<string, number>);
  const lines = docs.flatMap((d) => d.lines);
  return {
    documents: docs.length, lines: lines.length, byType: count((d) => d.type), byLocale: count((d) => d.locale), byDifficulty: count((d) => d.difficulty),
    byTypeAndDifficulty: count((d) => `${d.type} ${d.difficulty}`),
    hardLines: docs.filter((d) => d.difficulty === "Hard").reduce((s, d) => s + d.lines.length, 0),
    hardSubsetLines: lines.filter((l) => l.tags.some((t) => t.startsWith("ismp-") || t === "look-alike")).length,
    byFeature: lines.flatMap((l) => [...new Set(l.tags.map((t) => t.split(":")[0]))]).reduce((m, f) => ((m[f] = (m[f] ?? 0) + 1), m), {} as Record<string, number>),
    lookAlikeLines: lines.filter((l) => l.tags.includes("look-alike")).length,
    drugs: new Set(lines.map((l) => l.gold.drug)).size,
    combinations: lines.filter((l) => Array.isArray(l.gold.strength)).length, tapers: lines.filter((l) => l.gold.taper).length,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = (k: string, d?: string) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
  const seed = Number(arg("seed", "1")), n = Number(arg("n", "150"));
  const out = arg("out", join(HERE, "sets", `seed-${seed}`))!;
  mkdirSync(out, { recursive: true });
  const docs = makeDocs(n, seed);
  writeFileSync(join(out, "documents.jsonl"), docs.map((d) => JSON.stringify(d)).join("\n") + "\n");
  writeFileSync(join(out, "summary.json"), JSON.stringify({ seed: seed === 1 ? 1 : "private", n, rxnorm: RX.fetched, lists: LISTS.fetched, ...summary(docs) }, null, 1) + "\n");
  console.log(JSON.stringify(summary(docs), null, 1));
}
