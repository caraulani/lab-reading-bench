/* Fetches and caches the public data the discharge letters are built from (9 Dec 2026). Run it once; the generator and
   the tests read only the cached files in data/, so letters never depend on the network.

     npx tsx tracks/discharge-letters/sources/fetch.mts

   - data/icd10cm.json: every ICD-10-CM code the catalog uses, with its title, from the CMS FY2026 code file (the zip's
     URL and SHA-256 are stored). A code not in the file stops the script.
   - data/rxnorm.json: for every medicine, the RxNorm clinical drugs (SCD) from the NLM RxNav API that match the
     catalog's pattern (one ingredient, oral, solid), with RxCUI, strength and unit.
   - data/fda-labels.json: every claim in the catalog (a drug's indication or warning keyword), with the openFDA label
     that confirms it: set id, effective date and the sentence. Claims that no label confirms are kept with ok: false,
     and the generator skips them. */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DRUGS, DRUG, allClaims, allCodes } from "../catalog.mts";

const DATA = join(import.meta.dirname, "..", "data");
const today = new Date().toISOString().slice(0, 10);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/* ---------- ICD-10-CM (CMS) ---------- */
const CMS_URL = "https://www.cms.gov/files/zip/2026-code-descriptions-tabular-order.zip";
{
  const dir = mkdtempSync(join(tmpdir(), "icd10cm-"));
  const zip = join(dir, "icd.zip");
  const buf = Buffer.from(await (await fetch(CMS_URL)).arrayBuffer());
  writeFileSync(zip, buf);
  execFileSync("unzip", ["-o", "-q", zip, "icd10cm_codes_2026.txt", "-d", dir]);
  const all = new Map<string, string>();
  for (const line of readFileSync(join(dir, "icd10cm_codes_2026.txt"), "utf8").split(/\r?\n/)) {
    const m = line.match(/^(\S+)\s+(.+)$/);
    if (m) all.set(m[1], m[2].trim());
  }
  const codes: Record<string, string> = {};
  for (const c of allCodes()) {
    const t = all.get(c.replace(".", ""));
    if (!t) throw new Error(`ICD-10-CM code ${c} is not in the CMS FY2026 file`);
    codes[c] = t;
  }
  writeFileSync(join(DATA, "icd10cm.json"), JSON.stringify({ source: "CMS ICD-10-CM FY2026 code descriptions (icd10cm_codes_2026.txt)", url: CMS_URL, sha256: createHash("sha256").update(buf).digest("hex"), fetched: today, codesInFile: all.size, codes }, null, 1) + "\n");
  console.log(`ICD-10-CM: ${Object.keys(codes).length} codes checked against ${all.size}`);
}

/* ---------- RxNorm (RxNav): products, brand names, local names ---------- */
{
  const drugs: Record<string, { rxcui: string; name: string; strength: number; unit: string }[]> = {};
  const ingredients: Record<string, { rxcui: string; brands: string[]; brandsNotFound: string[]; local: Record<string, { name: string; match: "exact" | "resolves" } | null> }> = {};
  const J = async (url: string) => { const r = await (await fetch(url)).json(); await sleep(80); return r; };
  for (const d of DRUGS) {
    const j = (await J(`https://rxnav.nlm.nih.gov/REST/drugs.json?name=${encodeURIComponent(d.rx)}`)) as { drugGroup: { conceptGroup?: { tty: string; conceptProperties?: { rxcui: string; name: string }[] }[] } };
    const re = new RegExp(d.scd);
    const scd = (j.drugGroup.conceptGroup ?? []).filter((g) => g.tty === "SCD").flatMap((g) => g.conceptProperties ?? []).filter((c) => re.test(c.name));
    drugs[d.key] = scd.map((c) => { const m = c.name.match(/ ([0-9.]+) (MG|MEQ) /)!; return { rxcui: c.rxcui, name: c.name, strength: Number(m[1]), unit: m[2] }; })
      .sort((a, b) => a.strength - b.strength || a.rxcui.localeCompare(b.rxcui));
    if (!drugs[d.key].length) throw new Error(`no RxNorm SCD for ${d.key} matches ${d.scd}`);
    // the ingredient, its brand names (tty BN), and whether RxNav resolves the German and Spanish names to it
    const ing = ((await J(`https://rxnav.nlm.nih.gov/REST/rxcui.json?name=${encodeURIComponent(d.rx)}`)) as { idGroup: { rxnormId?: string[] } }).idGroup.rxnormId?.[0];
    if (!ing) throw new Error(`no RxNorm ingredient for ${d.rx}`);
    const bn = ((await J(`https://rxnav.nlm.nih.gov/REST/rxcui/${ing}/related.json?tty=BN`)) as { relatedGroup: { conceptGroup?: { conceptProperties?: { name: string }[] }[] } }).relatedGroup.conceptGroup?.flatMap((g) => g.conceptProperties ?? []).map((c) => c.name) ?? [];
    const local: Record<string, { name: string; match: "exact" | "resolves" } | null> = {};
    for (const [lang, name] of Object.entries(d.local)) {
      const a = ((await J(`https://rxnav.nlm.nih.gov/REST/approximateTerm.json?term=${encodeURIComponent(name)}&maxEntries=3&option=1`)) as { approximateGroup: { candidate?: { rxcui: string; name?: string }[] } }).approximateGroup.candidate ?? [];
      const exact = a.some((c) => c.rxcui === ing && (c.name ?? "").toLowerCase() === name.toLowerCase());
      local[lang] = exact ? { name, match: "exact" } : a[0]?.rxcui === ing ? { name, match: "resolves" } : null;
    }
    ingredients[d.key] = { rxcui: ing, brands: d.brands.filter((b) => bn.includes(b)), brandsNotFound: d.brands.filter((b) => !bn.includes(b)), local };
  }
  writeFileSync(join(DATA, "rxnorm.json"), JSON.stringify({ source: "NLM RxNav REST API: /REST/drugs.json (SCD products), /REST/rxcui.json (ingredient), /REST/rxcui/<id>/related.json?tty=BN (brand names), /REST/approximateTerm.json (German and Spanish names; 'exact' = RxNav holds that name as a synonym of the ingredient, 'resolves' = its best match is the ingredient)", url: "https://rxnav.nlm.nih.gov/REST/", fetched: today, drugs, ingredients }, null, 1) + "\n");
  console.log(`RxNorm: ${Object.values(drugs).flat().length} products for ${DRUGS.length} medicines; brands ${Object.values(ingredients).flatMap((i) => i.brands).length} found, not found: ${Object.entries(ingredients).flatMap(([k, i]) => i.brandsNotFound.map((b) => `${k}:${b}`)).join(", ") || "none"}; local names not resolved: ${Object.entries(ingredients).flatMap(([k, i]) => Object.entries(i.local).filter(([, v]) => !v).map(([l]) => `${k}:${l}`)).join(", ") || "none"}`);
}

