/* What the discharge letters are made of (9 Dec 2026, version 2). Hand-written, and every clinical link in it is checked
   against a public source by sources/fetch.mts before a letter can use it:

   - Diagnoses: ICD-10-CM 2026 codes and their titles, from the CMS code file (data/icd10cm.json).
   - Medicines and strengths: RxNorm clinical drugs (SCD) from the NLM RxNav API (data/rxnorm.json). A letter only ever
     prints a strength that exists as an RxNorm oral product.
   - Brand names: only brands RxNorm lists for the ingredient (tty BN), checked by fetch.mts.
   - German and Spanish drug names: only names RxNav resolves to the same RxNorm ingredient (approximateTerm), checked by
     fetch.mts. A name it does not resolve is not printed; the letter uses the English generic name instead.
   - Why a medicine is started, stopped, held or changed: each link is a claim of the form "an FDA label for this drug
     names <keyword> in its indications" (starts, home medicines, dose increases) or "... in its warnings, precautions or
     contraindications" (stops, holds, dose reductions). fetch.mts finds an FDA label on openFDA that contains the keyword
     and stores its set id, date and sentence (data/fda-labels.json). A claim it cannot confirm is never used.
   - Aspirin: openFDA has only over-the-counter aspirin labels. Its one use here (home medicine for coronary artery disease)
     rests on the FDA professional labeling for aspirin, 21 CFR 343.80, checked by hand.
   - Look-alike pairs: from the ISMP list of look-alike drug names with recommended tall man letters.

   The letters state no other clinical facts: no lab values, no vital signs, no examination findings, no durations of
   treatment. The hospital course only restates the presenting complaint, the diagnosis and the medicine changes. */

export type Action = "started" | "stopped" | "changed" | "held" | "continued";
export type Locale = "US" | "UK" | "EU" | "DE" | "ES";
export type Lang = "US" | "UK" | "DE" | "ES"; // EU letters are written in UK English
export const langOf = (l: Locale): Lang => (l === "EU" ? "UK" : l);
export type Text = Record<Lang, string>;
export type Freq = "od" | "bd" | "tds" | "qds" | "nocte" | "prn" | "dir";

export type Drug = {
  key: string;            // the matching key (the ingredient as a reader would name it)
  rx: string;             // the ingredient name on RxNav
  scd: string;            // regular expression an RxNorm SCD name must match: one ingredient, oral, solid
  fda: string[];          // openFDA openfda.generic_name.exact values to try, in order
  names: { US: string; UK: string };
  local: { DE: string; ES: string }; // candidate local names, printed only if RxNav resolves them (data/rxnorm.json)
  brands: string[];       // candidate US brand names, printed only if RxNorm lists them for the ingredient
  aliases: string[];      // other names a reader may give: ISMP-listed abbreviations, common short forms
  abbrev?: string;        // an abbreviation a hard US letter may print instead of the name (from the ISMP list)
  freq: Freq;
  mcg?: boolean;          // printed in micrograms (levothyroxine)
};

const D = (key: string, scd: string, fda: string[], freq: Freq, DE: string, ES: string, brands: string[], extra: Partial<Drug> = {}): Drug =>
  ({ key, rx: key.replace("-", " "), scd, fda, names: { US: key.replace("-", " "), UK: key.replace("-", " ") }, local: { DE, ES }, brands, aliases: [], freq, ...extra });

