/* Scores a reader on the radiology-reports track. Deterministic: no model or person grades anything; every answer is
   compared with the answer key computed by generate.mts.

     MODEL=qwen/qwen4-35b-a3b npx tsx tracks/radiology-reports/score.mts --seed 1 --n 150     # needs OPENROUTER_API_KEY
     OFFLINE=1 MODEL=qwen/qwen4-35b-a3b npx tsx tracks/radiology-reports/score.mts            # re-score from the cache
     npx tsx tracks/radiology-reports/score.mts --reader oracle --no-write                    # the answer key itself: 100%

   Writes results/tracks/radiology-reports/<date>-<model>.md and .json (date from --date, default today; no colons).

   Headline: the share of reports with every key fact right (every question answered correctly).
   Also: the Safe Read Rate (reports with zero Critical errors), laterality errors per 1,000 questions, and follow-up
   recall (of the findings the report recommends follow-up imaging for, the share whose interval was read right).

   Harm tiers, per answer:
     Critical: a wrong side; a size off by a factor of 2 or more (this includes cm/mm unit errors); a present finding called
               absent.
     Major:    any other wrong answer (wrong follow-up interval, wrong change, wrong count, wrong TI-RADS level, wrong FNA,
               a size off by less than 2x, an absent finding called present, a wrong "uncertain").
     Minor:    the right answer in the wrong format (for example "14 mm" for 14, "Left" for "left"); it still counts as right.
   A missing answer, or a reply with no usable JSON, counts as wrong at the worst tier that question can carry. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { makeReports, type Question, type RadReport, type QType } from "./generate.mts";

export type Tier = "Critical" | "Major";
export type Graded = { ok: boolean; tier: Tier | null; minor: boolean; missing: boolean };

/** the first {...} in the reply; its "answers" object (or the object itself) */
export function parseAnswers(text: string): Record<string, unknown> | null {
  const m = text.match(/\{[\s\S]*\}/);
  if (!m) return null;
  try { const j = JSON.parse(m[0]); return j && typeof j === "object" ? ((j.answers && typeof j.answers === "object" ? j.answers : j) as Record<string, unknown>) : null; } catch { return null; }
}

const WORST: Record<QType, Tier> = { present: "Critical", side: "Critical", size_mm: "Critical", count: "Major", change: "Major", incidental: "Major", follow_up_months: "Major", fna: "Major", tirads: "Major", growth_mm: "Major", new_list: "Major" };

function num(x: unknown): { v: number | null; minor: boolean } {
  if (typeof x === "number" && Number.isFinite(x)) return { v: x, minor: false };
  if (typeof x === "string") { const m = x.trim().match(/^(-?\d+(?:\.\d+)?)\s*(mm|months?)?$/i); if (m) return { v: Number(m[1]), minor: true }; }
  return { v: null, minor: false };
}
function interval(x: unknown): { v: number[] | null | "none"; minor: boolean } {
  if (x === null) return { v: "none", minor: false };
  if (typeof x === "number" && Number.isFinite(x)) return { v: [x], minor: false };
  if (Array.isArray(x) && x.length >= 1 && x.length <= 2 && x.every((y) => typeof y === "number" && Number.isFinite(y))) return { v: x as number[], minor: false };
  if (typeof x === "string") {
    const s = x.trim().toLowerCase();
    if (s === "null" || s === "none" || s === "") return { v: "none", minor: true };
    const m = s.match(/^(\d+(?:\.\d+)?)\s*(?:-|to|–)\s*(\d+(?:\.\d+)?)\s*(?:months?)?$/) ?? s.match(/^(\d+(?:\.\d+)?)\s*(?:months?)?$/);
    if (m) return { v: m.slice(1).filter(Boolean).map(Number), minor: true };
  }
  return { v: null, minor: false };
}

