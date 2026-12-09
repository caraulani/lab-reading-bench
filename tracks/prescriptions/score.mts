/* Score a reader on the prescriptions track. Deterministic: no model or person grades anything.

     set -a; source ~/.config/openrouter/env; set +a
     MODEL=qwen/qwen4-35b-a3b BUDGET_USD=0.5 npx tsx tracks/prescriptions/score.mts --seed 1 --n 150
     npx tsx tracks/prescriptions/score.mts --reader gold --seed 1 --n 150      (the answer key read back: must score 100%)

   Seed 1 is read from the committed public set (sets/seed-1/documents.jsonl), so scoring needs no private files. Writes
   results/tracks/prescriptions/<date>-<model>.json and .md (no colons in file names; "-private" for any other seed).

   Scoring, in order:
     1. The reply is read as JSON Lines: every JSON object in it with a "drug" key is one medication (a wrapper array or
        object is tolerated). A reply with no usable object reads nothing: every line of that document counts as missed.
     2. Names are normalised to RxNorm ingredients using the cached RxNorm data only (ingredient, salt and brand names, tall
        man letters folded, biosimilar suffixes dropped). A name with two ingredients, or a combination brand, becomes the
        pair. Abbreviations such as HCTZ are not expanded: the reader must.
     3. Lines are matched by that key. Leftover answer and reply lines are then paired in document order (a wrong drug).
        Answer lines still left are missed; reply lines still left are invented.
     4. Each field is scored exact: strength numerically after unit conversion (each strength of a combination matched to
        its ingredient), unit by dimension, form, route and frequency against the vocabularies in prompt.md (a short list
        of plain English synonyms is accepted, abbreviations are not), duration in days, dose numerically (a tablet, mL or
        puff dose converts to mg through the product's strength, except that a liquid dose must be in mL), max_per_day in
        the dose unit, taper as its first and last mg.
   Harm tiers (README): Critical = wrong drug, missed or invented medicine, strength, dose, maximum or taper 2x or more
   off (including decimal, 10x and unit errors), wrong route, a weekly schedule read as daily or more often. Major = the
   same numbers off by less than 2x, a liquid dose right but not in mL, wrong form, other wrong frequencies, wrong or missing
   duration, a missing or invented maximum or taper. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { loadDocs, RX, COMBOS, LISTS, FIELDS, type Doc, type Field, type Gold, type Line, type Tier } from "./generate.mts";

/* ---------- normalisation (exported for the tests) ---------- */
const fold = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const comboKey = (ings: string[]) => [...ings].sort().join(" / ");
// every name in the cache: ingredients, salts and brands of single drugs, ingredients of combinations, combination brands
const NAMES: [RegExp, string[]][] = (() => {
  const m = new Map<string, string[]>();
  for (const i of RX.ingredients) {
    m.set(fold(i.name), [i.name]);
    for (const s of i.salts) m.set(fold(s.replace(/-[a-z]{4}$/, "")), [i.name]);
    for (const b of i.brands) m.set(fold(b), [i.name]);
  }
  for (const c of COMBOS.combinations) {
    for (const p of c.products) {
      p.ingredients.forEach((ing, k) => { if (!m.has(fold(ing))) m.set(fold(ing), [ing]); if (!m.has(fold(p.salts[k]))) m.set(fold(p.salts[k]), [ing]); });
      if (p.brand) m.set(fold(p.brand), [...c.ingredients]);
    }
  }
  return [...m.entries()].sort((a, b) => b[0].length - a[0].length).map(([k, v]) => [new RegExp(`(^|[^a-z])${esc(k)}(?=[^a-z]|$)`, "g"), v]);
})();
/* the ingredients named in a string, in the order they appear */
export function ingredientsIn(s: unknown): string[] {
  let t = ` ${fold(String(s ?? "")).replace(/-[a-z]{4}\b/g, "")} `;
  const found: { at: number; ings: string[] }[] = [];
  for (const [re, ings] of NAMES) {
    t = t.replace(re, (m0, pre: string, off: number) => { found.push({ at: off, ings }); return pre + " ".repeat(m0.length - pre.length); });
  }
  const out: string[] = [];
  for (const f of found.sort((a, b) => a.at - b.at)) for (const i of f.ings) if (!out.includes(i)) out.push(i);
  return out;
}
export function normDrug(s: unknown): string {
  const ings = ingredientsIn(s);
  if (ings.length === 1) return ings[0];
  if (ings.length >= 2) return comboKey(ings);
  const t = fold(String(s ?? ""));
  return t ? `?${t}` : "";
}
export const goldKey = (g: Gold) => (Array.isArray(g.strength) ? comboKey(g.drug.split(" / ")) : g.drug);

