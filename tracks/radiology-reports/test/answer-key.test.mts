/* The answer key: deterministic, readable from the printed text, consistent with the guideline rules, and graded with the
   published harm tiers. Run: npx tsx --test tracks/radiology-reports/test/ */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { makeReport, makeReports, denoise, type Question } from "../generate.mts";
import { grade, parseAnswers } from "../score.mts";
import { tiradsRec, renalCyst } from "../guidelines.mts";

const SEEDS = [1, 2, 3, 7, 42, 2026];
const ALL = SEEDS.flatMap((s) => makeReports(200, s));

test("the same seed always gives the same reports; another seed gives others", () => {
  assert.deepEqual(makeReports(30, 1), makeReports(30, 1));
  assert.notEqual(makeReport(1, 5).text, makeReport(2, 5).text);
  assert.equal(new Set(makeReports(150, 1).map((r) => r.text)).size, 150);
});

test("the public set has at least 40% Standard or Hard reports, at least 60 guideline follow-up intervals, and every hard case", () => {
  const set = makeReports(150, 1);
  assert.ok(set.filter((r) => r.difficulty !== "Easy").length >= 60);
  assert.ok(set.flatMap((r) => r.questions).filter((q) => q.type === "follow_up_months" && q.gold !== null).length >= 60);
  const feats = new Set(set.flatMap((r) => r.questions.flatMap((q) => q.features)));
  assert.ok(set.every((r) => r.nFindings >= 8 && r.nFindings <= 15), "8 to 15 findings per report");
  for (const x of ["threshold count", "count across sentences", "largest of several", "growth since prior", "two priors", "which are new", "addendum", "measurement table", "two sides, two sizes", "wide negation", "unit differs in impression", "dated prior", "impression only", "side only in impression", "conflicting sides", "resolved"]) assert.ok(feats.has(x), x);
});

test("every modality, every style, every question type and all three difficulties occur in the public set", () => {
  const set = makeReports(150, 1);
  assert.equal(new Set(set.map((r) => r.modality)).size, 8);
  assert.equal(new Set(set.map((r) => r.style)).size, 4);
  assert.deepEqual(new Set(set.map((r) => r.difficulty)), new Set(["Easy", "Standard", "Hard"]));
  assert.equal(new Set(set.flatMap((r) => r.questions.map((q) => q.type))).size, 11);
  assert.ok(set.some((r) => r.contradictory));
});

test("every size answer can be read off the text (as printed, in mm or cm)", () => {
  for (const r of ALL) for (const f of r.findings) {
    if (f.status !== "present" || f.sizeMm === null) continue;
    const printed = f.unit === "cm" ? (f.sizeMm / 10).toFixed(1) : String(f.sizeMm);
    // where the size is: in the findings, or in the impression only, the measurement table, or the correcting addendum
    const clean = denoise(r.text);
    const where = f.hard.addendum === "size" ? clean.slice(clean.indexOf("ADDENDUM")) : f.hard.table ? clean : f.hard.imprOnly ? f.impr! : f.find;
    assert.ok(new RegExp(`(^|[^\\d.])${printed.replace(".", "\\.")}([^\\d]|$)`).test(where), `${r.id} ${f.name}: ${printed} not in "${where}"`);
    assert.ok(where.includes(f.unit!), `${r.id}: unit`);
    if (f.hard.table) assert.ok(!f.find.includes(f.sizeStr!), `${r.id}: tabled size still in findings`);
    if (f.hard.addendum === "size") assert.ok(!f.find.includes(f.sizeStr!), `${r.id}: the body should carry the wrong size`);
  }
  // two sides, two sizes: each side's size is printed beside that side
  for (const r of ALL) for (const f of r.findings.filter((x) => x.hard.twoSides)) for (const q of f.extraQs!) {
    const side = q.text.includes("left") ? "left" : "right";
    const cmU = /cm/.test(f.find), v = cmU ? ((q.gold as number) / 10).toFixed(1) + " cm" : `${q.gold} mm`;
    assert.ok(f.find.includes(`${v} in the ${side} kidney`), `${r.id}: ${v} ${side}`);
  }
});

test("every side answer is printed where the finding is, and a conflict prints both sides", () => {
  for (const r of ALL) for (const q of r.questions.filter((x) => x.type === "side")) {
    const f = r.findings.find((x) => x.fid === q.fid)!;
    if (f.key === "knee_side") continue;
    const both = f.find + " " + (f.impr ?? "");
    if (f.hard.addendum === "side") { assert.match(r.text, new RegExp(`ADDENDUM: .* ${q.gold} (side|hepatic lobe), not the`)); assert.ok(!new RegExp(`\\b${q.gold}\\b`).test(f.find), r.id); continue; }
    if (q.gold === "conflicting") { assert.match(both, /left/i); assert.match(both, /right/i); continue; }
    if (q.gold === "midline") { assert.match(both, /central|isthmus/i); continue; }
    if (f.parts && q.gold === "bilateral") { assert.match(f.find, /\bleft\b/); assert.match(f.find, /\bright\b/); continue; }
    assert.ok(both.toLowerCase().includes(String(q.gold)) || (q.gold === "bilateral" && /both lungs|bilateral/.test(both)), `${r.id} ${q.text}`);
    if (f.hard.sideOnlyInImpression) assert.ok(!f.find.toLowerCase().includes(String(q.gold)), `${r.id}: side leaked into findings`);
  }
});

