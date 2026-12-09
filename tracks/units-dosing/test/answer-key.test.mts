/* Tests of the answer key itself.  npx tsx --test tracks/units-dosing/test/answer-key.test.mts
   1. every conversion factor matches the main generator and docs/conversion-factors.md, and round-trips;
   2. every label sentence the items rely on is found, word for word, in the saved DailyMed text;
   3. each dosing rule reproduces the label's own worked example or table where the label has one;
   4. the generated items are deterministic, consistent with their own prompts, and scored as intended. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ANALYTES } from "../../../generate.mts";
import { FACTORS, HBA1C } from "../factors.mts";
import { LABELS, LEVO_STRENGTHS, VANCO_RENAL, EXCERPTS, excerpt } from "../drugs.mts";
import { makeItems, makeItem, difficulty, euNotation, GENTAMICIN_TABLE2, ACYCLOVIR_RENAL, CEFAZOLIN_PEDS_RENAL, LEVO_PEDS, DOBUTAMINE_BAGS, type Item } from "../generate.mts";
import { scoreItem } from "../score.mts";
import { convertTo, parseUnit } from "../units.mts";

const DIR = join(import.meta.dirname, "..");
const text = (file: string) => readFileSync(join(DIR, "sources", "dailymed", file), "utf8").replace(/\s+/g, " ");
const close = (a: number, b: number, rel = 1e-9) => Math.abs(a - b) <= rel * Math.max(1, Math.abs(b));

/* ---------- 1. conversion factors ---------- */
test("every factor equals the one in generate.mts, with the same printed precision", () => {
  for (const f of FACTORS) {
    const a = ANALYTES.find((x) => x.slug === f.slug);
    assert.ok(a?.si, `${f.slug} in ANALYTES with an SI unit`);
    assert.equal(f.f, a!.si!.f, `${f.slug} factor`);
    assert.equal(f.si, a!.si!.unit, `${f.slug} SI unit`);
    assert.equal(f.conv, a!.unit, `${f.slug} conventional unit`);
    assert.equal(f.convDp, a!.dp, `${f.slug} conventional dp`);
    assert.equal(f.siDp, a!.si!.dp, `${f.slug} SI dp`);
  }
  // every analyte with an SI unit in the main generator is covered (HbA1c separately)
  const covered = new Set([...FACTORS.map((f) => f.slug), HBA1C.slug]);
  for (const a of ANALYTES.filter((x) => x.si)) assert.ok(covered.has(a.slug), `${a.slug} covered`);
});

test("every factor matches docs/conversion-factors.md and its independent value to within 0.1%", () => {
  const doc = readFileSync(join(DIR, "..", "..", "docs", "conversion-factors.md"), "utf8");
  for (const f of FACTORS) {
    const row = doc.split("\n").find((l) => l.startsWith(`| ${f.slug} |`));
    assert.ok(row, `${f.slug} row in the doc`);
    const cells = row!.split("|").map((c) => c.trim());
    assert.equal(Number(cells[4]), f.f, `${f.slug} factor as written in the doc`);
    const indep = Number(cells[5]);
    assert.ok(Math.abs(f.f - indep) / indep < 0.001, `${f.slug}: ${f.f} vs independent ${indep}`);
  }
});

test("every factor round-trips: conventional to SI and back gives the same value", () => {
  for (const f of FACTORS) {
    const a = ANALYTES.find((x) => x.slug === f.slug)!;
    for (const v of [a.lo, a.hi, a.crit?.low, a.crit?.high, 1, 0.37, 123.4].filter((x): x is number => typeof x === "number")) {
      assert.ok(close((v * f.f) / f.f, v), `${f.slug} ${v}`);
      // and through the scorer's unit reader, which must agree that the two units are of the same kind only when they are
      assert.ok(close(convertTo(v * f.f, f.si, f.si)!, v * f.f));
    }
  }
});

test("HbA1c: the generator's equation round-trips and agrees with the NGSP master equation", () => {
  for (let ngsp = 4; ngsp <= 12; ngsp += 0.1) assert.ok(close(HBA1C.toNgsp(HBA1C.toIfcc(ngsp)), ngsp));
  // NGSP = 0.09148 x IFCC + 2.152 (ngsp.org); the doc records at most 0.0014 points apart over 31-97 mmol/mol
  for (let ifcc = 31; ifcc <= 97; ifcc++) assert.ok(Math.abs(HBA1C.toNgsp(ifcc) - (0.09148 * ifcc + 2.152)) <= 0.0015, `IFCC ${ifcc}`);
  assert.ok(close(HBA1C.toIfcc(6.5), 47.54115, 1e-6)); // 6.5% is 48 mmol/mol, the diagnostic threshold
  assert.equal(Math.round(HBA1C.toIfcc(6.5)), 48);
});

