/* Build the abbreviation and look-alike tables the prescriptions track uses, and check every entry against its source.

     npx tsx tracks/prescriptions/fetch-lists.mts
     ISMP_DIR=<folder> npx tsx tracks/prescriptions/fetch-lists.mts      (default: /Volumes/BIG VAULT/lifefrom-bench/private/ismp)

   Sources:
     ISMP  ISMP List of Error-Prone Abbreviations, Symbols, and Dose Designations (2024)
     LASA  ISMP List of Confused Drug Names (updated through June 2024)
     MN    Minnesota Board of Pharmacy, "Partial list of prescription abbreviations" (standard sig shorthand that ISMP does not
           list, such as bid, tid, prn, po)
   WA    Government of Western Australia, Department of Health, "Acceptable Prescribing Terms and Abbreviations" (mane, night,
           4 hrly, microgram, microg, subling)

   The ISMP licence does not allow the lists to be redistributed, so nothing taken from them is kept in this repository:
   the ISMP entries (error-prone abbreviations, dose designations and look-alike pairs, each with its evidence) live in
   ISMP_DIR/entries.json, maintained by hand, and the downloaded ISMP PDFs are saved there too. This repository keeps only
   the citations, the PDFs' SHA-256 checksums and the Minnesota and Western Australia entries.

   Every entry carries evidence: short strings that must all occur in its source's text (whitespace removed; for the
   look-alike list also case folded, because tall man letters come out of the PDF as separate words). If any is missing
   the script stops and writes nothing. Output:
     data/lists-<date>.json        (repository) citations, checksums, Minnesota entries
     ISMP_DIR/ismp-<date>.json     (private)    the checked ISMP entries the generator reads */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ISMP_DIR = process.env.ISMP_DIR ?? "/Volumes/BIG VAULT/lifefrom-bench/private/ismp";

export const SOURCES = {
  ISMP: { title: "ISMP List of Error-Prone Abbreviations, Symbols, and Dose Designations (2024)", url: "https://online.ecri.org/hubfs/ISMP/Resources/ISMP_ErrorProneAbbreviation_List.pdf", file: "ISMP_ErrorProneAbbreviation_List.pdf" },
  LASA: { title: "ISMP List of Confused Drug Names (updated through June 2024)", url: "https://online.ecri.org/hubfs/ISMP/Resources/ISMP_ConfusedDrugNames.pdf", file: "ISMP_ConfusedDrugNames.pdf" },
  MN: { title: "Minnesota Board of Pharmacy, Partial list of prescription abbreviations", url: "https://www.mn.gov/boards/assets/prescription%20abbreviations_tcm21-26882.pdf", file: null },
  WA: { title: "Government of Western Australia, Department of Health: Acceptable Prescribing Terms and Abbreviations (poster, Jan 2017)", url: "https://fhhs.health.wa.gov.au/~/media/Files/Corporate/general-documents/WATAG/WAMSG/Acceptable-Prescribing-Terms-and-Abbreviations-Poster.pdf", file: null },
} as const;
type Src = keyof typeof SOURCES;

/* An abbreviation: field is the gold field the printed token decides, value the gold value it maps to. ismp marks tokens
   on the ISMP error-prone list (they make a line a Hard case). */
export type Abbrev = { token: string; field: "frequency" | "route" | "unit" | "drug"; value: string; source: Src; ismp: boolean; evidence: string[] };
const A = (field: Abbrev["field"], value: string, tokens: string[], evidence: string[], source: Src = "MN"): Abbrev[] =>
  tokens.map((token) => ({ token, field, value, source, ismp: false, evidence }));
const EVERY_N_HOURS = ["q.1h quaque 1 hora every 1 hour", "can replace \"1\" with other numbers"];