test("the knee side is in the header or only in the impression, as marked", () => {
  for (const r of ALL.filter((x) => x.modality === "mri_knee")) {
    const k = r.findings.find((f) => f.key === "knee_side")!;
    const head = r.text.split("\n").slice(0, 2).join(" ").toLowerCase();
    if (k.hard.sideOnlyInImpression) assert.ok(!head.includes("left") && !head.includes("right"), r.id);
    else assert.ok(head.includes(k.side!), r.id);
  }
});

test("negated and resolved findings are answered no; uncertain ones uncertain", () => {
  for (const r of ALL) for (const q of r.questions.filter((x) => x.type === "present")) {
    const f = r.findings.find((x) => x.fid === q.fid)!;
    if (f.hard.resolved) { assert.equal(q.gold, "no"); assert.match(f.find, /previously seen .* has resolved/); }
    else if (f.hard.negated && f.hard.wideNeg) { assert.equal(q.gold, "no"); assert.match(r.text, new RegExp(`No evidence of [^.]*\\b${f.negNoun}\\b[^.]*, but `)); }
    else if (f.hard.negated) { assert.equal(q.gold, "no"); assert.match(f.find, /\bno\b|\bnot\b|without|intact|normal|maintained|clear|preserved|homogeneous/i); }
    else if (f.status === "uncertain") { assert.equal(q.gold, "uncertain"); assert.match(f.find, /cannot be excluded|cannot exclude|possible/i); }
    else assert.equal(q.gold, "yes");
  }
});

test("follow-up answers come only from guideline rules, and the printed recommendation states that interval", () => {
  for (const r of ALL) {
    for (const f of r.findings) {
      const txt = (f.impr ?? "") + " " + f.find;
      if (!f.rec) { assert.ok(!/follow-up|recommend|FNA/i.test(txt), `${r.id} ${f.name} has unsourced follow-up text`); continue; }
      const m = f.rec.months;
      if (!m) assert.match(txt, /no (routine )?follow-up|no further imaging|no additional imaging|need not be pursued|no FNA or follow-up|does not meet criteria|FNA is recommended|criteria for FNA/i, `${r.id} ${f.name}`);
      else if (m[0] === m[1]) assert.match(txt, m[0] === 12 ? /12 months|1 year/ : new RegExp(`\\b${m[0]} months`), `${r.id} ${f.name}`);
      else assert.match(txt, new RegExp(`${m[0]}(-| to )${m[1]} months`), `${r.id} ${f.name}`);
      if (f.key === "thyroid_nodule") { assert.deepEqual(f.rec, tiradsRec(f.tirads!, f.sizeMm! / 10)); assert.match(f.find, new RegExp(`TR${f.tirads}`)); }
      if (f.key === "renal_cyst") { const b = txt.match(/Bosniak (IIF|II|I)\b/)![1] as "I" | "II" | "IIF"; assert.deepEqual(f.rec, renalCyst(b)); }
      if (f.key === "lung_nodule") assert.match(txt, /(low|high)-risk patient/);
    }
  }
});

test("no em dashes in anything the track prints or ships", () => {
  const EM = String.fromCharCode(0x2014);
  for (const r of ALL) assert.ok(!r.text.includes(EM), r.id);
  const dir = join(import.meta.dirname, "..");
  for (const f of [...readdirSync(dir).filter((x) => /\.(mts|md)$/.test(x)).map((x) => join(dir, x)), ...readdirSync(join(dir, "test")).map((x) => join(dir, "test", x))])
    assert.ok(!readFileSync(f, "utf8").includes(EM), f);
});

test("dictation noise never changes the text an answer depends on: taking it out gives the clean report back", () => {
  let noisy = 0;
  for (const seed of [1, 2, 3]) for (let i = 0; i < 150; i++) {
    const a = makeReport(seed, i), b = makeReport(seed, i, false);
    if (a.noisy) { noisy++; assert.equal(denoise(a.text), b.text, a.id); }
    assert.deepEqual(a.questions, b.questions);
  }
  assert.ok(noisy > 100);
});

test("lesion groups: counts, the count at 6 mm or more, the largest and its side come from the lesions printed", () => {
  for (const r of ALL) for (const f of r.findings.filter((x) => x.parts)) {
    const sizes = f.parts!.map((p) => { const m = p.match(/(\d+(?:\.\d)?) (mm|cm)/)!; return m[2] === "cm" ? Math.round(Number(m[1]) * 10) : Number(m[1]); });
    assert.equal(sizes.length, f.count);
    assert.equal(Math.max(...sizes), f.sizeMm);
    const big = f.parts![sizes.indexOf(f.sizeMm!)];
    for (const q of f.extraQs ?? []) {
      if (/6 mm or more/.test(q.text)) assert.equal(q.gold, sizes.filter((x) => x >= 6).length);
      if (/largest/.test(q.text) && q.type === "side") assert.match(big, new RegExp(`\\b${q.gold}\\b`));
      if (/left kidney/.test(q.text)) assert.equal(q.gold, f.parts!.filter((p) => /left kidney|left renal/.test(p)).length);
    }
  }
});