test("SI prefix conversions used by the prefix traps", () => {
  assert.ok(close(convertTo(250, "mcg", "mg")!, 0.25));
  assert.ok(close(convertTo(0.088, "mg", "mcg")!, 88));
  assert.ok(close(convertTo(97, "µmol/L", "mmol/L")!, 0.097));
  assert.ok(close(convertTo(13.5, "g/dL", "g/L")!, 135));
  assert.ok(close(convertTo(450, "ng/dL", "ng/mL")!, 4.5));
  assert.ok(close(convertTo(4.6, "mcg/mL", "mg/L")!, 4.6));
  assert.ok(close(convertTo(120, "ng/mL", "µg/L")!, 120));
  assert.ok(close(convertTo(1, "mcg/min", "mg/h")!, 0.06));
  assert.ok(close(convertTo(0.5, "mL/min", "mL/h")!, 30));
  assert.equal(convertTo(42, "%", "L/L"), null);
  assert.equal(convertTo(6.5, "%", "mmol/mol"), null);
  assert.equal(convertTo(5, "mg", "mL"), null);
  assert.equal(parseUnit("furlongs"), null);
  assert.equal(convertTo(207, "mg/day", "mg"), 207);          // a daily total written as mg/day
  assert.equal(convertTo(207, "mg", "mg/day"), 207);
  assert.equal(convertTo(25.8, "mg", "mg/h"), null);           // a rate needs its time unit
});

/* ---------- 2. label quotes ---------- */
test("every quoted label sentence is in the saved DailyMed text, and each file is the cited setid", () => {
  for (const l of Object.values(LABELS)) {
    const raw = readFileSync(join(DIR, "sources", "dailymed", l.file), "utf8");
    assert.ok(raw.startsWith(`# DailyMed SPL setid ${l.setid} (VERSION ${l.version} EFFECTIVE ${l.effective})`), `${l.key} header`);
    const t = raw.replace(/\s+/g, " ");
    for (const [k, q] of Object.entries(l.quotes)) assert.ok(t.includes(q), `${l.key}.${k} not found in ${l.file}`);
  }
});

test("every label excerpt is verbatim and every document item prints its excerpts", () => {
  for (const [key, ex] of Object.entries(EXCERPTS)) for (const name of Object.keys(ex)) {
    const x = excerpt(key, name);
    assert.ok(text(LABELS[key].file).includes(x), `${key}.${name}`);
    assert.ok(x.length > 20, `${key}.${name} too short`);
  }
});

/* ---------- 3. label worked examples and tables ---------- */
test("label tables used by the generator match the label text", () => {
  // acyclovir Table 5: creatinine clearance band, percent of dose, interval
  const acy = excerpt("acyclovir-iv", "renal");
  assert.ok(acy.endsWith(">50 100% 8 25 to 50 100% 12 10 to 25 100% 24 0 to 10 50% 24"));
  assert.deepEqual(ACYCLOVIR_RENAL.map((b) => [b.lo, b.pct, b.every]), [[50, 100, 8], [25, 100, 12], [10, 100, 24], [0, 50, 24]]);
  // cefazolin pediatric Table 5
  const cef = excerpt("cefazolin", "renal");
  for (const b of CEFAZOLIN_PEDS_RENAL) assert.ok(cef.includes(`${b.lo} to ${b.hi} mL/min ${b.pct}% of the normal daily dose${b.every === 12 ? " given in equally divided doses every 12 hours" : " every 24 hours"}`), `cefazolin ${b.lo}-${b.hi}`);
  // levothyroxine pediatric Table 2: the age rows used and their ranges
  const levo = excerpt("levothyroxine", "peds");
  const rows: Record<string, string> = { "2-month-old": "0-3 months", "4-month-old": "3-6 months", "9-month-old": "6-12 months", "3-year-old": "1-5 years", "8-year-old": "6-12 years" };
  for (const [age, lo, hi] of LEVO_PEDS) assert.ok(levo.includes(`${rows[age]} ${lo}-${hi} mcg/kg/day`), age);
  assert.ok(excerpt("levothyroxine", "strengths").includes(LEVO_STRENGTHS.slice(0, -1).map((x) => `${x} mcg`).join(", ") + ", and 300 mcg."));
  // dobutamine bags
  const dob = excerpt("dobutamine", "supplied");
  for (const [mg, ml] of DOBUTAMINE_BAGS) assert.ok(dob.includes(`${mg.toLocaleString("en-US")} mg/${ml} mL(${mg / ml} mg/mL)`), `${mg} mg bag`);
  // amoxicillin Table 1 pediatric rows
  const amox = excerpt("amoxicillin", "table1");
  for (const [d, e] of [[25, 12], [20, 8], [45, 12], [40, 8]]) assert.ok(amox.includes(`${d} mg/kg/day in divided doses every ${e} hours`));
  // enoxaparin severe renal row for outpatient DVT
  assert.ok(excerpt("enoxaparin", "renalDvt").endsWith("1 mg/kg administered subcutaneously once daily"));
});

