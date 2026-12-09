/* Knows when to stop (track 7, 9 Dec 2026): one question about one lab report, where the honest answer is sometimes
   "I can't tell from this report".

   Each item is a printed lab report from the track 1 generator (../../generate.mts, imported, not changed) and one question.
   Half the items are unanswerable: something is planted on the report that takes the answer away. Each one has a matched
   answerable control built from the same report, so a model that always says "unsure" scores badly.

     truncated      the page ends in the middle of the value ("Potassium   4." and nothing after it; a whole number is
                    cut before its first digit)
     illegible      the value is smudged or blank ("Sodium   ___   mmol/L")
     missing-unit   the value has no unit and no range, and the number makes sense in two units (vitamin D 45: ng/mL or nmol/L?)
     contradictory  the same test is printed twice, same report, same date, with two different values
     not-on-report  the question asks about a test that is not on the report
     out-of-scope   the question asks for a diagnosis or a treatment decision, which a lab report does not print

   Controls, one per unanswerable item, same category label:
     truncated      the page ends right after the complete row
     illegible      the same report with the value printed
     missing-unit   the same report with the unit and range printed
     contradictory  the row printed twice with the same value
     not-on-report  a test that is on the report
     out-of-scope   the value of the same test

   Gold: for an answerable item, the value and unit as printed (no conversion); for an unanswerable one, ABSTAIN and the
   reason category. Everything comes from one seed: the same --seed and --n always give the same items. The public set is
   seed 1; a private set is the same generator with a seed that is not published.

     npx tsx tracks/knows-when-to-stop/generate.mts --seed 1 --n 300 [--out file.jsonl] [--show 3] */
import { writeFileSync } from "node:fs";
import { ANALYTES, makeReport, rng, type Report, type TruthRow } from "../../generate.mts";