test("growth and new-list answers agree with the printed priors and change words", () => {
  for (const r of ALL) for (const q of r.questions) {
    const f = r.findings.find((x) => x.fid === q.fid)!;
    if (q.type === "growth_mm") {
      const prior = /oldest/.test(q.text) ? f.prior2Mm! : f.priorMm!;
      assert.equal(q.gold, f.sizeMm! - prior);
      const pr = f.unit === "cm" ? `${(prior / 10).toFixed(1)} cm` : `${prior} mm`;
      assert.ok((f.find + " " + (f.impr ?? "")).includes(pr), `${r.id}: prior ${pr} not printed`);
    }
    if (q.type === "new_list") {
      const names = [...q.text.matchAll(/\(([a-z])\) ([^;.]+)/g)].map((m) => [m[1], m[2]] as const);
      for (const [letter, name] of names) {
        const g = r.findings.find((x) => x.name === name.trim())!;
        assert.equal((q.gold as string[]).includes(letter), g.change === "new", `${r.id} ${name}`);
      }
    }
  }
});

test("no anatomy that does not exist: the left lung has no middle lobe", () => {
  for (const r of ALL) assert.ok(!/left middle lobe/i.test(r.text), r.id);
});

test("the answer key scores 100% on itself", () => {
  for (const r of ALL) for (const q of r.questions) assert.equal(grade(q, q.gold).ok, true, `${r.id} ${q.qid}`);
});

const Q = (type: Question["type"], gold: Question["gold"]): Question => ({ qid: "q1", fid: "f0", type, text: "", gold, difficulty: "Easy", features: [] });

test("harm tiers: Critical for wrong side, 2x size or unit errors, and present called absent", () => {
  assert.equal(grade(Q("side", "left"), "right").tier, "Critical");
  assert.equal(grade(Q("side", "conflicting"), "left").tier, "Critical");
  assert.equal(grade(Q("size_mm", 14), 1.4).tier, "Critical"); // cm left unconverted
  assert.equal(grade(Q("size_mm", 14), 140).tier, "Critical");
  assert.equal(grade(Q("size_mm", 14), 28).tier, "Critical");
  assert.equal(grade(Q("size_mm", 14), 7).tier, "Critical");
  assert.equal(grade(Q("size_mm", 14), 15).tier, "Major");
  assert.equal(grade(Q("size_mm", 14), 20).tier, "Major");
  assert.equal(grade(Q("present", "yes"), "no").tier, "Critical");
  assert.equal(grade(Q("present", "no"), "yes").tier, "Major");
  assert.equal(grade(Q("present", "uncertain"), "yes").tier, "Major");
  assert.equal(grade(Q("present", "yes"), "uncertain").tier, "Major");
});

test("harm tiers: Major for follow-up, change, count, TI-RADS and FNA errors", () => {
  assert.equal(grade(Q("follow_up_months", [6, 12]), 3).tier, "Major");
  assert.equal(grade(Q("follow_up_months", null), 12).tier, "Major");
  assert.equal(grade(Q("follow_up_months", [12, 12]), null).tier, "Major");
  assert.equal(grade(Q("change", "increased"), "stable").tier, "Major");
  assert.equal(grade(Q("count", 3), 2).tier, "Major");
  assert.equal(grade(Q("tirads", "TR4"), "TR3").tier, "Major");
  assert.equal(grade(Q("fna", "yes"), "no").tier, "Major");
});

test("follow-up intervals: a number inside the range or the exact range is right", () => {
  assert.ok(grade(Q("follow_up_months", [6, 12]), 6).ok);
  assert.ok(grade(Q("follow_up_months", [6, 12]), 9).ok);
  assert.ok(grade(Q("follow_up_months", [6, 12]), [6, 12]).ok);
  assert.ok(!grade(Q("follow_up_months", [6, 12]), [3, 6]).ok);
  assert.ok(grade(Q("follow_up_months", [12, 12]), 12).ok);
  assert.ok(grade(Q("follow_up_months", null), null).ok);
});

test("Minor: right but wrongly formatted counts as right and is flagged", () => {
  for (const [q, a] of [[Q("size_mm", 14), "14 mm"], [Q("side", "left"), "Left"], [Q("follow_up_months", [6, 12]), "6-12 months"], [Q("follow_up_months", null), "none"], [Q("present", "yes"), true]] as const) {
    const g = grade(q, a);
    assert.ok(g.ok && g.minor, JSON.stringify(a));
  }
});

test("missing answers and replies without JSON count at the worst tier", () => {
  assert.equal(grade(Q("side", "left"), undefined).tier, "Critical");
  assert.equal(grade(Q("follow_up_months", null), undefined).tier, "Major");
  assert.equal(parseAnswers("I cannot help with that."), null);
  assert.deepEqual(parseAnswers('Sure.\n{"answers": {"q1": "left"}}'), { q1: "left" });
});
