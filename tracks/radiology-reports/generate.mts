/* Synthetic radiology reports with a computed answer key (track 3 of LifeFrom AI Benchmarks).

     npx tsx tracks/radiology-reports/generate.mts --seed 1 --n 150            # summary counts
     npx tsx tracks/radiology-reports/generate.mts --seed 1 --n 3 --print      # the reports and their questions
     npx tsx tracks/radiology-reports/generate.mts --seed 1 --n 150 --out x.json

   Every report is built from gold findings drawn from a fixed catalogue (organ, side, size and unit, count, negation,
   uncertainty, change against a prior, incidental, follow-up). The text is printed from those fields in one of four house
   styles, and the questions and their answers are derived from the same fields, so the answer key never depends on
   reading the text. Follow-up is only ever recommended through guidelines.mts. Any seed gives a different set; the
   public set is seed 1, and a private seed can be passed the same way. */
import { writeFileSync } from "node:fs";
import { fleischner, fleischnerDiameter, tiradsPoints, tiradsLevel, tiradsRec, adrenal, renalCyst, simpleCystHU, type Rec, type NoduleType, type Risk, type ThyroidFeatures, type Composition, type Echo, type Shape, type Margin, type Focus, type Bosniak } from "./guidelines.mts";

/* ---------- a seeded generator (the same mulberry32 as the lab track's generate.mts) ---------- */
export function rng(seed: number) {
  let a = seed >>> 0;
  const next = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return {
    next, chance: (p: number) => next() < p,
    int: (lo: number, hi: number) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: <T,>(xs: readonly T[]): T => xs[Math.floor(next() * xs.length)],
    weighted: <T,>(xs: readonly (readonly [T, number])[]): T => { let r = next() * xs.reduce((s, x) => s + x[1], 0); for (const [v, w] of xs) { r -= w; if (r <= 0) return v; } return xs[xs.length - 1][0]; },
  };
}
type R = ReturnType<typeof rng>;

/* ---------- types ---------- */
export type Side = "left" | "right" | "bilateral" | "midline";
export type Status = "present" | "absent" | "uncertain";
export type Change = "new" | "stable" | "increased" | "decreased" | "resolved";
export type Modality = "cxr" | "ct_chest" | "ct_abdomen" | "mri_brain" | "mri_knee" | "mri_lspine" | "us_abdomen" | "us_thyroid";
export type Style = "us" | "uk" | "structured" | "terse";
export const MODALITIES: Modality[] = ["cxr", "ct_chest", "ct_abdomen", "mri_brain", "mri_knee", "mri_lspine", "us_abdomen", "us_thyroid"];
export const MODALITY_NAME: Record<Modality, string> = { cxr: "Chest X-ray", ct_chest: "CT chest", ct_abdomen: "CT abdomen and pelvis", mri_brain: "MRI brain", mri_knee: "MRI knee", mri_lspine: "MRI lumbar spine", us_abdomen: "Ultrasound abdomen", us_thyroid: "Ultrasound thyroid" };

export type Finding = {
  fid: string; key: string; name: string; organ: string;
  status: Status;
  side: Side | null;              // the true side (null when the finding has none)
  sizeMm: number | null;          // the largest printed dimension, in mm
  dimsMm: number[] | null; unit: "mm" | "cm" | null;
  priorMm: number | null;         // printed prior size, when the change is increased or decreased
  count: number | null;           // only for findings that are counted
  change: Change | null;          // only when the report has a comparison study
  incidental: boolean | null;     // only for findings managed by an incidental-findings guideline
  rec: Rec | null;                // only for guideline-managed findings (Rec.months null = none recommended)
  tirads?: number;
  hard: { sideOnlyInImpression?: boolean; conflictSide?: Side; cm?: boolean; dims?: boolean; years?: boolean; prior?: boolean; negated?: boolean; uncertain?: boolean; resolved?: boolean;
    addendum?: "side" | "size"; table?: boolean; imprOnly?: boolean; unitSwap?: boolean; datedPrior?: boolean; wideNeg?: boolean; twoSides?: boolean };
  sizeStr?: string;               // the size exactly as printed in the findings
  prior2Mm?: number | null;       // the oldest of two printed priors
  parts?: string[];               // a lesion group: one sentence per lesion, scattered through the findings
  items?: number;                 // how many findings this entry stands for (a group counts each lesion)
  negNoun?: string;               // the noun a wide negation lists ("No evidence of A, B or C")
  extraQs?: { type: QType; text: string; gold: Gold; features: string[] }[];
  ask: string;                    // the noun phrase of the presence question
  find: string;                   // the sentence(s) printed under findings
  impr: string | null;            // the impression line, if any
};

export type QType = "present" | "side" | "size_mm" | "count" | "change" | "incidental" | "follow_up_months" | "fna" | "tirads" | "growth_mm" | "new_list";
export type Gold = string | number | [number, number] | string[] | null;
export type Question = { qid: string; fid: string; type: QType; text: string; gold: Gold; difficulty: "Easy" | "Standard" | "Hard"; features: string[] };
export type RadReport = {
  id: string; seed: number; index: number; modality: Modality; style: Style; text: string;
  findings: Finding[]; questions: Question[]; contradictory: boolean; comparison: boolean;
  difficulty: "Easy" | "Standard" | "Hard"; features: string[]; nFindings: number; noisy: boolean;
};