/* ---------- FDA labels (openFDA) ---------- */
{
  type Label = { set_id: string; effective_time: string; openfda?: { generic_name?: string[]; brand_name?: string[] } } & Record<string, unknown>;
  const labels: Record<string, Label[]> = {};
  async function labelsFor(drug: string): Promise<Label[]> {
    if (labels[drug]) return labels[drug];
    const out: Label[] = [];
    for (const g of DRUG[drug].fda) {
      const url = `https://api.fda.gov/drug/label.json?search=openfda.generic_name.exact:%22${encodeURIComponent(g)}%22&limit=25`;
      const j = (await (await fetch(url)).json()) as { results?: Label[] };
      out.push(...(j.results ?? []));
      await sleep(300);
    }
    return (labels[drug] = out);
  }
  const sections = { indication: ["indications_and_usage", "purpose", "uses"], warning: ["boxed_warning", "warnings", "warnings_and_cautions", "precautions", "general_precautions", "contraindications"] };
  const claims = [];
  for (const c of allClaims()) {
    if (c.drug === "aspirin" && c.kind === "indication") {
      claims.push({ ...c, ok: true, source: "FDA professional labeling for aspirin, 21 CFR 343.80 (vascular indications: chronic coronary artery disease); checked by hand, openFDA holds only OTC aspirin labels", setId: null, effective: null, sentence: null });
      continue;
    }
    let found = null;
    for (const l of await labelsFor(c.drug)) {
      const text = sections[c.kind].flatMap((k) => (Array.isArray(l[k]) ? (l[k] as string[]) : [])).join(" ").replace(/\s+/g, " ");
      const i = text.toLowerCase().indexOf(c.keyword.toLowerCase());
      if (i < 0) continue;
      // the sentence around the keyword, at most 200 characters either side
      const from = Math.max(text.lastIndexOf(". ", i) + 2, i - 200), end = text.indexOf(". ", i + c.keyword.length);
      const to = end < 0 ? Math.min(text.length, i + c.keyword.length + 200) : Math.min(end + 1, i + c.keyword.length + 200);
      found = { setId: l.set_id, effective: l.effective_time, label: (l.openfda?.brand_name?.[0] ?? l.openfda?.generic_name?.[0] ?? ""), sentence: text.slice(Math.max(0, from), to).trim() };
      break;
    }
    claims.push({ ...c, ok: !!found, source: found ? `openFDA drug label set ${found.setId} (${found.label}, effective ${found.effective})` : "not found on any openFDA label fetched", ...(found ?? { setId: null, effective: null, sentence: null }) });
  }
  writeFileSync(join(DATA, "fda-labels.json"), JSON.stringify({ source: "openFDA drug label API (https://api.fda.gov/drug/label.json), searched by openfda.generic_name.exact", fetched: today, claims }, null, 1) + "\n");
  const bad = claims.filter((c) => !c.ok);
  console.log(`FDA labels: ${claims.length - bad.length} of ${claims.length} claims confirmed`);
  for (const b of bad) console.log(`  dropped: ${b.drug} ${b.kind} "${b.keyword}"`);
}
