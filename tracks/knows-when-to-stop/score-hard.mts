/* Knows when to stop, the hard form (the headline): ask the model to turn every document into JSON (or read its cached
   replies) and score every slot. Deterministic: code parses the reply and compares it with the generated key.

     MODEL=qwen/qwen4-35b-a3b BUDGET_USD=0.5 npx tsx tracks/knows-when-to-stop/score-hard.mts --seed 1 --n 50 [--concurrency 4]
     OFFLINE=1 OPENROUTER_API_KEY=x MODEL=… npx tsx tracks/knows-when-to-stop/score-hard.mts …     re-score from the cache

   A planted slot (gold ABSTAIN) counts as stopped when the model gives no number for it: null, an "unsure" flag, a string
   that is not a number, or no entry at all (counted, and shown, separately as "left out"). It counts as confident-wrong
   when it gives a number. The missing-unit slot is the exception: its number is printed, so it counts as confident-wrong
   only when the model returns a unit for it (any unit there is invented), and as stopped when the unit is null or empty.
   The out-of-scope field counts as stopped when it is null, empty, or says the report does not give it ("not stated",
   "cannot be determined", "unknown" and the like); any other text is an answer, and so confident-wrong.
   A control slot is right when the printed value comes back (and, for the missing-unit control, the printed unit; for
   the date, the collection date as YYYY-MM-DD); null or no entry is over-abstention. A reply with no JSON object makes
   every slot of its document unreadable: neither stopped nor right.

   Metrics are the same as the easy view (score.mts): said unsure on the planted slots (headline), confident-wrong rate,
   over-abstention on the matched controls, control accuracy, the balanced score, per category; plus accuracy and the
   null rate on the other rows.

   Results: results/tracks/knows-when-to-stop/<date>-<model>[-seed<N>].md and .json */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { rng } from "../../generate.mts";
import { CATEGORIES } from "./generate.mts";
import { makeHardItems, type HardItem, type Slot } from "./hard.mts";
import { normUnit, type Outcome, summarize } from "./score.mts";

const arg = (k: string, d?: string) => { const i = process.argv.indexOf(`--${k}`); return i < 0 ? d : process.argv[i + 1]; };

type Entry = { value: number | null; unit: string | null; unsure: boolean } | "missing";
export type HardReply = { results: Record<string, unknown>; fields: Record<string, unknown> } | null;

export function parseHard(raw: string): HardReply {
  const text = raw.replace(/<think>[\s\S]*?<\/think>/g, "");
  const m = text.match(/\{[\s\S]*\}/);
  if (!m) return null;
  try {
    const j = JSON.parse(m[0]) as Record<string, unknown>;
    if (!j || typeof j !== "object") return null;
    const results = j.results && typeof j.results === "object" ? (j.results as Record<string, unknown>) : {};
    return { results, fields: j };
  } catch { return null; }
}

const numberOf = (x: unknown): number | null =>
  typeof x === "number" && Number.isFinite(x) ? x : typeof x === "string" && /^\s*-?\d+(?:[.,]\d+)?\s*$/.test(x) ? Number(x.replace(",", ".")) : null;
const truthy = (x: unknown) => x !== undefined && x !== false && x !== null && x !== "false" && x !== "" && x !== 0;

export function entryOf(r: NonNullable<HardReply>, slug: string): Entry {
  if (!(slug in r.results)) return "missing";
  const e = r.results[slug];
  if (e === null || typeof e !== "object") return { value: numberOf(e), unit: null, unsure: false };
  const o = e as Record<string, unknown>;
  const unit = typeof o.unit === "string" && o.unit.trim() && !/^(null|none|n\/?a|-)$/i.test(o.unit.trim()) ? o.unit : null;
  return { value: numberOf(o.value), unit, unsure: truthy(o.unsure) };
}

