/* The follow-up rules reproduce the guidelines' own tables, cell by cell. Sources and the copies read: "Sources" in README.md.
   Run: npx tsx --test tracks/radiology-reports/test/ */
import { test } from "node:test";
import assert from "node:assert/strict";
import { fleischner, fleischnerDiameter, tiradsPoints, tiradsLevel, tiradsRec, adrenal, renalCyst, simpleCystHU, TIRADS_POINTS } from "../guidelines.mts";

test("Fleischner 2017 Table 1, solid nodules: every cell (single and multiple, low and high risk, three size bands)", () => {
  // [type, multiple, mean mm, risk, expected first interval, table text]
  const table: [boolean, number, "low" | "high", [number, number] | null, string][] = [
    [false, 5, "low", null, "No routine follow-up"],
    [false, 5, "high", [12, 12], "Optional CT at 12 months"],
    [false, 6, "low", [6, 12], "CT at 6-12 months, then consider CT at 18-24 months"],
    [false, 8, "low", [6, 12], "CT at 6-12 months, then consider CT at 18-24 months"],
    [false, 7, "high", [6, 12], "CT at 6-12 months, then CT at 18-24 months"],
    [false, 9, "low", [3, 3], "Consider CT at 3 months, PET/CT, or tissue sampling"],
    [false, 9, "high", [3, 3], "Consider CT at 3 months, PET/CT, or tissue sampling"],
    [true, 4, "low", null, "No routine follow-up"],
    [true, 4, "high", [12, 12], "Optional CT at 12 months"],
    [true, 6, "low", [3, 6], "CT at 3-6 months, then consider CT at 18-24 months"],
    [true, 12, "low", [3, 6], "CT at 3-6 months, then consider CT at 18-24 months"],
    [true, 8, "high", [3, 6], "CT at 3-6 months, then at 18-24 months"],
    [true, 15, "high", [3, 6], "CT at 3-6 months, then at 18-24 months"],
  ];
  for (const [multiple, mm, risk, months, text] of table) {
    const r = fleischner("solid", multiple, mm, risk);
    assert.deepEqual(r.months, months, `${multiple ? "multiple" : "single"} ${mm} mm ${risk}`);
    assert.equal(r.text, text);
  }
});

test("Fleischner 2017 Table 1, subsolid nodules", () => {
  assert.equal(fleischner("ground-glass", false, 5, "low").months, null);
  assert.deepEqual(fleischner("ground-glass", false, 7, "high").months, [6, 12]);
  assert.match(fleischner("ground-glass", false, 10, "low").text, /CT at 6-12 months to confirm persistence, then CT every 2 years until 5 years/);
  assert.equal(fleischner("part-solid", false, 4, "high").months, null);
  assert.deepEqual(fleischner("part-solid", false, 9, "low").months, [3, 6]);
  assert.match(fleischner("part-solid", false, 9, "low").text, /annual CT should be performed for 5 years/);
  assert.deepEqual(fleischner("ground-glass", true, 4, "low").months, [3, 6]);
  assert.match(fleischner("ground-glass", true, 4, "low").text, /consider CT at 2 and 4 years/);
  assert.deepEqual(fleischner("part-solid", true, 8, "low").months, [3, 6]);
  // risk never changes a subsolid row
  for (const t of ["ground-glass", "part-solid"] as const) for (const mm of [3, 5, 7, 12]) assert.deepEqual(fleischner(t, false, mm, "low"), fleischner(t, false, mm, "high"));
  assert.throws(() => fleischner("ground-glass", false, 6, "low")); // the boundary the copies disagree on is never printed
});

test("Fleischner footnote: size is the average of the long and short axes", () => {
  assert.equal(fleischnerDiameter(9, 5), 7);
  assert.equal(fleischnerDiameter(6, 6), 6);
  assert.throws(() => fleischnerDiameter(9, 6));
});

test("ACR TI-RADS Fig 1: the points of every feature", () => {
  assert.deepEqual(TIRADS_POINTS.composition, { "cystic or almost completely cystic": 0, spongiform: 0, "mixed cystic and solid": 1, "solid or almost completely solid": 2 });
  assert.deepEqual(TIRADS_POINTS.echogenicity, { anechoic: 0, "hyperechoic or isoechoic": 1, hypoechoic: 2, "very hypoechoic": 3 });
  assert.deepEqual(TIRADS_POINTS.shape, { "wider-than-tall": 0, "taller-than-wide": 3 });
  assert.deepEqual(TIRADS_POINTS.margin, { smooth: 0, "ill-defined": 0, "lobulated or irregular": 2, "extra-thyroidal extension": 3 });
  assert.deepEqual(TIRADS_POINTS.foci, { "none or large comet-tail artifacts": 0, macrocalcifications: 1, "peripheral (rim) calcifications": 2, "punctate echogenic foci": 3 });
});