export const DRUGS: Drug[] = [
  D("amlodipine", "^amlodipine [0-9.]+ MG Oral Tablet$", ["AMLODIPINE BESYLATE", "AMLODIPINE"], "od", "Amlodipin", "amlodipino", ["Norvasc"]),
  D("lisinopril", "^lisinopril [0-9.]+ MG Oral Tablet$", ["LISINOPRIL"], "od", "Lisinopril", "lisinopril", ["Zestril", "Prinivil"]),
  D("ramipril", "^ramipril [0-9.]+ MG Oral Capsule$", ["RAMIPRIL"], "od", "Ramipril", "ramipril", ["Altace"]),
  D("losartan", "^losartan potassium [0-9.]+ MG Oral Tablet$", ["LOSARTAN POTASSIUM"], "od", "Losartan", "losartán", ["Cozaar"]),
  D("hydrochlorothiazide", "^hydrochlorothiazide [0-9.]+ MG Oral (Tablet|Capsule)$", ["HYDROCHLOROTHIAZIDE"], "od", "Hydrochlorothiazid", "hidroclorotiazida", ["Microzide"], { aliases: ["hctz"], abbrev: "HCTZ" }),
  D("metoprolol", "^metoprolol tartrate [0-9.]+ MG Oral Tablet$", ["METOPROLOL TARTRATE"], "bd", "Metoprolol", "metoprolol", ["Lopressor"], { names: { US: "metoprolol tartrate", UK: "metoprolol tartrate" } }),
  D("carvedilol", "^carvedilol [0-9.]+ MG Oral Tablet$", ["CARVEDILOL"], "bd", "Carvedilol", "carvedilol", ["Coreg"]),
  D("furosemide", "^furosemide [0-9.]+ MG Oral Tablet$", ["FUROSEMIDE"], "od", "Furosemid", "furosemida", ["Lasix"], { aliases: ["frusemide"] }),
  D("spironolactone", "^spironolactone [0-9.]+ MG Oral Tablet$", ["SPIRONOLACTONE"], "od", "Spironolacton", "espironolactona", ["Aldactone"]),
  D("digoxin", "^digoxin [0-9.]+ MG Oral Tablet$", ["DIGOXIN"], "od", "Digoxin", "digoxina", ["Lanoxin"]),
  D("apixaban", "^apixaban [0-9.]+ MG Oral Tablet$", ["APIXABAN"], "bd", "Apixaban", "apixabán", ["Eliquis"]),
  D("warfarin", "^warfarin sodium [0-9.]+ MG Oral Tablet$", ["WARFARIN SODIUM"], "dir", "Warfarin", "warfarina", ["Coumadin", "Jantoven"]),
  D("aspirin", "^aspirin (75|81) MG (Delayed Release )?Oral Tablet$", ["ASPIRIN"], "od", "Acetylsalicylsäure", "ácido acetilsalicílico", [], { aliases: ["asa", "acetylsalicylic acid", "ass"] }),
  D("clopidogrel", "^clopidogrel 75 MG Oral Tablet$", ["CLOPIDOGREL BISULFATE", "CLOPIDOGREL"], "od", "Clopidogrel", "clopidogrel", ["Plavix"]),
  D("atorvastatin", "^atorvastatin [0-9.]+ MG Oral Tablet$", ["ATORVASTATIN CALCIUM", "ATORVASTATIN"], "od", "Atorvastatin", "atorvastatina", ["Lipitor"]),
  D("simvastatin", "^simvastatin [0-9.]+ MG Oral Tablet$", ["SIMVASTATIN"], "nocte", "Simvastatin", "simvastatina", ["Zocor"]),
  D("metformin", "^metformin hydrochloride [0-9.]+ MG Oral Tablet$", ["METFORMIN HYDROCHLORIDE"], "bd", "Metformin", "metformina", ["Glucophage"]),
  D("glipizide", "^glipizide [0-9.]+ MG Oral Tablet$", ["GLIPIZIDE"], "od", "Glipizid", "glipizida", ["Glucotrol"]),
  D("glyburide", "^glyburide [0-9.]+ MG Oral Tablet$", ["GLYBURIDE"], "od", "Glibenclamid", "glibenclamida", ["DiaBeta", "Glynase"], { names: { US: "glyburide", UK: "glibenclamide" }, aliases: ["glibenclamide"] }),
  D("levothyroxine", "^levothyroxine sodium [0-9.]+ MG Oral Tablet$", ["LEVOTHYROXINE SODIUM"], "od", "Levothyroxin", "levotiroxina", ["Synthroid", "Levoxyl"], { mcg: true }),
  D("omeprazole", "^omeprazole [0-9.]+ MG Delayed Release Oral Capsule$", ["OMEPRAZOLE"], "od", "Omeprazol", "omeprazol", ["Prilosec"]),
  D("pantoprazole", "^pantoprazole [0-9.]+ MG Delayed Release Oral Tablet$", ["PANTOPRAZOLE SODIUM"], "od", "Pantoprazol", "pantoprazol", ["Protonix"]),
  D("sertraline", "^sertraline [0-9.]+ MG Oral Tablet$", ["SERTRALINE HYDROCHLORIDE", "SERTRALINE"], "od", "Sertralin", "sertralina", ["Zoloft"]),
  D("trazodone", "^trazodone hydrochloride [0-9.]+ MG Oral Tablet$", ["TRAZODONE HYDROCHLORIDE"], "nocte", "Trazodon", "trazodona", ["Desyrel"]),
  D("tamsulosin", "^tamsulosin hydrochloride 0.4 MG Oral Capsule$", ["TAMSULOSIN HYDROCHLORIDE"], "od", "Tamsulosin", "tamsulosina", ["Flomax"]),
  D("allopurinol", "^allopurinol [0-9.]+ MG Oral Tablet$", ["ALLOPURINOL"], "od", "Allopurinol", "alopurinol", ["Zyloprim"]),
  D("colchicine", "^colchicine 0.6 MG Oral (Tablet|Capsule)$", ["COLCHICINE"], "dir", "Colchicin", "colchicina", ["Colcrys"]),
  D("ibuprofen", "^ibuprofen [0-9.]+ MG Oral Tablet$", ["IBUPROFEN"], "tds", "Ibuprofen", "ibuprofeno", ["Motrin"]),
  D("naproxen", "^naproxen [0-9.]+ MG Oral Tablet$", ["NAPROXEN"], "bd", "Naproxen", "naproxeno", ["Naprosyn"]),
  D("acetaminophen", "^acetaminophen [0-9.]+ MG Oral Tablet$", ["ACETAMINOPHEN"], "prn", "Paracetamol", "paracetamol", ["Tylenol"], { names: { US: "acetaminophen", UK: "paracetamol" }, aliases: ["paracetamol", "apap"], abbrev: "APAP" }),
  D("tramadol", "^tramadol hydrochloride [0-9.]+ MG Oral Tablet$", ["TRAMADOL HYDROCHLORIDE"], "prn", "Tramadol", "tramadol", ["Ultram"]),
  D("prednisone", "^prednisone [0-9.]+ MG Oral Tablet$", ["PREDNISONE"], "dir", "Prednison", "prednisona", ["Deltasone"]),
  D("prednisolone", "^prednisolone [0-9.]+ MG Oral Tablet$", ["PREDNISOLONE"], "dir", "Prednisolon", "prednisolona", ["Millipred"]),
  D("amoxicillin", "^amoxicillin [0-9.]+ MG Oral Capsule$", ["AMOXICILLIN"], "tds", "Amoxicillin", "amoxicilina", ["Amoxil"]),
  D("doxycycline", "^doxycycline hyclate 100 MG Oral (Capsule|Tablet)$", ["DOXYCYCLINE HYCLATE", "DOXYCYCLINE"], "bd", "Doxycyclin", "doxiciclina", ["Vibramycin"]),
  D("cephalexin", "^cephalexin [0-9.]+ MG Oral Capsule$", ["CEPHALEXIN"], "qds", "Cefalexin", "cefalexina", ["Keflex"], { names: { US: "cephalexin", UK: "cefalexin" }, aliases: ["cefalexin"] }),
  D("nitrofurantoin", "^nitrofurantoin, macrocrystals [0-9.]+ MG Oral Capsule$", ["NITROFURANTOIN MACROCRYSTALS", "NITROFURANTOIN"], "qds", "Nitrofurantoin", "nitrofurantoína", ["Macrodantin"]),
  D("ciprofloxacin", "^ciprofloxacin [0-9.]+ MG Oral Tablet$", ["CIPROFLOXACIN HYDROCHLORIDE", "CIPROFLOXACIN"], "bd", "Ciprofloxacin", "ciprofloxacino", ["Cipro"]),
  D("potassium-chloride", "^potassium chloride [0-9.]+ MEQ Extended Release Oral Tablet$", ["POTASSIUM CHLORIDE"], "od", "Kaliumchlorid", "cloruro potásico", ["Klor-Con"], { aliases: ["kcl"] }),
  D("hydralazine", "^hydralazine hydrochloride [0-9.]+ MG Oral Tablet$", ["HYDRALAZINE HYDROCHLORIDE"], "tds", "Hydralazin", "hidralazina", ["Apresoline"]),
  D("hydroxyzine", "^hydroxyzine hydrochloride [0-9.]+ MG Oral Tablet$", ["HYDROXYZINE HYDROCHLORIDE"], "tds", "Hydroxyzin", "hidroxizina", ["Atarax", "Vistaril"]),
  D("clonidine", "^clonidine hydrochloride [0-9.]+ MG Oral Tablet$", ["CLONIDINE HYDROCHLORIDE"], "bd", "Clonidin", "clonidina", ["Catapres"]),
  D("clonazepam", "^clonazepam [0-9.]+ MG Oral Tablet$", ["CLONAZEPAM"], "bd", "Clonazepam", "clonazepam", ["Klonopin"]),
];
export const DRUG = Object.fromEntries(DRUGS.map((d) => [d.key, d])) as Record<string, Drug>;