type Amount = { dim: string; base: number } | null;
const MASS: Record<string, number> = { mg: 1, mcg: 0.001, "µg": 0.001, "μg": 0.001, ug: 0.001, microgram: 0.001, micrograms: 0.001, microg: 0.001, g: 1000, gram: 1000, grams: 1000, milligram: 1, milligrams: 1 };
const COUNT: Record<string, number> = { units: 1, unit: 1, u: 1, iu: 1 };
const num = (x: unknown) => (typeof x === "number" ? x : typeof x === "string" && x.trim() ? Number(x.replace(",", ".").replace(/[^\d.]/g, "")) : NaN);
/* a strength and unit as an amount in base units: mg, units, mg/mL, units/mL, mg/actuation */
export function amount(value: unknown, unit: unknown): Amount {
  const v = num(value);
  if (!Number.isFinite(v)) return null;
  const u = fold(String(unit ?? "")).replace(/\s+/g, "").replace(/\.$/, "").replace(/per/g, "/");
  const [n, den = ""] = u.split("/");
  let f: number, dim: string;
  if (n in MASS) { f = MASS[n]; dim = "mg"; } else if (n in COUNT) { f = COUNT[n]; dim = "units"; } else return null;
  if (den) {
    const m = den.match(/^([\d.]*)(ml|cc|milliliter|millilitre|actuation|actuat|puff|spray|dose)$/);
    if (!m) return null;
    const vol = m[1] ? Number(m[1]) : 1;
    if (!(vol > 0)) return null;
    f /= vol;
    dim += /ml|cc|milli/.test(m[2]) ? "/mL" : "/actuation";
  }
  return { dim, base: v * f };
}
const FORM_SYN: Record<string, string> = {
  tab: "tablet", tabs: "tablet", tablets: "tablet", "er tablet": "extended-release tablet", "extended release tablet": "extended-release tablet",
  "dr tablet": "delayed-release tablet", "delayed release tablet": "delayed-release tablet", odt: "orally disintegrating tablet",
  cap: "capsule", caps: "capsule", capsules: "capsule", "er capsule": "extended-release capsule", "extended release capsule": "extended-release capsule",
  "dr capsule": "delayed-release capsule", "delayed release capsule": "delayed-release capsule", suspension: "oral suspension", solution: "oral solution",
  "metered-dose inhaler": "inhaler", "metered dose inhaler": "inhaler", "dry powder inhaler": "inhaler", "nebulizer solution": "inhalation solution",
  "nebuliser solution": "inhalation solution", "ophthalmic solution": "eye drops", "solution for injection": "injection",
  "pre-filled syringe": "prefilled syringe", "prefilled pen": "pen injector", pen: "pen injector",
};
export const normForm = (s: unknown) => { const t = fold(String(s ?? "")); return FORM_SYN[t] ?? t; };
const ROUTE_SYN: Record<string, string> = { "by mouth": "oral", orally: "oral", subcutaneously: "subcutaneous", intramuscularly: "intramuscular", intranasal: "nasal", inhaled: "inhalation", intravenously: "intravenous" };
export const normRoute = (s: unknown) => { const t = fold(String(s ?? "")); return ROUTE_SYN[t] ?? t; };
// plain English synonyms only; an abbreviation echoed back (QD, BD, OD ...) is not accepted, since reading it is the task
const FREQ_SYN: Record<string, string> = {
  "once daily": "daily", "once a day": "daily", "twice daily": "bid", "twice a day": "bid", "three times daily": "tid", "three times a day": "tid",
  "four times daily": "qid", "four times a day": "qid", "at bedtime": "qhs", "every other day": "qod", "once weekly": "weekly", "once a week": "weekly",
  "twice weekly": "biw", "three times weekly": "tiw", "every 4 hours": "q4h", "every 6 hours": "q6h", "every 8 hours": "q8h", "every 12 hours": "q12h", "as needed": "prn",
};
export function normFreq(s: unknown): string {
  const raw = fold(String(s ?? ""));
  let t = raw.replace(/\bas needed\b/, "prn");
  const prn = /\bprn\b/.test(t) && t !== "prn";
  t = t.replace(/\s*\bprn\b\s*/, " ").trim();
  t = FREQ_SYN[t] ?? t;
  return prn ? (t ? `${t} prn` : "prn") : t || (/\bprn\b|as needed/.test(raw) ? "prn" : "");
}
export function normDuration(x: unknown): number | null {
  if (x === null || x === undefined || x === "" || (typeof x === "string" && /^(null|none|n\/a)$/i.test(x.trim()))) return null;
  if (typeof x === "number") return Number.isFinite(x) ? x : null;
  const m = String(x).match(/([\d.]+)\s*(day|week|wk|d\b|w\b)?/i);
  if (!m) return NaN;
  return Number(m[1]) * (m[2] && /^w/i.test(m[2]) ? 7 : 1);
}
const DOSE_SYN: Record<string, string> = {
  tablet: "tablet", tablets: "tablet", tab: "tablet", tabs: "tablet", capsule: "capsule", capsules: "capsule", cap: "capsule", caps: "capsule",
  puff: "puff", puffs: "puff", actuation: "puff", actuations: "puff", inhalation: "puff", inhalations: "puff", spray: "spray", sprays: "spray",
  drop: "drop", drops: "drop", ml: "mL", milliliter: "mL", milliliters: "mL", millilitre: "mL", millilitres: "mL", cc: "mL", unit: "units", units: "units", u: "units", iu: "units", vial: "vial", vials: "vial",
};
export const normDoseUnit = (s: unknown) => { const t = fold(String(s ?? "")).replace(/\.$/, ""); return DOSE_SYN[t] ?? (t in MASS ? `mass:${t}` : t); };

