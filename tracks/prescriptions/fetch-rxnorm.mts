/* Fetch the drug facts the prescriptions track is allowed to use, from the public RxNav API (RxNorm, US National Library of
   Medicine) and, for injectables only, the route from the FDA label (openFDA). Run once; the result is cached in
   data/rxnorm-<date>.json and the generator reads only that file, so the documents never depend on the network.

     npx tsx tracks/prescriptions/fetch-rxnorm.mts

   For each ingredient in DRUGS:
     1. RxNav /REST/rxcui.json?name=<ingredient> gives the ingredient (IN) concept.
     2. RxNav /REST/Prescribe/rxcui/<IN>/related.json?tty=SCD+SBD gives the clinical drugs (SCD) and branded drugs (SBD) in
        RxNorm's Current Prescribable Content subset (no veterinary or withdrawn products).
     3. Only single-ingredient products in the dose forms of FORMS are kept. Strength, unit and dose form are parsed from the
        RxNorm SCD name itself, so every strength in a document is one RxNorm lists.
     4. Route: from the dose form name where the name states it (Oral Tablet, Ophthalmic Solution ...). For injectables,
        where RxNorm's dose form does not state the route, from openFDA's label record for that rxcui (openfda.route). An
        injectable with no label route is dropped. */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

export const DRUGS = [
  "atorvastatin", "simvastatin", "rosuvastatin", "pravastatin", "lisinopril", "losartan", "amlodipine", "metoprolol",
  "hydrochlorothiazide", "furosemide", "spironolactone", "carvedilol", "hydralazine", "clonidine", "propranolol", "diltiazem",
  "metformin", "glipizide", "glyburide", "levothyroxine", "omeprazole", "pantoprazole", "famotidine", "sertraline",
  "escitalopram", "citalopram", "fluoxetine", "bupropion", "buspirone", "trazodone", "tramadol", "gabapentin", "hydroxyzine",
  "alprazolam", "lorazepam", "clonazepam", "quetiapine", "olanzapine", "risperidone", "ropinirole", "lamotrigine", "prednisone",
  "prednisolone", "montelukast", "albuterol", "fluticasone", "amoxicillin", "azithromycin", "cephalexin", "doxycycline",
  "nitrofurantoin", "metronidazole", "warfarin", "apixaban", "clopidogrel", "tamsulosin", "allopurinol", "colchicine",
  "methotrexate", "digoxin", "cyanocobalamin", "insulin glargine", "insulin lispro", "enoxaparin", "testosterone",
  "medroxyprogesterone", "oxycodone", "ondansetron", "cyclobenzaprine", "meloxicam", "naproxen", "ibuprofen", "celecoxib",
  "timolol", "latanoprost",
];

// RxNorm dose form -> [the track's form, route or null when the label must give it]
export const FORMS: Record<string, [string, string | null]> = {
  "Oral Tablet": ["tablet", "oral"],
  "Extended Release Oral Tablet": ["extended-release tablet", "oral"],
  "Delayed Release Oral Tablet": ["delayed-release tablet", "oral"],
  "Chewable Tablet": ["chewable tablet", "oral"],
  "Disintegrating Oral Tablet": ["orally disintegrating tablet", "oral"],
  "Oral Capsule": ["capsule", "oral"],
  "Extended Release Oral Capsule": ["extended-release capsule", "oral"],
  "Delayed Release Oral Capsule": ["delayed-release capsule", "oral"],
  "Oral Solution": ["oral solution", "oral"],
  "Oral Suspension": ["oral suspension", "oral"],
  "Sublingual Tablet": ["sublingual tablet", "sublingual"],
  "Metered Dose Inhaler": ["inhaler", "inhalation"],
  "Dry Powder Inhaler": ["inhaler", "inhalation"],
  "Inhalation Solution": ["inhalation solution", "inhalation"],
  "Metered Dose Nasal Spray": ["nasal spray", "nasal"],
  "Nasal Spray": ["nasal spray", "nasal"],
  "Ophthalmic Solution": ["eye drops", "ophthalmic"],
  "Injectable Solution": ["injection", null],
  "Injectable Suspension": ["injection", null],
  "Prefilled Syringe": ["prefilled syringe", null],
  "Pen Injector": ["pen injector", null],
};
const LABEL_ROUTES: Record<string, string> = { SUBCUTANEOUS: "subcutaneous", INTRAMUSCULAR: "intramuscular", INTRAVENOUS: "intravenous" };

// RxNorm strength unit -> the track's unit
export const UNITS: Record<string, string> = {
  MG: "mg", MCG: "mcg", UNT: "units", "MG/ML": "mg/mL", "UNT/ML": "units/mL", "MCG/ACTUAT": "mcg/actuation", "MG/ACTUAT": "mg/actuation", "MCG/ML": "mcg/mL",
};

