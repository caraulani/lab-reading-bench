/* Follow-up rules used by the radiology-reports track. Every rule here is copied from a published guideline, and each one
   carries the id of the table row or sentence it comes from (see "Sources" in README.md for the full citations, the
   copies read on 9 Dec 2026 and their SHA-256). Nothing else in the generator recommends follow-up: a finding that no
   rule here covers gets no recommendation in the report.

   FS  = Fleischner Society 2017, MacMahon H et al., Radiology 2017;284(1):228-243, doi:10.1148/radiol.2017161659, Table 1
   TR  = ACR TI-RADS, Tessler FN et al., J Am Coll Radiol 2017;14(5):587-595, doi:10.1016/j.jacr.2017.01.046, Fig 1 and
         "Timing of Follow-Up Sonograms"
   AD  = ACR adrenal white paper, Mayo-Smith WW et al., J Am Coll Radiol 2017;14(8):1038-1044, doi:10.1016/j.jacr.2017.05.001
   RE  = ACR renal mass white paper, Herts BR et al., J Am Coll Radiol 2018;15(2):264-273, doi:10.1016/j.jacr.2017.04.028 */

export type Interval = [number, number] | null; // months, the first follow-up imaging only; null = none recommended
export type Rec = { rule: string; months: Interval; fna?: boolean; text: string };

/* ---------- Fleischner Society 2017, Table 1 ---------- */
export type NoduleType = "solid" | "ground-glass" | "part-solid";
export type Risk = "low" | "high";

/** Table footnote: "Dimensions are average of long and short axes, rounded to the nearest millimeter." The generator only
    prints long + short pairs with an even sum, so the average is a whole number and no rounding rule is needed. */
export function fleischnerDiameter(longMm: number, shortMm: number): number {
  if ((longMm + shortMm) % 2) throw new Error("the generator keeps long + short even so the average is exact");
  return (longMm + shortMm) / 2;
}

export function fleischner(type: NoduleType, multiple: boolean, meanMm: number, risk: Risk): Rec {
  if (!Number.isInteger(meanMm)) throw new Error("Fleischner sizes are whole millimetres");
  if (type === "solid") {
    const band = meanMm < 6 ? "<6" : meanMm <= 8 ? "6-8" : ">8";
    if (!multiple) {
      if (band === "<6") return risk === "low"
        ? { rule: "FS-solid-single-<6-low", months: null, text: "No routine follow-up" }
        : { rule: "FS-solid-single-<6-high", months: [12, 12], text: "Optional CT at 12 months" };
      if (band === "6-8") return risk === "low"
        ? { rule: "FS-solid-single-6-8-low", months: [6, 12], text: "CT at 6-12 months, then consider CT at 18-24 months" }
        : { rule: "FS-solid-single-6-8-high", months: [6, 12], text: "CT at 6-12 months, then CT at 18-24 months" };
      return { rule: `FS-solid-single->8-${risk}`, months: [3, 3], text: "Consider CT at 3 months, PET/CT, or tissue sampling" };
    }
    if (band === "<6") return risk === "low"
      ? { rule: "FS-solid-multiple-<6-low", months: null, text: "No routine follow-up" }
      : { rule: "FS-solid-multiple-<6-high", months: [12, 12], text: "Optional CT at 12 months" };
    return risk === "low"
      ? { rule: `FS-solid-multiple-${band}-low`, months: [3, 6], text: "CT at 3-6 months, then consider CT at 18-24 months" }
      : { rule: `FS-solid-multiple-${band}-high`, months: [3, 6], text: "CT at 3-6 months, then at 18-24 months" };
  }
  // subsolid nodules: risk does not change the row. The copy read prints the upper row as ">6 mm"; the original table
  // reads ">=6 mm". The generator never prints a 6 mm subsolid nodule, so both readings give the same answer.
  if (meanMm === 6) throw new Error("6 mm subsolid nodules are left out (see the note above)");
  const small = meanMm < 6;
  if (multiple) return small
    ? { rule: "FS-subsolid-multiple-<6", months: [3, 6], text: "CT at 3-6 months. If stable, consider CT at 2 and 4 years" }
    : { rule: "FS-subsolid-multiple->=6", months: [3, 6], text: "CT at 3-6 months. Subsequent management based on the most suspicious nodule(s)" };
  if (type === "ground-glass") return small
    ? { rule: "FS-ggn-single-<6", months: null, text: "No routine follow-up" }
    : { rule: "FS-ggn-single->=6", months: [6, 12], text: "CT at 6-12 months to confirm persistence, then CT every 2 years until 5 years" };
  return small
    ? { rule: "FS-partsolid-single-<6", months: null, text: "No routine follow-up" }
    : { rule: "FS-partsolid-single->=6", months: [3, 6], text: "CT at 3-6 months to confirm persistence. If unchanged and solid component remains <6 mm, annual CT should be performed for 5 years" };
}