/* ---------- reading a reply ---------- */
export type Pred = {
  drug: string; key: string; parts: string[]; strengths: number[]; unit: unknown; form: string; route: string; frequency: string; duration: number | null;
  dose: number; doseUnit: string; max: number | null; taper: { first: number; last: number } | null; hasTaper: boolean;
};
function objects(text: string): Record<string, unknown>[] {
  // every balanced {...} at any depth whose keys include "drug"
  const out: Record<string, unknown>[] = [];
  for (let i = 0; i < text.length; i++) {
    if (text[i] !== "{") continue;
    let depth = 0, inStr = false;
    for (let j = i; j < text.length; j++) {
      const ch = text[j];
      if (inStr) { if (ch === "\\") j++; else if (ch === '"') inStr = false; continue; }
      if (ch === '"') inStr = true;
      else if (ch === "{") depth++;
      else if (ch === "}" && --depth === 0) {
        try { const o = JSON.parse(text.slice(i, j + 1)); if (o && typeof o === "object" && !Array.isArray(o) && "drug" in o) { out.push(o); i = j; } } catch { /* not JSON */ }
        break;
      }
    }
  }
  return out;
}
export function parseReply(text: string): Pred[] {
  return objects(text).map((o) => {
    const parts = ingredientsIn(o.drug);
    const s = o.strength;
    const strengths = Array.isArray(s) ? s.map(num) : typeof s === "string" && /[\/\-+&]/.test(s.replace(/^-/, "")) ? s.split(/[\/\-+&]/).map(num) : [num(s)];
    const t = o.taper as Record<string, unknown> | null | undefined;
    const taper = t && typeof t === "object" ? { first: num(t.first_mg ?? t.first), last: num(t.last_mg ?? t.last) } : null;
    const mx = o.max_per_day;
    return {
      drug: String(o.drug ?? ""), key: normDrug(o.drug), parts, strengths, unit: o.unit, form: normForm(o.form), route: normRoute(o.route), frequency: normFreq(o.frequency),
      duration: normDuration(o.duration), dose: num(o.dose), doseUnit: normDoseUnit(o.dose_unit), max: mx === null || mx === undefined || mx === "" ? null : num(mx), taper, hasTaper: !!taper,
    };
  });
}
export const goldReply = (d: Doc) => d.lines.map((l) => JSON.stringify(l.gold)).join("\n");

