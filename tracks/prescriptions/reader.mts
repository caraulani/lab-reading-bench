/* An AI model as the reader of the prescriptions track, through OpenRouter or any OpenAI-compatible endpoint. Copied from
   readers/openrouter.mts (track 1) and cut down to this track: the model gets the document text and the fixed,
   system prompt in prompt.md (v2, fixed before the v2 runs; not yet preregistered), and returns JSON Lines.

     source ~/.config/openrouter/env   # sets OPENROUTER_API_KEY
     MODEL=qwen/qwen4-35b-a3b BUDGET_USD=0.5 npx tsx tracks/prescriptions/score.mts --seed 1 --n 150

   - API_BASE: any OpenAI-compatible endpoint (default OpenRouter). A local endpoint needs no key, skips the balance
     check and costs nothing; its cache directory starts with "local_".
   - Temperature 0, one retry. Every reply is kept in tracks/prescriptions/cache/<model>[-think-<effort>]/<document id>.txt
     with a .meta.json beside it (response id, the model and provider that answered, usage and cost). A re-run reads the
     cached reply instead of paying for it again. OFFLINE=1 scores only from the cache.
   - REASONING_EFFORT: sent as reasoning_effort (for example "none"); its replies go to their own cache directory.
   - BUDGET_USD (default 1): spend is counted from the cost OpenRouter reports per call; past it every further document
     fails fast and is reported as not read. MIN_BALANCE_USD (default 5) stops the run if the account runs low. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Doc } from "./generate.mts";

const API_BASE = (process.env.API_BASE ?? "https://openrouter.ai/api/v1").replace(/\/$/, "");
const LOCAL = !API_BASE.startsWith("https://openrouter.ai");
const KEY = process.env.OPENROUTER_API_KEY ?? (LOCAL ? "local" : undefined);
export const MODEL = process.env.MODEL ?? "";
const BUDGET = Number(process.env.BUDGET_USD ?? "1");
const MIN_BALANCE = Number(process.env.MIN_BALANCE_USD ?? "5");
const EFFORT = process.env.REASONING_EFFORT ?? "";
const TAG = (process.env.CACHE_TAG ?? "") + (EFFORT ? `${process.env.CACHE_TAG ? "-" : ""}think-${EFFORT}` : "");
export const SYSTEM = readFileSync(join(import.meta.dirname, "prompt.md"), "utf8").trim();
export const CACHE_NAME = (LOCAL ? "local_" : "") + MODEL.replace(/[\/:]/g, "_") + (TAG ? `-${TAG}` : "");
const CACHE = join(import.meta.dirname, "cache", CACHE_NAME);

export const usage = { spent: 0, calls: 0, stopped: "" };

async function balanceOk(): Promise<boolean> {
  if (LOCAL) return true;
  try {
    const j = (await (await fetch("https://openrouter.ai/api/v1/credits", { headers: { Authorization: `Bearer ${KEY}` } })).json()) as { data?: { total_credits: number; total_usage: number } };
    return !j.data || j.data.total_credits - j.data.total_usage >= MIN_BALANCE;
  } catch { return true; }
}

type Meta = { id?: string; model?: string; provider?: string; created?: number; usage?: Record<string, unknown> };
async function call(d: Doc): Promise<{ text: string; meta: Meta }> {
  if (usage.stopped) throw new Error(usage.stopped);
  if (usage.spent >= BUDGET) { usage.stopped = "budget reached"; throw new Error(usage.stopped); }
  if (usage.calls % 20 === 0 && !(await balanceOk())) { usage.stopped = `account balance below $${MIN_BALANCE}`; throw new Error(usage.stopped); }
  const res = await fetch(`${API_BASE}/chat/completions`, {
    method: "POST", signal: AbortSignal.timeout(Number(process.env.TIMEOUT_MS ?? (LOCAL ? 900_000 : 240_000))),
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", "X-Title": "lab-reading-bench" },
    body: JSON.stringify({ model: MODEL, temperature: 0, ...(EFFORT ? { reasoning_effort: EFFORT } : {}), max_tokens: Number(process.env.MAX_TOKENS ?? 8000), usage: { include: true }, messages: [{ role: "system", content: SYSTEM }, { role: "user", content: d.text }] }),
  });
  const j = (await res.json()) as Meta & { choices?: { message?: { content?: string } }[]; usage?: { cost?: number }; error?: { message?: string } };
  usage.calls++;
  usage.spent += j.usage?.cost ?? 0;
  if (!res.ok || j.error) throw new Error(`http ${res.status}: ${j.error?.message ?? ""}`.slice(0, 120));
  return { text: j.choices?.[0]?.message?.content ?? "", meta: { id: j.id, model: j.model, provider: j.provider, created: j.created, usage: j.usage } };
}

/* the raw reply for one document (from the cache, or one paid call). Throws when it could not be read. */
export async function readDoc(d: Doc): Promise<string> {
  if (!MODEL) throw new Error("set MODEL");
  if (!KEY) throw new Error("set OPENROUTER_API_KEY (source ~/.config/openrouter/env)");
  mkdirSync(CACHE, { recursive: true });
  const file = join(CACHE, `${d.id}.txt`), EMPTY = "<empty reply>";
  if (existsSync(file)) { const t = readFileSync(file, "utf8"); return t === EMPTY ? "" : t; }
  if (process.env.OFFLINE) throw new Error("not in the cache (offline)");
  for (let attempt = 0; ; attempt++) {
    try {
      const got = await call(d);
      writeFileSync(file, got.text || EMPTY);
      writeFileSync(join(CACHE, `${d.id}.meta.json`), JSON.stringify({ requested: MODEL, prompt: "v2", ...got.meta, saved: new Date().toISOString() }, null, 1) + "\n");
      return got.text;
    } catch (e) { if (attempt || usage.stopped) throw e; }
  }
}