/* the Minnesota Board of Pharmacy entries (standard sig shorthand) */
export const MN_ABBREVIATIONS: Abbrev[] = [
  ...A("frequency", "bid", ["bid", "BID", "b.i.d.", "BD", "b.d."], ["b.d./b.i.d. bis in die twice daily"]),
  ...A("frequency", "tid", ["tid", "TID", "t.i.d."], ["t.i.d. ter in die three times a day"]),
  ...A("frequency", "tid", ["TDS", "t.d.s."], ["t.d.s. ter die sumendum three times a day"]),
  ...A("frequency", "qid", ["qid", "QID", "q.i.d."], ["q.i.d. quater in die four times a day"]),
  ...A("frequency", "qid", ["QDS", "q.d.s."], ["q.d.s. quater die sumendus four times a day"]),
  ...A("frequency", "qhs", ["qhs", "QHS", "q.h.s."], ["q.h.s. quaque hora somni every night at bedtime"]),
  ...A("frequency", "qhs", ["hs", "h.s."], ["h.s. hora somni at bedtime"]),
  ...A("frequency", "qhs", ["nocte"], ["noct. nocte at night"]),
  ...A("frequency", "weekly", ["QWK"], ["QWK every week"]),
  ...A("frequency", "q4h", ["q4h", "q.4h"], EVERY_N_HOURS),
  ...A("frequency", "q6h", ["q6h", "q.6h"], EVERY_N_HOURS),
  ...A("frequency", "q8h", ["q8h", "q.8h"], EVERY_N_HOURS),
  ...A("frequency", "q12h", ["q12h", "q.12h"], EVERY_N_HOURS),
  ...A("frequency", "prn", ["prn", "PRN", "p.r.n."], ["prn pro re nata as needed"]),
  ...A("route", "oral", ["PO", "po", "p.o."], ["p.o. per os by mouth or orally"]),
  ...A("route", "subcutaneous", ["subcut"], ["SC, subc, subcut,", "subcutaneous"]),
  ...A("route", "intramuscular", ["IM"], ["IM intramuscular"]),
  ...A("route", "sublingual", ["SL"], ["SL sublingually, under the tongue"]),
  ...A("frequency", "daily", ["q.a.m."], ["q.a.m. quaque die ante meridiem every day before noon"]),
  // UK and Australian notation (Western Australia Department of Health)
  ...A("frequency", "daily", ["mane"], ["(in the) morning morning, mane"], "WA"),
  ...A("frequency", "qhs", ["night"], ["(at) night night, nocte"], "WA"),
  ...A("frequency", "q4h", ["4 hrly", "4 hourly"], ["every 4 hours every 4 hrs, 4 hourly, 4 hrly"], "WA"),
  ...A("frequency", "q6h", ["6 hrly", "6 hourly"], ["every 6 hours every 6 hrs, 6 hourly, 6 hrly"], "WA"),
  ...A("frequency", "q8h", ["8 hrly", "8 hourly"], ["every 8 hours every 8 hrs, 8 hourly, 8 hrly"], "WA"),
  ...A("route", "sublingual", ["subling"], ["sublingual subling"], "WA"),
  ...A("unit", "mcg", ["microgram", "micrograms", "microg"], ["microgram(s) microgram, microg"], "WA"),
];
/* a maximum per day, as printed: "N.T.E." (Minnesota list) */
export const NTE = { token: "N.T.E.", meaning: "not to exceed", source: "MN" as Src, evidence: ["N.T.E. not to exceed"] };

export type Designation = { id: string; source: Src; evidence: string[] };
export type Lasa = { a: string; b: string; ia: string; ib: string; brand: boolean };
export type IsmpEntries = { abbreviations: Abbrev[]; designations: Designation[]; lasa: Lasa[] };

async function pdfText(buf: Buffer): Promise<string> {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buf), verbosity: 0 }).promise;
  let out = "";
  for (let i = 1; i <= doc.numPages; i++) {
    const c = await (await doc.getPage(i)).getTextContent();
    out += c.items.map((x: any) => (x.str ?? "") + (x.hasEOL ? "\n" : " ")).join("") + "\n";
  }
  return out;
}
const squash = (s: string) => s.replace(/\s+/g, "");

async function main() {
  const entriesFile = join(ISMP_DIR, "entries.json");
  if (!existsSync(entriesFile)) { console.error(`no ISMP entries at ${entriesFile} (set ISMP_DIR)`); process.exit(1); }
  const ismp: IsmpEntries = JSON.parse(readFileSync(entriesFile, "utf8"));
  const text: Record<string, string> = {}, meta: Record<string, unknown> = {};
  for (const [k, s] of Object.entries(SOURCES)) {
    const res = await fetch(s.url, { headers: { "User-Agent": "Mozilla/5.0 (Macintosh) lab-reading-bench" } });
    if (!res.ok) throw new Error(`${k}: http ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (s.file) writeFileSync(join(ISMP_DIR, s.file), buf);
    text[k] = squash(await pdfText(buf));
    meta[k] = { title: s.title, url: s.url, sha256: createHash("sha256").update(buf).digest("hex"), bytes: buf.length };
  }
  const missing: string[] = [];
  for (const e of NTE.evidence) if (!text.MN.includes(squash(e))) missing.push(`N.T.E.: evidence not in MN`);
  for (const a of [...MN_ABBREVIATIONS, ...ismp.abbreviations]) for (const e of a.evidence) if (!text[a.source].includes(squash(e))) missing.push(`${a.token}: evidence not in ${a.source}`);
  for (const d of ismp.designations) for (const e of d.evidence) if (!text[d.source].includes(squash(e))) missing.push(`${d.id}: evidence not in ${d.source}`);
  const lasaText = text.LASA.toLowerCase();
  for (const p of ismp.lasa) if (!lasaText.includes(squash(p.a + p.b).toLowerCase())) missing.push(`look-alike pair ${p.ia} / ${p.ib}: not in LASA`);
  if (missing.length) { console.error(missing.join("\n")); process.exit(1); }
  const date = new Date().toISOString().slice(0, 10);
  writeFileSync(join(import.meta.dirname, "data", `lists-${date}.json`), JSON.stringify({ fetched: date, sources: meta, abbreviations: MN_ABBREVIATIONS, nte: NTE }, null, 1) + "\n");
  writeFileSync(join(ISMP_DIR, `ismp-${date}.json`), JSON.stringify({ fetched: date, sources: meta, ...ismp }, null, 1) + "\n");
  console.error(`checked ${MN_ABBREVIATIONS.length} Minnesota and ${ismp.abbreviations.length} ISMP abbreviations, ${ismp.designations.length} dose designations, ${ismp.lasa.length} look-alike pairs: all found in their sources`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