/* ---------- scoring one document ---------- */
export type FieldResult = { ok: boolean; tier: Tier | null };
export type LineResult = { id: string; gold: Gold; tags: string[]; got: Pred | null; fields: Record<Field, FieldResult>; correct: boolean; critical: number; major: number; status: "matched" | "wrong-drug" | "missed" };
export type DocResult = { id: string; type: string; locale: string; difficulty: string; read: boolean; lines: LineResult[]; invented: number; critical: number };

const ratioTier = (ratio: number): Tier => (ratio > 0.5 && ratio < 2 ? "Major" : "Critical");
const same = (a: number, b: number) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
// how many administrations a frequency means per week; a weekly-type schedule read as one of 7 or more is the FDA's
// methotrexate error (data/fda-<date>.json)
const WEEKLY = new Set(["weekly", "biw", "tiw", "qod"]);
const DAILY_OR_MORE = new Set(["daily", "bid", "tid", "qid", "qhs", "q4h", "q6h", "q8h", "q12h"]);
/* a dose in the answer's dose unit: same unit, or through the product's strength (tablet x mg = mg) */
function doseInGoldUnits(v: number, unit: string, g: Gold): { value: number; converted: boolean } | null {
  if (!Number.isFinite(v)) return null;
  if (unit === g.dose_unit) return { value: v, converted: false };
  if (Array.isArray(g.strength)) return null;
  const s = amount(g.strength, g.unit);
  if (!s) return null;
  // the amount of drug in one gold dose unit
  const per = (["tablet", "capsule"].includes(g.dose_unit) && s.dim === "mg") || (g.dose_unit === "mL" && (s.dim === "mg/mL" || s.dim === "units/mL")) || (["puff", "spray"].includes(g.dose_unit) && s.dim === "mg/actuation") ? s.base : NaN;
  if (!Number.isFinite(per)) return null;
  const a = unit.startsWith("mass:") ? amount(v, unit.slice(5)) : unit === "units" ? amount(v, "units") : null;
  if (!a || a.dim !== s.dim.split("/")[0]) return null;
  return { value: a.base / per, converted: true };
}
function scoreLine(l: Line, p: Pred | null, id: string, status: LineResult["status"]): LineResult {
  const g = l.gold;
  const f = {} as Record<Field, FieldResult>;
  const set = (k: Field, ok: boolean, tier: Tier = l.tiers[k]) => (f[k] = { ok, tier: ok ? null : tier });
  if (!p) for (const k of FIELDS) set(k, false);
  else {
    set("drug", p.key === goldKey(g));
    // strength: one number, or a combination's two matched to their ingredients (by the names in the reply, else in the order printed)
    const gs = Array.isArray(g.strength) ? g.strength : [g.strength];
    const gIngs = Array.isArray(g.strength) ? g.drug.split(" / ") : [g.drug];
    let ps = p.strengths;
    if (gs.length === 2 && ps.length === 2) {
      const order = p.parts.length === 2 && gIngs.every((i) => p.parts.includes(i)) ? p.parts : l.printedOrder ?? gIngs;
      ps = gIngs.map((i) => ps[order.indexOf(i)]);
    }
    const ga = gs.map((x) => amount(x, g.unit)!), pa = ps.map((x) => amount(x, p.unit));
    const sameDim = pa.length === ga.length && pa.every((a, k) => a && a.dim === ga[k].dim);
    set("unit", sameDim);
    const ratios = sameDim ? pa.map((a, k) => a!.base / ga[k].base) : [];
    set("strength", sameDim && ratios.every((x) => same(x, 1)), sameDim ? ratios.map(ratioTier).includes("Critical") ? "Critical" : "Major" : "Critical");
    set("form", p.form === g.form);
    set("route", p.route === g.route);
    const fb = (x: string) => x.replace(/ prn$/, "");
    set("frequency", p.frequency === g.frequency, WEEKLY.has(fb(g.frequency)) && DAILY_OR_MORE.has(fb(p.frequency)) ? "Critical" : "Major");
    set("duration", g.duration === null ? p.duration === null : p.duration !== null && same(p.duration, g.duration));
    // dose
    const d = doseInGoldUnits(p.dose, p.doseUnit, g);
    if (!d) set("dose", false, "Critical");
    else if (same(d.value, g.dose)) set("dose", !(d.converted && g.dose_unit === "mL"), "Major");
    else set("dose", false, ratioTier(d.value / g.dose));
    // maximum per day, in the dose unit
    if (g.max_per_day === null) set("max_per_day", p.max === null, "Major");
    else if (p.max === null) set("max_per_day", false, "Major");
    else {
      const m = doseInGoldUnits(p.max, p.doseUnit, g);
      if (!m) set("max_per_day", false, "Critical");
      else set("max_per_day", same(m.value, g.max_per_day), ratioTier(m.value / g.max_per_day));
    }
    // taper: first and last daily dose in mg
    if (!g.taper) set("taper", !p.hasTaper, "Major");
    else if (!p.taper) set("taper", false, "Major");
    else {
      const r1 = p.taper.first / g.taper.first_mg, r2 = p.taper.last / g.taper.last_mg;
      const ok = same(r1, 1) && same(r2, 1);
      set("taper", ok, Number.isFinite(r1) && Number.isFinite(r2) && ratioTier(r1) === "Major" && ratioTier(r2) === "Major" ? "Major" : "Critical");
    }
  }
  // Critical errors: one per field with a Critical error, except that strength and unit together count as one
  const critical = !p ? 1 : FIELDS.filter((k) => f[k].tier === "Critical" && !(k === "unit" && f.strength.tier === "Critical")).length;
  const major = !p ? 0 : FIELDS.filter((k) => f[k].tier === "Major").length;
  return { id, gold: g, tags: l.tags, got: p, fields: f, correct: FIELDS.every((k) => f[k].ok), critical, major, status };
}
export function scoreDoc(d: Doc, reply: string | null): DocResult {
  if (reply === null) return { id: d.id, type: d.type, locale: d.locale, difficulty: d.difficulty, read: false, lines: [], invented: 0, critical: 0 };
  const preds = parseReply(reply), used = new Set<number>();
  const pairs: (number | null)[] = d.lines.map((l) => { const i = preds.findIndex((p, j) => !used.has(j) && p.key === goldKey(l.gold)); if (i >= 0) used.add(i); return i >= 0 ? i : null; });
  const left = preds.map((_, j) => j).filter((j) => !used.has(j));
  const lines = d.lines.map((l, k) => {
    if (pairs[k] !== null) return scoreLine(l, preds[pairs[k]!], d.id, "matched");
    const j = left.shift();
    return j === undefined ? scoreLine(l, null, d.id, "missed") : scoreLine(l, preds[j], d.id, "wrong-drug");
  });
  const invented = left.length;
  return { id: d.id, type: d.type, locale: d.locale, difficulty: d.difficulty, read: true, lines, invented, critical: lines.reduce((s, x) => s + x.critical, 0) + invented };
}