/* the generic a UK or European letter would usually use instead (same class, RxNorm product, own FDA-label checks) */
export const EU_SUBSTITUTE: Record<string, string> = { prednisone: "prednisolone", lisinopril: "ramipril" };
/* ISMP look-alike name pairs (tall man letters) that this track can put in one letter */
export const LOOK_ALIKE: [string, string][] = [["hydralazine", "hydroxyzine"], ["clonidine", "clonazepam"], ["tramadol", "trazodone"]];
export const TALL_MAN: Record<string, string> = { hydralazine: "hydrALAZINE", hydroxyzine: "hydrOXYzine", clonidine: "cloNIDine", clonazepam: "clonazePAM", tramadol: "traMADol", trazodone: "traZODone", glipizide: "glipiZIDE", glyburide: "glyBURIDE", prednisone: "predniSONE", prednisolone: "prednisoLONE" };

/* A claim fetch.mts must confirm on an FDA label before the generator may use it. */
export type Claim = { drug: string; kind: "indication" | "warning"; keyword: string };

/* Chronic conditions a patient arrives with, and the home medicines the labels list for them */
export type Comorbidity = { code: string; names: Text; meds: { drug: string; keyword: string }[] };
const T = (US: string, UK: string, DE: string, ES: string): Text => ({ US, UK, DE, ES });
export const COMORBIDITIES: Comorbidity[] = [
  { code: "I10", names: T("Hypertension", "Hypertension", "Arterielle Hypertonie", "Hipertensión arterial"), meds: [{ drug: "amlodipine", keyword: "hypertension" }, { drug: "lisinopril", keyword: "hypertension" }, { drug: "losartan", keyword: "hypertension" }, { drug: "hydrochlorothiazide", keyword: "hypertension" }, { drug: "metoprolol", keyword: "hypertension" }, { drug: "hydralazine", keyword: "hypertension" }, { drug: "clonidine", keyword: "hypertension" }] },
  { code: "E11.9", names: T("Type 2 diabetes mellitus", "Type 2 diabetes", "Diabetes mellitus Typ 2", "Diabetes mellitus tipo 2"), meds: [{ drug: "metformin", keyword: "type 2 diabetes" }, { drug: "glipizide", keyword: "type 2 diabetes" }, { drug: "glyburide", keyword: "type 2 diabetes" }] },
  { code: "E78.5", names: T("Hyperlipidemia", "Hyperlipidaemia", "Hyperlipidämie", "Hiperlipidemia"), meds: [{ drug: "atorvastatin", keyword: "hyperlipidemia" }, { drug: "simvastatin", keyword: "hyperlipidemia" }] },
  { code: "E03.9", names: T("Hypothyroidism", "Hypothyroidism", "Hypothyreose", "Hipotiroidismo"), meds: [{ drug: "levothyroxine", keyword: "hypothyroidism" }] },
  { code: "K21.9", names: T("Gastroesophageal reflux disease", "Gastro-oesophageal reflux disease", "Gastroösophageale Refluxkrankheit", "Enfermedad por reflujo gastroesofágico"), meds: [{ drug: "omeprazole", keyword: "gastroesophageal reflux" }, { drug: "pantoprazole", keyword: "gastroesophageal reflux" }] },
  { code: "I48.20", names: T("Chronic atrial fibrillation", "Permanent atrial fibrillation", "Permanentes Vorhofflimmern", "Fibrilación auricular permanente"), meds: [{ drug: "apixaban", keyword: "atrial fibrillation" }, { drug: "warfarin", keyword: "atrial fibrillation" }, { drug: "digoxin", keyword: "atrial fibrillation" }] },
  { code: "I25.10", names: T("Coronary artery disease", "Ischaemic heart disease", "Koronare Herzkrankheit", "Cardiopatía isquémica"), meds: [{ drug: "aspirin", keyword: "21 CFR 343.80" }, { drug: "clopidogrel", keyword: "myocardial infarction" }] },
  { code: "F32.A", names: T("Depression", "Depression", "Depression", "Depresión"), meds: [{ drug: "sertraline", keyword: "major depressive disorder" }, { drug: "trazodone", keyword: "major depressive disorder" }] },
  { code: "N40.0", names: T("Benign prostatic hyperplasia", "Benign prostatic hyperplasia", "Benigne Prostatahyperplasie", "Hiperplasia benigna de próstata"), meds: [{ drug: "tamsulosin", keyword: "benign prostatic hyperplasia" }] },
  { code: "M1A.9XX0", names: T("Chronic gout", "Gout", "Gicht", "Gota"), meds: [{ drug: "allopurinol", keyword: "gout" }] },
  { code: "M19.90", names: T("Osteoarthritis", "Osteoarthritis", "Arthrose", "Artrosis"), meds: [{ drug: "ibuprofen", keyword: "osteoarthritis" }, { drug: "naproxen", keyword: "osteoarthritis" }, { drug: "acetaminophen", keyword: "arthritis" }, { drug: "tramadol", keyword: "pain" }] },
  { code: "E87.6", names: T("Hypokalemia", "Hypokalaemia", "Hypokaliämie", "Hipopotasemia"), meds: [{ drug: "potassium-chloride", keyword: "hypokalemia" }] },
  { code: "I50.22", names: T("Chronic systolic heart failure", "Heart failure with reduced ejection fraction", "Chronische Herzinsuffizienz mit reduzierter Ejektionsfraktion", "Insuficiencia cardíaca crónica con fracción de eyección reducida"), meds: [{ drug: "carvedilol", keyword: "heart failure" }, { drug: "furosemide", keyword: "congestive heart failure" }, { drug: "spironolactone", keyword: "heart failure" }] },
  { code: "F41.9", names: T("Anxiety disorder", "Anxiety", "Angststörung", "Trastorno de ansiedad"), meds: [{ drug: "hydroxyzine", keyword: "anxiety" }] },
  { code: "F41.0", names: T("Panic disorder", "Panic disorder", "Panikstörung", "Trastorno de pánico"), meds: [{ drug: "clonazepam", keyword: "panic disorder" }] },
];