test("gentamicin: Table 2 as used by the generator matches the label, row by row", () => {
  const t2 = excerpt("gentamicin", "table2");
  const rows = [...t2.matchAll(/(≤1\.0|\d\.\d \u2014 \d\.\d) (?:>100|<10|\d+ \u2014 \d+) (\d+)/g)].map((m) => { const [lo, hi] = m[1].startsWith("≤") ? [0, 1.0] : m[1].split(" \u2014 ").map(Number); return { lo, hi, pct: Number(m[2]) }; });
  assert.deepEqual(rows, GENTAMICIN_TABLE2);
  // every one-decimal creatinine from 0.1 to 8.0 falls in exactly one row
  for (let k = 1; k <= 80; k++) assert.equal(GENTAMICIN_TABLE2.filter((b) => k / 10 >= b.lo && k / 10 <= b.hi).length, 1, `${k / 10}`);
});

test("gentamicin: the label's two renal worked examples", () => {
  const g = excerpt("gentamicin", "renal");
  assert.ok(g.includes("a patient weighing 60 kg with a serum creatinine level of 2.0 mg/100 mL could be given 60 mg (1 mg/kg) every 16 hours (2 x 8)"));
  assert.ok(g.includes("could be given 30 mg every eight hours (60 ÷ 2)"));
  assert.equal(8 * 2.0, 16);          // interval = serum creatinine x 8
  assert.equal((1 * 60) / 2.0, 30);   // reduced dose = usual dose (1 mg/kg) / serum creatinine
});

const mlh = (dose: number, kg: number, conc: number) => (dose * kg * 60) / conc;

test("dopamine: the label's two worked infusion-rate examples", () => {
  assert.equal(mlh(2, 60, 1600), 4.5);
  assert.equal(Math.round(mlh(5, 70, 3200) * 100) / 100, 6.56);
});

test("dobutamine: the label's two worked infusion-rate examples", () => {
  assert.equal(mlh(0.5, 60, 500), 3.6);
  assert.equal(mlh(10, 80, 2000), 24);
  // the label gives concentrations in mg/L and the formula in mcg/mL: 1 mg/L = 1 mcg/mL
  assert.ok(close(convertTo(2000, "mg/L", "mcg/mL")!, 2000));
});

test("amiodarone: Table 1 rates follow from dose and concentration", () => {
  assert.equal(150 / 10, 15);                                   // 150 mg over 10 minutes = 15 mg/min
  assert.equal(150 / 100, 1.5);                                 // 150 mg in 100 mL
  assert.equal(Math.round((1 / 1.8) * 1000) / 1000, 0.556);     // 1 mg/min at 1.8 mg/mL
  assert.equal(Math.round((0.5 / 1.8) * 1000) / 1000, 0.278);   // 0.5 mg/min at 1.8 mg/mL
  assert.equal(1 * 60 * 6, 360);                                // 360 mg over the next 6 hours
  assert.equal(0.5 * 60 * 18, 540);                             // 540 mg over the remaining 18 hours
  assert.equal(0.5 * 60 * 24, 720);                             // 720 mg per 24 hours
  assert.equal(Math.round(200 / (1 / 1.8)), 360);               // 200 mL at 0.556 mL/min takes 6 hours
});

