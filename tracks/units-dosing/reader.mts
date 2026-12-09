/* An AI model as the reader for the units-and-dosing track, through OpenRouter or any OpenAI-compatible endpoint.
   The call pattern is copied from readers/openrouter.mts (not imported, so the two tracks can change independently):

     source ~/.config/openrouter/env; MODEL=qwen/qwen4-35b-a3b BUDGET_USD=0.5 npx tsx tracks/units-dosing/score.mts --items tracks/units-dosing/items/public-seed1.json

   - API_BASE: default https://openrouter.ai/api/v1; a local endpoint needs no key and its cache directory starts "local_".
   - Temperature 0, one retry, MAX_TOKENS (default 8000), TIMEOUT_MS.
   - REASONING_EFFORT: sent as reasoning_effort; replies go to their own cache directory ending in -think-<value>.
   - BUDGET_USD (default 1): spend is summed from OpenRouter's reported cost per call; past it, every further item fails
     fast and is counted as a crash, not scored. MIN_BALANCE_USD (default 5): the run also stops if the account balance
     falls below it (checked every 20 calls).
   - Every reply is kept in tracks/units-dosing/cache/<model>[-think-x]/<item id>-<hash of system prompt + item text>.txt, with a
     .meta.json beside it (the item text, response id, the model and provider that answered, usage, time). A re-run reads the cache instead of paying again; OFFLINE=1
     scores from the cache only.
   The system prompt is the preregistered text in prompt.md. */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Item } from "./generate.mts";

const DIR = import.meta.dirname;
const md = readFileSync(join(DIR, "prompt.md"), "utf8");
const m = md.match(/<!-- PROMPT START -->\n([\s\S]*?)\n<!-- PROMPT END -->/);
if (!m) throw new Error("prompt.md: no PROMPT markers");
export const SYSTEM = m[1];
export const PROMPT_SHA256 = createHash("sha256").update(SYSTEM).digest("hex");

const API_BASE = (process.env.API_BASE ?? "https://openrouter.ai/api/v1").replace(/\/$/, "");
const LOCAL = !API_BASE.startsWith("https://openrouter.ai");
const KEY = process.env.OPENROUTER_API_KEY ?? (LOCAL ? "local" : undefined);
export const MODEL = process.env.MODEL ?? "";
const BUDGET = Number(process.env.BUDGET_USD ?? "1");
const MIN_BALANCE = Number(process.env.MIN_BALANCE_USD ?? "5");
export const EFFORT = process.env.REASONING_EFFORT ?? "";
const TAG = EFFORT ? `-think-${EFFORT}` : "";
export const CACHE_NAME = (LOCAL ? "local_" : "") + MODEL.replace(/[\/:]/g, "_") + TAG;
const CACHE = join(DIR, "cache", CACHE_NAME);

export const spend = { usd: 0, calls: 0, stopped: "" };

async function balanceOk(): Promise<boolean> {
  if (LOCAL) return true;
  try {
    const j = (await (await fetch("https://openrouter.ai/api/v1/credits", { headers: { Authorization: `Bearer ${KEY}` } })).json()) as { data?: { total_credits: number; total_usage: number } };
    if (!j.data) return true;
    return j.data.total_credits - j.data.total_usage >= MIN_BALANCE;
  } catch { return true; }
}