const NAME = /^(?:NDA\d+ |Sensor )?(?:(\d+ HR) )?(?:([\d.]+ ML) )?(?:\d+ ACTUAT )?([a-z][a-z ,\-()]*?) ([\d.]+) ([A-Z/]+) (.+?)(?: \[(.+)\])?$/;

export type Product = {
  rxcui: string; tty: "SCD" | "SBD"; name: string; salt: string; strength: number; unitRx: string; unit: string;
  doseForm: string; form: string; route: string; brand: string | null; volumeMl: number | null;
};
export type Ingredient = { name: string; rxcui: string; products: Product[]; brands: string[]; salts: string[] };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function get(url: string): Promise<any> {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(url, { headers: { "User-Agent": "lab-reading-bench prescriptions track" } });
    if (res.ok) return res.json();
    if (res.status === 404) return null;
    await sleep(1000 * (i + 1));
  }
  throw new Error(`failed: ${url}`);
}

async function labelRoute(rxcui: string): Promise<string | null> {
  const j = await get(`https://api.fda.gov/drug/label.json?search=openfda.rxcui:%22${rxcui}%22&limit=1`);
  await sleep(300);
  const routes: string[] = j?.results?.[0]?.openfda?.route ?? [];
  const mapped = routes.map((r) => LABEL_ROUTES[r]).filter(Boolean);
  return mapped.length === 1 ? mapped[0] : null; // a label listing two routes (IM or SC) gives no single answer: dropped
}

async function main() {
  const out: Ingredient[] = [], dropped: string[] = [];
  for (const drug of DRUGS) {
    const id = (await get(`https://rxnav.nlm.nih.gov/REST/rxcui.json?name=${encodeURIComponent(drug)}`))?.idGroup?.rxnormId?.[0];
    if (!id) { dropped.push(`${drug}: no RxNorm ingredient`); continue; }
    const rel = await get(`https://rxnav.nlm.nih.gov/REST/Prescribe/rxcui/${id}/related.json?tty=SCD+SBD`);
    await sleep(120);
    const products: Product[] = [];
    for (const g of rel?.relatedGroup?.conceptGroup ?? []) for (const c of g.conceptProperties ?? []) {
      if (c.name.includes(" / ")) continue; // combinations
      const m = c.name.match(NAME);
      if (!m) continue;
      const [, , vol, salt, num, unitRx, doseForm, brand] = m;
      if (!FORMS[doseForm] || !UNITS[unitRx]) continue;
      products.push({
        rxcui: c.rxcui, tty: g.tty, name: c.name, salt: salt.trim(), strength: Number(num), unitRx, unit: UNITS[unitRx], doseForm,
        form: FORMS[doseForm][0], route: FORMS[doseForm][1] ?? "", brand: brand ?? null, volumeMl: vol ? Number(vol.split(" ")[0]) : null,
      });
    }
    // injectables: route from the FDA label of the clinical drug (or, failing that, of any branded version of it)
    for (const p of products.filter((p) => !p.route && p.tty === "SCD")) {
      let route = await labelRoute(p.rxcui);
      if (!route) for (const b of products.filter((b) => b.tty === "SBD" && b.strength === p.strength && b.doseForm === p.doseForm && b.unitRx === p.unitRx)) {
        route = await labelRoute(b.rxcui);
        if (route) break;
      }
      p.route = route ?? "";
    }
    for (const b of products.filter((b) => b.tty === "SBD" && !b.route)) {
      const scd = products.find((p) => p.tty === "SCD" && p.strength === b.strength && p.doseForm === b.doseForm && p.unitRx === b.unitRx);
      b.route = scd?.route ?? "";
    }
    const kept = products.filter((p) => p.route);
    for (const p of products.filter((p) => !p.route)) dropped.push(`${p.name}: no single route on its FDA label`);
    if (!kept.some((p) => p.tty === "SCD")) { dropped.push(`${drug}: no single-ingredient prescribable product in the kept forms`); continue; }
    out.push({
      name: drug, rxcui: id, products: kept.sort((a, b) => a.name.localeCompare(b.name)),
      brands: [...new Set(kept.map((p) => p.brand).filter((b): b is string => !!b))].sort(),
      salts: [...new Set(kept.map((p) => p.salt))].sort(),
    });
    console.error(`${drug}: ${kept.filter((p) => p.tty === "SCD").length} SCD, ${kept.filter((p) => p.tty === "SBD").length} SBD`);
  }
  const date = new Date().toISOString().slice(0, 10);
  const dir = join(import.meta.dirname, "data");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, `rxnorm-${date}.json`), JSON.stringify({
    fetched: date,
    sources: {
      rxnorm: "https://rxnav.nlm.nih.gov/REST/ (rxcui.json, Prescribe/rxcui/{id}/related.json?tty=SCD+SBD)",
      routes: "https://api.fda.gov/drug/label.json (openfda.route, injectables only)",
    },
    dropped, ingredients: out,
  }, null, 1) + "\n");
  console.error(`${out.length} ingredients kept, ${dropped.length} dropped entries`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