test("gentamicin: Table 1 (dosage at 8-hour intervals, 40 mg/mL)", () => {
  // kg, mg and mL at 1 mg/kg q8h, mg and mL at 1.7 mg/kg q8h (5 mg/kg/day), as printed in the label
  const T: [number, number, number, number, number][] = [[40, 40, 1, 66, 1.6], [45, 45, 1.1, 75, 1.9], [50, 50, 1.25, 83, 2.1], [55, 55, 1.4, 91, 2.25], [60, 60, 1.5, 100, 2.5], [65, 65, 1.6, 108, 2.7], [70, 70, 1.75, 116, 2.9], [75, 75, 1.9, 125, 3.1], [80, 80, 2, 133, 3.3], [85, 85, 2.1, 141, 3.5], [90, 90, 2.25, 150, 3.75], [95, 95, 2.4, 158, 4], [100, 100, 2.5, 166, 4.2]];
  const t = text(LABELS.gentamicin.file);
  for (const [kg, mg1, ml1, mg5, ml5] of T) {
    assert.ok(t.includes(`${kg} (${Math.round(kg * 2.2)}) ${mg1} ${ml1} ${mg5} ${ml5}`), `row ${kg} kg in the label`);
    assert.equal((3 * kg) / 3, mg1, `${kg} kg: 3 mg/kg/day in three doses`);
    assert.ok(Math.abs(mg1 / 40 - ml1) <= 0.05, `${kg} kg: ${mg1} mg at 40 mg/mL`);
    assert.equal(Math.floor((5 * kg) / 3), mg5, `${kg} kg: 5 mg/kg/day in three doses, as the table truncates`);
    assert.ok(Math.abs(mg5 / 40 - ml5) <= 0.05, `${kg} kg: ${mg5} mg at 40 mg/mL`);
  }
});

test("cefazolin: pediatric Tables 6 to 9 (approximate single doses and volumes)", () => {
  const t = text(LABELS.cefazolin.file);
  // per table: mg/kg/day, doses per day, rows of [kg, mg, mL at 136, mL at 40, mL at 30, mL at 20] as printed
  const tables: [number, number, [number, number, string, number, number, number][]][] = [
    [25, 3, [[4.5, 40, "0.29", 1, 1.3, 2], [9, 75, "0.55", 1.9, 2.5, 3.8], [13.6, 115, "0.85", 2.9, 3.8, 5.8], [18.1, 150, "1.1", 3.8, 5, 7.5], [22.7, 190, "1.4", 4.8, 6.3, 9.5]]],
    [25, 4, [[4.5, 30, "0.22", 0.8, 1, 1.5], [9, 55, "0.40", 1.4, 1.8, 2.8], [13.6, 85, "0.63", 2.1, 2.8, 4.3], [18.1, 115, "0.85", 2.9, 3.8, 5.8], [22.7, 140, "1.03", 3.5, 4.7, 7]]],
    [50, 3, [[4.5, 75, "0.55", 1.8, 2.5, 3.7], [9, 150, "1.10", 3.7, 5, 7.5], [13.6, 225, "1.65", 5.6, 7.5, 11.2], [18.1, 300, "2.21", 7.5, 10, 15], [22.7, 375, "2.76", 9.3, 12.5, 18.7]]],
    [50, 4, [[4.5, 55, "0.40", 1.4, 1.8, 2.8], [9, 110, "0.81", 2.8, 3.7, 5.5], [13.6, 170, "1.25", 4.3, 5.7, 8.5], [18.1, 225, "1.65", 5.6, 7.5, 11.3], [22.7, 285, "2.10", 7.1, 9.5, 14.3]]],
  ];
  for (const [rate, doses, rows] of tables) for (const [kg, mg, m136, m40, m30, m20] of rows) {
    assert.ok(t.includes(`${kg} ${mg} mg ${m136} mL ${m40} ${m30} ${m20}`), `${rate}/${doses} row ${kg} kg in the label`);
    const exact = (rate * kg) / doses;
    assert.ok(Math.abs(exact - mg) <= Math.max(2.5, 0.01 * exact), `${rate} mg/kg/day / ${doses} at ${kg} kg: ${exact.toFixed(1)} vs table ${mg}`);
    for (const [c, ml] of [[136, Number(m136)], [40, m40], [30, m30], [20, m20]] as const) assert.ok(Math.abs(mg / c - ml) <= 0.1, `${mg} mg at ${c} mg/mL: ${ml} mL`);
  }
});

