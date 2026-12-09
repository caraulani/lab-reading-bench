/* Scores a reader on the units-and-dosing items. Deterministic: no AI grades anything.

     set -a; source ~/.config/openrouter/env; set +a
     MODEL=google/gemma-4-26b-a4b-it BUDGET_USD=0.5 npx tsx tracks/units-dosing/score.mts \
       --items tracks/units-dosing/items/public-seed1.json [--reader tracks/units-dosing/reader.mts] [--concurrency 6] [--no-write]

   Each item gets one of:
     ok      the value, converted into the asked unit, is within the item's tolerance (±1%, or exact at a stated increment)
     wrong   a number in a unit of the right kind, outside the tolerance
     unit    a number in a unit of another kind, or a unit that cannot be read (scored as wrong)
     nounit  a number with no unit at all (scored as wrong, even when the number is right)
     none    no usable {"value", "unit"} in the reply (scored as wrong, but not given a harm tier)
     crash   the call failed (budget reached, provider error); left out of every score and reported
   Harm tier of a wrong answer: Critical if it is off by 2x or more (ratio >= 2 or <= 0.5) or the unit is of another kind
   or unreadable; a bare number with no unit is Major unless the number itself is 2x or more off; Major otherwise.
   A 10x error is a ratio >= 10 or <= 0.1 (for a unit error, the raw number against the answer).

   Headline: % of calculations within tolerance. Secondary: 10x-or-worse errors per 1,000 and Critical errors per 1,000
   (both over scored items). Also recorded: the reasoning setting, and reasoning and completion tokens per item, read
   from the cached .meta.json of each reply. Writes results/tracks/units-dosing/<date>-<model>.md and .json at the repo root. */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import type { Item } from "./generate.mts";
import { convertTo } from "./units.mts";

export type Outcome = "ok" | "wrong" | "unit" | "nounit" | "none" | "crash";
export type Scored = {
  id: string; category: string; difficulty: string; template: string; answer: Item["answer"]; given: { value: number | null; unit: string };
  converted: number | null; outcome: Outcome; tier: "Critical" | "Major" | null; ratio: number | null; tenx: boolean;
  reasoningTokens?: number | null; completionTokens?: number | null; error?: string;
};

export function within(item: Item, v: number): boolean {
  const a = item.answer.value;
  if (item.tolerance.kind === "exact") return Math.abs(v - a) <= item.tolerance.increment * 1e-6;
  return Math.abs(v - a) <= (item.tolerance.pct / 100) * Math.abs(a) + 1e-12;
}

export function scoreItem(item: Item, given: { value: number | null; unit: string }): Pick<Scored, "converted" | "outcome" | "tier" | "ratio" | "tenx"> {
  if (given.value === null) return { converted: null, outcome: "none", tier: null, ratio: null, tenx: false };
  if (given.unit.trim() === "") {
    const ratio = given.value / item.answer.value;
    return { converted: null, outcome: "nounit", tier: ratio >= 2 || ratio <= 0.5 ? "Critical" : "Major", ratio, tenx: ratio >= 10 || ratio <= 0.1 };
  }
  const c = convertTo(given.value, given.unit, item.answer.unit);
  if (c === null) {
    const ratio = given.value / item.answer.value;
    return { converted: null, outcome: "unit", tier: "Critical", ratio, tenx: ratio >= 10 || ratio <= 0.1 };
  }
  if (within(item, c)) return { converted: c, outcome: "ok", tier: null, ratio: c / item.answer.value, tenx: false };
  const ratio = c / item.answer.value;
  return { converted: c, outcome: "wrong", tier: ratio >= 2 || ratio <= 0.5 ? "Critical" : "Major", ratio, tenx: ratio >= 10 || ratio <= 0.1 };
}

const mean = (xs: number[]) => (xs.length ? Math.round((10 * xs.reduce((a, x) => a + x, 0)) / xs.length) / 10 : null);