/* ---------- ACR TI-RADS, Fig 1 ---------- */
export const TIRADS_POINTS = {
  composition: { "cystic or almost completely cystic": 0, spongiform: 0, "mixed cystic and solid": 1, "solid or almost completely solid": 2 },
  echogenicity: { anechoic: 0, "hyperechoic or isoechoic": 1, hypoechoic: 2, "very hypoechoic": 3 },
  shape: { "wider-than-tall": 0, "taller-than-wide": 3 },
  margin: { smooth: 0, "ill-defined": 0, "lobulated or irregular": 2, "extra-thyroidal extension": 3 },
  foci: { "none or large comet-tail artifacts": 0, macrocalcifications: 1, "peripheral (rim) calcifications": 2, "punctate echogenic foci": 3 },
} as const;
export type Composition = keyof typeof TIRADS_POINTS.composition;
export type Echo = keyof typeof TIRADS_POINTS.echogenicity;
export type Shape = keyof typeof TIRADS_POINTS.shape;
export type Margin = keyof typeof TIRADS_POINTS.margin;
export type Focus = keyof typeof TIRADS_POINTS.foci;
export type ThyroidFeatures = { composition: Composition; echogenicity: Echo; shape: Shape; margin: Margin; foci: Focus[] };

/** "Choose 1" from the first four categories, "choose all that apply" for echogenic foci, and sum. Spongiform: "Do not add
    further points for other categories." */
export function tiradsPoints(f: ThyroidFeatures): number {
  if (f.composition === "spongiform") return 0;
  return TIRADS_POINTS.composition[f.composition] + TIRADS_POINTS.echogenicity[f.echogenicity] + TIRADS_POINTS.shape[f.shape]
    + TIRADS_POINTS.margin[f.margin] + f.foci.reduce((s, x) => s + TIRADS_POINTS.foci[x], 0);
}

/** Fig 1 header row: 0 points TR1, 2 points TR2, 3 points TR3, 4 to 6 points TR4, 7 points or more TR5. The text adds that
    every nodule other than a 0-point one merits at least two points, so a 1-point total is an input error. */
export function tiradsLevel(points: number): 1 | 2 | 3 | 4 | 5 {
  if (points === 0) return 1;
  if (points === 1) throw new Error("a 1-point total cannot occur under ACR TI-RADS");
  if (points === 2) return 2;
  if (points === 3) return 3;
  if (points <= 6) return 4;
  return 5;
}

/** Fig 1 boxes (FNA if >= / Follow if >=, maximum diameter) and the timing section: "For a TR5 lesion, we recommend scans
    every year for up to 5 years. For a TR4 lesion, scans should be done at 1, 2, 3, and 5 years. For a TR3 lesion,
    follow-up imaging may be performed at 1, 3, and 5 years." The first follow-up scan is at 1 year in every case. */