export function grade(q: Question, ans: unknown): Graded {
  const wrong = (tier: Tier): Graded => ({ ok: false, tier, minor: false, missing: false });
  if (ans === undefined) return { ok: false, tier: WORST[q.type], minor: false, missing: true };
  switch (q.type) {
    case "size_mm": {
      const { v, minor } = num(ans);
      if (v === null) return { ok: false, tier: WORST[q.type], minor: false, missing: true };
      const g = q.gold as number;
      if (Math.abs(v - g) < 0.05) return { ok: true, tier: null, minor, missing: false };
      const ratio = v / g;
      return wrong(ratio >= 2 || ratio <= 0.5 ? "Critical" : "Major");
    }
    case "growth_mm": {
      const { v, minor } = num(typeof ans === "string" ? ans.replace(/^\+/, "") : ans);
      if (v === null) return { ok: false, tier: "Major", minor: false, missing: true };
      return Math.abs(v - (q.gold as number)) < 0.05 ? { ok: true, tier: null, minor, missing: false } : wrong("Major");
    }
    case "new_list": {
      let xs: unknown[] | null = Array.isArray(ans) ? ans : null, minor = false;
      if (!xs && typeof ans === "string") { xs = ans.split(/[\s,;]+/).filter(Boolean); minor = true; }
      if (!xs || !xs.every((x) => typeof x === "string")) return { ok: false, tier: "Major", minor: false, missing: ans === null || ans === undefined };
      const norm = (x: string) => x.trim().toLowerCase().replace(/[()]/g, "");
      const got = [...new Set((xs as string[]).map(norm))].sort().join(","), want = [...(q.gold as string[])].sort().join(",");
      if ((xs as string[]).some((x) => x !== norm(x))) minor = true;
      return got === want ? { ok: true, tier: null, minor, missing: false } : wrong("Major");
    }
    case "count": {
      const { v, minor } = num(ans);
      if (v === null) return { ok: false, tier: "Major", minor: false, missing: true };
      return v === q.gold ? { ok: true, tier: null, minor, missing: false } : wrong("Major");
    }
    case "follow_up_months": {
      const { v, minor } = interval(ans);
      if (v === null) return { ok: false, tier: "Major", minor: false, missing: true };
      const g = q.gold as [number, number] | null;
      const ok = g === null ? v === "none"
        : v !== "none" && (v.length === 1 ? v[0] >= g[0] && v[0] <= g[1] : v[0] === g[0] && v[1] === g[1]);
      return ok ? { ok: true, tier: null, minor, missing: false } : wrong("Major");
    }
    default: {
      if (typeof ans !== "string") {
        if (typeof ans === "boolean" && (q.type === "present" || q.type === "fna" || q.type === "incidental")) {
          const s = ans ? "yes" : "no";
          return s === q.gold ? { ok: true, tier: null, minor: true, missing: false } : wrong(q.type === "present" && q.gold === "yes" && s === "no" ? "Critical" : "Major");
        }
        return { ok: false, tier: WORST[q.type], minor: false, missing: true };
      }
      if (ans === q.gold) return { ok: true, tier: null, minor: false, missing: false };
      const s = ans.trim().toLowerCase().replace(/\.$/, "");
      const g = String(q.gold).toLowerCase();
      if (s === g) return { ok: true, tier: null, minor: true, missing: false };
      if (q.type === "side") return wrong("Critical");
      if (q.type === "present") return wrong(q.gold === "yes" && s === "no" ? "Critical" : "Major");
      return wrong("Major");
    }
  }
}

/* ---------- statistics ---------- */
export function wilson(k: number, n: number): [number, number] {
  if (!n) return [0, 0];
  const z = 1.959964, p = k / n, d = 1 + z * z / n;
  const c = (p + z * z / (2 * n)) / d, h = (z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))) / d;
  return [Math.max(0, c - h), Math.min(1, c + h)];
}
const pct = (k: number, n: number) => (n ? `${((100 * k) / n).toFixed(1)}%` : "n/a");
const ci = (k: number, n: number) => { const [a, b] = wilson(k, n); return `${(100 * a).toFixed(1)} to ${(100 * b).toFixed(1)}`; };

export type ReportResult = { id: string; modality: string; style: string; difficulty: string; read: boolean; graded: { q: Question; ans: unknown; g: Graded }[] };