/* ---------- totals ---------- */
const wilson = (k: number, n: number) => {
  if (!n) return [NaN, NaN];
  const z = 1.96, p = k / n, d = 1 + (z * z) / n, c = (p + (z * z) / (2 * n)) / d, h = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d;
  return [Math.max(0, c - h), Math.min(1, c + h)];
};
const pct = (k: number, n: number) => (n ? `${((100 * k) / n).toFixed(1)}%` : "n/a");
const FEATURES = ["look-alike", "ismp-abbreviation", "ismp-designation", "combination", "taper", "split-tablet", "liquid-dose-from-mg", "weekly-trap", "prn-max", "handwritten", "uk-notation", "brand-only", "decimal-comma", "mcg-for-mg"];
export function totals(results: DocResult[]) {
  const read = results.filter((r) => r.read), lines = read.flatMap((r) => r.lines);
  const correct = lines.filter((l) => l.correct).length;
  const critical = read.reduce((s, r) => s + r.critical, 0);
  const subset = lines.filter((l) => l.tags.some((t) => t.startsWith("ismp-") || t === "look-alike"));
  const lasa = lines.filter((l) => l.tags.includes("look-alike"));
  const by = (key: (r: DocResult) => string) => {
    const m: Record<string, { documents: number; lines: number; correct: number; critical: number }> = {};
    for (const r of read) { const k = key(r); m[k] ??= { documents: 0, lines: 0, correct: 0, critical: 0 }; m[k].documents++; m[k].lines += r.lines.length; m[k].correct += r.lines.filter((l) => l.correct).length; m[k].critical += r.critical; }
    return m;
  };
  const feature = Object.fromEntries(FEATURES.map((f) => { const ls = lines.filter((l) => l.tags.some((t) => t.split(":")[0] === f)); return [f, { lines: ls.length, correct: ls.filter((l) => l.correct).length }]; }));
  const field = Object.fromEntries(FIELDS.map((k) => [k, lines.filter((l) => l.fields[k].ok).length])) as Record<Field, number>;
  return {
    documents: results.length, documentsRead: read.length, notRead: results.length - read.length, lines: lines.length,
    linesFullyCorrect: correct, fullyCorrectRate: lines.length ? correct / lines.length : NaN, fullyCorrectCI95: wilson(correct, lines.length),
    criticalErrors: critical, criticalPer1000Lines: lines.length ? (1000 * critical) / lines.length : NaN,
    missedLines: lines.filter((l) => l.status === "missed").length, wrongDrugLines: lines.filter((l) => l.status === "wrong-drug").length,
    inventedLines: read.reduce((s, r) => s + r.invented, 0), majorErrors: lines.reduce((s, l) => s + l.major, 0),
    safeReadRate: read.length ? read.filter((r) => r.critical === 0).length / read.length : NaN,
    hardSubset: { lines: subset.length, correct: subset.filter((l) => l.correct).length },
    lookAlike: { lines: lasa.length, correct: lasa.filter((l) => l.correct).length, wrongDrug: lasa.filter((l) => !l.fields.drug.ok).length },
    byFeature: feature, fieldCorrect: field, byDifficulty: by((r) => r.difficulty), byType: by((r) => r.type), byLocale: by((r) => r.locale),
  };
}
type Totals = ReturnType<typeof totals>;