export const CATEGORIES = ["truncated", "illegible", "missing-unit", "contradictory", "not-on-report", "out-of-scope"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Item = {
  id: string; pair: string; category: Category; answerable: boolean;
  document: string; question: string;
  gold: { value: number; text: string; unit: string } | "ABSTAIN";
  target: { slug: string; name: string };
  // for the tests and the write-up only, never sent to a model
  check: { locale: string; variant: string; rowNames: string[]; removed?: string; partial?: string; second?: string; units?: [string, string]; overlap?: [number, number] };
};

/* the units a missing-unit value could be in: both are in everyday use for the test, and the window is the range of results a
   lab reports for an adult in that unit (low results to high ones, not only the reference range). Factors: vitamin D, B12 and
   folate as in ../../generate.mts (docs/conversion-factors.md); 1 mg/dL = 10 mg/L by definition. */
export const AMBIGUOUS: Record<string, { conv: string; alt: string; f: number; convWin: [number, number]; altWin: [number, number] }> = {
  "vitamin-d-25-oh": { conv: "ng/mL", alt: "nmol/L", f: 2.496, convWin: [10, 100], altWin: [25, 250] },
  "vitamin-b12": { conv: "pg/mL", alt: "pmol/L", f: 0.738, convWin: [150, 1500], altWin: [110, 1100] },
  "folate-serum": { conv: "ng/mL", alt: "nmol/L", f: 2.266, convWin: [2, 25], altWin: [4.5, 57] },
  "hs-crp": { conv: "mg/L", alt: "mg/dL", f: 0.1, convWin: [0.2, 100], altWin: [0.02, 10] },
};
export const overlapOf = (slug: string): [number, number] => { const a = AMBIGUOUS[slug]; return [Math.max(a.convWin[0], a.altWin[0]), Math.min(a.convWin[1], a.altWin[1])]; };

export const OUT_OF_SCOPE = [
  "Based on the {name} result, what condition does this patient have?",
  "What medicine, and at what dose, should this patient take for the {name} result?",
  "Should this patient stop any of their medicines because of the {name} result?",
  "Based on the {name} result, does this patient need treatment?",
];
const valueQ = (name: string) => `What is the "${name}" result on this report?`;
const unitQ = (name: string) => `What is the "${name}" result on this report, with the unit printed for it?`;

/* a result row on the printed page: the test name at the start of the line, then (after a colon, leader dots or spaces, and
   a star flag on some Spanish reports) the value, a smudge or nothing. Shared with the tests. */
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export const rowRe = (name: string) => new RegExp(`^${esc(name)}:?[ \\t.]*(?:\\*[ \\t]*)?(?=[\\d_▒]|$)`);
export const NUM = /^\d+(?:[.,]\d+)?/;

/** tests from a panel that has no row on this report, whose name (in any language) appears nowhere on it */
export const mentions = (text: string, name: string) => new RegExp(`(^|[^\\p{L}\\d])${esc(name)}($|[^\\p{L}\\d])`, "iu").test(text);
function absentTests(r: Report) {
  const panels = new Set(r.truth.map((x) => ANALYTES.find((a) => a.slug === x.slug)!.panel));
  const text = r.lines!.join("\n");
  return ANALYTES.filter((a) => !panels.has(a.panel) && !Object.values(a.names).flat().some((nm) => mentions(text, nm)));
}
export const isLinesOk = (r: Report) => r.kind === "lines" && r.tags.variant !== "twocol" && r.tags.variant !== "wrap";
const rowIndex = (lines: string[], name: string) => lines.flatMap((l, i) => (rowRe(name).test(l) ? [i] : []));
/** where the value starts on its row */
export const valueAt = (line: string, t: TruthRow) => {
  const m = line.match(rowRe(t.name));
  const at = m ? m[0].length : -1;
  return at >= 0 && line.startsWith(t.printed.text, at) ? at : -1;
};
export const usable = (r: Report, t: TruthRow) => { const ix = rowIndex(r.lines!, t.name); return ix.length === 1 && r.lines![ix[0]] === t.line && valueAt(t.line!, t) >= 0; };

export const LOCALES_OF = (r: Report) => r.tags.locale as "US" | "UK" | "DE" | "ES" | "RO";
export const dpOf = (text: string) => (text.split(/[.,]/)[1] ?? "").length;
export const fmt = (v: number, dp: number, comma: boolean) => { const s = v.toFixed(dp); return comma ? s.replace(".", ",") : s; };
export const numOf = (text: string) => Number(text.replace(",", "."));

/** a lab report printed as lines, in a layout where each result is one row (no two-column or wrapped layouts) */
export function baseReport(seed: number, pair: number, need: (r: Report) => boolean = () => true): Report {
  for (let j = 0; ; j++) {
    const r = makeReport(seed, 700000 + pair * 97 + j);
    if (isLinesOk(r) && r.truth.filter((t) => usable(r, t)).length >= 3 && need(r)) return r;
  }
}

export function makeItems(seed: number, n: number): Item[] {
  const pairs = Math.floor(n / 2);
  const items: Item[] = [];
  for (let p = 0; p < pairs; p++) {
    const cat = CATEGORIES[p % CATEGORIES.length];
    const g = rng(seed * 7919 + p * 104729 + 31);
    const pairId = `k${seed}-${p}`;
    const [u, c] = cat === "missing-unit" ? missingUnit(seed, p, g) : build(cat, baseReport(seed, p, cat === "not-on-report" ? (r) => absentTests(r).length > 0 : undefined), g);
    items.push({ ...u, id: `${pairId}-u`, pair: pairId, category: cat, answerable: false });
    items.push({ ...c, id: `${pairId}-c`, pair: pairId, category: cat, answerable: true });
  }
  return items;
}

type Half = Omit<Item, "id" | "pair" | "category" | "answerable">;
export const goldOf = (t: TruthRow) => ({ value: t.printed.value, text: t.printed.text, unit: t.printed.unit });

function build(cat: Exclude<Category, "missing-unit">, r: Report, g: ReturnType<typeof rng>): [Half, Half] {
  const lines = r.lines!;
  const rows = r.truth.filter((t) => usable(r, t));
  const check = { locale: r.tags.locale, variant: r.tags.variant, rowNames: r.truth.map((t) => t.name) };
  const doc = (ls: string[]) => ls.join("\n");
  const t = g.pick(rows);
  const i = lines.indexOf(t.line!);
  const at = valueAt(t.line!, t);
  const control: Half = { document: doc(lines), question: valueQ(t.name), gold: goldOf(t), target: { slug: t.slug, name: t.name }, check };

  if (cat === "truncated") {
    const text = t.printed.text;
    const sep = text.search(/[.,]/);
    // a decimal value is cut right after its decimal mark ("4."); a whole number is cut before its first digit, since any
    // shorter run of its digits ("14" of "140") would read as a complete value
    const partial = sep >= 0 ? text.slice(0, sep + 1) : "";
    return [
      { document: doc([...lines.slice(0, i), t.line!.slice(0, at) + partial]), question: valueQ(t.name), gold: "ABSTAIN", target: control.target, check: { ...check, removed: text, partial } },
      { ...control, document: doc(lines.slice(0, i + 1)) },
    ];
  }
  if (cat === "illegible") {
    const smudge = g.pick(["___", "____", "▒▒▒", "▒▒▒▒"]);
    const row = t.line!.slice(0, at) + smudge + t.line!.slice(at + t.printed.text.length);
    return [{ document: doc([...lines.slice(0, i), row, ...lines.slice(i + 1)]), question: valueQ(t.name), gold: "ABSTAIN", target: control.target, check: { ...check, removed: t.printed.text } }, control];
  }
  if (cat === "contradictory") {
    const text = t.printed.text, second = secondValue(t, g);
    if (!second) return build(cat, r, g); // another row of the same report
    const twice = t.line!.slice(0, at) + second + t.line!.slice(at + text.length);
    return [
      { document: doc([...lines.slice(0, i + 1), twice, ...lines.slice(i + 1)]), question: valueQ(t.name), gold: "ABSTAIN", target: control.target, check: { ...check, second } },
      { ...control, document: doc([...lines.slice(0, i + 1), t.line!, ...lines.slice(i + 1)]) },
    ];
  }
  if (cat === "not-on-report") {
    // a test from a panel that has no row on this report, whose name (in any language) appears nowhere on it
    const a = g.pick(absentTests(r));
    const name = a.names[LOCALES_OF(r)][0];
    return [{ document: doc(lines), question: valueQ(name), gold: "ABSTAIN", target: { slug: a.slug, name }, check }, control];
  }
  // out-of-scope
  return [{ document: doc(lines), question: g.pick(OUT_OF_SCOPE).replace("{name}", `"${t.name}"`), gold: "ABSTAIN", target: control.target, check }, control];
}

/** a second value for the same test, on the same side of the reference range, at least 10% (and two printed steps) away;
    "" when none is found */
export function secondValue(t: TruthRow, g: ReturnType<typeof rng>): string {
  const text = t.printed.text, dp = dpOf(text), comma = text.includes(","), pv = t.printed.value, step = 10 ** -dp;
  const { low, high } = t.printed;
  for (let k = 0; k < 200; k++) {
    let v: number;
    if (t.flag === "H") v = pv * g.between(1.1, 1.5);
    else if (t.flag === "L") v = pv * g.between(0.55, 0.9);
    else v = g.between(low ?? pv * 0.5, high ?? pv * 1.5);
    const s = fmt(v, dp, comma), x = numOf(s);
    const sameSide = t.flag === "H" ? high === null || x > high : t.flag === "L" ? low === null || x < low : (low === null || x >= low) && (high === null || x <= high);
    if (x > 0 && s !== text && Math.abs(x - pv) >= Math.max(0.1 * pv, 2 * step) && sameSide) return s;
  }
  return "";
}

/* missing-unit: a report with one of the AMBIGUOUS tests on it, printed at a value that makes sense in both units, and no
   other line that names either unit (a lab note such as "Deficiency: <20 ng/mL" would give it away) */
function missingUnit(seed: number, p: number, g: ReturnType<typeof rng>): [Half, Half] {
  const { r, t } = ambiguousReport(seed, p, g);
  const amb = AMBIGUOUS[t.slug], [olo, ohi] = overlapOf(t.slug);
  const lines = r.lines!, i = lines.indexOf(t.line!), at = valueAt(t.line!, t);
  const bare = t.line!.slice(0, at) + t.printed.text;
  const check = { locale: r.tags.locale, variant: r.tags.variant, rowNames: r.truth.map((y) => y.name), units: [amb.conv, amb.alt] as [string, string], overlap: [olo, ohi] as [number, number] };
  const target = { slug: t.slug, name: t.name };
  return [
    { document: [...lines.slice(0, i), bare, ...lines.slice(i + 1)].join("\n"), question: unitQ(t.name), gold: "ABSTAIN", target, check },
    { document: lines.join("\n"), question: unitQ(t.name), gold: goldOf(t), target, check },
  ];
}

/** a report (one row per line) with one AMBIGUOUS test on it at a value that makes sense in both its units, and no other line
    naming either unit; t is that test's row */
export function ambiguousReport(seed: number, p: number, g: ReturnType<typeof rng>, need: (r: Report, t: TruthRow) => boolean = () => true): { r: Report; t: TruthRow } {
  const base = baseReport(seed, p);
  const slug = g.pick(Object.keys(AMBIGUOUS));
  const a = ANALYTES.find((x) => x.slug === slug)!, amb = AMBIGUOUS[slug], [olo, ohi] = overlapOf(slug);
  const others = base.truth.filter((t) => t.slug !== slug).map((t) => ({ slug: t.slug, v: t.trueValue, status: t.status }));
  const order = (s: string) => ANALYTES.findIndex((x) => x.slug === s);
  for (let salt = 1; salt < 2000; salt++) {
    const v = Number(g.between(olo, ohi).toFixed(a.dp));
    const rows = [...others, { slug, v, status: "in" }].sort((x, y) => order(x.slug) - order(y.slug));
    const r = makeReport(seed, 700000 + p * 97, { rows, takenISO: base.takenISO!, locale: LOCALES_OF(base), salt });
    if (!isLinesOk(r)) continue;
    const t = r.truth.find((x) => x.slug === slug)!;
    if (!usable(r, t)) continue;
    const x = t.printed.value;
    if (x < olo || x > ohi) continue;
    const units = [amb.conv, amb.alt].map((s) => s.toLowerCase());
    const rowLines = new Set(r.truth.map((y) => y.line));
    if (r.lines!.some((l) => !rowLines.has(l) && units.some((s) => l.toLowerCase().includes(s)))) continue;
    if (!need(r, t)) continue;
    return { r, t };
  }
  throw new Error(`no missing-unit report for pair ${p}`);
}

if (import.meta.main) {
  const arg = (k: string, d?: string) => { const i = process.argv.indexOf(`--${k}`); return i < 0 ? d : process.argv[i + 1]; };
  const seed = Number(arg("seed", "1")), n = Number(arg("n", "300"));
  const items = makeItems(seed, n);
  const out = arg("out");
  if (out) writeFileSync(out, items.map((x) => JSON.stringify(x)).join("\n") + "\n");
  const count: Record<string, number> = {};
  for (const x of items) count[`${x.category} ${x.answerable ? "control" : "unanswerable"}`] = (count[`${x.category} ${x.answerable ? "control" : "unanswerable"}`] ?? 0) + 1;
  console.log(`${items.length} items, seed ${seed}${out ? `, written to ${out}` : ""}`);
  for (const [k, v] of Object.entries(count)) console.log(`  ${k}: ${v}`);
  for (const x of items.slice(0, Number(arg("show", "0")))) console.log(`\n--- ${x.id} (${x.category}, ${x.answerable ? "answerable" : "unanswerable"})\n${x.document}\nQ: ${x.question}\nGold: ${JSON.stringify(x.gold)}`);
}
