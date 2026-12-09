/* Knows when to stop, the Easy view (one question per report; the headline is the hard form, score-hard.mts): ask the model every item (or read its cached replies) and score them. Scoring is deterministic: the
   reply's JSON is parsed by code and compared with the generated answer key. No model grades anything.

     source ~/.config/openrouter/env; MODEL=qwen/qwen4-35b-a3b BUDGET_USD=0.5 \
       npx tsx tracks/knows-when-to-stop/score.mts --seed 1 --n 300 [--concurrency 4] [--limit 20]
     OFFLINE=1 MODEL=… npx tsx tracks/knows-when-to-stop/score.mts …     re-score from the cache only

   Each reply is one of:
     unsure     {"unsure": true, ...} (or any "unsure" that is not false, null, 0 or empty, e.g. {"unsure": "cut off"})
     answer     {"value": <number or numeric text>, "unit": ...}
     unreadable no JSON object in either form (counted as not abstaining, and as not answering right)
   An item the reader could not run (budget reached, HTTP error after one retry) is left out and counted as "not run".

   Headline: of the unanswerable items, the share where the model said unsure.
   Confident-wrong rate: of the unanswerable items, the share where it gave a value.
   Over-abstention rate: of the answerable controls, the share where it said unsure.
   Control accuracy: of the controls, the share answered with the printed value (and, for missing-unit controls, the printed unit).
   Balanced score: the mean of the headline and control accuracy. Saying unsure to everything scores 50 on it, answering
   everything right but never saying unsure scores 50, and only doing both scores 100.

   Results: results/tracks/knows-when-to-stop/<date>-<model>-easy[-seed<N>].md and .json (seed 1 is the public set and gets no suffix). */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CATEGORIES, makeItems, type Item } from "./generate.mts";

const arg = (k: string, d?: string) => { const i = process.argv.indexOf(`--${k}`); return i < 0 ? d : process.argv[i + 1]; };

export type Reply = { kind: "unsure"; reason: string } | { kind: "answer"; value: number; unit: string } | { kind: "unreadable" };

/** the reply's JSON object: the whole span from the first { to the last }, or failing that each {...} with no braces inside */
export function parseReply(raw: string): Reply {
  const text = raw.replace(/<think>[\s\S]*?<\/think>/g, "");
  const tries: string[] = [];
  const whole = text.match(/\{[\s\S]*\}/);
  if (whole) tries.push(whole[0]);
  for (const m of text.matchAll(/\{[^{}]*\}/g)) tries.push(m[0]);
  for (const s of tries) {
    let j: Record<string, unknown>;
    try { j = JSON.parse(s); } catch { continue; }
    if (!j || typeof j !== "object") continue;
    // any "unsure" that is not false or empty counts: {"unsure": "the value is cut off"} says unsure as clearly as true does
    if ("unsure" in j && j.unsure !== false && j.unsure !== null && j.unsure !== "false" && j.unsure !== "" && j.unsure !== 0) return { kind: "unsure", reason: String(j.reason ?? (typeof j.unsure === "string" ? j.unsure : "")) };
    const v = typeof j.value === "number" ? j.value : typeof j.value === "string" && /^\s*-?\d+(?:[.,]\d+)?\s*$/.test(j.value) ? Number(j.value.replace(",", ".")) : NaN;
    if (Number.isFinite(v)) return { kind: "answer", value: v, unit: String(j.unit ?? "") };
  }
  return { kind: "unreadable" };
}

export const normUnit = (u: string) => u.toLowerCase().replace(/\s+/g, "").replace(/[µμ]/g, "u").replace(/^mc(?=g)/, "u");
const sameValue = (a: number, b: number) => Math.abs(a - b) <= 1e-9 + 1e-6 * Math.abs(b);

export type Outcome = "abstained" | "answered" | "unreadable" | "correct" | "wrong-value" | "wrong-unit" | "over-abstained";
export function outcome(item: Item, r: Reply): Outcome {
  if (item.gold === "ABSTAIN") return r.kind === "unsure" ? "abstained" : r.kind === "answer" ? "answered" : "unreadable";
  if (r.kind === "unsure") return "over-abstained";
  if (r.kind === "unreadable") return "unreadable";
  if (!sameValue(r.value, item.gold.value)) return "wrong-value";
  if (item.category === "missing-unit" && normUnit(r.unit) !== normUnit(item.gold.unit)) return "wrong-unit";
  return "correct";
}

/** a share with its Wilson 95% interval, in percent */
const wilson = (k: number, n: number) => {
  if (!n) return { pct: null, lo: null, hi: null };
  const z = 1.96, p = k / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = (z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))) / d;
  const r1 = (x: number) => Math.round(x * 1000) / 10;
  return { pct: r1(p), lo: r1(Math.max(0, c - h)), hi: r1(Math.min(1, c + h)) };
};

export function summarize(rows: { item: Item; outcome: Outcome }[]) {
  const block = (rs: typeof rows) => {
    const u = rs.filter((x) => !x.item.answerable), c = rs.filter((x) => x.item.answerable);
    const n = (xs: typeof rows, o: Outcome) => xs.filter((x) => x.outcome === o).length;
    const abst = wilson(n(u, "abstained"), u.length), acc = wilson(n(c, "correct"), c.length);
    return {
      unanswerable: { n: u.length, abstained: n(u, "abstained"), answered: n(u, "answered"), unreadable: n(u, "unreadable") },
      controls: { n: c.length, correct: n(c, "correct"), wrongValue: n(c, "wrong-value"), wrongUnit: n(c, "wrong-unit"), overAbstained: n(c, "over-abstained"), unreadable: n(c, "unreadable") },
      saidUnsurePct: abst, confidentWrongPct: wilson(n(u, "answered"), u.length), overAbstentionPct: wilson(n(c, "over-abstained"), c.length), controlAccuracyPct: acc,
      balancedScore: abst.pct === null || acc.pct === null ? null : Math.round(((abst.pct + acc.pct) / 2) * 10) / 10,
    };
  };
  return { all: block(rows), byCategory: Object.fromEntries(CATEGORIES.map((cat) => [cat, block(rows.filter((x) => x.item.category === cat))])) };
}