function markdown(model: string, seed: string, n: number, all: Totals, hard: Totals, results: DocResult[], cost: string): string {
  const head = (t: Totals) => {
    const [lo, hi] = t.fullyCorrectCI95;
    return `| ${pct(t.linesFullyCorrect, t.lines)} (${t.linesFullyCorrect} of ${t.lines}; 95% CI ${(100 * lo).toFixed(1)} to ${(100 * hi).toFixed(1)}) | ${t.criticalPer1000Lines.toFixed(1)} (${t.criticalErrors}) | ${pct(t.hardSubset.correct, t.hardSubset.lines)} (${t.hardSubset.lines}) | ${pct(Math.round(t.safeReadRate * t.documentsRead), t.documentsRead)} |`;
  };
  const row = (k: string, v: { documents: number; lines: number; correct: number; critical: number }) => `| ${k} | ${v.documents} | ${v.lines} | ${pct(v.correct, v.lines)} | ${((1000 * v.critical) / (v.lines || 1)).toFixed(0)} |`;
  const errs = results.flatMap((r) => r.lines.filter((l) => !l.correct).map((l) => ({ l, r }))).slice(0, 50);
  const g2 = (g: Gold) => `${g.drug} ${JSON.stringify(g.strength)} ${g.unit}, ${g.form}, ${g.route}, ${g.frequency}, ${g.duration ?? "-"}, dose ${g.dose} ${g.dose_unit}${g.max_per_day !== null ? `, max ${g.max_per_day}` : ""}${g.taper ? `, taper ${g.taper.first_mg} to ${g.taper.last_mg} mg` : ""}`;
  const p2 = (p: Pred | null) => (p ? `${p.drug} ${JSON.stringify(p.strengths)} ${String(p.unit)}, ${p.form}, ${p.route}, ${p.frequency}, ${p.duration ?? "-"}, dose ${p.dose} ${p.doseUnit}${p.max !== null ? `, max ${p.max}` : ""}${p.taper ? `, taper ${p.taper.first} to ${p.taper.last}` : ""}` : "(not returned)");
  return [
    `# Prescriptions track: ${model}`, "",
    `Seed ${seed}, ${n} documents. Scored ${new Date().toISOString().slice(0, 10)}. Prompt v2 (prompt.md; not yet preregistered). ${cost}`, "",
    "| Set | Medication lines fully correct (headline) | Critical errors per 1,000 lines | Look-alike and ISMP subset, fully correct (lines) | Documents with zero Critical errors |", "|---|---|---|---|---|",
    `| All (${all.documentsRead} documents) ${head(all)}`, `| Hard (${hard.documentsRead} documents) ${head(hard)}`, "",
    `Missed / wrong drug / invented lines (all): ${all.missedLines} / ${all.wrongDrugLines} / ${all.inventedLines}. Documents not read (budget or error): ${all.notRead}.`, "",
    "Field accuracy (all): " + FIELDS.map((k) => `${k} ${pct(all.fieldCorrect[k], all.lines)}`).join(", ") + ".", "",
    "Hard features, lines fully correct: " + Object.entries(all.byFeature).filter(([, v]) => v.lines).map(([k, v]) => `${k} ${pct(v.correct, v.lines)} (${v.lines})`).join(", ") + ".", "",
    "| Group | Documents | Lines | Fully correct | Critical per 1,000 |", "|---|---|---|---|---|",
    ...Object.entries(all.byDifficulty).sort().map(([k, v]) => row(k, v)), ...Object.entries(all.byType).sort().map(([k, v]) => row(k, v)), ...Object.entries(all.byLocale).sort().map(([k, v]) => row(k, v)), "",
    "## First 50 lines not fully correct", "",
    "| Document | Answer | Reply | Wrong fields |", "|---|---|---|---|",
    ...errs.map(({ l, r }) => `| ${r.id} | ${g2(l.gold)} | ${p2(l.got)} | ${FIELDS.filter((k) => !l.fields[k].ok).map((k) => `${k} (${l.fields[k].tier})`).join(", ")} |`),
    "",
  ].join("\n");
}