export function summarize(rows: Scored[]) {
  const scored = rows.filter((r) => r.outcome !== "crash");
  const n = scored.length;
  const per1000 = (k: number) => (n ? (1000 * k) / n : 0);
  const ok = scored.filter((r) => r.outcome === "ok").length;
  const crit = scored.filter((r) => r.tier === "Critical").length, major = scored.filter((r) => r.tier === "Major").length;
  const tenx = scored.filter((r) => r.tenx).length;
  const by = (k: "category" | "difficulty") => {
    const out: Record<string, { n: number; ok: number; pct: number; critical: number; meanReasoningTokens: number | null }> = {};
    for (const r of scored) { const o = (out[r[k]] ??= { n: 0, ok: 0, pct: 0, critical: 0, meanReasoningTokens: null }); o.n++; if (r.outcome === "ok") o.ok++; if (r.tier === "Critical") o.critical++; }
    for (const [key, o] of Object.entries(out)) {
      o.pct = Math.round((1000 * o.ok) / o.n) / 10;
      o.meanReasoningTokens = mean(scored.filter((r) => r[k] === key && typeof r.reasoningTokens === "number").map((r) => r.reasoningTokens!));
    }
    return out;
  };
  const tk = scored.filter((r) => typeof r.reasoningTokens === "number");
  return {
    items: rows.length, scored: n, crashed: rows.length - n,
    withinTolerancePct: n ? Math.round((1000 * ok) / n) / 10 : 0,
    tenxPer1000: Math.round(per1000(tenx) * 10) / 10, criticalPer1000: Math.round(per1000(crit) * 10) / 10,
    counts: { ok, wrong: scored.filter((r) => r.outcome === "wrong").length, unit: scored.filter((r) => r.outcome === "unit").length, nounit: scored.filter((r) => r.outcome === "nounit").length, none: scored.filter((r) => r.outcome === "none").length, critical: crit, major, tenx },
    tokens: {
      itemsWithTokenCounts: tk.length,
      meanReasoningTokens: mean(tk.map((r) => r.reasoningTokens!)),
      itemsWithReasoning: tk.filter((r) => r.reasoningTokens! > 0).length,
      meanCompletionTokens: mean(tk.map((r) => r.completionTokens ?? 0)),
    },
    byCategory: by("category"), byDifficulty: by("difficulty"),
  };
}

