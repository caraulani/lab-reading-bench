/* Fetch the two-ingredient combination products the prescriptions track uses, from RxNav (RxNorm Current Prescribable
   Content), and the FDA label evidence for the weekly-dosing rule. Cached in data/rxnorm-combos-<date>.json and
   data/fda-<date>.json; the generator reads only the cache.

     npx tsx tracks/prescriptions/fetch-combos.mts

   Only oral tablets and capsules whose RxNorm clinical drug (SCD) name has exactly these two ingredients, both in MG, are
   kept. The ingredient order is RxNorm's own (the order in the SCD name), which is also the order the strengths are printed
   and scored in. */
import { writeFileSync } from "node:fs";
import { join } from "node:path";

export const COMBOS: [string, string][] = [
  ["amlodipine", "benazepril"], ["lisinopril", "hydrochlorothiazide"], ["losartan", "hydrochlorothiazide"],
  ["valsartan", "hydrochlorothiazide"], ["amoxicillin", "clavulanate"], ["acetaminophen", "hydrocodone"],
  ["metformin", "sitagliptin"], ["hydrochlorothiazide", "triamterene"], ["sacubitril", "valsartan"],
];
const FORMS: Record<string, string> = { "Oral Tablet": "tablet", "Oral Capsule": "capsule", "Extended Release Oral Tablet": "extended-release tablet" };
const PART = /^([a-z][a-z ,\-()]*?) ([\d.]+) MG$/;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function get(url: string): Promise<any> {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(url, { headers: { "User-Agent": "lab-reading-bench prescriptions track" } });
    if (res.ok) return res.json();
    await sleep(1000 * (i + 1));
  }
  throw new Error(`failed: ${url}`);
}

async function main() {
  const out: unknown[] = [], ingredients: Record<string, string> = {};
  for (const pair of COMBOS) {
    const ids: string[] = [];
    for (const name of pair) {
      const id = (await get(`https://rxnav.nlm.nih.gov/REST/rxcui.json?name=${encodeURIComponent(name)}`))?.idGroup?.rxnormId?.[0];
      if (!id) throw new Error(`${name}: no RxNorm ingredient`);
      ids.push(id); ingredients[name] = id;
    }
    // the ingredient names RxNorm uses for these concepts
    const rel = await get(`https://rxnav.nlm.nih.gov/REST/Prescribe/rxcui/${ids[0]}/related.json?tty=SCD+SBD`);
    const products: unknown[] = [];
    for (const g of rel?.relatedGroup?.conceptGroup ?? []) for (const c of g.conceptProperties ?? []) {
      const m = c.name.match(/^(?:(\d+ HR) )?(.+) (Oral Tablet|Oral Capsule|Extended Release Oral Tablet)(?: \[(.+)\])?$/);
      if (!m) continue;
      const parts = m[2].split(" / ");
      if (parts.length !== 2) continue;
      const pm = parts.map((p: string) => p.match(PART));
      if (pm.some((x: RegExpMatchArray | null) => !x)) continue;
      const salts = pm.map((x: RegExpMatchArray) => x[1]);
      // both ingredients of the pair, each part matched to one of them by its leading word
      const order = salts.map((s: string) => pair.find((p) => s === p || s.startsWith(`${p} `)));
      if (order.some((x: string | undefined) => !x) || new Set(order).size !== 2) continue;
      products.push({ rxcui: c.rxcui, tty: g.tty, name: c.name, ingredients: order, salts, strengths: pm.map((x: RegExpMatchArray) => Number(x[2])), unit: "mg", form: FORMS[m[3]], route: "oral", brand: m[4] ?? null });
    }
    const scd = products.filter((p: any) => p.tty === "SCD");
    console.error(`${pair.join(" / ")}: ${scd.length} SCD, ${products.length - scd.length} SBD`);
    if (scd.length) out.push({ name: (scd[0] as any).ingredients.join(" / "), ingredients: (scd[0] as any).ingredients, products });
    await sleep(150);
  }
  const date = new Date().toISOString().slice(0, 10);
  writeFileSync(join(import.meta.dirname, "data", `rxnorm-combos-${date}.json`), JSON.stringify({
    fetched: date, source: "https://rxnav.nlm.nih.gov/REST/ (rxcui.json, Prescribe/rxcui/{id}/related.json?tty=SCD+SBD)", ingredients, combinations: out,
  }, null, 1) + "\n");

  // FDA label: methotrexate tablets, the weekly-versus-daily dosing error (the reason a weekly drug read as daily is Critical)
  const j = await get(`https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22METHOTREXATE%22+AND+openfda.route:%22ORAL%22&limit=10`);
  const quote = "taking methotrexate daily when a weekly dosing regimen was prescribed";
  const label = (j.results as any[]).find((r) => JSON.stringify(r).includes(quote));
  if (!label) throw new Error("methotrexate label evidence not found");
  writeFileSync(join(import.meta.dirname, "data", `fda-${date}.json`), JSON.stringify({
    fetched: date, source: "https://api.fda.gov/drug/label.json",
    rules: [{ id: "weekly-read-as-daily", drug: "methotrexate", set_id: label.set_id, effective_time: label.effective_time, dailymed: `https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=${label.set_id}`, evidence: [quote, "inadvertently administered once daily have resulted in death"].filter((q) => JSON.stringify(label).includes(q)) }],
  }, null, 1) + "\n");
  console.error("fda evidence saved");
}

if (import.meta.url === `file://${process.argv[1]}`) main();
