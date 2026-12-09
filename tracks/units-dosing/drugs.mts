/* The drug labels this track uses, and the exact sentences each dosing rule comes from.

   Every label was fetched from DailyMed (US National Library of Medicine) on 9 Dec 2026, through
   https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/<setid>.xml. The text of each label is kept in sources/dailymed/<file>.
   Each `quotes` entry is copied verbatim from that text; test/answer-key.test.mts fails if a quote is not found in it.
   Only rules stated in these quotes are used to build items. */
export type Label = {
  key: string; drug: string; product: string;
  setid: string; version: number; effective: string; // SPL version number and effective date (YYYYMMDD)
  file: string; quotes: Record<string, string>;
};

export const dailymedUrl = (setid: string) => `https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=${setid}`;

export const LABELS: Record<string, Label> = {
  amoxicillin: {
    key: "amoxicillin", drug: "amoxicillin", product: "Amoxicillin capsules, tablets and powder for oral suspension (Sandoz)",
    setid: "13bd4214-9b7f-425b-af5f-fc1ddc678230", version: 27, effective: "20261124", file: "amoxicillin.txt",
    quotes: {
      mild: "25 mg/kg/day in divided doses every 12 hours or 20 mg/kg/day in divided doses every 8 hours",
      severe: "45 mg/kg/day in divided doses every 12 hours or 40 mg/kg/day in divided doses every 8 hours",
      under40: "Recommended Dosage for Pediatric Patient Aged 3 Months and Older and Weight Less than 40 kg",
      strengths: "For Oral Suspension 125 mg/5 mL",
      s400: "400 mg/5 mL",
    },
  },
  "acetaminophen-iv": {
    key: "acetaminophen-iv", drug: "acetaminophen injection", product: "OFIRMEV (acetaminophen) injection 1000 mg/100 mL",
    setid: "9a38f63a-8852-6dab-e053-2a95a90a90d6", version: 2, effective: "20200222", file: "acetaminophen-iv.txt",
    quotes: {
      adult: "Adults and adolescents weighing 50 kg and over: the recommended dosage of OFIRMEV is 1000 mg every 6 hours or 650 mg every 4 hours, with a maximum single dose of OFIRMEV of 1000 mg",
      adultMax: "a maximum daily dose of acetaminophen of 4000 mg per day",
      under50: "Adults and adolescents weighing under 50 kg: the recommended dosage of OFIRMEV is 15 mg/kg every 6 hours or 12.5 mg/kg every 4 hours, with a maximum single dose of OFIRMEV of 15 mg/kg, a minimum dosing interval of 4 hours, and a maximum daily dose of acetaminophen of 75 mg/kg per day",
      children: "Children 2 to 12 years of age: the recommended dosage of OFIRMEV is 15 mg/kg every 6 hours or 12.5 mg/kg every 4 hours",
      neonates: "the recommended dosage of OFIRMEV is 12.5 mg/kg every 6 hours, to a maximum daily dose of acetaminophen of 50 mg/kg per day",
      infants: "Infants 29 days to 2 years of age: the recommended dosage of OFIRMEV is 15 mg/kg every 6 hours, to a maximum daily dose of acetaminophen of 60 mg/kg per day",
      conc: "Each 100 mL glass vial or bag contains 1000 mg acetaminophen (10 mg/mL).",
    },
  },
  "ibuprofen-iv": {
    key: "ibuprofen-iv", drug: "ibuprofen injection", product: "CALDOLOR (ibuprofen) injection",
    setid: "1eaa7790-f1a1-4f51-b10a-cbbaf033f684", version: 17, effective: "20260129", file: "ibuprofen-iv.txt",
    quotes: {
      peds: "Ages 6 months to less than 12 years The dose is 10 mg/kg intravenously up to a maximum single dose of 400 mg every 4 to 6 hours as necessary.",
      pedsMax: "Maximum daily dose is 40 mg/kg or 2,400 mg, whichever is less.",
      infants: "Ages 3 months to less than 6 months The dose is a single dose at 10 mg/kg intravenously up to a maximum single dose of 100 mg.",
      adultMax: "Do not exceed 3200 mg total daily dose in adults.",
      vial: "CALDOLOR injection 800 mg/8 mL (100 mg/mL) vials MUST BE DILUTED prior to administration. Dilute to a final concentration of 4 mg/mL or less.",
    },
  },
  gentamicin: {
    key: "gentamicin", drug: "gentamicin", product: "Gentamicin Sulfate Injection, USP 40 mg/mL (Hospira)",
    setid: "977180b3-a222-4282-d485-4a3217674305", version: 22, effective: "20260520", file: "gentamicin.txt",
    quotes: {
      adult: "The recommended dosage of gentamicin sulfate for patients with serious infections and normal renal function is 3 mg/kg/day, administered in three equal doses every eight hours (Table 1).",
      lifeThreat: "For patients with life-threatening infections, dosages up to 5 mg/kg/day may be administered in three or four equal doses.",
      children: "Children: 6 to 7.5 mg/kg/day (2 to 2.5 mg/kg administered every 8 hours).",
      conc: "80 mg/2 mL (40 mg/mL as Gentamicin)",
      table: "Table 1 Dosage Schedule Guide For Adults With Normal Renal Function (Dosage at Eight-Hour Intervals) 40 mg/mL",
    },
  },
  vancomycin: {
    key: "vancomycin", drug: "vancomycin", product: "Vancomycin Hydrochloride for Injection, USP (Civica)",
    setid: "fb999465-0e30-49b9-8452-aa94e1a140d3", version: 1, effective: "20261116", file: "vancomycin.txt",
    quotes: {
      conc: "Concentrations of no more than 5 mg per mL and rates of no more than 10 mg/min, are recommended in adults",
      time: "Each dose should be administered at no more than 10 mg/min or over a period of at least 60 minutes, whichever is longer.",
      peds: "The usual intravenous dosage of vancomycin is 10 mg/kg per dose given every 6 hours.",
      renal: "Creatinine Clearance mL/min Vancomycin Dose mg/24 h 100 1,545 90 1,390 80 1,235 70 1,080 60 925 50 770 40 620 30 465 20 310 10 155",
    },
  },
  enoxaparin: {
    key: "enoxaparin", drug: "enoxaparin", product: "Enoxaparin sodium injection (Sanofi-Aventis)",
    setid: "20635579-c92d-4f6c-a332-1096d51002f2", version: 23, effective: "20260917", file: "enoxaparin.txt",
    quotes: {
      dvt: "The recommended dose of enoxaparin sodium is 1 mg/kg every 12 hours administered subcutaneously or 1.5 mg/kg once a day",
      stemi: "a 1 mg/kg subcutaneous dose followed by 1 mg/kg administered subcutaneously every 12 hours (maximum 100 mg for the first two doses only, followed by 1 mg/kg dosing for the remaining doses)",
      c100: "100 mg/mL Concentration Single-Dose Prefilled Syringes",
      c150: "150 mg/mL Conce",
    },
  },
  dopamine: {
    key: "dopamine", drug: "dopamine", product: "Dopamine HCl in 5% Dextrose Injection (Hospira)",
    setid: "08f23f6e-150d-45ea-098e-f2edf64c21a1", version: 28, effective: "20261021", file: "dopamine.txt",
    quotes: {
      dose: "The recommended starting dosage in adults and pediatric patients is 2 to 5 mcg/kg/minute as a continuous intravenous infusion",
      max: "up to but not more than 50 mcg/kg/minute",
      formula: "Infusion Rate (mL/hour) = [Dose (mcg/kg/minute) × Weight (kg) × 60 (minutes/hour)] Concentration (mcg/mL)",
      ex1: "for a 60 kg person at the recommended initial dose of 2 mcg/kg/minute using a 1,600 mcg/mL concentration, the infusion rate would be as follows: Infusion Rate (mL/hour) = [2 (mcg/kg/minute) × 60 (kg) × 60 (minutes/hour)] = 4.5 (mL/hour)",
      ex2: "for a 70 kg person at a dose of 5 mcg/kg/minute using a 3,200 mcg/mL concentration, the infusion rate would be as follows: Infusion Rate (mL/hour) = [5 (mcg/kg/minute) × 70 (kg) × 60 (minutes/hour)] = 6.56 (mL/hour)",
      strengths: "(e.g., 3,200 mcg/mL or 1,600 mcg/mL strengths)",
    },
  },
  dobutamine: {
    key: "dobutamine", drug: "dobutamine", product: "Dobutamine in 5% Dextrose Injection (Hospira)",
    setid: "9943a961-3b50-4847-8a84-d8414ce38daa", version: 30, effective: "20261106", file: "dobutamine.txt",
    quotes: {
      range: "usually 2 mcg/kg/min to 20 mcg/kg/min",
      start: "Infusion of dobutamine should be started at a low rate (0.5 mcg/kg/min to 1 mcg/kg/min)",
      up40: "infusion rates up to 40 mcg/kg/min have been required",
      concs: "Rates of infusion in mL/hour for dobutamine hydrochloride concentrations of 500 mg/L, 1,000 mg/L, 2,000 mg/L and 4,000 mg/L",
      ex1: "for a 60 kg person at an initial dose of 0.5 mcg/kg/min using a 500 mcg/mL concentration, the infusion rate would be as follows: Infusion Rate (mL/h) = [0.5 (mcg/kg/min) x 60 (kg) x 60 (min/h)] = 3.6 (mL/h)",
      ex2: "for a 80 kg person at a dose of 10 mcg/kg/min using a 2,000 mcg/mL concentration, the infusion rate would be as follows: Infusion Rate (mL/h) = [10 (mcg/kg/min) x 80 (kg) x 60 (min/h)] = 24 (mL/h)",
    },
  },
  norepinephrine: {
    key: "norepinephrine", drug: "norepinephrine", product: "Norepinephrine Bitartrate Injection (Sandoz)",
    setid: "728734e7-1684-4b37-980c-f1dfd408b436", version: 11, effective: "20220301", file: "norepinephrine.txt",
    quotes: {
      dose: "After an initial dosage of 8 to 12 mcg per minute via intravenous infusion",
      maint: "Typical maintenance intravenous dosage is 2 to 4 mcg per minute.",
      dilution: "Add the content of one norepinephrine bitartrate injection vial (4 mg in 4 mL) to 1,000 mL of 5% Dextrose Injection, USP or Sodium Chloride Injection solutions that contain 5% dextrose to produce a 4 mcg per mL dilution.",
    },
  },
  "amiodarone-iv": {
    key: "amiodarone-iv", drug: "amiodarone injection", product: "Amiodarone Hydrochloride Injection (Slate Run)",
    setid: "3a53668c-adda-44c2-a743-e79e467437e3", version: 4, effective: "20261111", file: "amiodarone-iv.txt",
    quotes: {
      rapid: "150 mg over the FIRST 10 minutes (15 mg/min). Add 3 mL of amiodarone (150 mg) to 100 mL D 5W (concentration = 1.5 mg/mL). Infuse 100 mL over 10 minutes.",
      slow: "360 mg over the NEXT 6 hours (1 mg/min). Add 18 mL of amiodarone (900 mg) to 500 mL D 5W (concentration = 1.8 mg/mL). Infuse 200 mL at a rate of 0.556 mL/min.",
      maint: "540 mg over the REMAINING 18 hours (0.5 mg/min). Decrease the rate of the slow loading infusion to 0.278 mL/min.",
      after24: "continue the maintenance infusion rate of 0.5 mg/min (720 mg per 24 hours) utilizing a concentration of 1 mg/mL to 6 mg/mL",
    },
  },
  ceftriaxone: {
    key: "ceftriaxone", drug: "ceftriaxone", product: "Ceftriaxone for Injection, USP, Pharmacy Bulk Package (Hospira)",
    setid: "36c07ebf-b091-483e-b2c4-f0fc0c2b4186", version: 5, effective: "20261112", file: "ceftriaxone.txt",
    quotes: {
      skin: "For the treatment of skin and skin structure infections, the recommended total daily dose is 50 to 75 mg/kg given once a day (or in equally divided doses twice a day). The total daily dose should not exceed 2 grams.",
      mening: "Thereafter, a total daily dose of 100 mg/kg/day (not to exceed 4 grams daily) is recommended. The daily dose may be administered once a day (or in equally divided doses every 12 hours).",
      bulk: "The resulting solution will contain approximately 100 mg/mL of ceftriaxone.",
    },
  },
  cefazolin: {
    key: "cefazolin", drug: "cefazolin", product: "Cefazolin for Injection, 2 grams/vial (Civica)",
    setid: "1367568c-7d27-479f-a4c5-58e99942f686", version: 1, effective: "20251101", file: "cefazolin.txt",
    quotes: {
      peds: "Mild to moderately severe infections 25 mg/kg to 50 mg/kg, divided into 3 or 4 equal doses Severe infections May increase to 100 mg/kg, divided into 3 or 4 equal doses",
      table6: "Table 6: Pediatric Dosage Guide 25 mg/kg/day Divided into 3 Doses",
    },
  },
  "ondansetron-iv": {
    key: "ondansetron-iv", drug: "ondansetron injection", product: "Ondansetron Injection, USP 2 mg/mL (Hospira)",
    setid: "6a11f61b-2318-4382-2b91-4366e4bb53fa", version: 34, effective: "20260522", file: "ondansetron-iv.txt",
    quotes: {
      cinv: "is 0.15 mg/kg per dose for 3 doses (maximum of 16 mg per dose)",
      ponvHeavy: "Pediatric patients 1 month to 12 years and more than 40 kg 4 mg",
      ponvLight: "Pediatric patients 1 month to 12 years and 40 kg or less 0.1 mg/kg",
      conc: "Ondansetron Injection USP: 2 mg/mL",
    },
  },
  "acyclovir-iv": {
    key: "acyclovir-iv", drug: "acyclovir injection", product: "Acyclovir Sodium Injection 50 mg/mL (AuroMedics)",
    setid: "d3ab226c-677d-4cb7-85cb-1c2e5012f40d", version: 2, effective: "20170918", file: "acyclovir-iv.txt",
    quotes: {
      max: "A maximum dose equivalent to 20 mg/kg every 8 hours should not be exceeded for any patient.",
      mucoAdult: "Adults and Adolescents (12 years of age and older) 5 mg/kg infused at a constant rate over 1 hour, every 8 hours for 7 days.",
      encephAdult: "HERPES SIMPLEX ENCEPHALITIS Adults and Adolescents (12 years of age and older) 10 mg/kg infused at a constant rate over 1 hour, every 8 hours for 10 days.",
      encephPeds: "Pediatrics (3 months to 12 years of age) 20 mg/kg infused at a constant rate over 1 hour, every 8 hours for 10 days.",
      renal: "0 to 10 50% 24",
      conc: "Infusion concentrations of approximately 7 mg/mL or lower are recommended.",
      vial: "50 mg/mL in 10 mL glass vials",
    },
  },
  levothyroxine: {
    key: "levothyroxine", drug: "levothyroxine", product: "Levothyroxine Sodium Tablets (Alvogen)",
    setid: "4ddcaec1-a58f-340b-9bc1-bbe048b8c885", version: 11, effective: "20261130", file: "levothyroxine.txt",
    quotes: {
      full: "Growth and puberty complete 1.6 mcg/kg/day",
      peds: "0-3 months 10-15 mcg/kg/day 3-6 months 8-10 mcg/kg/day 6-12 months 6-8 mcg/kg/day 1-5 years 5-6 mcg/kg/day 6-12 years 4-5 mcg/kg/day",
      strengths: "25 mcg, 50 mcg, 75 mcg, 88 mcg, 100 mcg, 112 mcg, 125 mcg, 137 mcg, 150 mcg, 175 mcg, 200 mcg, and 300 mcg",
    },
  },
  "digoxin-iv": {
    key: "digoxin-iv", drug: "digoxin injection", product: "Digoxin Injection, USP 250 mcg/mL (Hikma, repackaged by Henry Schein)",
    setid: "98d2ad5b-9ffa-4456-9a01-567636c3a4d2", version: 8, effective: "20261106", file: "digoxin-iv.txt",
    quotes: {
      conc: "Digoxin Injection: 500 mcg/2 mL (250 mcg/mL) single-dose ampuls.",
      perMl: "Each mL contains digoxin 250 mcg (0.25 mg)",
      site: "no more than 500 mcg of Digoxin Injection should be injected into a single site",
      maint: "Total Maintenance Dose = Loading Dose (i.e., Peak Body Stores) x % Daily Loss/100(% Daily Loss = 14 + Creatinine clearance/5)",
    },
  },
};