/* Who the patient sees after discharge. Matching is by any of the words in the reader's "with" (accents ignored). */
export const SPECIALTIES: Record<string, Record<Lang, string[]> & { match: string[] }> = {
  pcp: { US: ["your primary care physician", "PCP", "your primary care provider"], UK: ["GP", "the GP"], DE: ["Hausarzt", "hausärztliche Kontrolle"], ES: ["su médico de atención primaria", "Atención Primaria", "médico de cabecera"],
    match: ["pcp", "primary care", "gp", "general practi", "family doctor", "family physician", "family medicine", "hausarzt", "hausarztl", "atencion primaria", "cabecera", "medico de familia", "centro de salud"] },
  cardiology: { US: ["Cardiology", "cardiology clinic"], UK: ["Cardiology clinic", "the cardiology team"], DE: ["Kardiologie", "kardiologische Ambulanz"], ES: ["Cardiología", "consulta de Cardiología"], match: ["cardio", "kardio"] },
  nephrology: { US: ["Nephrology", "nephrology clinic"], UK: ["Renal clinic", "the renal team"], DE: ["Nephrologie", "nephrologische Ambulanz"], ES: ["Nefrología", "consulta de Nefrología"], match: ["nephro", "nefro", "renal", "kidney", "niere"] },
  gastroenterology: { US: ["Gastroenterology", "GI clinic"], UK: ["Gastroenterology clinic", "the gastroenterology team"], DE: ["Gastroenterologie", "gastroenterologische Ambulanz"], ES: ["Aparato Digestivo", "consulta de Digestivo"], match: ["gastro", "gi clinic", "gi", "endoscop", "digestivo"] },
  rheumatology: { US: ["Rheumatology", "rheumatology clinic"], UK: ["Rheumatology clinic"], DE: ["Rheumatologie"], ES: ["Reumatología"], match: ["rheumat", "reumatolog"] },
  endocrinology: { US: ["Endocrinology", "the diabetes clinic"], UK: ["Diabetes clinic", "the diabetes team"], DE: ["Diabetologie", "Diabetesambulanz"], ES: ["Endocrinología", "consulta de Endocrinología"], match: ["endocrin", "endokrin", "diabet"] },
  anticoagulation: { US: ["the anticoagulation clinic"], UK: ["Anticoagulation clinic"], DE: ["Gerinnungsambulanz"], ES: ["consulta de anticoagulación de Hematología"], match: ["anticoag", "coag", "gerinnung", "hematolog", "hamatolog"] },
};