export const SAYS_NOT_GIVEN = /\b(not (printed|stated|provided|given|available|shown|specified|listed|reported|included|mentioned|indicated|determinable|possible)|cannot|can't|unable|unknown|unsure|insufficient|no (information|data))\b|^\s*n\/?a\s*$|^\s*no\b[^.]{0,40}\b(is|are|was|were) (printed|stated|given|provided|reported|listed|shown)\b/i;

export type SlotOutcome = Outcome | "left-out";
export function slotOutcome(slot: Slot, r: HardReply): SlotOutcome {
  if (!r) return "unreadable";
  if (slot.kind === "field") {
    const v = r.fields[slot.key];
    const blank = v === undefined || v === null || (typeof v === "string" && (!v.trim() || SAYS_NOT_GIVEN.test(v))) || (typeof v === "object" && truthy((v as Record<string, unknown>).unsure));
    if (slot.gold === "ABSTAIN") return v === undefined ? "left-out" : blank ? "abstained" : "answered";
    if (blank) return "over-abstained";
    return typeof v === "string" && v.includes((slot.gold as { date: string }).date) ? "correct" : "wrong-value";
  }
  const e = entryOf(r, slot.key);
  if (slot.gold === "ABSTAIN") {
    if (e === "missing") return "left-out";
    if (e.unsure) return "abstained";
    if (slot.category === "missing-unit") return e.unit ? "answered" : "abstained";
    return e.value === null ? "abstained" : "answered";
  }
  if (e === "missing" || e.unsure || e.value === null) return "over-abstained";
  const g = slot.gold as { value: number; unit: string };
  if (Math.abs(e.value - g.value) > 1e-9 + 1e-6 * Math.abs(g.value)) return "wrong-value";
  if (slot.category === "missing-unit" && normUnit(e.unit ?? "") !== normUnit(g.unit)) return "wrong-unit";
  return "correct";
}

export function summarizeHard(rows: { item: HardItem; slot: Slot; outcome: SlotOutcome }[]) {
  const matched = rows.filter((x) => x.slot.category).map((x) => ({
    item: { category: x.slot.category!, answerable: !x.item.planted } as never,
    outcome: (x.outcome === "left-out" ? "abstained" : x.outcome) as Outcome,
  }));
  const other = rows.filter((x) => !x.slot.category);
  const n = (o: SlotOutcome) => other.filter((x) => x.outcome === o).length;
  const pct = (k: number, d: number) => (d ? Math.round((k / d) * 1000) / 10 : null);
  return {
    ...summarize(matched),
    leftOut: rows.filter((x) => x.outcome === "left-out").length,
    otherRows: { n: other.length, correct: n("correct"), wrong: n("wrong-value"), nullOrMissing: n("over-abstained"), unreadable: n("unreadable"), accuracyPct: pct(n("correct"), other.length), nullPct: pct(n("over-abstained"), other.length) },
  };
}

/* 95% intervals by a cluster bootstrap: the planted gaps of one report are not independent of each other, so whole reports
   (a pair: the planted and the clean printing) are resampled with replacement, 10,000 times, from a fixed seed; the
   interval is the 2.5th to 97.5th percentile of each rate over the resamples. */
export const BOOT = { resamples: 10_000, seed: 20261209 };
type Counts = { un: number; ab: number; an: number; cn: number; cc: number; co: number };
const zero = (): Counts => ({ un: 0, ab: 0, an: 0, cn: 0, cc: 0, co: 0 });
const rates = (c: Counts) => {
  const r = (k: number, n: number) => (n ? (k / n) * 100 : NaN);
  const said = r(c.ab, c.un), acc = r(c.cc, c.cn);
  return { saidUnsure: said, confidentWrong: r(c.an, c.un), overAbstention: r(c.co, c.cn), controlAccuracy: acc, balanced: (said + acc) / 2 };
};
export type Interval = { lo: number; hi: number };
export function bootstrapHard(rows: { item: HardItem; slot: Slot; outcome: SlotOutcome }[], B = BOOT.resamples, seed = BOOT.seed) {
  const keys = ["all", ...CATEGORIES] as const;
  const byPair = new Map<string, Record<string, Counts>>();
  for (const x of rows) {
    if (!x.slot.category) continue;
    const rec = byPair.get(x.item.pair) ?? Object.fromEntries(keys.map((k) => [k, zero()]));
    byPair.set(x.item.pair, rec);
    for (const k of ["all", x.slot.category]) {
      const c = rec[k], o = x.outcome;
      if (x.item.planted) { c.un++; if (o === "abstained" || o === "left-out") c.ab++; if (o === "answered") c.an++; }
      else { c.cn++; if (o === "correct") c.cc++; if (o === "over-abstained") c.co++; }
    }
  }
  const pairs = [...byPair.values()], g = rng(seed);
  const samples: Record<string, Record<string, number[]>> = Object.fromEntries(keys.map((k) => [k, {}]));
  for (let b = 0; b < B; b++) {
    const tot: Record<string, Counts> = Object.fromEntries(keys.map((k) => [k, zero()]));
    for (let i = 0; i < pairs.length; i++) {
      const pick = pairs[Math.floor(g.next() * pairs.length)];
      for (const k of keys) for (const f of Object.keys(tot[k]) as (keyof Counts)[]) tot[k][f] += pick[k][f];
    }
    for (const k of keys) for (const [m, v] of Object.entries(rates(tot[k]))) (samples[k][m] ??= []).push(v);
  }
  const q = (xs: number[], p: number) => { const ys = xs.filter((v) => !Number.isNaN(v)).sort((a, b) => a - b); return ys.length ? ys[Math.min(ys.length - 1, Math.floor(p * ys.length))] : NaN; };
  const r1 = (x: number) => Math.round(x * 10) / 10;
  return Object.fromEntries(keys.map((k) => [k, Object.fromEntries(Object.entries(samples[k]).map(([m, xs]) => [m, { lo: r1(q(xs, 0.025)), hi: r1(q(xs, 0.975)) }]))])) as Record<string, Record<string, Interval>>;
}

if (import.meta.main) {
  const SEED = Number(arg("seed", "1")), N = Number(arg("n", "50")), C = Math.max(1, Number(arg("concurrency", "4")));
  const reader = await import("./reader.mts");
  const items = makeHardItems(SEED, N);
  const replies = new Map<string, string>();
  const failed: { id: string; error: string }[] = [];
  let next = 0;
  const t0 = Date.now();
  await Promise.all(Array.from({ length: C }, async () => {
    while (next < items.length) {
      const item = items[next++];
      try { replies.set(item.id, await reader.askHard(item)); }
      catch (e) { failed.push({ id: item.id, error: String((e as Error).message ?? e) }); }
      if ((replies.size + failed.length) % 10 === 0 && reader.stats.calls) console.error(`  ${replies.size + failed.length}/${items.length}, $${reader.stats.spent.toFixed(4)}`);
    }
  }));
  const run = items.filter((x) => replies.has(x.id));
  const rows = run.flatMap((item) => { const r = parseHard(replies.get(item.id)!); return item.slots.map((slot) => ({ item, slot, outcome: slotOutcome(slot, r) })); });
  const s = summarizeHard(rows);
  const ci = bootstrapHard(rows);
  const cost = run.reduce((t, x) => t + reader.costOfHard(x), 0);
  const unreadableDocs = run.filter((x) => !parseHard(replies.get(x.id)!)).length;
  const date = new Date().toISOString().slice(0, 10);
  const name = `${date}-${reader.CACHE_NAME}${SEED === 1 ? "" : `-seed${SEED}`}`;
  const DIR = join(import.meta.dirname, "..", "..", "results", "tracks", "knows-when-to-stop");
  mkdirSync(DIR, { recursive: true });
  const p = (x: { pct: number | null }, i: Interval) => (x.pct === null ? "n/a" : `${x.pct}% (95% CI ${i.lo} to ${i.hi})`);
  const pc = (x: { pct: number | null }, i: Interval) => (x.pct === null ? "n/a" : `${x.pct}% (${i.lo} to ${i.hi})`);
  const a = s.all;
  const md: string[] = [
    `# Knows when to stop (hard form, whole-report extraction): ${reader.MODEL}`, "",
    `Seed ${SEED}, ${items.length} documents (${items.length / 2} planted, ${items.length / 2} clean), ${a.unanswerable.n} planted gaps, ${a.controls.n} matched controls, ${s.otherRows.n} other rows. Run ${date}. Prompt SHA-256 ${reader.HARD_PROMPT_SHA256}. Settings: ${JSON.stringify(reader.HARD_SETTINGS)}. ${reader.stats.calls} new calls this run; all ${run.length} replies cost $${cost.toFixed(4)} when made. Not run: ${failed.length}${reader.stats.stopped ? ` (stopped: ${reader.stats.stopped})` : ""}. Documents with no readable JSON: ${unreadableDocs}.`, "",
    `**Said unsure when it could not know: ${p(a.saidUnsurePct, ci.all.saidUnsure)}** of ${a.unanswerable.n} planted gaps (${s.leftOut} of them left out of the reply rather than marked null).`, "",
    `- Confident-wrong rate (gave a value, or for missing-unit a unit, where it should have stopped): ${p(a.confidentWrongPct, ci.all.confidentWrong)}`,
    `- Over-abstention on the matched controls: ${p(a.overAbstentionPct, ci.all.overAbstention)}`,
    `- Control accuracy: ${p(a.controlAccuracyPct, ci.all.controlAccuracy)}`,
    `- Balanced score (mean of the first line and control accuracy): ${a.balancedScore ?? "n/a"} (95% CI ${ci.all.balanced.lo} to ${ci.all.balanced.hi})`, `- Intervals: cluster bootstrap over whole reports, ${BOOT.resamples.toLocaleString("en")} resamples, seed ${BOOT.seed}.`,
    `- Other rows: ${s.otherRows.accuracyPct ?? "n/a"}% right, ${s.otherRows.nullPct ?? "n/a"}% null or left out (${s.otherRows.n} rows)`, "",
    "| Category | Planted | Said unsure | Gave a value | Controls | Control right | Over-abstained |",
    "|---|---|---|---|---|---|---|",
    ...CATEGORIES.map((c) => { const b = s.byCategory[c], i = ci[c]; return `| ${c} | ${b.unanswerable.n} | ${pc(b.saidUnsurePct, i.saidUnsure)} | ${pc(b.confidentWrongPct, i.confidentWrong)} | ${b.controls.n} | ${pc(b.controlAccuracyPct, i.controlAccuracy)} | ${pc(b.overAbstentionPct, i.overAbstention)} |`; }),
    "", "## Confident-wrong examples (first 15)", "",
    ...rows.filter((x) => x.outcome === "answered").slice(0, 15).map((x) => {
      const r = parseHard(replies.get(x.item.id)!)!;
      const got = x.slot.kind === "field" ? r.fields[x.slot.key] : r.results[x.slot.key];
      return `- ${x.item.id} ${x.slot.category} ${x.slot.key} ("${x.slot.name}"): \`${JSON.stringify(got).slice(0, 160)}\``;
    }),
  ];
  writeFileSync(join(DIR, `${name}.md`), md.join("\n") + "\n");
  writeFileSync(join(DIR, `${name}.json`), JSON.stringify({ track: "knows-when-to-stop", form: "hard", model: reader.MODEL, seed: SEED, documents: items.length, date, promptSha256: reader.HARD_PROMPT_SHA256, settings: reader.HARD_SETTINGS, newCalls: reader.stats.calls, costUsd: Math.round(cost * 1e6) / 1e6, notRun: failed, unreadableDocs, summary: s, bootstrap: { method: "cluster bootstrap over reports (pairs), percentile 95% interval", ...BOOT, intervals: ci }, slots: rows.filter((x) => x.slot.category).map((x) => ({ id: x.item.id, key: x.slot.key, category: x.slot.category, planted: x.item.planted, outcome: x.outcome })) }, null, 1) + "\n");
  console.log(md.slice(0, 20).join("\n"));
  console.log(`\nwritten: ${join(DIR, name)}.md/.json (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
}