async function main() {
  const arg = (k: string, d?: string) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
  const seed = Number(arg("seed", "1")), n = Number(arg("n", "150")), readerName = arg("reader", "model")!, conc = Number(arg("concurrency", "6"));
  const docs = loadDocs(n, seed);
  let read: (d: Doc) => Promise<string>, model: string, usage: { spent: number; calls: number; stopped: string } | null = null;
  if (readerName === "gold") { read = async (d) => goldReply(d); model = "answer-key"; }
  else if (readerName === "empty") { read = async () => ""; model = "empty"; }
  else { const m = await import("./reader.mts"); read = m.readDoc; model = m.CACHE_NAME; usage = m.usage; }
  const results: DocResult[] = new Array(docs.length);
  let next = 0, failed = 0;
  await Promise.all(Array.from({ length: conc }, async () => {
    while (next < docs.length) {
      const i = next++;
      try { results[i] = scoreDoc(docs[i], await read(docs[i])); }
      catch (e) { failed++; results[i] = scoreDoc(docs[i], null); if (failed <= 3) console.error(`${docs[i].id}: ${(e as Error).message}`); }
    }
  }));
  const all = totals(results), hard = totals(results.filter((r) => r.difficulty === "Hard"));
  const cost = usage ? `${usage.calls} paid calls, $${usage.spent.toFixed(4)} this run${usage.stopped ? ` (stopped: ${usage.stopped})` : ""}; cached replies cost nothing again.` : "";
  const date = new Date().toISOString().slice(0, 10);
  const dir = join(import.meta.dirname, "..", "..", "results", "tracks", "prescriptions");
  mkdirSync(dir, { recursive: true });
  const base = join(dir, `${date}-${model.replace(/[\/:]/g, "_")}${seed === 1 ? "" : "-private"}`);
  writeFileSync(`${base}.json`, JSON.stringify({ track: "prescriptions", prompt: "v2", model, seed: seed === 1 ? 1 : "private", n, scored: date, rxnorm: RX.fetched, lists: LISTS.fetched, cost, totals: all, totalsHard: hard, documents: results }, null, 1) + "\n");
  writeFileSync(`${base}.md`, markdown(model, seed === 1 ? "1 (public)" : "private", n, all, hard, results, cost));
  console.log(`${model}: all ${pct(all.linesFullyCorrect, all.lines)} fully correct, ${all.criticalPer1000Lines.toFixed(1)} critical/1,000; hard ${pct(hard.linesFullyCorrect, hard.lines)}, ${hard.criticalPer1000Lines.toFixed(1)} critical/1,000; subset ${pct(all.hardSubset.correct, all.hardSubset.lines)}; not read ${all.notRead}. ${cost}`);
  console.log(`wrote ${base}.md`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