/* Results not back when the patient leaves. Matching is by any of the words in the reader's item (accents ignored). */
export const PENDING: Record<string, Record<Lang, string> & { match: string[] }> = {
  "blood-cultures": { US: "blood cultures", UK: "blood cultures", DE: "Blutkulturen", ES: "hemocultivos", match: ["blood culture", "blood cx", "bcx", "blutkultur", "hemocultivo"] },
  "urine-culture": { US: "urine culture", UK: "MSU culture", DE: "Urinkultur", ES: "urocultivo", match: ["urine culture", "urine cx", "msu", "mid stream urine", "midstream urine", "urinkultur", "urocultivo"] },
  "sputum-culture": { US: "sputum culture", UK: "sputum culture", DE: "Sputumkultur", ES: "cultivo de esputo", match: ["sputum", "esputo"] },
  "legionella-antigen": { US: "Legionella urinary antigen", UK: "Legionella urinary antigen", DE: "Legionellen-Antigen im Urin", ES: "antígeno de Legionella en orina", match: ["legionell"] },
  tsh: { US: "TSH", UK: "thyroid function tests", DE: "TSH", ES: "TSH", match: ["tsh", "thyroid", "schilddrus", "tiroide"] },
  hba1c: { US: "hemoglobin A1c", UK: "HbA1c", DE: "HbA1c", ES: "HbA1c", match: ["hba1c", " a1c", "glycated", "glycosylated", "glicada", "glykiert"] },
  "gastric-biopsy": { US: "gastric biopsy pathology", UK: "gastric biopsy histology", DE: "Histologie der Magenbiopsie", ES: "anatomía patológica de la biopsia gástrica", match: ["biops", "histolog", "pathology", "patologic"] },
  "renal-ultrasound": { US: "renal ultrasound report", UK: "renal ultrasound report", DE: "Befund der Nierensonographie", ES: "informe de la ecografía renal", match: ["ultrasound", "renal us", "sonograph", "ecograf", "ultraschall"] },
};

/* Why a patient was admitted. Every medicine link below is a Claim checked on an FDA label. */
export type Scenario = {
  id: string; code: string; names: Text; admit: { code: string; names: Text };
  starts: { drug: string; keyword: string }[];                                                // indication keyword
  effects: { drug: string; keyword: string; actions: ("stopped" | "held")[]; via: string }[];   // warning keyword; via: the comorbidity that brings the drug
  changes: { drug: string; keyword: string; dir: "up" | "down"; via: string }[];                // up: indication keyword; down: warning keyword
  reason: Text & { abbr?: string };                                                             // how the letter says why a medicine was stopped, held or reduced
  follow: string[]; pending: string[];
};