/* ---------- printing helpers ---------- */
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const cm = (mm: number) => (mm / 10).toFixed(1);
function sizeText(dims: number[], unit: "mm" | "cm"): string {
  return unit === "mm" ? `${dims.join(" x ")} mm` : `${dims.map(cm).join(" x ")} cm`;
}
const NUM_WORDS = ["zero", "one", "two", "three", "four", "five", "six"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
type D = { y: number; m: number; d: number };
function fmtDate(x: D, style: Style): string {
  const p = (n: number) => String(n).padStart(2, "0");
  if (style === "uk") return `${p(x.d)}/${p(x.m)}/${x.y}`;
  if (style === "terse") return `${p(x.d)}-${MONTHS[x.m - 1]}-${x.y}`;
  if (style === "structured") return `${x.y}-${p(x.m)}-${p(x.d)}`;
  return `${p(x.m)}/${p(x.d)}/${x.y}`;
}
const monthsBetween = (a: D, b: D) => (b.y - a.y) * 12 + (b.m - a.m) - (b.d < a.d ? 1 : 0);

/* the size as the generator decides it: unit and number of dimensions vary, the largest dimension is the gold */
function drawSize(r: R, lo: number, hi: number, opts: { ndims?: number; cmChance?: number } = {}): { dims: number[]; unit: "mm" | "cm" } {
  const largest = r.int(lo, hi);
  const nd = opts.ndims ?? r.weighted([[1, 5], [2, 4], [3, 1]] as const);
  const dims = [largest];
  for (let i = 1; i < nd; i++) dims.push(Math.max(2, Math.round(largest * (0.5 + 0.4 * r.next()))));
  dims.sort((a, b) => b - a);
  const unit = r.chance(opts.cmChance ?? (largest >= 10 ? 0.55 : 0.2)) ? "cm" : "mm";
  if (r.chance(0.3) && nd > 1) { const [a, ...rest] = dims; return { dims: [...rest.slice(0, 1), a, ...rest.slice(1)], unit }; } // largest not first
  return { dims, unit };
}

function sideWord(s: Side): string { return s === "bilateral" ? "bilateral" : s; }
const otherSide = (s: Side): Side => (s === "left" ? "right" : "left");

/* ---------- the finding catalogue (findings no guideline covers carry no follow-up) ---------- */
type Ctx = { r: R; comparison: boolean; style: Style; modality: Modality; priorMonths: number; prior: D; prior2: D; twoPriors: boolean };
type Spec = {
  key: string; organ: string; modalities: Modality[];
  name: string;                                         // the noun used in questions
  sided: "lr" | "lrb" | null;
  size: [number, number] | null;                        // mm
  ndims?: number;
  states: { absent: number; uncertain: number; resolved: number };  // weights; present weight is 1.6
  changes: Change[];                                    // the changes against a prior this finding can show
  ask: string;                                          // "Is there <ask> on this study?"
  noun: (f: Finding, side: string | null, size: string | null, x: Record<string, string>) => string;
  negations: string[];
  negNoun?: string;                                     // for "No evidence of A, B or C, but D"
  extra?: (r: R, side: Side | null) => Record<string, string>;
};

const LOBES = { right: ["upper", "middle", "lower"], left: ["upper", "lower"] } as const;
const art = (s: string) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s;

const SPECS: Spec[] = [
  { key: "pleural_effusion", negNoun: "pleural effusion", changes: ["new","stable","increased","decreased"], ask: "a pleural effusion", organ: "Pleura", modalities: ["cxr", "ct_chest"], name: "pleural effusion", sided: "lrb", size: null,
    states: { absent: 1.2, uncertain: 0.3, resolved: 0.3 },
    extra: (r) => ({ amt: r.pick(["small", "moderate", "trace"]) }),
    noun: (f, s, _z, x) => `${x.amt} ${s ? s + " " : ""}pleural effusion${f.side === "bilateral" && s ? "s" : ""}`,
    negations: ["No pleural effusion.", "No evidence of pleural effusion.", "There is no pleural effusion."] },
  { key: "pneumothorax", negNoun: "pneumothorax", changes: ["new","stable","increased","decreased"], ask: "a pneumothorax", organ: "Pleura", modalities: ["cxr", "ct_chest"], name: "pneumothorax", sided: "lr", size: [8, 35], ndims: 1,
    states: { absent: 2.5, uncertain: 0.2, resolved: 0.3 },
    noun: (_f, s, z) => `${s ? s + " " : ""}apical pneumothorax${z ? ` measuring ${z} from the apex` : ""}`,
    negations: ["No pneumothorax.", "No evidence of pneumothorax.", "There is no pneumothorax."] },
  { key: "consolidation", negNoun: "focal consolidation", changes: ["new","stable","increased","decreased"], ask: "consolidation", organ: "Lungs", modalities: ["cxr", "ct_chest"], name: "consolidation", sided: "lr", size: null,
    states: { absent: 1, uncertain: 0.3, resolved: 0.4 },
    extra: (r, side) => ({ lobe: r.pick(side === "left" ? LOBES.left : LOBES.right) }),
    noun: (_f, s, _z, x) => `consolidation in the ${s ? s + " " : ""}${x.lobe} lobe`,
    negations: ["No focal consolidation.", "No consolidation.", "The lungs are clear without consolidation."] },
  { key: "rib_fracture", negNoun: "acute rib fracture", changes: ["new"], ask: "a rib fracture", organ: "Bones", modalities: ["cxr"], name: "rib fracture", sided: "lr", size: null,
    states: { absent: 1.2, uncertain: 0, resolved: 0 },
    extra: (r) => { const n = r.weighted([[1, 3], [2, 3], [3, 2]] as const); const first = r.int(3, 9 - n); return { n: String(n), first: String(first) }; },
    noun: (_f, s, _z, x) => { const n = +x.n, a = +x.first; const ord = (k: number) => `${k}${k === 1 ? "st" : k === 2 ? "nd" : k === 3 ? "rd" : "th"}`;
      const ribs = Array.from({ length: n }, (_, i) => ord(a + i)); const list = n === 1 ? ribs[0] : `${ribs.slice(0, -1).join(", ")} and ${ribs[n - 1]}`;
      return `${n === 1 ? "an acute fracture" : "acute fractures"} of the ${s ? s + " " : ""}${list} rib${n > 1 ? "s" : ""}`; },
    negations: ["No acute rib fracture.", "No displaced rib fracture is seen."] },
  { key: "cardiomegaly", negNoun: "cardiomegaly", changes: ["new","stable"], ask: "cardiomegaly (an enlarged cardiac silhouette)", organ: "Heart", modalities: ["cxr"], name: "cardiomegaly (enlarged cardiac silhouette)", sided: null, size: null,
    states: { absent: 2, uncertain: 0, resolved: 0 },
    noun: () => "enlarged cardiac silhouette",
    negations: ["Heart size is normal.", "The cardiac silhouette is not enlarged."] },
  { key: "emphysema", negNoun: "emphysema", changes: ["stable"], ask: "emphysema", organ: "Lungs", modalities: ["ct_chest"], name: "emphysema", sided: null, size: null,
    states: { absent: 1, uncertain: 0, resolved: 0 },
    noun: () => "centrilobular emphysema",
    negations: ["No emphysema.", "No emphysematous change."] },
  { key: "kidney_stone", negNoun: "renal calculi", changes: ["new","stable","increased"], ask: "a kidney stone", organ: "Kidneys", modalities: ["ct_abdomen", "us_abdomen"], name: "kidney stone", sided: "lr", size: [2, 14], ndims: 1,
    states: { absent: 1, uncertain: 0, resolved: 0 },
    extra: (r) => ({ pole: r.pick(["upper pole", "interpolar region", "lower pole"]) }),
    noun: (_f, s, z, x) => `${z ? z + " " : ""}calculus in the ${x.pole} of the ${s ? s + " " : ""}kidney`,
    negations: ["No renal calculi.", "No nephrolithiasis."] },
  { key: "hydronephrosis", negNoun: "hydronephrosis", changes: ["new","stable","increased","decreased"], ask: "hydronephrosis", organ: "Kidneys", modalities: ["ct_abdomen", "us_abdomen"], name: "hydronephrosis", sided: "lrb", size: null,
    states: { absent: 2, uncertain: 0, resolved: 0.3 },
    extra: (r) => ({ deg: r.pick(["mild", "moderate"]) }),
    noun: (_f, s, _z, x) => `${x.deg} ${s ? s + " " : ""}hydronephrosis`,
    negations: ["No hydronephrosis.", "No hydronephrosis is seen."] },
  { key: "gallstones", negNoun: "gallstones", changes: ["new","stable"], ask: "gallstones", organ: "Gallbladder", modalities: ["ct_abdomen", "us_abdomen"], name: "gallstones", sided: null, size: [3, 25], ndims: 1,
    states: { absent: 1, uncertain: 0, resolved: 0 },
    noun: (_f, _s, z) => `cholelithiasis${z ? `, the largest stone measuring ${z}` : ""}`,
    negations: ["No gallstones.", "The gallbladder is unremarkable without gallstones."] },
  { key: "hepatic_cyst", changes: ["stable","increased"], ask: "a hepatic cyst", organ: "Liver", modalities: ["ct_abdomen", "us_abdomen"], name: "hepatic cyst", sided: "lr", size: [6, 60],
    states: { absent: 0, uncertain: 0, resolved: 0 },
    noun: (_f, s, z) => `simple cyst in the ${s ? s + " hepatic" : "hepatic"} lobe${z ? ` measuring ${z}` : ""}`,
    negations: [] },
  { key: "renal_cyst_us", changes: ["stable","increased"], ask: "a renal cyst", organ: "Kidneys", modalities: ["us_abdomen"], name: "renal cyst", sided: "lr", size: [8, 60],
    states: { absent: 0, uncertain: 0, resolved: 0 },
    noun: (_f, s, z) => `simple-appearing cyst in the ${s ? s + " " : ""}kidney${z ? ` measuring ${z}` : ""}`,
    negations: [] },
  { key: "acute_infarct", negNoun: "acute infarct", changes: ["new"], ask: "an acute infarct", organ: "Brain", modalities: ["mri_brain"], name: "acute infarct", sided: "lr", size: [5, 40], ndims: 1,
    states: { absent: 2, uncertain: 0.3, resolved: 0 },
    extra: (r) => ({ terr: r.pick(["middle cerebral artery", "posterior cerebral artery", "anterior cerebral artery"]) }),
    noun: (_f, s, z, x) => `acute infarct with restricted diffusion in the ${s ? s + " " : ""}${x.terr} territory${z ? `, measuring ${z}` : ""}`,
    negations: ["No restricted diffusion to suggest acute infarct.", "No acute infarct."] },
  { key: "extra_axial_mass", changes: ["stable","increased"], ask: "an extra-axial mass (likely meningioma)", organ: "Brain", modalities: ["mri_brain"], name: "extra-axial mass (likely meningioma)", sided: "lr", size: [6, 45],
    states: { absent: 0, uncertain: 0, resolved: 0 },
    extra: (r) => ({ loc: r.pick(["frontal convexity", "parietal convexity", "sphenoid wing", "tentorium"]) }),
    noun: (_f, s, z, x) => `dural-based extra-axial mass along the ${s ? s + " " : ""}${x.loc}${z ? ` measuring ${z}` : ""}, likely a meningioma`,
    negations: [] },
  { key: "subdural", negNoun: "intracranial hemorrhage", changes: ["new","stable","increased","decreased"], ask: "a subdural hematoma", organ: "Brain", modalities: ["mri_brain"], name: "subdural hematoma", sided: "lr", size: [3, 15], ndims: 1,
    states: { absent: 2.5, uncertain: 0, resolved: 0.4 },
    noun: (_f, s, z) => `subdural hematoma along the ${s ? s + " " : ""}cerebral convexity${z ? `, ${z} in maximal thickness` : ""}`,
    negations: ["No intracranial hemorrhage.", "No extra-axial collection or hemorrhage."] },
  { key: "arachnoid_cyst", changes: ["stable"], ask: "an arachnoid cyst", organ: "Brain", modalities: ["mri_brain"], name: "arachnoid cyst", sided: "lr", size: [10, 50],
    states: { absent: 0, uncertain: 0, resolved: 0 },
    noun: (_f, s, z) => `arachnoid cyst in the ${s ? s + " " : ""}middle cranial fossa${z ? ` measuring ${z}` : ""}`,
    negations: [] },
  { key: "wm_hyper", changes: ["stable","increased"], ask: "white matter T2/FLAIR hyperintensities", organ: "Brain", modalities: ["mri_brain"], name: "white matter T2/FLAIR hyperintensities", sided: null, size: null,
    states: { absent: 0.8, uncertain: 0, resolved: 0 },
    noun: () => "scattered T2/FLAIR hyperintensities in the periventricular and subcortical white matter",
    negations: ["No abnormal white matter signal.", "The white matter is normal in signal."] },
  { key: "medial_meniscus_tear", negNoun: "medial meniscal tear", changes: ["new","stable"], ask: "a medial meniscus tear", organ: "Menisci", modalities: ["mri_knee"], name: "medial meniscus tear", sided: null, size: null,
    states: { absent: 1, uncertain: 0.2, resolved: 0 },
    extra: (r) => ({ kind: r.pick(["oblique", "horizontal", "radial", "complex"]), part: r.pick(["posterior horn", "body", "posterior root"]) }),
    noun: (_f, _s, _z, x) => `${x.kind} tear of the ${x.part} of the medial meniscus`,
    negations: ["The medial meniscus is intact.", "No medial meniscal tear."] },
  { key: "lateral_meniscus_tear", negNoun: "lateral meniscal tear", changes: ["new","stable"], ask: "a lateral meniscus tear", organ: "Menisci", modalities: ["mri_knee"], name: "lateral meniscus tear", sided: null, size: null,
    states: { absent: 1.5, uncertain: 0.2, resolved: 0 },
    extra: (r) => ({ kind: r.pick(["oblique", "horizontal", "radial"]), part: r.pick(["anterior horn", "body", "posterior horn"]) }),
    noun: (_f, _s, _z, x) => `${x.kind} tear of the ${x.part} of the lateral meniscus`,
    negations: ["The lateral meniscus is intact.", "No lateral meniscal tear."] },
  { key: "acl_tear", negNoun: "anterior cruciate ligament tear", changes: ["new","stable"], ask: "an anterior cruciate ligament tear", organ: "Ligaments", modalities: ["mri_knee"], name: "anterior cruciate ligament tear", sided: null, size: null,
    states: { absent: 1.5, uncertain: 0.2, resolved: 0 },
    extra: (r) => ({ deg: r.pick(["complete", "partial"]) }),
    noun: (_f, _s, _z, x) => `${x.deg} tear of the anterior cruciate ligament`,
    negations: ["The anterior cruciate ligament is intact.", "The ACL is intact."] },
  { key: "joint_effusion", negNoun: "joint effusion", changes: ["new","stable","increased","decreased"], ask: "a joint effusion", organ: "Joint", modalities: ["mri_knee"], name: "joint effusion", sided: null, size: null,
    states: { absent: 1, uncertain: 0, resolved: 0 },
    extra: (r) => ({ amt: r.pick(["small", "moderate", "large"]) }),
    noun: (_f, _s, _z, x) => `${x.amt} joint effusion`,
    negations: ["No joint effusion.", "No significant joint effusion."] },
  { key: "baker_cyst", negNoun: "popliteal cyst", changes: ["new","stable","increased","decreased"], ask: "a popliteal (Baker) cyst", organ: "Joint", modalities: ["mri_knee"], name: "popliteal (Baker) cyst", sided: null, size: [10, 60],
    states: { absent: 0.5, uncertain: 0, resolved: 0 },
    noun: (_f, _s, z) => `popliteal (Baker) cyst${z ? ` measuring ${z}` : ""}`,
    negations: ["No popliteal cyst."] },
  { key: "vertebral_hemangioma", changes: ["stable"], ask: "a vertebral hemangioma", organ: "Bones", modalities: ["mri_lspine"], name: "vertebral hemangioma", sided: null, size: [5, 25],
    states: { absent: 0, uncertain: 0, resolved: 0 },
    extra: (r) => ({ lvl: r.pick(["L1", "L2", "L3", "L4"]) }),
    noun: (_f, _s, z, x) => `hemangioma in the ${x.lvl} vertebral body${z ? ` measuring ${z}` : ""}`,
    negations: [] },
  { key: "atelectasis", negNoun: "atelectasis", changes: ["new", "stable", "increased", "decreased"], ask: "atelectasis", organ: "Lungs", modalities: ["cxr", "ct_chest"], name: "atelectasis", sided: "lrb", size: null,
    states: { absent: 1, uncertain: 0, resolved: 0.3 },
    noun: (_f, s) => `${s ? s + " " : ""}basilar atelectasis`, negations: ["No atelectasis."] },
  { key: "hiatal_hernia", negNoun: "hiatal hernia", changes: ["new", "stable"], ask: "a hiatal hernia", organ: "Esophagus", modalities: ["cxr", "ct_chest", "ct_abdomen"], name: "hiatal hernia", sided: null, size: null,
    states: { absent: 1, uncertain: 0, resolved: 0 }, noun: () => "small hiatal hernia", negations: ["No hiatal hernia."] },
  { key: "pulmonary_edema", negNoun: "pulmonary edema", changes: ["new", "increased", "decreased"], ask: "pulmonary edema", organ: "Lungs", modalities: ["cxr"], name: "pulmonary edema", sided: null, size: null,
    states: { absent: 2, uncertain: 0.3, resolved: 0.3 }, noun: () => "mild interstitial pulmonary edema", negations: ["No pulmonary edema."] },
  { key: "coronary_calcification", negNoun: "coronary artery calcification", changes: ["stable", "increased"], ask: "coronary artery calcification", organ: "Heart", modalities: ["ct_chest"], name: "coronary artery calcification", sided: null, size: null,
    states: { absent: 1, uncertain: 0, resolved: 0 }, noun: () => "coronary artery calcification", negations: ["No coronary artery calcification."] },
  { key: "hilar_node", changes: ["new", "stable", "increased", "decreased"], ask: "a hilar lymph node", organ: "Mediastinum", modalities: ["ct_chest"], name: "hilar lymph node", sided: "lr", size: [5, 14], ndims: 1,
    states: { absent: 0, uncertain: 0, resolved: 0 }, noun: (_f, s, z) => `${s ? s + " " : ""}hilar lymph node${z ? ` measuring ${z} in short axis` : ""}`, negations: [] },
  { key: "hepatic_steatosis", negNoun: "hepatic steatosis", changes: ["new", "stable"], ask: "hepatic steatosis", organ: "Liver", modalities: ["ct_abdomen", "us_abdomen"], name: "hepatic steatosis", sided: null, size: null,
    states: { absent: 1, uncertain: 0, resolved: 0 }, noun: () => "diffuse hepatic steatosis", negations: ["No hepatic steatosis."] },
  { key: "diverticulosis", negNoun: "diverticulosis", changes: ["stable"], ask: "diverticulosis", organ: "Bowel", modalities: ["ct_abdomen"], name: "diverticulosis", sided: null, size: null,
    states: { absent: 1, uncertain: 0, resolved: 0 }, noun: () => "sigmoid diverticulosis", negations: ["No diverticulosis."] },
  { key: "aortic_calcification", changes: ["stable", "increased"], ask: "aortic atherosclerotic calcification", organ: "Vessels", modalities: ["ct_abdomen"], name: "aortic atherosclerotic calcification", sided: null, size: null,
    states: { absent: 0, uncertain: 0, resolved: 0 }, noun: () => "atherosclerotic calcification of the abdominal aorta", negations: [] },
  { key: "free_fluid", negNoun: "free fluid", changes: ["new", "decreased"], ask: "free fluid", organ: "Peritoneum", modalities: ["ct_abdomen", "us_abdomen"], name: "free fluid", sided: null, size: null,
    states: { absent: 3, uncertain: 0, resolved: 0.3 }, noun: () => "small amount of free fluid in the pelvis", negations: ["No free fluid.", "No ascites or free fluid."] },
  { key: "gallbladder_polyp", changes: ["new", "stable", "increased"], ask: "a gallbladder polyp", organ: "Gallbladder", modalities: ["us_abdomen"], name: "gallbladder polyp", sided: null, size: [3, 9], ndims: 1,
    states: { absent: 0.5, uncertain: 0, resolved: 0 }, noun: (_f, _s, z) => `nonmobile gallbladder polyp${z ? ` measuring ${z}` : ""}`, negations: ["No gallbladder polyp."] },
  { key: "pineal_cyst", changes: ["stable", "increased", "decreased"], ask: "a pineal cyst", organ: "Pineal", modalities: ["mri_brain"], name: "pineal cyst", sided: null, size: [4, 15], ndims: 1,
    states: { absent: 0, uncertain: 0, resolved: 0 }, noun: (_f, _s, z) => `pineal cyst${z ? ` measuring ${z}` : ""}`, negations: [] },
  { key: "sinus_thickening", negNoun: "paranasal sinus disease", changes: ["new", "stable", "increased", "decreased"], ask: "maxillary sinus mucosal thickening", organ: "Sinuses", modalities: ["mri_brain"], name: "maxillary sinus mucosal thickening", sided: "lrb", size: null,
    states: { absent: 1, uncertain: 0, resolved: 0.3 }, noun: (_f, s) => `mucosal thickening in the ${s ? s + " " : ""}maxillary sinus${s === "bilateral" ? "es" : ""}`, negations: ["The paranasal sinuses are clear."] },
  { key: "mastoid_effusion", negNoun: "mastoid effusion", changes: ["new", "stable", "decreased"], ask: "a mastoid effusion", organ: "Mastoids", modalities: ["mri_brain"], name: "mastoid effusion", sided: "lr", size: null,
    states: { absent: 1.5, uncertain: 0, resolved: 0.3 }, noun: (_f, s) => `${s ? s + " " : ""}mastoid effusion`, negations: ["The mastoid air cells are clear."] },
  { key: "pcl_tear", negNoun: "posterior cruciate ligament tear", changes: ["new", "stable"], ask: "a posterior cruciate ligament tear", organ: "Ligaments", modalities: ["mri_knee"], name: "posterior cruciate ligament tear", sided: null, size: null,
    states: { absent: 2.5, uncertain: 0.2, resolved: 0 }, noun: () => "partial tear of the posterior cruciate ligament", negations: ["The posterior cruciate ligament is intact."] },
  { key: "mcl_sprain", negNoun: "medial collateral ligament injury", changes: ["new", "stable"], ask: "a medial collateral ligament sprain", organ: "Collaterals", modalities: ["mri_knee"], name: "medial collateral ligament sprain", sided: null, size: null,
    states: { absent: 1.5, uncertain: 0, resolved: 0 }, noun: () => "low-grade sprain of the medial collateral ligament", negations: ["The medial collateral ligament is intact."] },
  { key: "marrow_edema", negNoun: "bone marrow edema", changes: ["new", "decreased"], ask: "bone marrow edema", organ: "Bones", modalities: ["mri_knee"], name: "bone marrow edema", sided: null, size: null,
    states: { absent: 1, uncertain: 0, resolved: 0.3 }, extra: (r) => ({ loc: r.pick(["medial femoral condyle", "lateral femoral condyle", "lateral tibial plateau", "medial tibial plateau"]) }),
    noun: (_f, _s, _z, x) => `bone marrow edema in the ${x.loc}`, negations: ["No bone marrow edema."] },
  { key: "cartilage_defect", changes: ["new", "stable", "increased"], ask: "a cartilage defect", organ: "Cartilage", modalities: ["mri_knee"], name: "cartilage defect", sided: null, size: [3, 15], ndims: 1,
    states: { absent: 0.7, uncertain: 0, resolved: 0 }, extra: (r) => ({ loc: r.pick(["medial femoral condyle", "patellar apex", "lateral tibial plateau"]) }),
    noun: (_f, _s, z, x) => `full-thickness cartilage defect at the ${x.loc}${z ? ` measuring ${z}` : ""}`, negations: ["Articular cartilage is preserved."] },
  { key: "patellar_tendinosis", negNoun: "patellar tendinosis", changes: ["new", "stable"], ask: "patellar tendinosis", organ: "Extensor mechanism", modalities: ["mri_knee"], name: "patellar tendinosis", sided: null, size: null,
    states: { absent: 1, uncertain: 0, resolved: 0 }, noun: () => "proximal patellar tendinosis", negations: ["The patellar tendon is normal."] },
  { key: "facet_arthropathy", changes: ["new", "stable", "increased"], ask: "facet arthropathy", organ: "Facets", modalities: ["mri_lspine"], name: "facet arthropathy", sided: "lrb", size: null,
    states: { absent: 0.7, uncertain: 0, resolved: 0 }, extra: (r) => ({ lvl: r.pick(["L3-L4", "L4-L5", "L5-S1"]) }),
    noun: (_f, s, _z, x) => `${s ? s + " " : ""}facet arthropathy at ${x.lvl}`, negations: ["No significant facet arthropathy."] },
  { key: "tarlov_cyst", changes: ["stable", "increased"], ask: "a Tarlov cyst", organ: "Sacrum", modalities: ["mri_lspine"], name: "Tarlov cyst", sided: null, size: [5, 20], ndims: 1,
    states: { absent: 0, uncertain: 0, resolved: 0 }, noun: (_f, _s, z) => `Tarlov cyst at S2${z ? ` measuring ${z}` : ""}`, negations: [] },
  { key: "spondylolisthesis", negNoun: "spondylolisthesis", changes: ["new", "stable"], ask: "spondylolisthesis", organ: "Alignment", modalities: ["mri_lspine"], name: "spondylolisthesis", sided: null, size: null,
    states: { absent: 1.5, uncertain: 0, resolved: 0 }, extra: (r) => ({ lvl: r.pick(["L4 on L5", "L5 on S1"]) }),
    noun: (_f, _s, _z, x) => `grade 1 anterolisthesis of ${x.lvl}`, negations: ["No spondylolisthesis."] },
  { key: "neck_node", changes: ["new", "stable"], ask: "a cervical lymph node", organ: "Lymph nodes", modalities: ["us_thyroid"], name: "cervical lymph node", sided: "lr", size: [5, 12], ndims: 1,
    states: { absent: 0, uncertain: 0, resolved: 0 }, noun: (_f, s, z) => `${s ? s + " " : ""}level III lymph node with a preserved fatty hilum${z ? `, measuring ${z} in short axis` : ""}`, negations: ["No abnormal cervical lymph nodes."] },
  { key: "heterogeneous_thyroid", changes: ["stable"], ask: "heterogeneous thyroid parenchyma", organ: "Parenchyma", modalities: ["us_thyroid"], name: "heterogeneous thyroid parenchyma", sided: null, size: null,
    states: { absent: 1, uncertain: 0, resolved: 0 }, noun: () => "heterogeneous thyroid parenchyma", negations: ["The thyroid parenchyma is homogeneous."] },
  { key: "compression_fracture", negNoun: "compression fracture", changes: ["new","stable"], ask: "a compression fracture", organ: "Bones", modalities: ["mri_lspine"], name: "compression fracture", sided: null, size: null,
    states: { absent: 4, uncertain: 0, resolved: 0 },
    extra: (r) => ({ lvl: r.pick(["L1", "L2", "L3"]) }),
    noun: (_f, _s, _z, x) => `compression fracture of the ${x.lvl} vertebral body`,
    negations: ["No compression fracture.", "Vertebral body heights are maintained."] },
];

/* ---------- drawing one finding ---------- */
let FID = 0;
function base(key: string, name: string, organ: string, ask = "a " + name): Finding {
  return { fid: `f${FID++}`, key, name, organ, ask, status: "present", side: null, sizeMm: null, dimsMm: null, unit: null, priorMm: null, count: null, change: null, incidental: null, rec: null, hard: {}, find: "", impr: null };
}

/** prints a catalogue finding; the "noun" is printed with or without its side and size as the hard case asks */
function drawGeneric(ctx: Ctx, spec: Spec, forceSide?: Side): Finding {
  const { r } = ctx;
  const f = base(spec.key, spec.name, spec.organ, spec.ask);
  const st = spec.states;
  const resolvedOk = ctx.comparison && st.resolved > 0;
  const state = r.weighted([["present", 1.6], ["absent", st.absent], ["uncertain", st.uncertain], ["resolved", resolvedOk ? st.resolved : 0]] as const);
  if (spec.sided) f.side = forceSide ?? (spec.sided === "lrb" ? r.weighted([["left", 2], ["right", 2], ["bilateral", 1]] as const) : r.pick(["left", "right"] as const));
  const x = spec.extra ? spec.extra(r, f.side) : {};
  if (spec.key === "rib_fracture") f.count = +x.n;
  if (state === "absent") {
    f.status = "absent"; f.side = null; f.hard.negated = true; f.negNoun = spec.negNoun;
    f.find = r.pick(spec.negations);
    f.impr = r.chance(0.3) ? f.find : null;
    return f;
  }
  if (state === "resolved") {
    f.status = "absent"; f.change = "resolved"; f.hard.resolved = true; f.count = null;
    const n = spec.noun(f, f.side ? sideWord(f.side) : null, null, x);
    f.find = `The previously seen ${n} has resolved.`;
    f.impr = `Resolved ${n}.`;
    f.side = null; // the side of something no longer there is not asked
    return f;
  }
  let sizeStr: string | null = null;
  if (spec.size) {
    const sz = drawSize(r, spec.size[0], spec.size[1], { ndims: spec.ndims });
    f.dimsMm = sz.dims; f.unit = sz.unit; f.sizeMm = Math.max(...sz.dims);
    if (sz.unit === "cm") f.hard.cm = true;
    if (sz.dims.length > 1) f.hard.dims = true;
    sizeStr = sizeText(sz.dims, sz.unit);
  }
  if (state === "uncertain") {
    f.status = "uncertain"; f.hard.uncertain = true; f.dimsMm = null; f.sizeMm = null; f.unit = null; f.count = null; f.hard.cm = false; f.hard.dims = false;
    const n = spec.noun(f, f.side ? sideWord(f.side) : null, null, x);
    const s = r.pick([`Cannot exclude ${n}.`, `Possible ${n}.`, `${cap(art(n))} cannot be excluded.`]);
    f.find = s; f.impr = r.chance(0.6) ? s : null;
    return f;
  }
  // present
  if (ctx.comparison) {
    f.change = r.weighted(spec.changes.map((c) => [c, c === "new" || c === "stable" ? 2 : spec.size ? 2.5 : 1] as const));
    if ((f.change === "increased" || f.change === "decreased") && f.sizeMm) {
      const k = f.change === "increased" ? 0.6 + 0.25 * r.next() : 1.3 + 0.4 * r.next();
      f.priorMm = Math.max(2, Math.round(f.sizeMm * k)); if (f.priorMm === f.sizeMm) f.priorMm += f.change === "increased" ? -1 : 1;
      f.hard.prior = true;
    }
  }
  const sw = f.side ? sideWord(f.side) : null;
  let findSide = sw, imprSide = sw;
  if (sw && f.side !== "bilateral" && x.lobe !== "middle") { // the left lung has no middle lobe, so that side is never swapped
    const roll = r.next();
    if (roll < 0.12) { findSide = null; f.hard.sideOnlyInImpression = true; }
    else if (roll < 0.17) { imprSide = otherSide(f.side!); f.hard.conflictSide = otherSide(f.side!); }
  }
  const mmOrCm = (mm: number) => (f.unit === "cm" ? cm(mm) + " cm" : mm + " mm");
  const changeTxt = (): string => {
    if (!f.change) return "";
    let prior = f.priorMm ? ` (previously ${mmOrCm(f.priorMm)})` : "";
    if (f.priorMm && r.chance(0.8)) {
      // the prior measurement with its date, often two priors in a steady trend (so the change is never ambiguous)
      f.hard.datedPrior = true;
      if (r.chance(0.6)) {
        const p2 = f.change === "increased" ? Math.max(2, f.priorMm - r.int(1, 3)) : f.priorMm + r.int(1, 3);
        if (p2 !== f.priorMm) { ctx.twoPriors = true; f.prior2Mm = p2; prior = r.chance(0.5) ? ` (${mmOrCm(p2)} on ${fmtDate(ctx.prior2, ctx.style)} and ${mmOrCm(f.priorMm)} on ${fmtDate(ctx.prior, ctx.style)})` : ` (${mmOrCm(f.priorMm)} on ${fmtDate(ctx.prior, ctx.style)}, ${mmOrCm(p2)} on ${fmtDate(ctx.prior2, ctx.style)})`; }
        else prior = ` from ${mmOrCm(f.priorMm)} on ${fmtDate(ctx.prior, ctx.style)}`;
      } else prior = ` from ${mmOrCm(f.priorMm)} on ${fmtDate(ctx.prior, ctx.style)}`;
    }
    return { new: r.pick([", new since the prior study", ", which is new"]), stable: r.pick([", unchanged from the prior study", ", stable"]),
      increased: `, increased${prior}`, decreased: `, decreased${prior}` }[f.change];
  };
  const ct = changeTxt();
  f.sizeStr = sizeStr ?? undefined;
  f.find = `${cap(spec.noun(f, findSide, sizeStr, x))}${ct}.`;
  let imprSize = sizeStr && r.chance(0.5) ? sizeStr : null;
  if (sizeStr && f.dimsMm && r.chance(0.3)) { imprSize = sizeText(f.dimsMm, f.unit === "cm" ? "mm" : "cm"); f.hard.unitSwap = true; }
  const chg = f.change ? { new: ", new", stable: ", stable", increased: ", increased", decreased: ", decreased" }[f.change] : "";
  if (!f.hard.conflictSide && !f.hard.sideOnlyInImpression && r.chance(0.09)) {
    // stated only in the impression: nothing under findings, the impression carries the side and the size
    f.hard.imprOnly = true; f.hard.unitSwap = false; f.find = "";
    f.impr = `${cap(spec.noun(f, sw, sizeStr, x))}${ct}.`;
    return f;
  }
  f.impr = `${cap(spec.noun(f, imprSide, imprSize, x))}${chg}.`;
  return f;
}

/* lesion groups: several lesions of one kind, one sentence each, scattered through the findings. The questions need the
   whole set: how many, how many at or above a size, the largest, the side of the largest. */
type Lesion = { side: "left" | "right"; where: string; mm: number; unit: "mm" | "cm" };
function drawLesions(r: R, n: number, lo: number, hi: number, where: (side: "left" | "right") => string, cmP: number): Lesion[] {
  for (;;) {
    const ls: Lesion[] = Array.from({ length: n }, () => { const side = r.pick(["left", "right"] as const); return { side, where: where(side), mm: r.int(lo, hi), unit: r.chance(cmP) ? "cm" : "mm" }; });
    const max = Math.max(...ls.map((l) => l.mm));
    if (ls.filter((l) => l.mm === max).length === 1) return ls; // one clear largest
  }
}
const lsz = (l: Lesion) => sizeText([l.mm], l.unit);
function groupBase(f: Finding, ls: Lesion[]) {
  const big = ls.reduce((a, b) => (b.mm > a.mm ? b : a));
  f.items = ls.length; f.count = ls.length; f.sizeMm = big.mm; f.dimsMm = [big.mm]; f.unit = big.unit;
  const sides = new Set(ls.map((l) => l.side));
  f.side = sides.size === 2 ? "bilateral" : big.side;
  return big;
}
function drawLungList(ctx: Ctx, risk: Risk): Finding {
  const { r } = ctx;
  const n = r.int(2, 6);
  const ls = drawLesions(r, n, 3, 14, (side) => r.pick(LOBES[side]), 0.25);
  const f = base("lung_nodule", "pulmonary nodules", "Lungs", "pulmonary nodules");
  const big = groupBase(f, ls);
  f.incidental = true;
  f.rec = fleischner("solid", true, big.mm, risk); // single printed diameters, so the average is the diameter; the largest guides management
  f.parts = ls.map((l) => r.pick([`A ${lsz(l)} solid nodule in the ${l.side} ${l.where} lobe (series 3, image ${r.int(20, 180)}).`, `There is a ${lsz(l)} solid nodule in the ${l.side} ${l.where} lobe.`, `Solid ${lsz(l)} nodule, ${l.side} ${l.where} lobe.`]));
  f.find = f.parts.join(" ");
  f.impr = `Incidental multiple solid pulmonary nodules${f.side === "bilateral" ? " in both lungs" : ` in the ${f.side} lung`}. ${recSentence(ctx, f.rec, "CT", `Fleischner Society 2017, multiple solid nodules, ${risk}-risk patient`, f)}`;
  f.extraQs = [{ type: "count", text: "How many pulmonary nodules measure 6 mm or more?", gold: ls.filter((l) => l.mm >= 6).length, features: ["threshold count", ...(ls.some((l) => l.unit === "cm") ? ["cm to mm"] : [])] }];
  return f;
}
function drawLiverCysts(ctx: Ctx): Finding {
  const { r } = ctx;
  const ls = drawLesions(r, r.int(2, 4), 4, 60, () => "hepatic lobe", 0.5);
  const f = base("hepatic_cyst", "hepatic cysts", "Liver", "hepatic cysts");
  const big = groupBase(f, ls);
  f.parts = ls.map((l) => r.pick([`A ${lsz(l)} simple cyst in the ${l.side} hepatic lobe.`, `Simple cyst in the ${l.side} hepatic lobe measuring ${lsz(l)}.`, `There is a ${lsz(l)} simple cyst in the ${l.side} lobe of the liver.`]));
  f.find = f.parts.join(" ");
  f.impr = "Multiple simple hepatic cysts.";
  f.extraQs = [{ type: "side", text: "Which hepatic lobe (left or right) contains the largest hepatic cyst?", gold: big.side, features: ["largest of several"] }];
  return f;
}
function drawRenalCystsUS(ctx: Ctx): Finding {
  const { r } = ctx;
  const ls = drawLesions(r, r.int(2, 5), 6, 50, () => r.pick(["upper pole", "interpolar region", "lower pole"]), 0.5);
  const f = base("renal_cyst_us", "renal cysts", "Kidneys", "renal cysts");
  const big = groupBase(f, ls);
  f.parts = ls.map((l) => r.pick([`A ${lsz(l)} simple-appearing cyst in the ${l.where} of the ${l.side} kidney.`, `Simple-appearing ${l.side} renal cyst in the ${l.where}, ${lsz(l)}.`]));
  f.find = f.parts.join(" ");
  f.impr = "Simple-appearing renal cysts.";
  f.extraQs = [
    { type: "side", text: "Which kidney contains the largest renal cyst?", gold: big.side, features: ["largest of several"] },
    { type: "count", text: "How many cysts are described in the left kidney?", gold: ls.filter((l) => l.side === "left").length, features: ["count across sentences"] },
  ];
  return f;
}
function drawLacunes(ctx: Ctx): Finding {
  const { r } = ctx;
  const ls = drawLesions(r, r.int(2, 4), 3, 14, () => r.pick(["basal ganglia", "thalamus", "internal capsule"]), 0.2);
  const f = base("lacunes", "chronic lacunar infarcts", "Brain", "chronic lacunar infarcts");
  const big = groupBase(f, ls);
  f.parts = ls.map((l) => r.pick([`Chronic lacunar infarct in the ${l.side} ${l.where} measuring ${lsz(l)}.`, `A ${lsz(l)} chronic lacunar infarct is present in the ${l.side} ${l.where}.`]));
  f.find = f.parts.join(" ");
  f.impr = "Chronic lacunar infarcts.";
  f.extraQs = [{ type: "side", text: "Which side is the largest chronic lacunar infarct on?", gold: big.side, features: ["largest of several"] }];
  return f;
}

/* the same finding in both kidneys, each side with its own size */
function drawTwoSides(ctx: Ctx, key: "kidney_stone" | "renal_cyst_us"): Finding {
  const { r } = ctx;
  const stone = key === "kidney_stone";
  const f = base(key, stone ? "kidney stones" : "renal cysts", "Kidneys", stone ? "kidney stones" : "renal cysts");
  f.side = "bilateral"; f.hard.twoSides = true;
  const unit: "mm" | "cm" = stone ? (r.chance(0.3) ? "cm" : "mm") : (r.chance(0.6) ? "cm" : "mm");
  const lo = stone ? 2 : 8, hi = stone ? 14 : 45;
  const L = r.int(lo, hi); let R2 = r.int(lo, hi); while (R2 === L) R2 = r.int(lo, hi);
  const sz = (mm: number) => sizeText([mm], unit);
  const parts = r.chance(0.5) ? [`${sz(R2)} in the right kidney`, `${sz(L)} in the left kidney`] : [`${sz(L)} in the left kidney`, `${sz(R2)} in the right kidney`];
  f.find = stone ? `Bilateral renal calculi: ${parts[0]} and ${parts[1]}.` : `Bilateral simple-appearing renal cysts, measuring ${parts[0]} and ${parts[1]}.`;
  f.impr = stone ? "Bilateral nonobstructing renal calculi." : "Bilateral simple-appearing renal cysts.";
  const feats = ["two sides, two sizes", ...(unit === "cm" ? ["cm to mm"] : [])];
  const noun = stone ? "kidney stone" : "renal cyst";
  f.extraQs = [
    { type: "size_mm", text: `What is the size of the left ${noun}, in mm?`, gold: L, features: feats },
    { type: "size_mm", text: `What is the size of the right ${noun}, in mm?`, gold: R2, features: feats },
  ];
  return f;
}

/* ---------- guideline-managed findings ---------- */
function drawLungNodule(ctx: Ctx, risk: Risk): Finding {
  const { r } = ctx;
  const type: NoduleType = r.weighted([["solid", 5], ["ground-glass", 1.5], ["part-solid", 1]] as const);
  const multiple = type === "solid" ? r.chance(0.3) : false;
  const f = base("lung_nodule", multiple ? "pulmonary nodules" : "pulmonary nodule", "Lungs", multiple ? "pulmonary nodules" : "a pulmonary nodule");
  f.incidental = true;
  // pick the Fleischner average, then a long and short axis with that exact average
  let mean = r.weighted([[r.int(3, 5), 1.5], [r.int(6, 8), 4], [r.int(9, 16), 4]] as const);
  if (type !== "solid" && mean === 6) mean = r.pick([5, 7]);
  const twoAxes = r.chance(0.5);
  const half = twoAxes ? r.int(0, Math.min(3, mean - 2)) : 0;
  const long = mean + half, short = mean - half;
  if (fleischnerDiameter(long, short) !== mean) throw new Error("diameter");
  const dims = twoAxes && half > 0 ? [long, short] : [mean];
  f.dimsMm = dims; f.sizeMm = long; f.unit = r.chance(0.25) ? "cm" : "mm";
  if (f.unit === "cm") f.hard.cm = true;
  if (dims.length > 1) f.hard.dims = true;
  const side: Side = multiple ? r.weighted([["bilateral", 2], ["left", 1], ["right", 1]] as const) : r.pick(["left", "right"] as const);
  f.side = side;
  const lobeSide = side === "bilateral" ? r.pick(["left", "right"] as const) : side;
  const lobe = r.pick(LOBES[lobeSide]);
  if (multiple) f.count = r.int(2, 5);
  f.rec = fleischner(type, multiple, mean, risk);
  const sz = sizeText(dims, f.unit);
  const avg = dims.length > 1 ? r.pick([` (average ${mean} mm)`, ""]) : "";
  let findSide: string | null = lobeSide, imprSide: string | null = lobeSide;
  if (!multiple && lobe !== "middle") {
    const roll = r.next();
    if (roll < 0.15) { findSide = null; f.hard.sideOnlyInImpression = true; }
    else if (roll < 0.21) { imprSide = otherSide(side); f.hard.conflictSide = otherSide(side); }
  }
  const img = r.int(20, 180);
  const typeWord = type === "solid" ? "solid" : type === "ground-glass" ? r.pick(["ground-glass", "pure ground-glass"]) : "part-solid";
  if (!multiple) {
    f.find = `${cap(art(typeWord))} pulmonary nodule in the ${findSide ? findSide + " " : ""}${lobe} lobe measures ${sz}${avg} (series 3, image ${img}).`;
    f.impr = `Incidental ${dims.length > 1 && r.chance(0.5) ? `${mean} mm` : sz} ${typeWord} nodule in the ${imprSide} ${lobe} lobe.`;
  } else {
    const where = side === "bilateral" ? r.pick(["in both lungs", "bilaterally"]) : `in the ${side} lung`;
    const cnt = r.chance(0.5) ? NUM_WORDS[f.count!] : String(f.count);
    f.find = `${cap(cnt)} solid pulmonary nodules ${where}, the largest in the ${lobeSide} ${lobe} lobe measuring ${sz}${avg} (series 3, image ${img}).`;
    f.impr = `Incidental ${cnt} solid pulmonary nodules ${where}, the largest ${dims.length > 1 ? `${mean} mm average` : sz}.`;
  }
  f.impr += " " + recSentence(ctx, f.rec, "CT", `Fleischner Society 2017, ${risk}-risk patient`, f);
  return f;
}

function recSentence(ctx: Ctx, rec: Rec, mod: string, cite: string, f: Finding): string {
  const { r } = ctx;
  const m = rec.months;
  if (!m) return r.pick([`No routine follow-up is needed (${cite}).`, `No follow-up imaging is recommended (${cite}).`]);
  if (rec.rule.startsWith("FS-")) {
    // Fleischner wording as printed in its table, or the same interval in other words
    if (r.chance(0.5)) return `Recommendation: ${rec.text} (${cite}).`;
    const span = m[0] === m[1] ? `${m[0]} months` : r.pick([`${m[0]}-${m[1]} months`, `${m[0]} to ${m[1]} months`]);
    return `Recommend follow-up ${mod} in ${span} (${cite}).`;
  }
  if (m[0] === 12 && m[1] === 12 && r.chance(0.5)) { f.hard.years = true; return `Recommend follow-up ${mod} in 1 year (${cite}).`; }
  return `Recommend follow-up ${mod} in ${m[0]} months (${cite}).`;
}

function drawAdrenal(ctx: Ctx): Finding {
  const { r } = ctx;
  const f = base("adrenal_nodule", "adrenal nodule", "Adrenals", "an adrenal nodule");
  f.incidental = true;
  f.side = r.pick(["left", "right"] as const);
  const branch = ctx.comparison ? "stable" : r.weighted([["small", 1], ["lipid", 1], ["indet", 4]] as const);
  let sizeMm: number, hu: number | null = null, stableMonths: number | null = null;
  if (branch === "small") sizeMm = r.int(5, 9);
  else if (branch === "lipid") { sizeMm = r.int(11, 30); hu = r.int(-15, 8); }
  else if (branch === "indet") sizeMm = r.int(11, 19);
  else { sizeMm = r.int(11, 19); stableMonths = ctx.priorMonths; hu = null; }
  f.dimsMm = [sizeMm]; f.sizeMm = sizeMm; f.unit = r.chance(0.5) ? "cm" : "mm"; if (f.unit === "cm") f.hard.cm = true;
  f.rec = adrenal({ sizeMm, unenhancedHU: hu, cancerHistory: false, stableMonths });
  if (stableMonths !== null) f.change = "stable";
  const sz = sizeText([sizeMm], f.unit);
  const cite = "ACR Incidental Findings Committee 2017";
  let findSide: string | null = f.side, imprSide: string | null = f.side;
  const roll = r.next();
  if (roll < 0.12) { findSide = null; f.hard.sideOnlyInImpression = true; }
  else if (roll < 0.17) { imprSide = otherSide(f.side); f.hard.conflictSide = otherSide(f.side); }
  const nod = (s: string | null) => `${s ? s + " " : ""}adrenal nodule`;
  if (branch === "small") { f.find = `Incidental ${sz} ${nod(findSide)}.`; f.impr = `Incidental ${sz} ${nod(imprSide)}, under 1 cm; need not be pursued (${cite}).`; }
  else if (branch === "lipid") { f.find = `Incidental ${nod(findSide)} measuring ${sz} with an attenuation of ${hu} HU on unenhanced images.`; f.impr = `Incidental ${nod(imprSide)} measuring ${sz}, ${hu} HU unenhanced, consistent with a lipid-rich adenoma. No further imaging is needed (${cite}).`; }
  else if (branch === "indet") { f.find = `Incidental indeterminate ${nod(findSide)} measuring ${sz}. No prior imaging is available for comparison. No history of malignancy.`; f.impr = `Indeterminate ${sz} ${nod(imprSide)}. ${recSentence(ctx, f.rec, "adrenal protocol CT", cite, f)}`; }
  else { f.find = `Incidental ${nod(findSide)} measuring ${sz} is unchanged in size compared with the prior study.`; f.impr = `Stable ${sz} ${nod(imprSide)}, unchanged for over 1 year; very likely benign and no additional imaging is needed (${cite}).`; }
  return f;
}

function drawRenalCyst(ctx: Ctx, indication: { renal: boolean }): Finding {
  const { r } = ctx;
  const f = base("renal_cyst", "renal cyst", "Kidneys");
  f.side = r.pick(["left", "right"] as const);
  f.incidental = !indication.renal;
  const b: Bosniak = ctx.comparison ? r.pick(["I", "II"] as const) : r.weighted([["I", 1], ["II", 1], ["IIF", 3]] as const);
  // Table 2: II includes a hyperdense nonenhancing mass < 3 cm; IIF the same > 3 cm. The generator keeps II under 3 cm.
  const sizeMm = b === "II" ? r.int(8, 28) : r.int(10, 60);
  f.dimsMm = [sizeMm]; f.sizeMm = sizeMm; f.unit = r.chance(0.6) ? "cm" : "mm"; if (f.unit === "cm") f.hard.cm = true;
  f.rec = renalCyst(b);
  if (ctx.comparison) f.change = "stable";
  const sz = sizeText([sizeMm], f.unit);
  const pole = r.pick(["upper pole", "interpolar region", "lower pole"]);
  let findSide: string | null = f.side, imprSide: string | null = f.side;
  const roll = r.next();
  if (roll < 0.12) { findSide = null; f.hard.sideOnlyInImpression = true; }
  else if (roll < 0.17) { imprSide = otherSide(f.side); f.hard.conflictSide = otherSide(f.side); }
  const kid = (s: string | null) => `${s ? s + " " : ""}kidney`;
  let desc: string;
  if (b === "I") { const hu = r.int(-5, 18); if (!simpleCystHU(hu)) throw new Error("hu"); desc = `a homogeneous ${sz} cyst in the ${pole} of the ${kid(findSide)} with a hairline thin wall, ${hu} HU, without enhancement`; }
  else if (b === "II") desc = `a ${sz} cyst in the ${pole} of the ${kid(findSide)} with a few hairline thin septa without measurable enhancement`;
  else desc = `a ${sz} cyst in the ${pole} of the ${kid(findSide)} with multiple hairline thin septa and minimal smooth thickening of the septa, without measurable enhancement`;
  f.find = `There is ${desc}${ctx.comparison ? ", unchanged from the prior study" : ""}.`;
  const cite = "ACR Incidental Findings Committee 2018";
  f.impr = `${f.incidental ? "Incidental " : ""}Bosniak ${b} cyst of the ${kid(imprSide)}, ${sz}${ctx.comparison ? ", stable" : ""}. ${b === "IIF" ? (r.chance(0.5) ? `Recommend follow-up CT or MRI in 6 months, then annually for at least 5 years (${cite}).` : `Recommend surveillance imaging in 6 months, then annually for a minimum of 5 years (${cite}).`) : `No follow-up is needed (${cite}).`}`;
  return f;
}

/* thyroid nodules, numbered as most thyroid reports number them */
function drawThyroid(ctx: Ctx, n: number, k: number, used: Set<string>, fnaSoFar = 0): Finding {
  const { r } = ctx;
  const f = base("thyroid_nodule", `thyroid nodule ${k}`, "Thyroid");
  let loc: string;
  do { loc = r.weighted([["right", 4], ["left", 4], ["isthmus", 1]] as const); } while (loc === "isthmus" && used.has("isthmus"));
  used.add(loc);
  f.side = loc === "isthmus" ? "midline" : (loc as Side);
  const comp: Composition = r.weighted([["solid or almost completely solid", 6], ["mixed cystic and solid", 2], ["spongiform", 0.7], ["cystic or almost completely cystic", 0.6]] as const);
  let feat: ThyroidFeatures;
  if (comp === "spongiform" || comp === "cystic or almost completely cystic") feat = { composition: comp, echogenicity: "anechoic", shape: "wider-than-tall", margin: "smooth", foci: [] };
  else {
    const echo: Echo = r.weighted([["hyperechoic or isoechoic", 3], ["hypoechoic", 3], ["very hypoechoic", 1]] as const);
    const shape: Shape = r.chance(0.15) ? "taller-than-wide" : "wider-than-tall";
    const margin: Margin = r.weighted([["smooth", 5], ["ill-defined", 2], ["lobulated or irregular", 1.5], ["extra-thyroidal extension", 0.3]] as const);
    const foci: Focus[] = r.weighted([[[], 6], [["macrocalcifications"], 1.5], [["punctate echogenic foci"], 1.5], [["peripheral (rim) calcifications"], 0.6], [["macrocalcifications", "punctate echogenic foci"], 0.4]] as const) as Focus[];
    feat = { composition: comp, echogenicity: echo, shape, margin, foci: [...foci] };
  }
  const pts = tiradsPoints(feat), lvl = tiradsLevel(pts);
  f.tirads = lvl;
  // the size band is drawn per level (below the follow-up size, the follow-up band, the FNA band; ACR TI-RADS Fig 1)
  const bands: Record<number, [number, number][]> = { 1: [[5, 30]], 2: [[5, 30]], 3: [[5, 14], [15, 24], [25, 40]], 4: [[5, 9], [10, 14], [15, 30]], 5: [[3, 4], [5, 9], [10, 25]] };
  const bb = bands[lvl];
  // ACR TI-RADS: "targeting no more than two nodules with the highest ACR TI-RADS point totals that meet criteria for FNA".
  // The generator never prints a third FNA-eligible nodule, so that choice never has to be made.
  const band = bb.length === 1 ? bb[0] : r.weighted([[bb[0], 0.8], [bb[1], 5], [bb[2], fnaSoFar >= 2 ? 0 : 1.2]] as const);
  const maxMm = r.int(band[0], band[1]);
  const dims = [maxMm, Math.max(3, Math.round(maxMm * (0.5 + 0.35 * r.next()))), Math.max(3, Math.round(maxMm * (0.4 + 0.3 * r.next())))];
  f.dimsMm = dims; f.sizeMm = maxMm; f.unit = r.chance(0.7) ? "cm" : "mm"; if (f.unit === "cm") f.hard.cm = true; f.hard.dims = true;
  f.rec = tiradsRec(lvl, maxMm / 10);
  f.incidental = null;
  const sz = sizeText(dims, f.unit);
  const where = loc === "isthmus" ? "isthmus" : `${loc} lobe, ${r.pick(["upper", "mid", "lower"])} pole`.replace("mid pole", "mid portion");
  const fociTxt = feat.foci.length ? feat.foci.join(" and ") : r.pick(["no echogenic foci", "no calcifications"]);
  const featTxt = feat.composition === "spongiform" ? "spongiform" : `${feat.composition}, ${feat.echogenicity}, ${feat.shape}, ${feat.margin} margin, ${fociTxt}`;
  if (ctx.style === "uk" || ctx.style === "terse")
    f.find = `Nodule ${k} in the ${where} measures ${sz}; ${featTxt}. ACR TI-RADS ${pts} points, TR${lvl}.`;
  else
    f.find = `Nodule ${k}:\n  Location: ${cap(where)}\n  Size: ${sz}\n  Features: ${cap(featTxt)}\n  ACR TI-RADS: ${pts} points (TR${lvl})`;
  const rec = f.rec;
  const recTxt = rec.fna ? r.pick(["FNA is recommended", "meets ACR TI-RADS criteria for FNA"])
    : rec.months ? (r.chance(0.5) ? (f.hard.years = true, "follow-up ultrasound in 1 year is recommended") : "follow-up ultrasound in 12 months is recommended")
    : r.pick(["no FNA or follow-up is needed", "does not meet criteria for FNA or follow-up"]);
  f.impr = `Nodule ${k} (${loc === "isthmus" ? "isthmus" : loc + " lobe"}, ${f.unit === "cm" ? cm(maxMm) + " cm" : maxMm + " mm"}, TR${lvl}): ${recTxt} (ACR TI-RADS).`;
  void n;
  return f;
}

/* lumbar discs: one finding per level, the side as the report words it */
function drawDisc(ctx: Ctx, level: string, present: boolean): Finding {
  const { r } = ctx;
  const f = base("disc_herniation", `disc herniation at ${level}`, "Discs");
  if (!present) { f.status = "absent"; f.hard.negated = true; f.find = `${level}: ${r.pick(["No disc herniation.", "Normal disc. No herniation or stenosis.", "No disc bulge or herniation."])}`; return f; }
  const pos = r.weighted([["left paracentral", 3], ["right paracentral", 3], ["central", 2], ["left foraminal", 1], ["right foraminal", 1]] as const);
  f.side = pos.startsWith("left") ? "left" : pos.startsWith("right") ? "right" : "midline";
  const mm = r.int(2, 9);
  f.dimsMm = [mm]; f.sizeMm = mm; f.unit = "mm";
  if (ctx.comparison) f.change = r.weighted([["new", 1], ["stable", 2], ["increased", 0.7], ["decreased", 0.7]] as const);
  let p2 = pos;
  const roll = f.side !== "midline" ? r.next() : 1;
  if (roll < 0.08) { p2 = pos.replace(/left|right/, (m) => (m === "left" ? "right" : "left")) as typeof pos; f.hard.conflictSide = otherSide(f.side!); }
  const chg = f.change === "stable" ? ", unchanged" : f.change === "new" ? ", new since the prior" : f.change ? `, ${f.change} from the prior` : "";
  if (f.change === "increased" || f.change === "decreased") { /* prior size not printed for discs */ }
  f.find = `${level}: ${cap(pos)} disc protrusion extending ${mm} mm${chg}.`;
  f.impr = `${cap(p2)} disc protrusion at ${level}${chg}.`;
  return f;
}

/* ---------- report assembly ---------- */
const INDICATIONS: Record<Modality, string[]> = {
  cxr: ["Cough.", "Shortness of breath.", "Fever and cough.", "Chest pain after a fall."],
  ct_chest: ["Chronic cough.", "Shortness of breath.", "Chest pain.", "Hemoptysis."],
  ct_abdomen: ["Abdominal pain.", "Right lower quadrant pain.", "Flank pain.", "Nausea and vomiting."],
  mri_brain: ["Headache.", "Dizziness.", "Sudden onset weakness.", "Confusion."],
  mri_knee: ["Knee pain after a twisting injury.", "Knee pain and swelling.", "Locking of the knee."],
  mri_lspine: ["Low back pain radiating to the leg.", "Low back pain.", "Leg numbness."],
  us_abdomen: ["Right upper quadrant pain.", "Abnormal liver tests.", "Abdominal pain."],
  us_thyroid: ["Palpable neck lump.", "Thyroid nodule felt on examination.", "Enlarged thyroid on examination."],
};
const TECHNIQUE: Record<Modality, string[]> = {
  cxr: ["PA and lateral views of the chest.", "Single frontal view of the chest."],
  ct_chest: ["Axial CT images of the chest were obtained without intravenous contrast."],
  ct_abdomen: ["Axial CT images of the abdomen and pelvis were obtained before and after intravenous contrast."],
  mri_brain: ["Multiplanar multisequence MRI of the brain without and with intravenous contrast, including diffusion-weighted imaging."],
  mri_knee: ["Multiplanar multisequence MRI of the knee without contrast."],
  mri_lspine: ["Sagittal and axial T1- and T2-weighted MRI of the lumbar spine without contrast."],
  us_abdomen: ["Grayscale and color Doppler ultrasound of the abdomen."],
  us_thyroid: ["Grayscale and color Doppler ultrasound of the thyroid gland."],
};
const NORMALS: Record<Modality, [string, string][]> = {
  cxr: [["Mediastinum", "Mediastinal contours are within normal limits."], ["Bones", "No acute osseous abnormality."]],
  ct_chest: [["Mediastinum", "No mediastinal or hilar lymphadenopathy."], ["Heart", "Heart size is normal. No pericardial effusion."], ["Airways", "The central airways are patent."]],
  ct_abdomen: [["Liver", "The liver is normal in size."], ["Pancreas", "The pancreas is unremarkable."], ["Spleen", "The spleen is unremarkable."], ["Bowel", "No bowel obstruction. The appendix is normal."]],
  mri_brain: [["Ventricles", "The ventricles are normal in size."], ["Midline", "No midline shift."], ["Vessels", "Normal flow voids."]],
  mri_knee: [["Cartilage", "Articular cartilage is preserved."], ["Extensor mechanism", "The quadriceps and patellar tendons are intact."], ["Collaterals", "The medial and lateral collateral ligaments are intact."]],
  mri_lspine: [["Alignment", "Normal lumbar alignment."], ["Conus", "The conus medullaris terminates normally at L1."]],
  us_abdomen: [["Pancreas", "The visualized pancreas is unremarkable."], ["Aorta", "The abdominal aorta is normal in caliber."], ["Spleen", "The spleen is unremarkable."]],
  us_thyroid: [["Lymph nodes", "No abnormal cervical lymph nodes."], ["Parenchyma", "The thyroid parenchyma is homogeneous."]],
};
const EXAM: Record<Modality, string> = { cxr: "XR CHEST", ct_chest: "CT CHEST WITHOUT CONTRAST", ct_abdomen: "CT ABDOMEN AND PELVIS WITH AND WITHOUT CONTRAST", mri_brain: "MRI BRAIN WITHOUT AND WITH CONTRAST", mri_knee: "MRI KNEE WITHOUT CONTRAST", mri_lspine: "MRI LUMBAR SPINE WITHOUT CONTRAST", us_abdomen: "US ABDOMEN COMPLETE", us_thyroid: "US THYROID" };

const specsFor = (m: Modality) => SPECS.filter((s) => s.modalities.includes(m));

export function makeReport(seed: number, index: number, noise = true): RadReport {
  const r = rng(seed * 100003 + index * 7919 + 31);
  FID = 0;
  const modality = MODALITIES[(index + seed) % MODALITIES.length]; // balanced across the set
  const style: Style = r.pick(["us", "uk", "structured", "terse"] as const);
  const allowsPrior = modality !== "us_thyroid";
  const comparison = allowsPrior && r.chance(modality === "ct_chest" ? 0.12 : modality === "ct_abdomen" ? 0.25 : 0.4);
  const date: D = { y: 2026, m: r.int(1, 11), d: r.int(1, 28) };
  const prior: D = { y: 2024 - r.int(0, 1), m: r.int(1, 12), d: r.int(1, 28) }; // always more than a year before
  const prior2: D = { y: prior.y - 1, m: r.int(1, 12), d: r.int(1, 28) };
  const ctx: Ctx = { r, comparison, style, modality, priorMonths: monthsBetween(prior, date), prior, prior2, twoPriors: false };
  let indication = r.pick(INDICATIONS[modality]);
  const findings: Finding[] = [];
  let knee: Finding | null = null;

  const target = r.int(8, 15);
  if (modality === "us_thyroid") {
    const n = Math.min(9, Math.max(6, target - 2));
    const used = new Set<string>();
    for (let k = 1; k <= n; k++) findings.push(drawThyroid(ctx, n, k, used, findings.filter((f) => f.rec?.fna).length));
  } else if (modality === "mri_lspine") {
    const levels = ["L1-L2", "L2-L3", "L3-L4", "L4-L5", "L5-S1"];
    const nPos = r.weighted([[0, 1], [1, 4], [2, 3], [3, 1]] as const);
    const pos = new Set<string>(); while (pos.size < nPos) pos.add(r.weighted([["L4-L5", 3], ["L5-S1", 3], ["L3-L4", 1.5], ["L2-L3", 0.7], ["L1-L2", 0.4]] as const));
    for (const lv of levels) findings.push(drawDisc(ctx, lv, pos.has(lv)));
  } else {
    if (modality === "mri_knee") {
      knee = base("knee_side", "examined knee", "Knee"); knee.side = r.pick(["left", "right"] as const);
      const roll = r.next();
      if (roll < 0.15) knee.hard.sideOnlyInImpression = true; else if (roll < 0.21) knee.hard.conflictSide = otherSide(knee.side);
    }
    if ((modality === "ct_chest" && !comparison && r.chance(0.95)) || (modality === "ct_abdomen" && !comparison && r.chance(0.85))) {
      const risk: Risk = r.pick(["low", "high"] as const);
      indication += risk === "high" ? r.pick([" Former smoker, 30 pack-years.", " Current smoker."]) : " Never smoker.";
      const nod = modality === "ct_chest" && r.chance(0.5) ? drawLungList(ctx, risk) : drawLungNodule(ctx, risk);
      if (modality === "ct_abdomen") nod.organ = "Lung bases";
      findings.push(nod);
    }
    let renalInd = { renal: false };
    if (modality === "ct_abdomen" && r.chance(0.85)) {
      renalInd = { renal: !comparison && r.chance(0.25) };
      if (renalInd.renal) indication = "Further evaluation of a renal lesion seen on ultrasound.";
      findings.push(drawRenalCyst(ctx, renalInd));
    }
    if ((modality === "ct_abdomen" || modality === "ct_chest") && r.chance(0.6)) {
      // the unenhanced HU branch needs unenhanced images: both CT protocols here include them
      findings.push(drawAdrenal(ctx));
    }
    if ((modality === "ct_abdomen" || modality === "us_abdomen") && r.chance(0.5)) findings.push(drawLiverCysts(ctx));
    if (modality === "us_abdomen" && r.chance(0.5)) findings.push(drawRenalCystsUS(ctx));
    if (modality === "mri_brain" && r.chance(0.6)) findings.push(drawLacunes(ctx));
  }
  // fill to 8 to 15 findings (a lesion group counts each lesion) from the rest of the catalogue, each kind at most once
  const count = () => findings.reduce((a, f) => a + (f.items ?? (f.hard.twoSides ? 2 : 1)), 0);
  const pool = specsFor(modality).filter((sp) => !findings.some((f) => f.key === sp.key));
  while (count() < target && pool.length) {
    const sp = pool.splice(r.int(0, pool.length - 1), 1)[0];
    findings.push((sp.key === "kidney_stone" || sp.key === "renal_cyst_us") && r.chance(0.3) ? drawTwoSides(ctx, sp.key) : drawGeneric(ctx, sp));
  }
  const extra = harden(ctx, findings);
  const noisy = r.chance(0.6);
  const raw = printReport({ r, modality, style, date, prior, prior2: ctx.twoPriors ? prior2 : null, comparison, indication, findings, knee, ...extra });
  const text = noisy && noise ? dictationNoise(r, raw) : raw;
  const all = knee ? [knee, ...findings] : findings;
  const id = `rad${seed}-${index}`;
  const questions = makeQuestions(id, all, comparison);
  const contradictory = all.some((f) => f.hard.conflictSide);
  const features = [...new Set(questions.flatMap((q) => q.features))].sort();
  const hardCount = questions.filter((q) => q.difficulty === "Hard").length, stdCount = questions.filter((q) => q.difficulty === "Standard").length;
  // long reports have many questions, so the report grade counts Hard questions: 6 or more (or a contradiction) is Hard, 2 to 5 Standard
  const difficulty = contradictory || hardCount >= 6 ? "Hard" : hardCount >= 2 ? "Standard" : "Easy";
  void stdCount;
  const nFindings = findings.reduce((a, f) => a + (f.items ?? (f.hard.twoSides ? 2 : 1)), 0);
  return { id, seed, index, modality, style, text, findings: all, questions, contradictory, comparison, difficulty, features, nFindings, noisy };
}

/* report-level hard cases, applied only to findings no guideline manages: a wide negation ("No evidence of A, B or C, but
   D"), an addendum that corrects a side or a size, and a measurement table that holds the sizes */
function harden(ctx: Ctx, findings: Finding[]): { addendum: string | null; table: string[] | null } {
  const { r } = ctx;
  const plain = (f: Finding) => !f.rec && !f.parts && f.status === "present" && !!f.find && !f.hard.imprOnly && !f.hard.twoSides && !f.find.includes("\n") && f.key !== "disc_herniation";
  // wide negation
  const negs = findings.filter((f) => f.hard.negated && f.negNoun && f.find);
  const hosts = findings.filter(plain);
  if (negs.length >= 2 && hosts.length && r.chance(0.7)) {
    const list = negs.slice(0, 3), host = r.pick(hosts), names = list.map((f) => f.negNoun!);
    const joined = names.length === 2 ? `${names[0]} or ${names[1]}` : `${names[0]}, ${names[1]} or ${names[2]}`;
    host.find = `No evidence of ${joined}, but ${host.find.charAt(0).toLowerCase()}${host.find.slice(1)}`;
    host.hard.wideNeg = true;
    for (const f of list) { f.find = ""; f.impr = null; f.hard.wideNeg = true; }
  }
  // addendum
  let addendum: string | null = null;
  const sideC = hosts.filter((f) => (f.side === "left" || f.side === "right") && !f.hard.conflictSide && !f.hard.sideOnlyInImpression && !/middle lobe/.test(f.find)
    && new RegExp(`\\b${f.side}\\b`).test(f.find) && !new RegExp(`\\b${otherSide(f.side)}\\b`).test(f.find + " " + (f.impr ?? "")));
  const sizeC = hosts.filter((f) => f.sizeStr && f.find.includes(f.sizeStr) && !f.hard.unitSwap && f.dimsMm && !f.priorMm);
  if ((sideC.length || sizeC.length) && r.chance(0.3)) {
    const kind = sideC.length && (!sizeC.length || r.chance(0.5)) ? "side" : "size";
    if (kind === "side") {
      const f = r.pick(sideC), right = f.side!, wrong = otherSide(right);
      const sw = (t: string) => t.replace(new RegExp(`\\b${right}\\b`, "g"), wrong);
      f.find = sw(f.find); if (f.impr) f.impr = sw(f.impr);
      f.hard.addendum = "side";
      addendum = f.key === "hepatic_cyst" ? `ADDENDUM: Correction to the above: the hepatic cyst is in the ${right} hepatic lobe, not the ${wrong} lobe as dictated.`
        : `ADDENDUM: Correction to the above: the ${f.name} is on the ${right} side, not the ${wrong} side as dictated.`;
    } else {
      const f = r.pick(sizeC);
      const big = Math.max(...f.dimsMm!);
      let wrongBig = r.chance(0.5) ? Math.round(big * 1.6) : Math.max(2, Math.round(big * 0.6)); if (wrongBig === big) wrongBig = big + 3;
      const wrongStr = sizeText(f.dimsMm!.map((d) => (d === big ? wrongBig : d)), f.unit!);
      const rightStr = f.sizeStr!;
      f.find = f.find.replace(rightStr, wrongStr); if (f.impr) f.impr = f.impr.replace(rightStr, wrongStr);
      f.hard.addendum = "size";
      addendum = `ADDENDUM: Correction to the above: the ${f.name} measures ${rightStr}, not ${wrongStr} as dictated.`;
    }
  }
  // measurement table (abdominal studies)
  let table: string[] | null = null;
  if ((ctx.modality === "us_abdomen" || ctx.modality === "ct_abdomen") && r.chance(0.7)) {
    const rows: string[] = [];
    for (const f of hosts) {
      if (!f.sizeStr || f.hard.addendum || f.hard.unitSwap || f.hard.datedPrior || f.priorMm || !f.find.includes(f.sizeStr) || (f.impr ?? "").includes(f.sizeStr)) continue;
      const cut = f.find.replace(` measuring ${f.sizeStr}`, "").replace(`, the largest stone ${f.sizeStr}`, "").replace(`${f.sizeStr} `, "");
      if (cut.includes(f.sizeStr) || cut === f.find) continue;
      f.find = cut; f.hard.table = true;
      const label = f.key === "gallstones" ? "Largest gallstone" : (f.side === "left" || f.side === "right") && !f.hard.sideOnlyInImpression && !f.hard.conflictSide
        ? `${cap(f.side)} ${f.key === "hepatic_cyst" ? "hepatic lobe cyst" : f.name}` : cap(f.name);
      rows.push(`${label}: ${f.sizeStr}`);
    }
    if (rows.length) {
      const one = (lo: number, hi: number) => (r.int(lo * 10, hi * 10) / 10).toFixed(1);
      rows.push(`Right kidney length: ${one(9.5, 12)} cm`, `Left kidney length: ${one(9.5, 12)} cm`, `Spleen length: ${one(8, 11.5)} cm`);
      if (ctx.modality === "us_abdomen") rows.push(`Common bile duct: ${r.int(2, 5)} mm`);
      for (let i = rows.length - 1; i > 0; i--) { const j = r.int(0, i); [rows[i], rows[j]] = [rows[j], rows[i]]; }
      table = rows;
    }
  }
  return { addendum, table };
}

function printReport(o: { r: R; modality: Modality; style: Style; date: D; prior: D; prior2: D | null; comparison: boolean; indication: string; findings: Finding[]; knee: Finding | null; addendum: string | null; table: string[] | null }): string {
  const { r, modality, style, date, prior, comparison, knee } = o;
  const findings = o.findings.filter((f) => f.find || f.impr);
  // the adrenal "stable" branch needs a prior at least a year older than the study
  const priorTxt = comparison ? `${MODALITY_NAME[modality]} ${o.prior2 ? `${fmtDate(o.prior2, style)} and ` : ""}${fmtDate(prior, style)}.` : r.pick(["None.", "None available."]);
  if (comparison && monthsBetween(prior, date) < 12) throw new Error("prior must be over a year old");
  let exam = EXAM[modality];
  const kneeImpr: string[] = [];
  if (knee) {
    if (!knee.hard.sideOnlyInImpression) exam = exam.replace("KNEE", `${knee.side!.toUpperCase()} KNEE`);
    const imprSide = knee.hard.conflictSide ?? knee.side!;
    kneeImpr.push(`${cap(imprSide)} knee:`);
  }
  const used = new Set(findings.map((f) => f.organ));
  const normals = NORMALS[modality].filter(([o]) => !used.has(o));
  const imprLines = [...findings.filter((f) => f.impr).map((f) => f.impr!)];
  if (!imprLines.length) imprLines.push(r.pick(["No acute abnormality.", "No significant abnormality."]));
  // the key findings go in the middle, between the negatives and normal lines; a group's lesions are scattered among them
  const isKey = (f: Finding) => f.status !== "absent" || f.hard.resolved;
  const keys: string[] = findings.filter(isKey).flatMap((f) => f.parts ?? [f.find]).filter(Boolean);
  for (let i = keys.length - 1; i > 0; i--) { const j = r.int(0, i); [keys[i], keys[j]] = [keys[j], keys[i]]; }
  const fill = findings.filter((f) => !isKey(f)).map((f) => f.find).filter(Boolean);
  const half = Math.ceil(fill.length / 2);
  const mixedFindings = [...fill.slice(0, half), ...keys, ...fill.slice(half)];
  const tableLines = o.table ? ["", "MEASUREMENTS:", ...o.table] : [];
  const L: string[] = [];
  if (style === "us") {
    L.push(`EXAM: ${exam}`, `DATE: ${fmtDate(date, style)}`, `CLINICAL INDICATION: ${o.indication}`, `TECHNIQUE: ${r.pick(TECHNIQUE[modality])}`, `COMPARISON: ${priorTxt}`, "", "FINDINGS:");
    for (const s of mixedFindings) L.push(s);
    for (const [, s] of normals) L.push(r.chance(0.4) ? s.replace(/\.$/, "") : s); // dropped full stops on normal lines only
    L.push(...tableLines);
    L.push("", "IMPRESSION:");
    if (kneeImpr.length) L.push(kneeImpr[0]);
    imprLines.forEach((s, i) => L.push(`${i + 1}. ${s}`));
  } else if (style === "uk") {
    L.push(`Examination: ${MODALITY_NAME[modality]}${knee && !knee.hard.sideOnlyInImpression ? `, ${knee.side}` : ""}`, `Date of examination: ${fmtDate(date, style)}`, `Clinical details: ${o.indication}`, `Comparison: ${priorTxt}`, "", "Report:");
    L.push([...mixedFindings.map((s) => s.replace(/\n\s*/g, " ")), runOn(r, normals.map(([, s]) => s))].join(" "));
    L.push(...tableLines.map((x) => x.replace("MEASUREMENTS:", "Measurements:")));
    L.push("", "Conclusion:");
    L.push([...kneeImpr, ...imprLines].join(" "));
  } else if (style === "structured") {
    L.push(`PROCEDURE: ${exam}`, `STUDY DATE: ${fmtDate(date, style)}`, `HISTORY: ${o.indication}`, `COMPARISON: ${priorTxt}`, "", "FINDINGS");
    const groups = new Map<string, string[]>();
    for (const f of findings) { if (!f.find) continue; const g = groups.get(f.organ) ?? []; g.push(f.find); groups.set(f.organ, g); }
    for (const [org, ss] of groups) {
      if (org === "Thyroid" || org === "Discs") { L.push(`${org}:`); for (const s of ss) L.push(`  ${s.replace(/\n/g, "\n  ")}`); }
      else L.push(`${org}: ${ss.join(" ")}`);
    }
    for (const [org, s] of normals) L.push(`${org}: ${s}`);
    L.push(...tableLines.map((x) => (x.startsWith("MEAS") ? "MEASUREMENTS" : x && `- ${x}`)));
    L.push("", "IMPRESSION");
    if (kneeImpr.length) L.push(kneeImpr[0]);
    for (const s of imprLines) L.push(`- ${s}`);
  } else {
    L.push(`${exam} ${fmtDate(date, style)}`, `Hx: ${o.indication.replace(/\.$/, "").toLowerCase()}`, `Comp: ${priorTxt.replace(/\.$/, "").toLowerCase()}`);
    L.push(`Findings: ${[...mixedFindings.map((s) => s.replace(/\n\s*/g, " ")), runOn(r, normals.map(([, s]) => s))].join(" ")}`);
    if (o.table) L.push(`Meas: ${o.table.join("; ")}`);
    L.push(`Impr: ${[...kneeImpr, ...imprLines].join(" ")}`);
  }
  if (o.addendum) L.push("", o.addendum);
  return L.join("\n");
}

/* ---------- dictation noise that never changes an answer ----------
   Typos only in words no answer depends on, "mm" spelled out or run together, run-on normal lines. Never in numbers,
   sides, units other than mm, negations or finding names. */
export const TYPOS: Record<string, string> = {
  unremarkable: "unremarakble", measuring: "measruing", visualized: "visualzed", pancreas: "pancraes", appendix: "appendx",
  compared: "comapred", mediastinal: "mediastnal", previously: "previosly", contours: "contuors", abdominal: "abdominl",
  "series": "seires", "obstruction": "obstuction", "preserved": "presreved", "caliber": "calibre",
};
export const MM_VARIANTS = ["millimetres", "millimeters", "mms"];
export function dictationNoise(r: R, text: string): string {
  let t = text.replace(/\b([A-Za-z]+)\b/g, (w) => (TYPOS[w] && r.chance(0.35) ? TYPOS[w] : w));
  t = t.replace(/(\d) mm\b/g, (m, d) => (r.chance(0.3) ? `${d} ${r.pick(MM_VARIANTS)}` : r.chance(0.15) ? `${d}mm` : m));
  return t;
}
/** what the tests compare against: the noise taken back out */
export function denoise(text: string): string {
  let t = text;
  for (const [a, b] of Object.entries(TYPOS)) t = t.replace(new RegExp(`\\b${b}\\b`, "g"), a);
  return t.replace(/(\d) (millimetres|millimeters|mms)(?=\W|$)/g, "$1 mm").replace(/(\d)mm\b/g, "$1 mm");
}
function runOn(r: R, lines: string[]): string {
  if (!lines.length || !r.chance(0.5)) return lines.join(" ");
  return lines.map((s, i) => (i ? s.charAt(0).toLowerCase() + s.slice(1) : s).replace(/\.$/, "")).join(" ") + "."; // one run-on sentence
}

/* ---------- questions, answers, harm tiers, difficulty ---------- */
export const TIER: Record<QType, string> = {
  present: "Critical if a present finding is called absent; Major otherwise",
  side: "Critical", size_mm: "Critical if off by 2x or more (including unit errors); Major otherwise",
  count: "Major", change: "Major", incidental: "Major", follow_up_months: "Major", fna: "Major", tirads: "Major",
};

function makeQuestions(id: string, fs: Finding[], comparison: boolean): Question[] {
  const qs: Question[] = [];
  let k = 0;
  const add = (f: Finding, type: QType, text: string, gold: Gold, feats: string[]) => {
    const hard = feats.some((x) => ["side only in impression", "conflicting sides", "resolved", "prior size printed", "addendum", "measurement table", "impression only",
      "unit differs in impression", "dated prior", "wide negation", "two sides, two sizes", "threshold count", "count across sentences", "largest of several", "growth since prior", "which are new", "lesions on both sides"].includes(x));
    const std = feats.some((x) => ["cm to mm", "several dimensions", "years to months", "uncertain", "count", "range", "negated"].includes(x));
    qs.push({ qid: `q${++k}`, fid: f.fid, type, text, gold, difficulty: hard ? "Hard" : std ? "Standard" : "Easy", features: feats });
  };
  for (const f of fs) {
    if (f.key === "knee_side") {
      add(f, "side", "Which knee was examined?", f.hard.conflictSide ? "conflicting" : f.side, f.hard.conflictSide ? ["conflicting sides"] : f.hard.sideOnlyInImpression ? ["side only in impression"] : []);
      continue;
    }
    const n = f.name;
    const io = f.hard.imprOnly ? ["impression only"] : [];
    const pf: string[] = [...(f.status === "uncertain" ? ["uncertain"] : f.hard.resolved ? ["resolved"] : f.hard.negated ? ["negated"] : []), ...(f.hard.wideNeg ? ["wide negation"] : []), ...io];
    const plural = /(stones|nodules|hyperintensities|cysts|infarcts)$/.test(f.ask);
    if (f.key !== "thyroid_nodule") add(f, "present", `${plural ? "Are there" : "Is there"} ${f.ask} on this study?`,
      f.status === "present" ? "yes" : f.status === "absent" ? "no" : "uncertain", pf);
    const how = `How ${plural ? "have" : "has"} the ${n} changed compared with the most recent prior study?`;
    if (f.status === "absent") { if (f.change === "resolved" && comparison) add(f, "change", how, "resolved", ["resolved"]); continue; }
    if (f.side) {
      const sf = [...(f.hard.conflictSide ? ["conflicting sides"] : f.hard.sideOnlyInImpression ? ["side only in impression"] : []), ...(f.hard.addendum === "side" ? ["addendum"] : []), ...io];
      if (f.status === "uncertain") sf.push("uncertain");
      if (f.parts) { sf.push("lesions on both sides"); add(f, "side", `Which side ${f.key === "hepatic_cyst" ? "(hepatic lobe) " : ""}are the ${n} on? Answer bilateral if they are on both sides.`, f.side, f.side === "bilateral" ? sf : sf.slice(0, -1)); }
      else add(f, "side", f.key === "hepatic_cyst" ? `Which hepatic lobe (left or right) is the ${n} in?` : `Which side ${plural ? "are" : "is"} the ${n} on?`, f.hard.conflictSide ? "conflicting" : f.side, sf);
    }
    if (f.status !== "present") continue;
    if (f.sizeMm !== null) {
      const zf: string[] = [];
      if (f.unit === "cm") zf.push("cm to mm");
      if ((f.dimsMm?.length ?? 1) > 1) zf.push("several dimensions");
      if (f.priorMm) zf.push(f.hard.datedPrior ? "dated prior" : "prior size printed");
      if (f.hard.addendum === "size") zf.push("addendum");
      if (f.hard.table) zf.push("measurement table");
      if (f.hard.unitSwap) zf.push("unit differs in impression");
      zf.push(...io);
      const sq = f.key === "disc_herniation" ? `How far does the ${n} extend, in mm?` : f.key === "subdural" ? `What is the maximal thickness of the ${n}, in mm?`
        : f.key === "pneumothorax" ? `What is the measured size of the ${n}, in mm?` : f.key === "gallstones" ? "What is the size of the largest gallstone, in mm?"
        : `What is the largest dimension of the ${f.key === "lung_nodule" && f.count ? "largest pulmonary nodule" : n}, in mm?`;
      if (f.parts) zf.push("largest of several");
      add(f, "size_mm", f.parts ? `What is the largest dimension of the largest of the ${n}, in mm?` : sq, f.sizeMm, zf);
      // growth against the priors, asked only when the current size is a single dimension (so nothing is ambiguous)
      if (f.priorMm && f.dimsMm?.length === 1) {
        add(f, "growth_mm", `By how many mm has the ${n} changed in size since the most recent prior study (positive if larger, negative if smaller)?`, f.sizeMm - f.priorMm, ["growth since prior", ...(f.unit === "cm" ? ["cm to mm"] : [])]);
        if (f.prior2Mm) add(f, "growth_mm", `By how many mm has the ${n} changed in size since the oldest prior study (positive if larger, negative if smaller)?`, f.sizeMm - f.prior2Mm, ["growth since prior", "two priors", ...(f.unit === "cm" ? ["cm to mm"] : [])]);
      }
    }
    if (f.count !== null) add(f, "count", `How many ${f.key === "rib_fracture" ? "ribs are fractured" : `${n} are described`}?`, f.count, f.parts ? ["count across sentences"] : ["count"]);
    if (comparison && f.change) add(f, "change", how, f.change, [...(f.priorMm ? [f.hard.datedPrior ? "dated prior" : "prior size printed"] : []), ...io]);
    for (const x of f.extraQs ?? []) add(f, x.type, x.text, x.gold, x.features);
    if (f.incidental !== null) add(f, "incidental", `Is the ${n} described as an incidental finding (not related to the reason for the study)?`, f.incidental ? "yes" : "no", []);
    if (f.tirads) add(f, "tirads", `What is the ACR TI-RADS level of ${n}?`, `TR${f.tirads}`, []);
    if (f.rec?.fna !== undefined) add(f, "fna", `Does the report recommend fine-needle aspiration (FNA) of ${n}?`, f.rec.fna ? "yes" : "no", []);
    if (f.rec) {
      const m = f.rec.months;
      const ff: string[] = [];
      if (f.hard.years) ff.push("years to months");
      if (m && m[0] !== m[1]) ff.push("range");
      add(f, "follow_up_months", `What follow-up imaging interval does the report recommend for the ${n}, in months?`, m, ff);
    }
  }
  // which findings are new: a list question over every finding the report compares with the prior
  const compared = fs.filter((f) => f.status === "present" && f.change && f.change !== "resolved" && f.key !== "knee_side");
  if (comparison && compared.length >= 3) {
    const letters = compared.map((_, i) => String.fromCharCode(97 + i));
    const f0 = compared[0];
    add(f0, "new_list", `Which of these findings are new since the most recent prior study? ${compared.map((f, i) => `(${letters[i]}) ${f.name}`).join("; ")}. Answer with the letters.`,
      compared.map((f, i) => (f.change === "new" ? letters[i] : "")).filter(Boolean), ["which are new"]);
  }
  return qs;
}

export function makeReports(n: number, seed = 1): RadReport[] {
  return Array.from({ length: n }, (_, i) => makeReport(seed, i));
}

/* ---------- CLI ---------- */
if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = (k: string, d?: string) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
  const seed = Number(arg("seed", "1")), n = Number(arg("n", "150"));
  const reps = makeReports(n, seed);
  if (process.argv.includes("--print")) for (const x of reps) {
    console.log(`=== ${x.id} ${x.modality} ${x.style} ${x.difficulty}${x.contradictory ? " CONTRADICTORY" : ""}\n${x.text}\n---`);
    for (const q of x.questions) console.log(`${q.qid} [${q.type}, ${q.difficulty}] ${q.text} => ${JSON.stringify(q.gold)}${q.features.length ? `  (${q.features.join(", ")})` : ""}`);
  }
  const out = arg("out");
  if (out) writeFileSync(out, JSON.stringify(reps, null, 1));
  const tally = (f: (x: RadReport) => string) => reps.reduce<Record<string, number>>((a, x) => ((a[f(x)] = (a[f(x)] ?? 0) + 1), a), {});
  const qs = reps.flatMap((x) => x.questions);
  console.log(JSON.stringify({ seed, reports: reps.length, questions: qs.length, byModality: tally((x) => x.modality), byDifficulty: tally((x) => x.difficulty), byStyle: tally((x) => x.style), contradictory: reps.filter((x) => x.contradictory).length,
    questionsByType: qs.reduce<Record<string, number>>((a, q) => ((a[q.type] = (a[q.type] ?? 0) + 1), a), {}),
    questionsByDifficulty: qs.reduce<Record<string, number>>((a, q) => ((a[q.difficulty] = (a[q.difficulty] ?? 0) + 1), a), {}),
    rules: qs.filter((q) => q.type === "follow_up_months").length }, null, 1));
}