type Meta = { id?: string; model?: string; provider?: string; created?: number; usage?: Record<string, unknown> };
async function call(item: Item): Promise<{ text: string; meta: Meta }> {
  if (spend.stopped) throw new Error(spend.stopped);
  if (spend.usd >= BUDGET) { spend.stopped = "budget reached"; throw new Error(spend.stopped); }
  if (spend.calls % 20 === 0 && !(await balanceOk())) { spend.stopped = `account balance below $${MIN_BALANCE}`; throw new Error(spend.stopped); }
  spend.calls++;
  const res = await fetch(`${API_BASE}/chat/completions`, {
    method: "POST", signal: AbortSignal.timeout(Number(process.env.TIMEOUT_MS ?? (LOCAL ? 900_000 : 240_000))),
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", "X-Title": "lab-reading-bench units-dosing" },
    body: JSON.stringify({ model: MODEL, temperature: 0, ...(EFFORT ? { reasoning_effort: EFFORT } : {}), max_tokens: Number(process.env.MAX_TOKENS ?? 8000), usage: { include: true }, messages: [{ role: "system", content: SYSTEM }, { role: "user", content: item.prompt }] }),
  });
  const j = (await res.json()) as Meta & { choices?: { message?: { content?: string } }[]; usage?: { cost?: number }; error?: { message?: string } };
  spend.usd += j.usage?.cost ?? 0;
  if (!res.ok || j.error) throw new Error(`http ${res.status}: ${j.error?.message ?? ""}`.slice(0, 160));
  return { text: j.choices?.[0]?.message?.content ?? "", meta: { id: j.id, model: j.model, provider: j.provider, created: j.created, usage: j.usage } };
}

/** the cached reply for an item; the name carries a hash of the system prompt and the item text, so a changed prompt or
    item is asked again, never read from an old reply */
export const cacheFile = (item: Item) => join(CACHE, `${item.id}-${createHash("sha256").update(SYSTEM + "\n" + item.prompt).digest("hex").slice(0, 10)}.txt`);

/** reasoning and completion tokens for an item, from its cached .meta.json (null when not recorded) */
export function tokensOf(item: Item): { reasoning: number | null; completion: number | null } {
  const f = cacheFile(item).replace(/\.txt$/, ".meta.json");
  if (!existsSync(f)) return { reasoning: null, completion: null };
  const u = (JSON.parse(readFileSync(f, "utf8")) as { usage?: { completion_tokens?: number; completion_tokens_details?: { reasoning_tokens?: number } } }).usage ?? {};
  return { reasoning: u.completion_tokens_details?.reasoning_tokens ?? null, completion: u.completion_tokens ?? null };
}

/** how reasoning was set for this run */
export const REASONING_SETTING = EFFORT ? `reasoning_effort=${EFFORT}` : "provider default (no reasoning parameter sent)";

export type Reply = { value: number | null; unit: string; raw: string };

/** the last JSON object in the reply that has a "value"; a reply without one is an answer of null */
export function parseReply(text: string): Reply {
  const found = [...text.matchAll(/\{[^{}]*\}/g)].map((x) => x[0]).reverse();
  for (const s of found) {
    try {
      const j = JSON.parse(s) as { value?: unknown; unit?: unknown };
      if (!("value" in j)) continue;
      const v = typeof j.value === "number" ? j.value : typeof j.value === "string" && j.value.trim() !== "" ? Number(j.value) : NaN;
      return { value: Number.isFinite(v) ? v : null, unit: typeof j.unit === "string" ? j.unit : "", raw: text };
    } catch { /* not JSON */ }
  }
  return { value: null, unit: "", raw: text };
}

export default async function read(item: Item): Promise<Reply> {
  if (!MODEL) throw new Error("set MODEL");
  if (!KEY) throw new Error("set OPENROUTER_API_KEY");
  mkdirSync(CACHE, { recursive: true });
  const file = cacheFile(item);
  const EMPTY = "<empty reply>";
  if (existsSync(file)) { const t = readFileSync(file, "utf8"); return parseReply(t === EMPTY ? "" : t); }
  if (process.env.OFFLINE) throw new Error("not in the cache (offline)");
  for (let attempt = 0; ; attempt++) {
    try {
      const got = await call(item);
      writeFileSync(file, got.text || EMPTY);
      writeFileSync(file.replace(/\.txt$/, ".meta.json"), JSON.stringify({ requested: MODEL, prompt_sha256: PROMPT_SHA256, item: item.prompt, ...got.meta, saved: new Date().toISOString() }, null, 1) + "\n");
      return parseReply(got.text);
    } catch (e) { if (attempt >= 1 || spend.stopped) throw e; }
  }
}