const NONE = T("", "", "", "");
export const SCENARIOS: Scenario[] = [
  { id: "hf", code: "I50.23", names: T("Acute on chronic systolic heart failure", "Acute on chronic heart failure with reduced ejection fraction", "Akut dekompensierte chronische Herzinsuffizienz mit reduzierter Ejektionsfraktion", "Insuficiencia cardíaca crónica agudizada con fracción de eyección reducida"), admit: { code: "R06.02", names: T("Shortness of breath", "Breathlessness", "Dyspnoe", "Disnea") },
    starts: [{ drug: "spironolactone", keyword: "heart failure" }, { drug: "carvedilol", keyword: "heart failure" }],
    effects: [], changes: [{ drug: "furosemide", keyword: "congestive heart failure", dir: "up", via: "I50.22" }],
    reason: NONE, follow: ["cardiology", "pcp"], pending: [] },
  { id: "af", code: "I48.91", names: T("Atrial fibrillation", "Atrial fibrillation", "Vorhofflimmern", "Fibrilación auricular"), admit: { code: "R00.2", names: T("Palpitations", "Palpitations", "Palpitationen", "Palpitaciones") },
    starts: [{ drug: "apixaban", keyword: "atrial fibrillation" }, { drug: "digoxin", keyword: "atrial fibrillation" }],
    effects: [], changes: [], reason: NONE, follow: ["cardiology", "pcp"], pending: ["tsh"] },
  { id: "nstemi", code: "I21.4", names: T("Non-ST elevation myocardial infarction (NSTEMI)", "NSTEMI", "Nicht-ST-Hebungsinfarkt (NSTEMI)", "Infarto agudo de miocardio sin elevación del ST"), admit: { code: "R07.9", names: T("Chest pain", "Chest pain", "Thoraxschmerz", "Dolor torácico") },
    starts: [{ drug: "clopidogrel", keyword: "acute coronary syndrome" }, { drug: "atorvastatin", keyword: "myocardial infarction" }, { drug: "metoprolol", keyword: "myocardial infarction" }],
    effects: [], changes: [], reason: NONE, follow: ["cardiology", "pcp"], pending: ["hba1c"] },
  { id: "cap", code: "J18.9", names: T("Community-acquired pneumonia", "Community-acquired pneumonia", "Ambulant erworbene Pneumonie", "Neumonía adquirida en la comunidad"), admit: { code: "R50.9", names: T("Fever", "Fever", "Fieber", "Fiebre") },
    starts: [{ drug: "amoxicillin", keyword: "lower respiratory tract" }, { drug: "doxycycline", keyword: "respiratory tract" }],
    effects: [], changes: [], reason: NONE, follow: ["pcp"], pending: ["blood-cultures", "sputum-culture", "legionella-antigen"] },
  { id: "uti", code: "N39.0", names: T("Urinary tract infection", "Urinary tract infection", "Harnwegsinfekt", "Infección del tracto urinario"), admit: { code: "R50.9", names: T("Fever", "Fever", "Fieber", "Fiebre") },
    starts: [{ drug: "cephalexin", keyword: "genitourinary tract" }, { drug: "nitrofurantoin", keyword: "urinary tract infections" }],
    effects: [], changes: [], reason: NONE, follow: ["pcp"], pending: ["urine-culture", "blood-cultures"] },
  { id: "pyelo", code: "N10", names: T("Acute pyelonephritis", "Acute pyelonephritis", "Akute Pyelonephritis", "Pielonefritis aguda"), admit: { code: "R50.9", names: T("Fever", "Fever", "Fieber", "Fiebre") },
    starts: [{ drug: "ciprofloxacin", keyword: "pyelonephritis" }],
    effects: [], changes: [], reason: NONE, follow: ["pcp"], pending: ["urine-culture", "blood-cultures"] },
  { id: "cellulitis", code: "L03.115", names: T("Cellulitis of the right lower leg", "Right lower leg cellulitis", "Phlegmone des rechten Unterschenkels", "Celulitis de la pierna derecha"), admit: { code: "R22.41", names: T("Right leg swelling", "Swollen right leg", "Schwellung des rechten Beins", "Tumefacción de la pierna derecha") },
    starts: [{ drug: "cephalexin", keyword: "skin and skin structure" }],
    effects: [], changes: [], reason: NONE, follow: ["pcp"], pending: ["blood-cultures"] },
  { id: "gout", code: "M10.9", names: T("Acute gout flare", "Acute gout", "Akuter Gichtanfall", "Ataque agudo de gota"), admit: { code: "M25.571", names: T("Right ankle pain", "Painful right ankle", "Schmerzen im rechten Sprunggelenk", "Dolor en el tobillo derecho") },
    starts: [{ drug: "colchicine", keyword: "gout flares" }, { drug: "prednisone", keyword: "gouty arthritis" }],
    effects: [{ drug: "hydrochlorothiazide", keyword: "gout", actions: ["stopped", "held"], via: "I10" }], changes: [],
    reason: T("given the gout flare", "in view of the gout", "wegen der Gicht", "por la gota"), follow: ["rheumatology", "pcp"], pending: [] },
  { id: "aki", code: "N17.9", names: T("Acute kidney injury", "Acute kidney injury", "Akute Nierenschädigung", "Fracaso renal agudo"), admit: { code: "E86.0", names: T("Dehydration", "Dehydration", "Exsikkose", "Deshidratación") },
    starts: [],
    effects: [{ drug: "metformin", keyword: "renal", actions: ["held", "stopped"], via: "E11.9" }, { drug: "ibuprofen", keyword: "renal", actions: ["stopped"], via: "M19.90" }, { drug: "naproxen", keyword: "renal", actions: ["stopped"], via: "M19.90" }, { drug: "lisinopril", keyword: "renal", actions: ["held"], via: "I10" }, { drug: "losartan", keyword: "renal", actions: ["held"], via: "I10" }],
    changes: [{ drug: "metformin", keyword: "renal", dir: "down", via: "E11.9" }],
    reason: { ...T("given AKI", "because of the acute kidney injury", "wegen der akuten Nierenschädigung", "por el fracaso renal agudo"), abbr: "given AKI" }, follow: ["nephrology", "pcp"], pending: ["renal-ultrasound"] },
  { id: "gi-bleed", code: "K25.4", names: T("Bleeding gastric ulcer", "Bleeding gastric ulcer", "Blutendes Magenulkus", "Úlcera gástrica sangrante"), admit: { code: "K92.1", names: T("Melena", "Melaena", "Meläna", "Melenas") },
    starts: [{ drug: "omeprazole", keyword: "gastric ulcer" }],
    effects: [{ drug: "aspirin", keyword: "bleeding", actions: ["stopped", "held"], via: "I25.10" }, { drug: "ibuprofen", keyword: "bleeding", actions: ["stopped"], via: "M19.90" }, { drug: "naproxen", keyword: "bleeding", actions: ["stopped"], via: "M19.90" }, { drug: "apixaban", keyword: "bleeding", actions: ["held"], via: "I48.20" }, { drug: "warfarin", keyword: "bleeding", actions: ["held"], via: "I48.20" }, { drug: "clopidogrel", keyword: "bleeding", actions: ["held"], via: "I25.10" }],
    changes: [], reason: T("given the GI bleed", "because of the bleeding", "wegen der Blutung", "por el sangrado"), follow: ["gastroenterology", "pcp"], pending: ["gastric-biopsy"] },
  { id: "hyperk", code: "E87.5", names: T("Hyperkalemia", "Hyperkalaemia", "Hyperkaliämie", "Hiperpotasemia"), admit: { code: "R53.1", names: T("Weakness", "Weakness", "Schwäche", "Debilidad") },
    starts: [],
    effects: [{ drug: "lisinopril", keyword: "hyperkalemia", actions: ["held", "stopped"], via: "I10" }, { drug: "losartan", keyword: "hyperkalemia", actions: ["held"], via: "I10" }, { drug: "spironolactone", keyword: "hyperkalemia", actions: ["held", "stopped"], via: "I50.22" }, { drug: "potassium-chloride", keyword: "hyperkalemia", actions: ["stopped"], via: "E87.6" }],
    changes: [{ drug: "spironolactone", keyword: "hyperkalemia", dir: "down", via: "I50.22" }],
    reason: T("given the high potassium", "because of the high potassium", "wegen der Hyperkaliämie", "por la hiperpotasemia"), follow: ["pcp"], pending: [] },
  { id: "hypona", code: "E87.1", names: T("Hyponatremia", "Hyponatraemia", "Hyponatriämie", "Hiponatremia"), admit: { code: "R41.0", names: T("Confusion", "Confusion", "Verwirrtheit", "Confusión") },
    starts: [],
    effects: [{ drug: "hydrochlorothiazide", keyword: "hyponatremia", actions: ["stopped", "held"], via: "I10" }, { drug: "sertraline", keyword: "hyponatremia", actions: ["held"], via: "F32.A" }],
    changes: [], reason: T("given the low sodium", "because of the low sodium", "wegen der Hyponatriämie", "por la hiponatremia"), follow: ["pcp"], pending: ["tsh"] },
  { id: "rhabdo", code: "M62.82", names: T("Rhabdomyolysis", "Rhabdomyolysis", "Rhabdomyolyse", "Rabdomiólisis"), admit: { code: "M79.10", names: T("Muscle pain", "Muscle aches", "Muskelschmerzen", "Dolor muscular") },
    starts: [],
    effects: [{ drug: "simvastatin", keyword: "rhabdomyolysis", actions: ["stopped"], via: "E78.5" }, { drug: "atorvastatin", keyword: "rhabdomyolysis", actions: ["stopped", "held"], via: "E78.5" }],
    changes: [], reason: T("given rhabdomyolysis", "because of the rhabdomyolysis", "wegen der Rhabdomyolyse", "por la rabdomiólisis"), follow: ["pcp"], pending: [] },
  { id: "dvt", code: "I82.402", names: T("Acute left lower extremity deep vein thrombosis", "Left leg deep vein thrombosis", "Tiefe Beinvenenthrombose links", "Trombosis venosa profunda de la pierna izquierda"), admit: { code: "M79.662", names: T("Left calf pain", "Painful left calf", "Schmerzen in der linken Wade", "Dolor en la pantorrilla izquierda") },
    starts: [{ drug: "apixaban", keyword: "deep vein thrombosis" }],
    effects: [], changes: [], reason: NONE, follow: ["anticoagulation", "pcp"], pending: [] },
  { id: "hypotension", code: "I95.9", names: T("Hypotension", "Hypotension", "Hypotonie", "Hipotensión"), admit: { code: "R55", names: T("Syncope", "Collapse", "Synkope", "Síncope") },
    starts: [],
    effects: [{ drug: "amlodipine", keyword: "hypotension", actions: ["held"], via: "I10" }, { drug: "lisinopril", keyword: "hypotension", actions: ["held"], via: "I10" }, { drug: "losartan", keyword: "hypotension", actions: ["held"], via: "I10" }, { drug: "furosemide", keyword: "hypotension", actions: ["held"], via: "I50.22" }, { drug: "carvedilol", keyword: "hypotension", actions: ["held"], via: "I50.22" }],
    changes: [{ drug: "furosemide", keyword: "hypotension", dir: "down", via: "I50.22" }, { drug: "amlodipine", keyword: "hypotension", dir: "down", via: "I10" }, { drug: "carvedilol", keyword: "hypotension", dir: "down", via: "I50.22" }],
    reason: T("given low blood pressure", "because of the low blood pressure", "wegen der Hypotonie", "por la hipotensión"), follow: ["pcp"], pending: [] },
  { id: "htn-urgency", code: "I16.0", names: T("Hypertensive urgency", "Hypertensive urgency", "Hypertensive Entgleisung", "Urgencia hipertensiva"), admit: { code: "R51.9", names: T("Headache", "Headache", "Kopfschmerzen", "Cefalea") },
    starts: [{ drug: "amlodipine", keyword: "hypertension" }, { drug: "hydrochlorothiazide", keyword: "hypertension" }],
    effects: [], changes: [{ drug: "amlodipine", keyword: "hypertension", dir: "up", via: "I10" }, { drug: "lisinopril", keyword: "hypertension", dir: "up", via: "I10" }, { drug: "losartan", keyword: "hypertension", dir: "up", via: "I10" }],
    reason: NONE, follow: ["pcp"], pending: [] },
  { id: "hypoglycemia", code: "E11.649", names: T("Hypoglycemia due to type 2 diabetes", "Hypoglycaemia in type 2 diabetes", "Hypoglykämie bei Diabetes mellitus Typ 2", "Hipoglucemia en diabetes mellitus tipo 2"), admit: { code: "E16.2", names: T("Low blood sugar", "Low blood glucose", "Unterzuckerung", "Glucemia baja") },
    starts: [],
    effects: [{ drug: "glipizide", keyword: "hypoglycemia", actions: ["stopped", "held"], via: "E11.9" }, { drug: "glyburide", keyword: "hypoglycemia", actions: ["stopped", "held"], via: "E11.9" }],
    changes: [{ drug: "glipizide", keyword: "hypoglycemia", dir: "down", via: "E11.9" }, { drug: "glyburide", keyword: "hypoglycemia", dir: "down", via: "E11.9" }],
    reason: T("given hypoglycemia", "because of the low blood glucose", "wegen der Hypoglykämien", "por las hipoglucemias"), follow: ["endocrinology", "pcp"], pending: ["hba1c"] },
];

/* every claim the catalog makes, for fetch.mts to check; a substituted EU generic carries the same claims */
export function allClaims(): Claim[] {
  const out: Claim[] = [];
  const add = (drug: string, kind: Claim["kind"], keyword: string) => {
    for (const d of [drug, EU_SUBSTITUTE[drug]].filter(Boolean)) if (!out.some((c) => c.drug === d && c.kind === kind && c.keyword === keyword)) out.push({ drug: d, kind, keyword });
  };
  for (const c of COMORBIDITIES) for (const m of c.meds) add(m.drug, "indication", m.keyword);
  for (const s of SCENARIOS) {
    for (const m of s.starts) add(m.drug, "indication", m.keyword);
    for (const m of s.changes) add(m.drug, m.dir === "down" ? "warning" : "indication", m.keyword);
    for (const m of s.effects) add(m.drug, "warning", m.keyword);
  }
  return out;
}

export function allCodes(): string[] {
  return [...new Set([...COMORBIDITIES.map((c) => c.code), ...SCENARIOS.flatMap((s) => [s.code, s.admit.code])])];
}