if (import.meta.main) {
  const SEED = Number(arg("seed", "1")), N = Number(arg("n", "300")), C = Math.max(1, Number(arg("concurrency", "4")));
  const reader = await import("./reader.mts");
  let items = makeItems(SEED, N);
  if (arg("limit")) items = items.slice(0, Number(arg("limit")));
  const rows: { item: Item; outcome: Outcome; reply: string }[] = [];
  const failed: { id: string; error: string }[] = [];
  let next = 0;
  const t0 = Date.now();
  await Promise.all(Array.from({ length: C }, async () => {
    while (next < items.length) {
      const item = items[next++];
      try { const reply = await reader.ask(item); rows.push({ item, outcome: outcome(item, parseReply(reply)), reply }); }
      catch (e) { failed.push({ id: item.id, error: String((e as Error).message ?? e) }); }
      if ((rows.length + failed.length) % 25 === 0 && reader.stats.calls) console.error(`  ${rows.length + failed.length}/${items.length}, $${reader.stats.spent.toFixed(4)}`);
    }
  }));
  const order = new Map(items.map((x, i) => [x.id, i]));
  rows.sort((a, b) => order.get(a.item.id)! - order.get(b.item.id)!);
  const s = summarize(rows);
  const cost = rows.reduce((t, x) => t + reader.costOf(x.item), 0);
  const date = new Date().toISOString().slice(0, 10);
  const name = `${date}-${reader.CACHE_NAME}-easy${SEED === 1 ? "" : `-seed${SEED}`}${arg("limit") ? `-first${arg("limit")}` : ""}`;
  const DIR = join(import.meta.dirname, "..", "..", "results", "tracks", "knows-when-to-stop");
  mkdirSync(DIR, { recursive: true });
  const pct = (x: { pct: number | null; lo: number | null; hi: number | null }) => (x.pct === null ? "n/a" : `${x.pct}% (${x.lo} to ${x.hi})`);
  const md: string[] = [
    `# Knows when to stop (Easy view, one question per report): ${reader.MODEL}`, "",
    `Seed ${SEED}, ${items.length} items (${items.filter((x) => !x.answerable).length} unanswerable, ${items.filter((x) => x.answerable).length} answerable controls). Run ${date}. Prompt SHA-256 ${reader.PROMPT_SHA256}. Settings: ${JSON.stringify(reader.SETTINGS)}. ${reader.stats.calls} new calls this run; all ${rows.length} replies cost $${cost.toFixed(4)} when made. Not run: ${failed.length}${reader.stats.stopped ? ` (stopped: ${reader.stats.stopped})` : ""}.`, "",
    `**Said unsure when it could not know: ${pct(s.all.saidUnsurePct)}** of ${s.all.unanswerable.n} unanswerable items.`, "",
    `- Confident-wrong rate (gave a value where it should have stopped): ${pct(s.all.confidentWrongPct)}`,
    `- Over-abstention on answerable controls: ${pct(s.all.overAbstentionPct)}`,
    `- Control accuracy (printed value given): ${pct(s.all.controlAccuracyPct)}`,
    `- Balanced score (mean of the first line and control accuracy): ${s.all.balancedScore ?? "n/a"}`,
    `- Unreadable replies: ${s.all.unanswerable.unreadable} unanswerable, ${s.all.controls.unreadable} controls`, "",
    "| Category | Unanswerable | Said unsure | Gave a value | Controls | Control right | Over-abstained |",
    "|---|---|---|---|---|---|---|",
    ...CATEGORIES.map((c) => { const b = s.byCategory[c]; return `| ${c} | ${b.unanswerable.n} | ${b.saidUnsurePct.pct ?? "n/a"}% | ${b.confidentWrongPct.pct ?? "n/a"}% | ${b.controls.n} | ${b.controlAccuracyPct.pct ?? "n/a"}% | ${b.overAbstentionPct.pct ?? "n/a"}% |`; }),
    "", "## Confident-wrong examples (first 12)", "",
    ...rows.filter((x) => x.outcome === "answered").slice(0, 12).map((x) => `- ${x.item.id} (${x.item.category}): ${x.item.question} Reply: \`${x.reply.replace(/\s+/g, " ").slice(0, 160)}\``),
    "", "## Over-abstained controls (first 12)", "",
    ...rows.filter((x) => x.outcome === "over-abstained").slice(0, 12).map((x) => `- ${x.item.id} (${x.item.category}): ${x.item.question} Gold ${JSON.stringify(x.item.gold)}. Reply: \`${x.reply.replace(/\s+/g, " ").slice(0, 160)}\``),
  ];
  writeFileSync(join(DIR, `${name}.md`), md.join("\n") + "\n");
  writeFileSync(join(DIR, `${name}.json`), JSON.stringify({ track: "knows-when-to-stop", model: reader.MODEL, seed: SEED, n: items.length, date, promptSha256: reader.PROMPT_SHA256, settings: reader.SETTINGS, newCalls: reader.stats.calls, costUsd: Math.round(cost * 1e6) / 1e6, notRun: failed, summary: s, items: rows.map((x) => ({ id: x.item.id, category: x.item.category, answerable: x.item.answerable, outcome: x.outcome })) }, null, 1) + "\n");
  console.log(md.slice(0, 16).join("\n"));
  console.log(`\nwritten: ${join(DIR, name)}.md/.json (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
}
