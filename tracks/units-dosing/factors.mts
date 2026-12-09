/* Unit conversion factors for the units-and-dosing track.

   Every factor is copied from docs/conversion-factors.md (the factor written in ../../generate.mts, checked there against
   PubChem molar masses, CIAAW atomic weights and the CDC NHANES 2021-2023 laboratory documentation). No factor here is new.
   test/answer-key.test.mts checks that each factor still equals the one in ../../generate.mts.

   conventional value x f = SI value. HbA1c is the one non-linear pair: IFCC (mmol/mol) = (NGSP % - 2.15) x 10.929. */
export type Factor = {
  slug: string; name: string;
  conv: string; si: string; f: number;
  convDp: number; siDp: number; // decimals a lab prints in each unit
  source: string;
};

const DOC = "docs/conversion-factors.md";
const pc = (cid: number, mm: string) => `${DOC}; molar mass ${mm} g/mol, PubChem CID ${cid} (https://pubchem.ncbi.nlm.nih.gov/compound/${cid})`;
const ciaaw = (el: string, aw: string) => `${DOC}; atomic weight of ${el} ${aw}, CIAAW (https://www.ciaaw.org/abridged-atomic-weights.htm)`;
const prefix = `${DOC}; SI prefixes (1 dL = 0.1 L)`;

export const FACTORS: Factor[] = [
  { slug: "glucose-fasting", name: "glucose", conv: "mg/dL", si: "mmol/L", f: 0.0555, convDp: 0, siDp: 1, source: pc(5793, "180.16") + "; NHANES BIOPRO_L prints 0.0555" },
  { slug: "creatinine-serum", name: "creatinine", conv: "mg/dL", si: "µmol/L", f: 88.4, convDp: 2, siDp: 0, source: pc(588, "113.12") + "; NHANES BIOPRO_L prints 88.4" },
  { slug: "uric-acid", name: "uric acid", conv: "mg/dL", si: "µmol/L", f: 59.48, convDp: 1, siDp: 0, source: pc(1175, "168.11") + "; NHANES BIOPRO_L prints 59.48" },
  { slug: "calcium-total", name: "total calcium", conv: "mg/dL", si: "mmol/L", f: 0.2495, convDp: 1, siDp: 2, source: ciaaw("calcium", "40.078") },
  { slug: "magnesium-serum", name: "magnesium", conv: "mg/dL", si: "mmol/L", f: 0.4114, convDp: 1, siDp: 2, source: ciaaw("magnesium", "24.305") },
  { slug: "phosphorus-serum", name: "phosphate (as phosphorus)", conv: "mg/dL", si: "mmol/L", f: 0.3229, convDp: 1, siDp: 2, source: ciaaw("phosphorus", "30.974") + "; NHANES BIOPRO_L prints 0.323" },
  { slug: "total-protein", name: "total protein", conv: "g/dL", si: "g/L", f: 10, convDp: 1, siDp: 0, source: prefix },
  { slug: "albumin-serum", name: "albumin", conv: "g/dL", si: "g/L", f: 10, convDp: 1, siDp: 0, source: prefix },
  { slug: "total-bilirubin", name: "total bilirubin", conv: "mg/dL", si: "µmol/L", f: 17.1, convDp: 1, siDp: 0, source: pc(5280352, "584.7") + "; NHANES BIOPRO_L prints 17.1" },
  { slug: "total-cholesterol", name: "total cholesterol", conv: "mg/dL", si: "mmol/L", f: 0.02586, convDp: 0, siDp: 1, source: pc(5997, "386.7") + "; NHANES TCHOL_L prints 0.02586" },
  { slug: "ldl-cholesterol", name: "LDL cholesterol", conv: "mg/dL", si: "mmol/L", f: 0.02586, convDp: 0, siDp: 1, source: pc(5997, "386.7") },
  { slug: "hdl-cholesterol", name: "HDL cholesterol", conv: "mg/dL", si: "mmol/L", f: 0.02586, convDp: 0, siDp: 2, source: pc(5997, "386.7") },
  { slug: "triglycerides", name: "triglycerides", conv: "mg/dL", si: "mmol/L", f: 0.01129, convDp: 0, siDp: 2, source: `${DOC}; NHANES TRIGLY_L published factor 0.01129` },
  { slug: "hemoglobin", name: "hemoglobin", conv: "g/dL", si: "g/L", f: 10, convDp: 1, siDp: 0, source: prefix },
  { slug: "hematocrit", name: "hematocrit", conv: "%", si: "L/L", f: 0.01, convDp: 1, siDp: 2, source: `${DOC}; definition of percent (volume fraction)` },
  { slug: "mchc", name: "MCHC", conv: "g/dL", si: "g/L", f: 10, convDp: 1, siDp: 0, source: prefix },
  { slug: "serum-iron", name: "serum iron", conv: "mcg/dL", si: "µmol/L", f: 0.179, convDp: 0, siDp: 1, source: ciaaw("iron", "55.845") + "; NHANES BIOPRO_L prints 0.1791" },
  { slug: "ferritin", name: "ferritin", conv: "ng/mL", si: "µg/L", f: 1, convDp: 0, siDp: 0, source: `${DOC}; SI prefixes (1 ng/mL = 1 µg/L)` },
  { slug: "free-t4", name: "free T4", conv: "ng/dL", si: "pmol/L", f: 12.87, convDp: 2, siDp: 1, source: pc(5819, "776.87") },
  { slug: "free-t3", name: "free T3", conv: "pg/mL", si: "pmol/L", f: 1.536, convDp: 1, siDp: 1, source: pc(5920, "650.97") },
  { slug: "vitamin-d-25-oh", name: "25-hydroxyvitamin D", conv: "ng/mL", si: "nmol/L", f: 2.496, convDp: 0, siDp: 0, source: pc(5283731, "400.6") },
  { slug: "vitamin-b12", name: "vitamin B12", conv: "pg/mL", si: "pmol/L", f: 0.738, convDp: 0, siDp: 0, source: pc(5311498, "1355.4") },
  { slug: "folate-serum", name: "serum folate", conv: "ng/mL", si: "nmol/L", f: 2.266, convDp: 1, siDp: 1, source: pc(135398658, "441.4") + "; NHANES FOLATE_L prints 2.265" },
  { slug: "testosterone-total", name: "total testosterone", conv: "ng/dL", si: "nmol/L", f: 0.0347, convDp: 0, siDp: 1, source: pc(6013, "288.4") + "; NHANES TST_L prints 0.0347" },
];

/** HbA1c: NGSP % to IFCC mmol/mol and back (the generator's form of the NGSP/IFCC master equation, ngsp.org/ifccngsp.asp) */
export const HBA1C = {
  slug: "hba1c", name: "HbA1c", conv: "%", si: "mmol/mol",
  toIfcc: (ngsp: number) => (ngsp - 2.15) * 10.929,
  toNgsp: (ifcc: number) => ifcc / 10.929 + 2.15,
  source: `${DOC}; IFCC = (NGSP - 2.15) x 10.929; NGSP/IFCC master equation, ngsp.org/ifccngsp.asp, Table 2; Hoelzel et al., Clin Chem 2004;50:166-174`,
};