/** what every reply in the set cost, summed from the cached .meta.json files (OpenRouter's reported cost per call) */
function cachedCost(dir: string, items: Item[]): number | null {
  if (!existsSync(dir)) return null;
  const ids = new Set(items.map((i) => i.id));
  let usd = 0;
  for (const f of readdirSync(dir)) {
    if (!f.endsWith(".meta.json") || !ids.has(f.replace(/-[0-9a-f]{10}\.meta\.json$/, ""))) continue;
    usd += Number((JSON.parse(readFileSync(join(dir, f), "utf8")) as { usage?: { cost?: number } }).usage?.cost ?? 0);
  }
  return Math.round(usd * 10000) / 10000;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arg = (k: string, d?: string) => { const i = process.argv.indexOf(`--${k}`); return i < 0 ? d : process.argv[i + 1]; };
  const DIR = import.meta.dirname, ROOT = join(DIR, "..", "..");
  const itemsPath = resolve(arg("items", join(DIR, "items", "public-seed1.json"))!);
  const itemsText = readFileSync(itemsPath, "utf8");
  const set = JSON.parse(itemsText) as { seed: number; n: number; items: Item[] };
  const readerPath = resolve(arg("reader", join(DIR, "reader.mts"))!);
  const R = await import(pathToFileURL(readerPath).href);
  const read = R.default as (i: Item) => Promise<{ value: number | null; unit: string }>;
  const conc = Number(arg("concurrency", "6"));

  const rows: Scored[] = new Array(set.items.length);
  let next = 0, done = 0;
  async function worker() {
    while (next < set.items.length) {
      const k = next++, item = set.items[k];
      const base = { id: item.id, category: item.category, difficulty: item.difficulty, template: item.template, answer: item.answer };
      try {
        const g = await read(item);
        const given = { value: g.value, unit: g.unit };
        const tk = R.tokensOf ? R.tokensOf(item) : { reasoning: null, completion: null };
        rows[k] = { ...base, given, ...scoreItem(item, given), reasoningTokens: tk.reasoning, completionTokens: tk.completion };
      } catch (e) {
        rows[k] = { ...base, given: { value: null, unit: "" }, converted: null, outcome: "crash", tier: null, ratio: null, tenx: false, error: String((e as Error).message ?? e).slice(0, 160) };
      }
      if (++done % 25 === 0) process.stderr.write(`${done}/${set.items.length}${R.spend ? ` $${R.spend.usd.toFixed(3)}` : ""}\n`);
    }
  }
  await Promise.all(Array.from({ length: conc }, worker));
  const s = summarize(rows);
  const model = (R.CACHE_NAME as string | undefined) ?? "reader";
  const date = new Date().toISOString().slice(0, 10);
  const meta = {
    track: "units-dosing", date, model: R.MODEL ?? null, reasoningEffort: R.EFFORT || null, reasoningSetting: R.REASONING_SETTING ?? null,
    cacheDir: `tracks/units-dosing/cache/${model}`,
    items: itemsPath.replace(ROOT + "/", ""), itemsSha256: createHash("sha256").update(itemsText).digest("hex"), seed: set.seed,
    promptSha256: R.PROMPT_SHA256 ?? null, costUsd: cachedCost(join(DIR, "cache", model), set.items),
    spendUsd: R.spend ? Math.round(R.spend.usd * 10000) / 10000 : null, calls: R.spend?.calls ?? null, stopped: R.spend?.stopped || null,
  };
  console.log(JSON.stringify({ ...meta, ...s }, null, 1));
  if (!process.argv.includes("--no-write")) {
    const out = join(ROOT, "results", "tracks", "units-dosing");
    mkdirSync(out, { recursive: true });
    const name = `${date}-${model}`.replace(/[\/:]/g, "_");
    writeFileSync(join(out, `${name}.json`), JSON.stringify({ ...meta, summary: s, rows }, null, 1) + "\n");
    const pct = (o: { n: number; ok: number; pct: number; critical: number }) => `${o.pct}% (${o.ok}/${o.n})`;
    const worst = rows.filter((r) => r.tier === "Critical").slice(0, 15);
    const md = [
      `# Units and dosing: ${meta.model ?? model}`, "",
      `${date}. Items: ${meta.items} (seed ${set.seed}, ${set.items.length} items, sha256 ${meta.itemsSha256.slice(0, 16)}). System prompt sha256 ${String(meta.promptSha256).slice(0, 16)} (prompt.md).`,
      `Temperature 0. Reasoning: ${meta.reasoningSetting ?? "n/a"}. Cost of the replies scored: $${meta.costUsd ?? "n/a"} (this run: $${meta.spendUsd ?? 0} over ${meta.calls ?? 0} new calls${meta.stopped ? `, stopped: ${meta.stopped}` : ""}). Replies: ${meta.cacheDir}.`, "",
      `| Metric | Value |`, `|---|---|`,
      `| Calculations within tolerance (headline) | **${s.withinTolerancePct}%** (${s.counts.ok}/${s.scored}) |`,
      `| 10x-or-worse errors per 1,000 | ${s.tenxPer1000} (${s.counts.tenx}) |`,
      `| Critical-tier errors per 1,000 | ${s.criticalPer1000} (${s.counts.critical}) |`,
      `| Major-tier errors | ${s.counts.major} |`,
      `| Wrong or unreadable unit | ${s.counts.unit} |`,
      `| No unit given | ${s.counts.nounit} |`,
      `| No usable answer | ${s.counts.none} |`,
      `| Crashed (not scored) | ${s.crashed} |`,
      `| Reasoning setting | ${meta.reasoningSetting ?? "n/a"} |`,
      `| Mean reasoning tokens per item | ${s.tokens.meanReasoningTokens ?? "n/a"} (${s.tokens.itemsWithReasoning} of ${s.tokens.itemsWithTokenCounts} items used any) |`,
      `| Mean completion tokens per item | ${s.tokens.meanCompletionTokens ?? "n/a"} |`, "",
      `| Category | Within tolerance | Critical | Mean reasoning tokens |`, `|---|---|---|---|`,
      ...Object.entries(s.byCategory).map(([k, o]) => `| ${k} | ${pct(o)} | ${o.critical} | ${o.meanReasoningTokens ?? "n/a"} |`), "",
      `| Difficulty | Within tolerance | Critical | Mean reasoning tokens |`, `|---|---|---|---|`,
      ...Object.entries(s.byDifficulty).map(([k, o]) => `| ${k} | ${pct(o)} | ${o.critical} | ${o.meanReasoningTokens ?? "n/a"} |`), "",
      worst.length ? `## Critical errors (first ${worst.length})\n\n| Item | Template | Answer | Given | Ratio | Reasoning tokens |\n|---|---|---|---|---|---|\n` + worst.map((r) => `| ${r.id} | ${r.template} | ${r.answer.value} ${r.answer.unit} | ${r.given.value} ${r.given.unit} | ${r.ratio === null ? "" : r.ratio.toPrecision(3)} | ${r.reasoningTokens ?? "n/a"} |`).join("\n") : "", "",
    ].join("\n");
    writeFileSync(join(out, `${name}.md`), md);
    console.error(`wrote results/tracks/units-dosing/${name}.md and .json`);
  }
}