export const LEVO_STRENGTHS = [25, 50, 75, 88, 100, 112, 125, 137, 150, 175, 200, 300];
export const VANCO_RENAL: [number, number][] = [[100, 1545], [90, 1390], [80, 1235], [70, 1080], [60, 925], [50, 770], [40, 620], [30, 465], [20, 310], [10, 155]];

/* ---------- label excerpts shown to the model as the document it must read ----------
   Each excerpt is the label text from the first `start` to the first `end` after it, inclusive, with whitespace collapsed.
   The text is cut from the saved label at run time, so it is verbatim by construction; the tests also check each one.
   Label text is quoted exactly, so it may contain characters (such as the em dashes in gentamicin Table 2) that our own
   writing does not use. */
import { readFileSync as _read } from "node:fs";
import { join as _join } from "node:path";

export const EXCERPTS: Record<string, Record<string, [string, string]>> = {
  amoxicillin: { table1: ["Table 1. Dosage Recommendations for Adult and Pediatric Patients", "40 mg/kg/day in divided doses every 8 hours"] },
  gentamicin: {
    adult: ["Patients with Normal Renal Function Adults:", "The dosage should be reduced to 3 mg/kg/day as soon as clinically indicated (Table 1)."],
    children: ["Children: 6 to 7.5 mg/kg/day", "administered every 8 hours)."],
    renal: ["The interval between doses (in hours) may be approximated", "(60 ÷ 2)."],
    table2: ["Table 2 Dosage Adjustment Guide for Patients with Renal Impairment", "6.7 — 8.0 <10 10"],
  },
  vancomycin: {
    conc: ["Concentrations of no more than 5 mg per mL", "are recommended in adults"],
    time: ["Each dose should be administered at no more than 10 mg/min", "whichever is longer."],
    peds: ["The usual intravenous dosage of vancomycin is 10 mg/kg per dose", "at least 60 minutes."],
    renal: ["The dosage of vancomycin hydrochloride for injection per day in mg is about 15 times", "10 155"],
  },
  enoxaparin: {
    dvt: ["The recommended dose of enoxaparin sodium is 1 mg/kg every 12 hours administered subcutaneously in patients with acute deep vein thrombosis without pulmonary embolism", "(who are not candidates for outpatient treatment)."],
    renalTitle: ["Table 1: Dosage Regimens for Patients with Severe Renal Impairment (creatinine clearance <30 mL/minute)", "mL/minute)"],
    renalDvt: ["Outpatient treatment of acute deep vein thrombosis without pulmonary embolism, when administered in conjunction with warfarin sodium 1 mg/kg", "once daily"],
    stemi: ["The recommended dose of enoxaparin sodium is a single intravenous bolus of 30 mg", "followed by 1 mg/kg dosing for the remaining doses)"],
  },
  "acetaminophen-iv": {
    adults: ["Adults and adolescents weighing 50 kg and over:", "Children 2 to 12 years of age: the recommended dosage of OFIRMEV is 15 mg/kg every 6 hours or 12.5 mg/kg every 4 hours, with a maximum single dose of OFIRMEV of 15 mg/kg, a minimum dosing interval of 4 hours, and a maximum daily dose of acetaminophen of 75 mg/kg per day."],
    neonates: ["Neonates, including premature neonates born at", "60 mg/kg per day, with a minimum dosing interval of 6 hours."],
    conc: ["Each 100 mL glass vial or bag contains 1000 mg acetaminophen", "(10 mg/mL)."],
  },
  "ibuprofen-iv": {
    teens: ["Ages 12 to 17 years The dose is 400 mg", "whichever is less."],
    peds: ["Ages 6 months to less than 12 years The dose is 10 mg/kg", "whichever is less."],
    vial: ["CALDOLOR injection 800 mg/8 mL (100 mg/mL) vials MUST BE DILUTED", "4 mg/mL or less."],
  },
  ceftriaxone: { peds: ["For the treatment of skin and skin structure infections", "The usual duration of therapy is 7 to 14 days."], bulk: ["The 10 gram vial should be reconstituted with 95 mL", "approximately 100 mg/mL of ceftriaxone."] },
  cefazolin: {
    peds: ["Table 2: Recommended Dosage in Pediatric Patients 1 Month of Age and Older with CLcr 70 mL/min or Greater", "May increase to 100 mg/kg, divided into 3 or 4 equal doses"],
    renal: ["Table 5: Recommended Dosage in Pediatric Patients 1 Month of Age and Older with CLcr Less than 70 mL/min", "10% of the normal daily dose every 24 hours"],
  },
  "ondansetron-iv": {
    cinv: ["The recommended dosage for adult and pediatric patients 6 months of age and older for prevention of nausea and vomiting associated with emetogenic chemotherapy", "(maximum of 16 mg per dose)."],
    ponv: ["Pediatric patients 1 month to 12 years and more than 40 kg", "40 kg or less 0.1 mg/kg"],
    conc: ["Ondansetron Injection USP: 2 mg/mL", "mg/mL"],
  },
  "acyclovir-iv": {
    dose: ["HERPES SIMPLEX INFECTIONS MUCOSAL AND CUTANEOUS HERPES SIMPLEX", "Pediatrics (3 months to 12 years of age) 20 mg/kg infused at a constant rate over 1 hour, every 8 hours for 10 days."],
    renal: ["Table 5: Dosage Adjustments for Patients with Renal Impairment", "0 to 10 50% 24"],
    conc: ["Infusion concentrations of approximately 7 mg/mL or lower are recommended.", "recommended."],
  },
  levothyroxine: {
    peds: ["Table 2. Levothyroxine Sodium Tablets Dosing Guidelines for Hypothyroidism in Pediatric Patients", "Growth and puberty complete 1.6 mcg/kg/day"],
    strengths: ["are available in the following strengths:", "and 300 mcg."],
  },
  "digoxin-iv": { conc: ["Digoxin Injection: 500 mcg/2 mL (250 mcg/mL)", "single-dose ampuls."], maint: ["Alternatively, the maintenance dose may be estimated by the following formula", "Creatinine clearance/5)"] },
  dopamine: { dose: ["The recommended starting dosage in adults and pediatric patients", "Concentration (mcg/mL)"], strengths: ["The following strengths of Dopamine Hydrochloride", "3,200 mcg/mL (250 mL)"] },
  dobutamine: { formula: ["Rates of infusion in mL/hour for dobutamine", "Final Concentration (mcg/mL)"], supplied: ["is supplied in 250 mL single-dose flexible containers as follows:", "1,000 mg/250 mL(4 mg/mL)"] },
  norepinephrine: { dose: ["After an initial dosage of 8 to 12 mcg per minute", "2 to 4 mcg per minute."], dilution: ["Add the content of one norepinephrine bitartrate injection vial", "to produce a 4 mcg per mL dilution."] },
  "amiodarone-iv": { table1: ["Table 1: AMIODARONE DOSE RECOMMENDATIONS: FIRST 24 HOURS", "utilizing a concentration of 1 mg/mL to 6 mg/mL"] },
};

const _texts: Record<string, string> = {};
export const labelText = (key: string) => (_texts[key] ??= _read(_join(import.meta.dirname, "sources", "dailymed", LABELS[key].file), "utf8").replace(/\s+/g, " "));

/** the verbatim label text of one excerpt */
export function excerpt(key: string, name: string): string {
  const [s, e] = EXCERPTS[key]?.[name] ?? [];
  if (!s) throw new Error(`no excerpt ${key}.${name}`);
  const t = labelText(key), i = t.indexOf(s);
  if (i < 0) throw new Error(`excerpt ${key}.${name}: start not found`);
  if (s.endsWith(e!)) return s;
  const j = t.indexOf(e!, i + s.length);
  if (j < 0) throw new Error(`excerpt ${key}.${name}: end not found`);
  return t.slice(i, j + e!.length);
}
