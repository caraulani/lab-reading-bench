/* Tests of the prescriptions answer key and scorer. Run before every release:
     npx tsx --test tracks/prescriptions/test/*.test.mts
   They check the committed public set (seed 1) against the cached sources only (no network). The ISMP checks need the
   private ISMP folder (ISMP_DIR); without it they are skipped with a message, and every other test still runs. With it,
   a second seed is generated and checked too, and the committed public set must equal a fresh generation. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { makeDocs, makeDoc, loadDocs, RX, COMBOS, LISTS, FIELDS, difficultyOf, ISMP_AVAILABLE, ISMP_FILE, type Doc } from "../generate.mts";
import { scoreDoc, goldReply, amount, normDrug, normFreq, totals } from "../score.mts";

const PUBLIC = loadDocs(150, 1);
const SETS: Doc[] = ISMP_AVAILABLE ? [...PUBLIC, ...makeDocs(150, 2)] : PUBLIC;
const LINES = SETS.flatMap((d) => d.lines.map((l) => ({ d, l })));
const ING = new Map(RX.ingredients.map((i) => [i.name, i]));
const COMBO = new Map(COMBOS.combinations.map((c) => [c.name, c]));
const SKIP_ISMP = ISMP_AVAILABLE ? false : `private ISMP entries not found at ${ISMP_FILE}; set ISMP_DIR to run the ISMP-source checks`;
const FDA = JSON.parse(readFileSync(join(import.meta.dirname, "..", "data", "fda-2026-12-09.json"), "utf8"));
const PUBLIC_ABBR = LISTS.abbreviations.filter((a) => !a.ismp);

test("the public set is the generator's output for seed 1", { skip: SKIP_ISMP }, () => {
  assert.deepEqual(makeDocs(PUBLIC.length, 1), PUBLIC);
});

test("every single-drug line is an RxNorm prescribable clinical drug in the cache", () => {
  for (const { d, l } of LINES.filter((x) => !Array.isArray(x.l.gold.strength))) {
    const ing = ING.get(l.gold.drug);
    assert.ok(ing, `${d.id}: ${l.gold.drug} not an ingredient in the cache`);
    const p = ing!.products.find((x) => x.rxcui === l.rxcui);
    assert.ok(p, `${d.id}: rxcui ${l.rxcui} not a product of ${l.gold.drug}`);
    assert.equal(p!.tty, "SCD");
    assert.equal(p!.name, l.rxnormName);
    assert.equal(p!.strength, l.gold.strength, `${d.id} strength`);
    assert.equal(p!.unit, l.gold.unit, `${d.id} unit`);
    assert.equal(p!.form, l.gold.form, `${d.id} form`);
    assert.equal(p!.route, l.gold.route, `${d.id} route`);
  }
});

test("every combination line is an RxNorm prescribable two-ingredient clinical drug, strengths in RxNorm order", () => {
  const combos = LINES.filter((x) => Array.isArray(x.l.gold.strength));
  assert.ok(combos.length >= 10, `only ${combos.length} combination lines`);
  for (const { d, l } of combos) {
    const c = COMBO.get(l.gold.drug);
    assert.ok(c, `${d.id}: ${l.gold.drug} not a cached combination`);
    const p = c!.products.find((x) => x.rxcui === l.rxcui)!;
    assert.ok(p && p.tty === "SCD", `${d.id}: ${l.rxcui}`);
    assert.deepEqual(p.strengths, l.gold.strength);
    assert.equal(p.ingredients.join(" / "), l.gold.drug);
    for (const [k, s] of p.strengths.entries()) assert.ok(p.name.includes(`${p.salts[k]} ${s} MG`), `${p.name} does not state ${s} MG`);
    assert.deepEqual([...l.printedOrder!].sort(), [...p.ingredients].sort());
  }
});

test("the cached RxNorm data is internally consistent", () => {
  assert.ok(RX.ingredients.length >= 40 && RX.ingredients.length <= 80, `${RX.ingredients.length} ingredients`);
  for (const i of RX.ingredients) for (const p of i.products) {
    assert.ok(Number.isFinite(p.strength) && p.strength > 0, p.name);
    assert.ok(p.name.includes(` ${p.strength} ${p.unitRx}`), `strength not in the RxNorm name: ${p.name}`);
    assert.ok(p.name.includes(p.doseForm), `dose form not in the RxNorm name: ${p.name}`);
    if (p.tty === "SBD") assert.ok(p.brand && p.name.endsWith(`[${p.brand}]`), p.name);
  }
});

test("every abbreviation printed maps to its gold value as its source list says", () => {
  for (const { d, l } of LINES) for (const t of l.tokens) {
    const a = LISTS.abbreviations.find((x) => x.token === t.token && x.field === t.field);
    if (!a) { assert.ok(!ISMP_AVAILABLE, `${d.id}: ${t.token} (${t.field}) not in the lists`); continue; } // an ISMP token without the private folder
    assert.equal(a.value, t.value, `${d.id}: ${t.token} maps to ${a.value}, line says ${t.value}`);
    if (t.field === "drug") assert.ok(l.gold.drug.split(" / ").includes(t.value), `${d.id}: ${t.token}`);
    if (t.field === "route") assert.equal(t.value, l.gold.route, `${d.id}: ${t.token}`);
    if (t.field === "frequency") {
      if (t.value === "prn") assert.ok(l.gold.frequency.endsWith("prn"), `${d.id}: prn token on a non-prn line`);
      else assert.equal(t.value, l.gold.frequency.replace(/ prn$/, ""), `${d.id}: ${t.token} -> ${t.value} but gold is ${l.gold.frequency}`);
    }
    assert.ok(d.text.toLowerCase().includes(t.token.toLowerCase()), `${d.id}: token ${t.token} not printed`);
  }
});

test("the public abbreviation table: one meaning per token and field, evidence for every entry, checksums for every source", () => {
  const seen = new Map<string, string>();
  for (const a of LISTS.abbreviations) {
    const k = `${a.field}|${a.token}`;
    if (seen.has(k)) assert.equal(seen.get(k), a.value, `${a.token} has two meanings in ${a.field}`);
    seen.set(k, a.value);
    assert.ok(a.evidence.length > 0, a.token);
  }
  assert.ok(PUBLIC_ABBR.every((a) => a.source === "MN" || a.source === "WA"), "only Minnesota and Western Australia entries are public");
  const pub = JSON.parse(readFileSync(join(import.meta.dirname, "..", "data", "lists-2026-12-09.json"), "utf8"));
  for (const s of ["ISMP", "LASA", "MN", "WA"]) assert.match(pub.sources[s].sha256, /^[0-9a-f]{64}$/, `${s}: no checksum`);
  assert.ok(!JSON.stringify(pub).includes('"ismp": true'), "no ISMP entry may be stored in the repository");
});

test("ISMP: tags name entries of the private ISMP list, look-alike pairs are cache drugs or their RxNorm brands", { skip: SKIP_ISMP }, () => {
  const ids = new Set(LISTS.designations.map((x) => x.id));
  for (const { d, l } of LINES) for (const t of l.tags) {
    if (t.startsWith("ismp-abbreviation:")) assert.ok(LISTS.abbreviations.some((a) => a.ismp && a.token === t.slice(18)), `${d.id}: ${t}`);
    if (t.startsWith("ismp-designation:")) assert.ok(ids.has(t.slice(17)), `${d.id}: ${t}`);
  }
  for (const p of LISTS.lasa) for (const [name, ing] of [[p.a, p.ia], [p.b, p.ib]]) {
    const i = ING.get(ing);
    assert.ok(i, `${ing} not in the cache`);
    if (name.toLowerCase() !== ing) assert.ok(i!.brands.some((b) => b.toLowerCase() === name.toLowerCase()), `${name} is neither ${ing} nor an RxNorm brand of it`);
  }
  for (const { d, l } of LINES.filter((x) => x.l.tags.includes("look-alike"))) assert.ok(LISTS.lasa.some((p) => p.ia === l.gold.drug || p.ib === l.gold.drug), d.id);
});

test("the strength printed is the gold strength (allowing mcg, per-volume and ISMP spellings)", () => {
  for (const { d, l } of LINES) {
    const gs = Array.isArray(l.gold.strength) ? l.gold.strength : [l.gold.strength];
    const p = Array.isArray(l.gold.strength) ? null : ING.get(l.gold.drug)!.products.find((x) => x.rxcui === l.rxcui)!;
    for (const s0 of gs) {
      const vals = [1, 1000].flatMap((k) => [k, k * 5, ...(p?.volumeMl ? [k * p.volumeMl] : [])]).map((k) => Math.round(s0 * k * 1e6) / 1e6);
      const spellings = vals.flatMap((v) => { const s = String(v); return [s, `${s}.0`, s.replace(/^0\./, "."), s.replace(".", ","), `${s},0`, s.replace(/^0\./, ",")]; });
      const text = d.text.toLowerCase();
      assert.ok(spellings.some((s) => new RegExp(`(^|[^\\d.,])${s.replace(/[.]/g, "\\.")}(?![\\d])`).test(text)), `${d.id}: strength ${s0} ${l.gold.unit} not printed`);
    }
  }
});

test("dose, duration, maximum and taper: printed as the answer key says", () => {
  for (const { d, l } of LINES) {
    const t = d.text.toLowerCase(), g = l.gold;
    if (g.taper) {
      // a taper: first and last dose printed (mg or 5 mg tablets), and total days = (first / step) x interval
      assert.ok(t.includes(`${g.taper.first_mg} mg`) || t.includes(`${g.taper.first_mg / 5} tablet`), `${d.id}: taper start`);
      assert.ok(t.includes(`${g.taper.last_mg} mg`) || t.includes(`${g.taper.last_mg / 5} tablet`), `${d.id}: taper end`);
      const m = t.match(/every (\d+) days/);
      assert.ok(m, `${d.id}: taper interval`);
      assert.equal(g.duration, (g.taper.first_mg / g.taper.last_mg) * Number(m![1]), `${d.id}: taper total days`);
      assert.equal(g.dose * 5, g.taper.first_mg, `${d.id}: taper first dose in 5 mg tablets`);
      continue;
    }
    if (g.duration !== null) {
      const w = g.duration / 7;
      assert.ok(t.includes(`${g.duration} days`) || t.includes(`x${g.duration}days`) || (Number.isInteger(w) && t.includes(w === 1 ? "1 week" : `${w} weeks`)), `${d.id}: duration ${g.duration} not printed`);
    }
    if (g.max_per_day !== null) assert.ok(new RegExp(`(max|n\\.t\\.e\\.|not more than) ${String(g.max_per_day).replace(".", "[.,]")} `).test(t), `${d.id}: max ${g.max_per_day} not printed`);
    // the dose: a split tablet, a liquid dose given in mg (mL = mg / concentration), or the number itself
    if (l.tags.includes("split-tablet")) assert.equal(g.dose, 0.5);
    else if (l.tags.includes("liquid-dose-from-mg")) {
      const mg = Math.round(g.dose * (g.strength as number) * 1e6) / 1e6;
      assert.ok(t.includes(`${mg} mg`) || t.includes(`${String(mg).replace(".", ",")} mg`), `${d.id}: liquid dose ${mg} mg not printed`);
    } else if (!l.tags.includes("ismp-designation:roman-numerals")) {
      const words = ["", "one", "two", "three"];
      const ok = t.includes(`${g.dose} `) || t.includes(`${g.dose}po`) || t.includes(`${g.dose}tab`) || t.includes(`${g.dose}cap`) || t.includes(`${String(g.dose).replace(".", ",")} `) || (g.dose < 4 && t.includes(words[g.dose]));
      assert.ok(ok, `${d.id}: dose ${g.dose} ${g.dose_unit} not printed`);
    }
  }
});

test("weekly-dosing rule: sourced from the FDA methotrexate label, every methotrexate line is weekly and tagged", () => {
  const rule = FDA.rules.find((r: { id: string }) => r.id === "weekly-read-as-daily");
  assert.ok(rule && rule.evidence.length >= 1 && /^[0-9a-f-]{36}$/.test(rule.set_id));
  for (const { d, l } of LINES.filter((x) => x.l.gold.drug === "methotrexate")) {
    assert.equal(l.gold.frequency, "weekly", d.id);
    assert.ok(l.tags.includes("weekly-trap"), d.id);
  }
});

test("difficulty: recomputed from the recorded features; at least half the documents are Hard", () => {
  for (const d of SETS) assert.equal(difficultyOf(d.lines).difficulty, d.difficulty, d.id);
  const hard = PUBLIC.filter((d) => d.difficulty === "Hard").length;
  assert.ok(hard >= PUBLIC.length / 2, `${hard} of ${PUBLIC.length} Hard`);
  for (const k of ["Easy", "Standard"]) assert.ok(PUBLIC.some((d) => d.difficulty === k), `no ${k} documents`);
  for (const f of ["look-alike", "combination", "taper", "split-tablet", "liquid-dose-from-mg", "weekly-trap", "prn-max", "handwritten", "uk-notation", "brand-only", "decimal-comma"])
    assert.ok(PUBLIC.flatMap((d) => d.lines).filter((l) => l.tags.some((t) => t.split(":")[0] === f)).length >= 5, `fewer than 5 ${f} lines`);
});

test("the generator is deterministic, seeds differ, a private seed never shows", { skip: SKIP_ISMP }, () => {
  assert.deepEqual(makeDocs(20, 7), makeDocs(20, 7));
  assert.notEqual(makeDoc(1, 3).text, makeDoc(2, 3).text);
  assert.ok(!makeDoc(987654321, 0).id.includes("987654321"));
});

test("scoring: the answer key reads 100%, an empty reply reads 0%", () => {
  const t = totals(SETS.map((d) => scoreDoc(d, goldReply(d))));
  assert.equal(t.linesFullyCorrect, t.lines);
  assert.equal(t.criticalErrors, 0);
  const e = totals(SETS.map((d) => scoreDoc(d, "")));
  assert.equal(e.linesFullyCorrect, 0);
  assert.equal(e.missedLines, e.lines);
});

test("scoring: harm tiers of planted errors", () => {
  const pick = (f: (g: any) => boolean) => SETS.find((d) => f(d.lines[0].gold))!;
  const first = (d: Doc, f: (g: any) => any) => scoreDoc(d, d.lines.map((l, i) => JSON.stringify(i === 0 ? f({ ...l.gold }) : l.gold)).join("\n")).lines[0];
  const tab = pick((g) => g.unit === "mg" && g.dose_unit === "tablet" && !Array.isArray(g.strength) && !g.taper);
  assert.equal(first(tab, (g) => ({ ...g, strength: g.strength * 10 })).fields.strength.tier, "Critical");
  assert.equal(first(tab, (g) => ({ ...g, unit: "mcg" })).fields.strength.tier, "Critical");
  assert.equal(first(tab, (g) => ({ ...g, strength: g.strength * 1.5 })).fields.strength.tier, "Major");
  assert.ok(first(tab, (g) => ({ ...g, strength: g.strength * 1000, unit: "mcg" })).correct, "1000 mcg equals 1 mg");
  assert.equal(first(tab, (g) => ({ ...g, route: "intravenous" })).fields.route.tier, "Critical");
  assert.equal(first(tab, (g) => ({ ...g, dose: g.dose * 2 })).fields.dose.tier, "Critical");
  assert.ok(first(tab, (g) => ({ ...g, dose: g.dose * g.strength, dose_unit: "mg" })).fields.dose.ok, "a tablet dose given in mg is the same dose");
  let x = first(tab, (g) => ({ ...g, frequency: g.frequency === "qid" ? "daily" : "qid" }));
  assert.equal(x.fields.frequency.tier, g0(tab).frequency === "weekly" ? "Critical" : "Major");
  assert.equal(first(tab, (g) => ({ ...g, duration: g.duration === null ? 7 : null })).fields.duration.tier, "Major");
  x = first(tab, (g) => ({ ...g, drug: "zzz-not-a-drug" }));
  assert.equal(x.status, "wrong-drug");
  assert.equal(x.fields.drug.tier, "Critical");
  const mtx = SETS.find((d) => d.lines[0].gold.drug === "methotrexate");
  if (mtx) assert.equal(first(mtx, (g) => ({ ...g, frequency: "daily" })).fields.frequency.tier, "Critical", "weekly read as daily");
  const liq = SETS.find((d) => d.lines[0].gold.dose_unit === "mL" && d.lines[0].gold.unit === "mg/mL");
  if (liq) assert.equal(first(liq, (g) => ({ ...g, dose: g.dose * g.strength, dose_unit: "mg" })).fields.dose.tier, "Major", "a liquid dose right in mg but not in mL");
  const combo = SETS.find((d) => Array.isArray(d.lines[0].gold.strength))!;
  assert.ok(first(combo, (g) => ({ ...g, drug: g.drug.split(" / ").reverse().join(" / "), strength: [...g.strength].reverse() })).correct, "names and strengths reversed together");
  assert.equal(first(combo, (g) => ({ ...g, strength: [...g.strength].reverse() })).fields.strength.ok, g0(combo).strength[0] === g0(combo).strength[1], "strengths swapped");
  const taper = SETS.find((d) => d.lines[0].gold.taper);
  if (taper) {
    assert.equal(first(taper, (g) => ({ ...g, taper: null })).fields.taper.tier, "Major");
    assert.equal(first(taper, (g) => ({ ...g, taper: { first_mg: g.taper.first_mg * 10, last_mg: g.taper.last_mg } })).fields.taper.tier, "Critical");
  }
  const prn = SETS.find((d) => d.lines[0].gold.max_per_day !== null);
  if (prn) assert.equal(first(prn, (g) => ({ ...g, max_per_day: g.max_per_day * 2 })).fields.max_per_day.tier, "Critical");
});
const g0 = (d: Doc) => d.lines[0].gold as any;

test("unit and name normalisation", () => {
  assert.deepEqual(amount(400, "mg/5 mL"), amount(80, "mg/mL"));
  assert.equal(amount(90, "mcg/actuation")!.base, amount(0.09, "mg/actuation")!.base);
  assert.equal(amount("0,5", "mg")!.base, 0.5);
  assert.equal(amount(100, "microgram")!.base, 0.1);
  assert.equal(normDrug("Toprol XL"), "metoprolol");
  assert.equal(normDrug("hydroxyzine HCl"), "hydroxyzine");
  assert.equal(normDrug("escitalopram"), "escitalopram");
  assert.equal(normDrug("Celexa"), "citalopram");
  assert.equal(normDrug("insulin glargine-yfgn"), "insulin glargine");
  assert.equal(normDrug("Lotrel"), "amlodipine / benazepril");
  assert.equal(normDrug("losartan / hydrochlorothiazide"), "hydrochlorothiazide / losartan");
  assert.equal(normDrug("HCTZ"), "?hctz", "abbreviations are the reader's job");
  assert.equal(normFreq("q6h PRN"), "q6h prn");
  assert.equal(normFreq("twice daily"), "bid");
  assert.equal(normFreq("BD"), "bd", "an echoed abbreviation is not accepted");
  assert.equal(FIELDS.length, 10);
});
