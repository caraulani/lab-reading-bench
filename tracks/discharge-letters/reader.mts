/* An AI model as the reader of discharge letters, through OpenRouter or any OpenAI-compatible endpoint. Same pattern as
   readers/openrouter.mts in the lab track: the model gets the fixed prompt in prompt.md as the system message and the
   letter as printed, and returns JSON. score.mts parses and scores it.

     source ~/.config/openrouter/env; MODEL=qwen/qwen4-35b-a3b BUDGET_USD=0.45 \
       npx tsx tracks/discharge-letters/score.mts --reader tracks/discharge-letters/reader.mts --seed 1 --n 100

   API_BASE       any OpenAI-compatible endpoint (default OpenRouter). Not OpenRouter: no key needed, no balance check, the
                  cache directory starts with "local_".
   MODEL          the model id.
   BUDGET_USD     spend cap for this run (default 0.5), counted from OpenRouter's reported cost per call. Past it, every
                  further letter fails fast and counts as a crash (left out of the scores and listed).
   MIN_BALANCE_USD  stop when the account balance falls below this (default 5).
   REASONING_EFFORT sent as reasoning_effort (e.g. "none"); replies go to their own cache directory ending in -think-<value>.
   CACHE_TAG      keeps a repeat run's replies apart (cache/<model>-<tag>/).
   OFFLINE=1      read only cached replies.

   Every reply is kept in tracks/discharge-letters/cache/v2/<model>[-tag]/<letter id>.txt with a .meta.json beside it (the
   response id, the model and provider that answered, usage and cost, time). A re-run reads the reply instead of paying
   for it again. Temperature 0, one retry. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import type { Letter } from "./generate.mts";

const API_BASE = (process.env.API_BASE ?? "https://openrouter.ai/api/v1").replace(/\/$/, "");
const LOCAL = !API_BASE.startsWith("https://openrouter.ai");
const KEY = process.env.OPENROUTER_API_KEY ?? (LOCAL ? "local" : undefined);
const MODEL = process.env.MODEL;
const BUDGET = Number(process.env.BUDGET_USD ?? "0.5");
const MIN_BALANCE = Number(process.env.MIN_BALANCE_USD ?? "5");
const EFFORT = process.env.REASONING_EFFORT ?? "";
const TAG = (process.env.CACHE_TAG ?? "") + (EFFORT ? `${process.env.CACHE_TAG ? "-" : ""}think-${EFFORT}` : "");
if (!KEY || !MODEL) throw new Error("set OPENROUTER_API_KEY and MODEL");
let spent = 0, calls = 0, stopped = "";
process.on("exit", () => console.error(`[${MODEL}] ${calls} calls, $${spent.toFixed(3)}${stopped ? ` (stopped: ${stopped})` : ""}`));

const DIR = import.meta.dirname;
export const PROMPT = readFileSync(join(DIR, "prompt.md"), "utf8").match(/```text\n([\s\S]*?)\n```/)![1];
export const PROMPT_SHA256 = createHash("sha256").update(PROMPT).digest("hex");
// cache/v2/: replies to version 2 letters (version 1 replies are kept in cache/v1/, for the record)
export const VERSION = "v2";
export const CACHE = join(DIR, "cache", VERSION, (LOCAL ? "local_" : "") + MODEL.replace(/[\/:]/g, "_") + (TAG ? `-${TAG}` : ""));
mkdirSync(CACHE, { recursive: true });

async function balanceOk(): Promise<boolean> {
  if (LOCAL) return true;
  try {
    const j = (await (await fetch("https://openrouter.ai/api/v1/credits", { headers: { Authorization: `Bearer ${KEY}` } })).json()) as { data?: { total_credits: number; total_usage: number } };
    return !j.data || j.data.total_credits - j.data.total_usage >= MIN_BALANCE;
  } catch { return true; }
}

type Meta = { id?: string; model?: string; provider?: string; created?: number; usage?: Record<string, unknown> };
async function call(l: Letter): Promise<{ text: string; meta: Meta }> {
  if (stopped) throw new Error(stopped);
  if (spent >= BUDGET) { stopped = "budget reached"; throw new Error(stopped); }
  if (calls % 20 === 0 && !(await balanceOk())) { stopped = `account balance below $${MIN_BALANCE}`; throw new Error(stopped); }
  calls++;
  const res = await fetch(`${API_BASE}/chat/completions`, {
    method: "POST", signal: AbortSignal.timeout(Number(process.env.TIMEOUT_MS ?? (LOCAL ? 900_000 : 240_000))),
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", "X-Title": "lab-reading-bench" },
    body: JSON.stringify({ model: MODEL, temperature: 0, ...(EFFORT ? { reasoning_effort: EFFORT } : {}), max_tokens: Number(process.env.MAX_TOKENS ?? 8000), usage: { include: true }, messages: [{ role: "system", content: PROMPT }, { role: "user", content: l.text }] }),
  });
  const j = (await res.json()) as Meta & { choices?: { message?: { content?: string } }[]; usage?: { cost?: number }; error?: { message?: string } };
  spent += j.usage?.cost ?? 0;
  if (!res.ok || j.error) throw new Error(`http ${res.status}: ${j.error?.message ?? ""}`.slice(0, 120));
  return { text: j.choices?.[0]?.message?.content ?? "", meta: { id: j.id, model: j.model, provider: j.provider, created: j.created, usage: j.usage } };
}

/** the model's raw reply for one letter ("" for an empty reply); throws when the call fails (a crash) */
export default async function read(l: Letter): Promise<string> {
  const file = join(CACHE, `${l.id}.txt`);
  const EMPTY = "<empty reply>";
  if (existsSync(file)) { const t = readFileSync(file, "utf8"); return t === EMPTY ? "" : t; }
  if (process.env.OFFLINE) throw new Error("not in the cache (offline)");
  for (let attempt = 0; ; attempt++) {
    try {
      const got = await call(l);
      writeFileSync(file, got.text || EMPTY);
      writeFileSync(join(CACHE, `${l.id}.meta.json`), JSON.stringify({ requested: MODEL, promptSha256: PROMPT_SHA256, ...got.meta, saved: new Date().toISOString() }, null, 1) + "\n");
      return got.text;
    } catch (e) { if (attempt || stopped) throw e; }
  }
}
export const spentUSD = () => spent;