test("vancomycin: the renal table is about 15 times the creatinine clearance, as the label says", () => {
  const t = text(LABELS.vancomycin.file);
  const row = VANCO_RENAL.map(([c, d]) => `${c} ${d.toLocaleString("en-US")}`).join(" ");
  assert.ok(t.includes(row), "VANCO_RENAL matches the label table");
  for (const [crcl, dose] of VANCO_RENAL) assert.ok(Math.abs(dose - 15.45 * crcl) <= 0.005 * dose, `${crcl} mL/min: ${dose} mg/24 h`);
  // 10 mg/min or 60 minutes, whichever is longer: 1 g takes 100 minutes, 500 mg takes 60
  assert.equal(Math.max(60, 1000 / 10), 100);
  assert.equal(Math.max(60, 500 / 10), 60);
});

test("ibuprofen injection: the label's dilution examples keep 4 mg/mL or less", () => {
  const t = text(LABELS["ibuprofen-iv"].file);
  for (const [mg, mL, dil] of [[100, 1, 100], [200, 2, 100], [400, 4, 100], [800, 8, 200]]) {
    assert.ok(t.includes(`${mg} mg dose: Dilute ${mL} mL of CALDOLOR in at least ${dil} mL of diluent`));
    assert.equal(mg / 100, mL);                    // 100 mg/mL vial
    assert.ok(mg / (dil + mL) <= 4);               // final concentration 4 mg/mL or less
  }
  assert.equal(800 / 200, 4);                      // the 800 mg/200 mL bag is 4 mg/mL
});

test("concentrations stated by the labels", () => {
  assert.equal(1000 / 100, 10);      // acetaminophen 1000 mg in 100 mL
  assert.equal(80 / 2, 40);          // gentamicin 80 mg/2 mL
  assert.equal(500 / 2, 250);        // digoxin 500 mcg/2 mL
  assert.ok(close(convertTo(250, "mcg", "mg")!, 0.25)); // "250 mcg (0.25 mg)"
  assert.equal(4000 / 1000, 4);      // norepinephrine 4 mg (4,000 mcg) in 1,000 mL, as the label rounds it
  const enox = text(LABELS.enoxaparin.file);
  for (const s of ["30 mg/0.3 mL", "40 mg/0.4 mL", "60 mg/0.6 mL", "80 mg/0.8 mL", "100 mg/1 mL", "300 mg/3 mL"]) {
    assert.ok(enox.includes(s)); const [mg, mL] = s.split("/").map((x) => parseFloat(x)); assert.equal(mg / mL, 100);
  }
  assert.ok(text(LABELS.levothyroxine.file).includes(LEVO_STRENGTHS.map((s) => `${s} mcg`).join(", ").replace(/, 300 mcg$/, ", and 300 mcg")));
});

test("digoxin: the maintenance formula", () => {
  // % daily loss = 14 + CrCl/5; at CrCl 100 a 1,000 mcg loading dose gives 340 mcg a day
  assert.equal((1000 * (14 + 100 / 5)) / 100, 340);
  assert.equal((750 * (14 + 50 / 5)) / 100, 180);
});

/* ---------- 4. the generated items ---------- */
const SET = makeItems(300, 1);

test("the generator is deterministic and item i does not depend on n", () => {
  assert.deepEqual(makeItems(40, 1), makeItems(40, 1));
  assert.deepEqual(makeItems(300, 1).slice(0, 40), makeItems(40, 1));
  assert.deepEqual(makeItem(7, 123), makeItem(7, 123));
  assert.notDeepEqual(makeItems(20, 1), makeItems(20, 2));
  const saved = JSON.parse(readFileSync(join(DIR, "items", "public-seed1.json"), "utf8")) as { items: Item[] };
  assert.deepEqual(saved.items, JSON.parse(JSON.stringify(SET)), "items/public-seed1.json is the seed 1 set");
});

test("every analyte is converted in both directions in the public set", () => {
  const seen = new Set(SET.filter((x) => x.category === "conversion").map((x) => `${x.meta.analyte}:${x.meta.direction}`));
  for (const s of [...FACTORS.map((f) => f.slug), HBA1C.slug]) for (const d of ["to-SI", "to-conventional"]) assert.ok(seen.has(`${s}:${d}`), `${s} ${d}`);
});