export function tiradsRec(level: number, maxCm: number): Rec {
  const t: Record<number, [number, number] | null> = { 1: null, 2: null, 3: [2.5, 1.5], 4: [1.5, 1.0], 5: [1.0, 0.5] };
  const th = t[level];
  if (!th) return { rule: `TR-TR${level}-no-FNA`, months: null, fna: false, text: "No FNA" };
  const mm = Math.round(maxCm * 10); // compare in whole millimetres so 1.5 cm is never 1.4999
  if (mm >= Math.round(th[0] * 10)) return { rule: `TR-TR${level}-FNA`, months: null, fna: true, text: `FNA (TR${level}, at or above ${th[0]} cm)` };
  if (mm >= Math.round(th[1] * 10)) return { rule: `TR-TR${level}-follow`, months: [12, 12], fna: false, text: `Follow-up ultrasound (TR${level}, at or above ${th[1]} cm); first scan at 1 year` };
  return { rule: `TR-TR${level}-below-follow`, months: null, fna: false, text: `No FNA or follow-up (TR${level}, below ${th[1]} cm)` };
}

/* ---------- ACR adrenal white paper 2017 ---------- */
export type AdrenalInput = { sizeMm: number; unenhancedHU: number | null; cancerHistory: boolean; stableMonths: number | null };
/** Only the branches the generator uses. Others (new or enlarging masses, 2 to 4 cm, 4 cm or more, a cancer history) are
    not encoded and throw, so the generator cannot print them. */
export function adrenal(a: AdrenalInput): Rec {
  // Principle 1: "an incidental adrenal mass that is < 1 cm in the short axis need not be pursued"
  if (a.sizeMm < 10) return { rule: "AD-under-1cm", months: null, text: "Under 1 cm: need not be pursued" };
  // "a density of <=10 HU on unenhanced CT ... almost always diagnostic of a lipid-rich adenoma, regardless of size ... no further imaging is needed"
  if (a.unenhancedHU !== null && a.unenhancedHU <= 10) return { rule: "AD-lipid-rich", months: null, text: "Lipid-rich adenoma (10 HU or less unenhanced): no further imaging" };
  if (a.unenhancedHU !== null && a.unenhancedHU <= 11) throw new Error("HU values next to the 10 HU threshold are left out");
  // "stable for 1 year or longer, it is very likely benign, requiring no additional imaging"
  if (a.stableMonths !== null && a.stableMonths >= 12) return { rule: "AD-stable-1y", months: null, text: "Stable for 1 year or longer: no additional imaging" };
  if (a.stableMonths !== null) throw new Error("stability under 1 year is not encoded");
  // no cancer history, no diagnostic features, no prior: "one could consider a follow-up adrenal CT protocol ... in 12 months for lesions 1 to 2 cm"
  if (!a.cancerHistory && a.sizeMm <= 20) return { rule: "AD-1-2cm-no-cancer", months: [12, 12], text: "Consider follow-up adrenal protocol CT in 12 months" };
  throw new Error("adrenal branch not encoded");
}

/* ---------- ACR renal mass white paper 2018 (Bosniak classification as given in its Table 2) ---------- */
export type Bosniak = "I" | "II" | "IIF";
/** "Bosniak I and II cystic masses are reliably considered benign and need no follow-up. Bosniak IIF cystic masses should
    undergo surveillance ... we suggest first semiannually then annually, for a minimum of 5 years." III and IV are referred
    for treatment, not followed, so the generator does not print them. */
export function renalCyst(b: Bosniak): Rec {
  if (b === "IIF") return { rule: "RE-bosniak-IIF", months: [6, 6], text: "Surveillance first at 6 months, then annually for at least 5 years" };
  return { rule: `RE-bosniak-${b}`, months: null, text: "No follow-up" };
}
/** "any homogeneous mass between -10 and +20 HU on CT either without or with contrast is also considered a simple cyst
    (Bosniak I ...) and does not require further evaluation" */
export const simpleCystHU = (hu: number) => hu >= -10 && hu <= 20;