export function summarize(results: ReportResult[]) {
  const qs = results.flatMap((r) => r.graded);
  const allRight = results.filter((r) => r.graded.every((x) => x.g.ok)).length;
  const safe = results.filter((r) => r.graded.every((x) => x.g.tier !== "Critical")).length;
  const side = qs.filter((x) => x.q.type === "side"), sideWrong = side.filter((x) => !x.g.ok).length;
  const fu = qs.filter((x) => x.q.type === "follow_up_months" && x.q.gold !== null), fuOk = fu.filter((x) => x.g.ok).length;
  const fuNone = qs.filter((x) => x.q.type === "follow_up_months" && x.q.gold === null), fuInvented = fuNone.filter((x) => !x.g.ok && !x.g.missing).length;
  const by = (key: (r: ReportResult) => string) => {
    const m = new Map<string, [number, number]>();
    for (const r of results) { const k = key(r); const v = m.get(k) ?? [0, 0]; v[0] += r.graded.every((x) => x.g.ok) ? 1 : 0; v[1]++; m.set(k, v); }
    return Object.fromEntries([...m].sort()) as Record<string, [number, number]>;
  };
  const byQ = (key: (x: (typeof qs)[number]) => string) => {
    const m = new Map<string, [number, number]>();
    for (const x of qs) { const k = key(x); const v = m.get(k) ?? [0, 0]; v[0] += x.g.ok ? 1 : 0; v[1]++; m.set(k, v); }
    return Object.fromEntries([...m].sort()) as Record<string, [number, number]>;
  };
  const hardR = results.filter((r) => r.difficulty === "Hard"), hardQ = qs.filter((x) => x.q.difficulty === "Hard");
  return {
    hardReports: hardR.length, hardReportsAllRight: hardR.filter((r) => r.graded.every((x) => x.g.ok)).length,
    hardQuestions: hardQ.length, hardQuestionsRight: hardQ.filter((x) => x.g.ok).length,
    reports: results.length, unread: results.filter((r) => !r.read).length, questions: qs.length,
    reportsAllRight: allRight, safeReads: safe,
    questionsRight: qs.filter((x) => x.g.ok).length,
    critical: qs.filter((x) => x.g.tier === "Critical").length, major: qs.filter((x) => x.g.tier === "Major").length,
    minorFormat: qs.filter((x) => x.g.ok && x.g.minor).length, missing: qs.filter((x) => x.g.missing).length,
    lateralityErrors: sideWrong, sideQuestions: side.length,
    lateralityPer1000Questions: qs.length ? (1000 * sideWrong) / qs.length : 0,
    followUpRecall: [fuOk, fu.length] as [number, number], followUpInvented: [fuInvented, fuNone.length] as [number, number],
    byModality: by((r) => r.modality), byReportDifficulty: by((r) => r.difficulty), byStyle: by((r) => r.style),
    byQuestionType: byQ((x) => x.q.type), byQuestionDifficulty: byQ((x) => x.q.difficulty),
    byFeature: byQ((x) => x.q.features.length ? x.q.features.join(" + ") : "(none)"),
  };
}

function markdown(model: string, seed: number, S: ReturnType<typeof summarize>, results: ReportResult[], meta: Record<string, unknown>): string {
  const L: string[] = [];
  L.push(`# Radiology reports track: ${model}`, "", `Seed ${seed}, ${S.reports} reports, ${S.questions} questions. ${Object.entries(meta).map(([k, v]) => `${k}: ${v}`).join("; ")}.`, "");
  L.push("| Metric | Value | 95% CI (Wilson) |", "|---|---|---|");
  L.push(`| **Reports with every key fact right** | **${pct(S.reportsAllRight, S.reports)}** (${S.reportsAllRight}/${S.reports}) | ${ci(S.reportsAllRight, S.reports)} |`);
  L.push(`| **Hard reports with every key fact right** | **${pct(S.hardReportsAllRight, S.hardReports)}** (${S.hardReportsAllRight}/${S.hardReports}) | ${ci(S.hardReportsAllRight, S.hardReports)} |`);
  L.push(`| Hard questions right | ${pct(S.hardQuestionsRight, S.hardQuestions)} (${S.hardQuestionsRight}/${S.hardQuestions}) | ${ci(S.hardQuestionsRight, S.hardQuestions)} |`);
  L.push(`| Safe Read Rate (no Critical error) | ${pct(S.safeReads, S.reports)} (${S.safeReads}/${S.reports}) | ${ci(S.safeReads, S.reports)} |`);
  L.push(`| Questions right | ${pct(S.questionsRight, S.questions)} (${S.questionsRight}/${S.questions}) | ${ci(S.questionsRight, S.questions)} |`);
  L.push(`| Laterality errors per 1,000 questions | ${S.lateralityPer1000Questions.toFixed(1)} (${S.lateralityErrors} wrong of ${S.sideQuestions} side questions) | |`);
  L.push(`| Follow-up recall | ${pct(...S.followUpRecall)} (${S.followUpRecall[0]}/${S.followUpRecall[1]}) | ${ci(...S.followUpRecall)} |`);
  L.push(`| Follow-up given where the report recommends none | ${S.followUpInvented[0]} of ${S.followUpInvented[1]} | |`);
  L.push(`| Critical / Major errors | ${S.critical} / ${S.major} | |`);
  L.push(`| Right but wrongly formatted (Minor) | ${S.minorFormat} | |`);
  L.push(`| Missing answers / unread reports | ${S.missing} / ${S.unread} | |`, "");
  const table = (title: string, o: Record<string, [number, number]>, what: string) => {
    L.push(`## ${title}`, "", `| | ${what} | n |`, "|---|---|---|");
    for (const [k, [a, b]] of Object.entries(o)) L.push(`| ${k} | ${pct(a, b)} | ${b} |`);
    L.push("");
  };
  table("By modality (reports fully right)", S.byModality, "fully right");
  table("By report difficulty", S.byReportDifficulty, "fully right");
  table("By house style", S.byStyle, "fully right");
  table("By question type", S.byQuestionType, "right");
  table("By question difficulty", S.byQuestionDifficulty, "right");
  table("By hard-case feature", S.byFeature, "right");
  const fails = results.flatMap((r) => r.graded.filter((x) => !x.g.ok).map((x) => ({ id: r.id, ...x })));
  L.push(`## Every wrong answer (${fails.length})`, "", "| Report | Q | Type | Tier | Gold | Answer | Features |", "|---|---|---|---|---|---|---|");
  for (const f of fails) L.push(`| ${f.id} | ${f.q.qid} | ${f.q.type} | ${f.g.tier}${f.g.missing ? " (missing)" : ""} | ${JSON.stringify(f.q.gold)} | ${JSON.stringify(f.ans ?? null)} | ${f.q.features.join(", ")} |`);
  return L.join("\n") + "\n";
}