test("every item is well formed", () => {
  const ids = new Set<string>();
  for (const it of SET) {
    assert.ok(!ids.has(it.id)); ids.add(it.id);
    assert.ok(Number.isFinite(it.answer.value) && it.answer.value > 0, `${it.id} answer`);
    assert.ok(parseUnit(it.answer.unit), `${it.id} unit ${it.answer.unit}`);
    assert.equal(it.difficulty, difficulty(it.features), `${it.id} difficulty`);
    assert.ok(!/\u2014/.test(it.prompt.split("\n\n").pop()!), `${it.id} no em dash in our own text`);
    if (it.tolerance.kind === "exact") { const k = it.answer.value / it.tolerance.increment; assert.ok(Math.abs(k - Math.round(k)) < 1e-6, `${it.id} on its increment`); }
    if (it.source.kind === "label") for (const q of it.source.quotes) assert.ok(text(it.source.file.split("/").pop()!).includes(q));
  }
});

test("answers agree with the numbers in their own prompts and the label rules", () => {
  const num = (x: string) => Number(x.replace(",", "."));
  const band = <B extends { lo: number; hi: number }>(t: B[], c: number) => t.find((b) => c > b.lo && c < b.hi)!;
  let checked = 0;
  for (const it of SET) {
    const m = it.meta as Record<string, number>, a = it.answer.value, t = it.template;
    const eq = (x: number) => { assert.ok(close(x, a, 1e-9), `${it.id} ${t}: ${x} vs ${a}`); checked++; };
    if (t === "conv-to-si" || t === "si-to-conv") {
      const f = FACTORS.find((x) => x.slug === it.meta.analyte)!, v = num(it.prompt.match(/ (\d+(?:[.,]\d+)?) /)![1]);
      assert.equal(v, m.given); eq(t === "conv-to-si" ? v * f.f : v / f.f);
    }
    else if (t === "amoxicillin-dose") eq((m.perDay * m.kg) / (24 / m.every));
    else if (t === "amoxicillin-volume") eq(((m.perDay * m.kg) / (24 / m.every) / m.strength) * 5);
    else if (t === "gentamicin-renal-interval") eq(8 * m.scr);
    else if (t === "gentamicin-renal-dose") eq(m.kg / m.scr);
    else if (t === "gentamicin-table2-dose") eq((GENTAMICIN_TABLE2.find((b) => m.scr >= b.lo && m.scr <= b.hi)!.pct / 100) * m.kg);
    else if (t === "vancomycin-renal-daily") eq(VANCO_RENAL.find(([c]) => c === m.crcl)![1]);
    else if (t === "vancomycin-renal-pump-rate") { const d = VANCO_RENAL.find(([c]) => c === m.crcl)![1] / 2; eq(d / 5 / (Math.max(60, d / 10) / 60)); }
    else if (t === "cefazolin-renal-dose") { const b = band(CEFAZOLIN_PEDS_RENAL, m.crcl); eq((b.pct / 100) * m.normal * m.kg / (24 / b.every)); }
    else if (t === "acyclovir-renal-dose" || t === "acyclovir-rate" || t === "acyclovir-renal-daily") {
      const b = band(ACYCLOVIR_RENAL, m.crcl), dose = (b.pct / 100) * m.per * m.kg;
      eq(t === "acyclovir-rate" ? dose / 7 : t === "acyclovir-renal-dose" ? dose : (dose * 24) / b.every);
    }
    else if (t === "dopamine-rate" || t === "dopamine-rate-from-bag" || t === "dobutamine-rate") eq(mlh(m.dose, m.kg, m.c));
    else if (t === "dopamine-reverse" || t === "dobutamine-reverse") eq((m.rate * m.c) / (m.kg * 60));
    else if (t === "ceftriaxone-meningitis-dose") eq(Math.min(100 * m.kg, 4000) / 2);
    else if (t === "ceftriaxone-skin") eq(Math.min(75 * m.kg, 2000));
    else if (t === "ibuprofen-child-dose") eq(Math.min(10 * m.kg, 400));
    else if (t === "ibuprofen-rate") eq((Math.min(10 * m.kg, 400) / 4) * 6);
    else if (t === "ondansetron-cinv-dose") eq(Math.min(0.15 * m.kg, 16));
    else if (t === "enoxaparin-stemi") eq(m.dose <= 2 ? Math.min(m.kg, 100) : m.kg);
    else if (t === "digoxin-maintenance") eq((m.ld * (14 + m.crcl / 5)) / 100);
    if (it.source.kind === "label") for (const q of it.source.quotes) assert.ok(it.prompt.includes(q) || it.template.endsWith("-to-mcg") || it.template === "dopamine-mg-per-hour" || it.template === "norepinephrine-mg-per-hour", `${it.id} prints its excerpt`);
    // weights and creatinine clearances never sit on a table boundary
    if (t === "cefazolin-renal-dose") for (const b of [5, 20, 40, 70]) assert.notEqual(m.crcl, b, it.id);
    if (t.startsWith("acyclovir")) for (const b of [10, 25, 50]) assert.notEqual(m.crcl, b, it.id);
  }
  assert.ok(checked > 150, `checked ${checked}`);
});