test("ACR TI-RADS: point totals to levels (0 TR1, 2 TR2, 3 TR3, 4-6 TR4, 7+ TR5)", () => {
  assert.equal(tiradsLevel(0), 1); assert.equal(tiradsLevel(2), 2); assert.equal(tiradsLevel(3), 3);
  for (const p of [4, 5, 6]) assert.equal(tiradsLevel(p), 4);
  for (const p of [7, 9, 14]) assert.equal(tiradsLevel(p), 5);
  assert.throws(() => tiradsLevel(1));
});

test("ACR TI-RADS: the white paper's worked examples", () => {
  // "a 2.0-cm markedly hypoechoic papillary carcinoma ... 2 points for solid composition and 3 for marked hypoechogenicity, totaling 5 points (TR4)"
  const a = tiradsPoints({ composition: "solid or almost completely solid", echogenicity: "very hypoechoic", shape: "wider-than-tall", margin: "smooth", foci: [] });
  assert.equal(a, 5); assert.equal(tiradsLevel(a), 4);
  // 3 for shape, 2 for solid composition, 1 for isoechogenicity, 3 for punctate echogenic foci: 9 points (TR5)
  const b = tiradsPoints({ composition: "solid or almost completely solid", echogenicity: "hyperechoic or isoechoic", shape: "taller-than-wide", margin: "smooth", foci: ["punctate echogenic foci"] });
  assert.equal(b, 9); assert.equal(tiradsLevel(b), 5);
  // spongiform: "Do not add further points for other categories"
  assert.equal(tiradsPoints({ composition: "spongiform", echogenicity: "hypoechoic", shape: "taller-than-wide", margin: "smooth", foci: [] }), 0);
  // echogenic foci: choose all that apply
  assert.equal(tiradsPoints({ composition: "mixed cystic and solid", echogenicity: "hypoechoic", shape: "wider-than-tall", margin: "smooth", foci: ["macrocalcifications", "punctate echogenic foci"] }), 7);
});

test("ACR TI-RADS Fig 1: FNA and follow thresholds, at and either side of each one", () => {
  const cases: [number, number, "FNA" | "follow" | "none"][] = [
    [1, 5.0, "none"], [2, 4.0, "none"],
    [3, 2.5, "FNA"], [3, 2.4, "follow"], [3, 1.5, "follow"], [3, 1.4, "none"],
    [4, 1.5, "FNA"], [4, 1.4, "follow"], [4, 1.0, "follow"], [4, 0.9, "none"],
    [5, 1.0, "FNA"], [5, 0.9, "follow"], [5, 0.5, "follow"], [5, 0.4, "none"],
  ];
  for (const [lvl, cm, want] of cases) {
    const r = tiradsRec(lvl, cm);
    const got = r.fna ? "FNA" : r.months ? "follow" : "none";
    assert.equal(got, want, `TR${lvl} ${cm} cm`);
    if (got === "follow") assert.deepEqual(r.months, [12, 12]); // first scan at 1 year for TR3, TR4 and TR5
  }
});

test("ACR adrenal white paper 2017", () => {
  assert.equal(adrenal({ sizeMm: 9, unenhancedHU: null, cancerHistory: false, stableMonths: null }).months, null);
  assert.equal(adrenal({ sizeMm: 9, unenhancedHU: 30, cancerHistory: true, stableMonths: null }).months, null); // under 1 cm: need not be pursued
  assert.equal(adrenal({ sizeMm: 28, unenhancedHU: 10, cancerHistory: false, stableMonths: null }).rule, "AD-lipid-rich");
  assert.equal(adrenal({ sizeMm: 15, unenhancedHU: -5, cancerHistory: false, stableMonths: null }).months, null);
  assert.equal(adrenal({ sizeMm: 15, unenhancedHU: null, cancerHistory: false, stableMonths: 13 }).rule, "AD-stable-1y");
  assert.deepEqual(adrenal({ sizeMm: 15, unenhancedHU: null, cancerHistory: false, stableMonths: null }).months, [12, 12]);
  assert.deepEqual(adrenal({ sizeMm: 20, unenhancedHU: null, cancerHistory: false, stableMonths: null }).months, [12, 12]);
  assert.throws(() => adrenal({ sizeMm: 25, unenhancedHU: null, cancerHistory: false, stableMonths: null })); // 2 to 4 cm: not encoded
  assert.throws(() => adrenal({ sizeMm: 15, unenhancedHU: null, cancerHistory: true, stableMonths: null })); // cancer history: not encoded
  assert.throws(() => adrenal({ sizeMm: 15, unenhancedHU: null, cancerHistory: false, stableMonths: 6 }));
});

test("ACR renal white paper 2018: Bosniak I and II need no follow-up, IIF first at 6 months", () => {
  assert.equal(renalCyst("I").months, null);
  assert.equal(renalCyst("II").months, null);
  assert.deepEqual(renalCyst("IIF").months, [6, 6]);
  assert.ok(simpleCystHU(-10) && simpleCystHU(20) && simpleCystHU(0));
  assert.ok(!simpleCystHU(21) && !simpleCystHU(-11));
});