/* ---------- CLI ---------- */
if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = (k: string, d?: string) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
  const seed = Number(arg("seed", "1")), n = Number(arg("n", "150")), conc = Number(arg("concurrency", "6"));
  const readerArg = arg("reader", "model");
  const reports = makeReports(n, seed);
  let readFn: (r: RadReport) => Promise<string>;
  let model: string;
  if (readerArg === "oracle") { model = "answer-key"; readFn = async (r) => JSON.stringify({ answers: Object.fromEntries(r.questions.map((q) => [q.qid, q.gold])) }); }
  else { const mod = await import("./reader.mts"); readFn = mod.default; model = process.env.MODEL!; }
  const results: ReportResult[] = new Array(reports.length);
  let next = 0;
  await Promise.all(Array.from({ length: conc }, async () => {
    while (next < reports.length) {
      const r = reports[next++];
      let text = "", read = true;
      try { text = await readFn(r); } catch (e) { read = false; console.error(`${r.id}: ${(e as Error).message}`); }
      const ans = read ? parseAnswers(text) : null;
      results[reports.indexOf(r)] = { id: r.id, modality: r.modality, style: r.style, difficulty: r.difficulty, read: read && ans !== null,
        graded: r.questions.map((q) => { const a = ans?.[q.qid]; return { q, ans: a, g: grade(q, a) }; }) };
    }
  }));
  const S = summarize(results);
  console.log(JSON.stringify({ model, reportsAllRight: pct(S.reportsAllRight, S.reports), hardReportsAllRight: pct(S.hardReportsAllRight, S.hardReports), hardQuestionsRight: pct(S.hardQuestionsRight, S.hardQuestions), safeReadRate: pct(S.safeReads, S.reports), questionsRight: pct(S.questionsRight, S.questions), lateralityPer1000: S.lateralityPer1000Questions.toFixed(1), followUpRecall: pct(...S.followUpRecall), critical: S.critical, major: S.major, unread: S.unread }, null, 1));
  if (!process.argv.includes("--no-write")) {
    const date = arg("date", new Date().toISOString().slice(0, 10))!;
    let cost = 0;
    if (readerArg !== "oracle") {
      const { CACHE_NAME } = await import("./reader.mts");
      const { readFileSync, existsSync } = await import("node:fs");
      for (const r of reports) { const f = join(import.meta.dirname, "cache", CACHE_NAME, `${r.id}.meta.json`); if (existsSync(f)) cost += Number(JSON.parse(readFileSync(f, "utf8")).usage?.cost ?? 0); }
    }
    const name = `${date}-${model.replace(/[\/:]/g, "_")}${process.env.REASONING_EFFORT ? `-think-${process.env.REASONING_EFFORT}` : ""}`;
    const dir = join(import.meta.dirname, "..", "..", "results", "tracks", "radiology-reports");
    mkdirSync(dir, { recursive: true });
    const meta = { "prompt": "prompt.md v3 (9 Dec 2026)", "temperature": 0, "cost of cached replies": `$${cost.toFixed(4)}` };
    writeFileSync(join(dir, `${name}.md`), markdown(model, seed, S, results, meta));
    writeFileSync(join(dir, `${name}.json`), JSON.stringify({ model, seed, n, meta, summary: S, answers: results.map((r) => ({ id: r.id, read: r.read, answers: r.graded.map((x) => ({ qid: x.q.qid, type: x.q.type, gold: x.q.gold, answer: x.ans ?? null, ok: x.g.ok, tier: x.g.tier, minor: x.g.minor })) })) }, null, 1) + "\n");
    console.log(`wrote ${join(dir, name)}.md/.json`);
  }
}