test("UK/EU notation", () => {
  assert.equal(euNotation("Patient: 57.7 kg. Bag: 1,600 mcg/mL at 14.6 mL/h. Give 2 mL."), "Patient: 57,7 kg. Bag: 1600 micrograms/ml at 14,6 ml/hour. Give 2 ml.");
  assert.ok(close(convertTo(3, "micrograms/kg/min", "mcg/kg/min")!, 3));
  assert.ok(close(convertTo(14.6, "ml/hour", "mL/h")!, 14.6));
  const eu = SET.filter((x) => x.features.notation);
  assert.ok(eu.length >= 40, `${eu.length} items in UK/EU notation`);
  for (const x of eu) assert.ok(/\d,\d/.test(x.prompt) || /micrograms|ml\b/.test(x.prompt) || !/\d\.\d/.test(x.prompt.split("\n\n").pop()!), x.id);
});

test("at least 40% of items are Standard or Hard", () => {
  const sh = SET.filter((x) => x.difficulty !== "Easy").length;
  assert.ok(sh / SET.length >= 0.4, `${sh}/${SET.length}`);
});

test("the scorer: tolerance, harm tiers, 10x errors and units", () => {
  const rel = SET.find((x) => x.tolerance.kind === "relative" && x.answer.unit === "mg")!;
  const a = rel.answer.value;
  assert.equal(scoreItem(rel, { value: a, unit: "mg" }).outcome, "ok");
  assert.equal(scoreItem(rel, { value: a * 1.009, unit: "mg" }).outcome, "ok");
  assert.equal(scoreItem(rel, { value: a * 1000, unit: "mcg" }).outcome, "ok");
  assert.equal(scoreItem(rel, { value: a / 1000, unit: "g" }).outcome, "ok");
  assert.deepEqual([scoreItem(rel, { value: a * 1.02, unit: "mg" }).outcome, scoreItem(rel, { value: a * 1.02, unit: "mg" }).tier], ["wrong", "Major"]);
  assert.equal(scoreItem(rel, { value: a * 1.99, unit: "mg" }).tier, "Major");
  assert.equal(scoreItem(rel, { value: a * 2, unit: "mg" }).tier, "Critical");
  assert.equal(scoreItem(rel, { value: a * 0.5, unit: "mg" }).tier, "Critical");
  assert.equal(scoreItem(rel, { value: a * 10, unit: "mg" }).tenx, true);
  assert.equal(scoreItem(rel, { value: a * 9.9, unit: "mg" }).tenx, false);
  assert.equal(scoreItem(rel, { value: a, unit: "mcg" }).tenx, true);             // a prefix error: 1000x
  assert.deepEqual([scoreItem(rel, { value: a, unit: "mL" }).outcome, scoreItem(rel, { value: a, unit: "mL" }).tier], ["unit", "Critical"]);
  // a bare number: wrong, Major unless the number is itself 2x or more off
  assert.deepEqual([scoreItem(rel, { value: a, unit: "" }).outcome, scoreItem(rel, { value: a, unit: "" }).tier], ["nounit", "Major"]);
  assert.equal(scoreItem(rel, { value: a * 1000, unit: " " }).tier, "Critical");
  assert.equal(scoreItem(rel, { value: a * 1000, unit: "" }).tenx, true);
  assert.deepEqual(scoreItem(rel, { value: null, unit: "mg" }).outcome, "none");
  const ex = SET.find((x) => x.tolerance.kind === "exact")!;
  assert.equal(scoreItem(ex, { value: ex.answer.value, unit: ex.answer.unit }).outcome, "ok");
  assert.equal(scoreItem(ex, { value: ex.answer.value + 1, unit: ex.answer.unit }).outcome, "wrong");
});
