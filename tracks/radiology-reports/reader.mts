/* An AI model as the reader of a radiology report, through OpenRouter or any OpenAI-compatible endpoint. The same pattern
   as readers/openrouter.mts in the lab track:

     OPENROUTER_API_KEY=… MODEL=qwen/qwen4-35b-a3b BUDGET_USD=0.5 npx tsx tracks/radiology-reports/score.mts --seed 1 --n 150

   - API_BASE: any OpenAI-compatible endpoint (default OpenRouter). Non-OpenRouter runs need no key, skip the balance
     check, cost nothing, and their cache directory starts with "local_".
   - MODEL: the model id. BUDGET_USD (default 1): past it, every further report fails fast and counts as unread.
     MIN_BALANCE_USD (default 5): the run stops if the account's balance falls below it.
   - REASONING_EFFORT: sent as reasoning_effort; its replies go to their own cache directory ending -think-<value>.
   - Temperature 0, one retry. Every reply is kept in tracks/radiology-reports/cache/<model>/<report id>.txt with a
     .meta.json beside it (response id, the model and provider that answered, usage and cost), so a re-run reads the reply
     instead of paying again and anyone can check what the model said. OFFLINE=1 scores from the cache only.
   The prompt is read from prompt.md, word for word. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { RadReport } from "./generate.mts";

const HERE = import.meta.dirname;
const API_BASE = (process.env.API_BASE ?? "https://openrouter.ai/api/v1").replace(/\/$/, "");
const LOCAL = !API_BASE.startsWith("https://openrouter.ai");
const KEY = process.env.OPENROUTER_API_KEY ?? (LOCAL ? "local" : undefined);
const MODEL = process.env.MODEL;
const BUDGET = Number(process.env.BUDGET_USD ?? "1");
const MIN_BALANCE = Number(process.env.MIN_BALANCE_USD ?? "5");
const EFFORT = process.env.REASONING_EFFORT ?? "";
const TAG = (process.env.CACHE_TAG ?? "") + (EFFORT ? `${process.env.CACHE_TAG ? "-" : ""}think-${EFFORT}` : "");
if (!MODEL) throw new Error("set MODEL");
if (!KEY && !process.env.OFFLINE) throw new Error("set OPENROUTER_API_KEY");
export const CACHE_NAME = (LOCAL ? "local_" : "") + MODEL.replace(/[\/:]/g, "_") + (TAG ? `-${TAG}` : "");
const CACHE = join(HERE, "cache", CACHE_NAME);
mkdirSync(CACHE, { recursive: true });

export let spent = 0, calls = 0, stopped = "";
process.on("exit", () => console.error(`[${MODEL}] ${calls} calls, $${spent.toFixed(4)}${stopped ? ` (stopped: ${stopped})` : ""}`));

const blocks = [...readFileSync(join(HERE, "prompt.md"), "utf8").matchAll(/```text\n([\s\S]*?)\n```/g)].map((m) => m[1]);
if (blocks.length < 2) throw new Error("prompt.md must hold the system and user blocks");
export const SYSTEM = blocks[0], USER = blocks[1];
export const userMessage = (r: RadReport) => USER.replace("{REPORT}", r.text).replace("{QUESTIONS}", r.questions.map((q) => `${q.qid} [${q.type}] ${q.text}`).join("\n"));

async function balanceOk(): Promise<boolean> {
  if (LOCAL) return true;
  try {
    const j = (await (await fetch("https://openrouter.ai/api/v1/credits", { headers: { Authorization: `Bearer ${KEY}` } })).json()) as { data?: { total_credits: number; total_usage: number } };
    if (!j.data) return true;
    return j.data.total_credits - j.data.total_usage >= MIN_BALANCE;
  } catch { return true; }
}

type Meta = { id?: string; model?: string; provider?: string; created?: number; usage?: Record<string, unknown> };
async function call(r: RadReport): Promise<{ text: string; meta: Meta }> {
  if (stopped) throw new Error(stopped);
  if (spent >= BUDGET) { stopped = "budget reached"; throw new Error(stopped); }
  if (calls % 20 === 0 && !(await balanceOk())) { stopped = `account balance below $${MIN_BALANCE}`; throw new Error(stopped); }
  const res = await fetch(`${API_BASE}/chat/completions`, {
    method: "POST", signal: AbortSignal.timeout(Number(process.env.TIMEOUT_MS ?? (LOCAL ? 900_000 : 240_000))),
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", "X-Title": "lab-reading-bench" },
    body: JSON.stringify({ model: MODEL, temperature: 0, ...(EFFORT ? { reasoning_effort: EFFORT } : {}), max_tokens: Number(process.env.MAX_TOKENS ?? 8000), usage: { include: true },
      messages: [{ role: "system", content: SYSTEM }, { role: "user", content: userMessage(r) }] }),
  });
  const j = (await res.json()) as Meta & { choices?: { message?: { content?: string } }[]; usage?: { cost?: number }; error?: { message?: string } };
  calls++;
  spent += j.usage?.cost ?? 0;
  if (!res.ok || j.error) throw new Error(`http ${res.status}: ${j.error?.message ?? ""}`.slice(0, 160));
  return { text: j.choices?.[0]?.message?.content ?? "", meta: { id: j.id, model: j.model, provider: j.provider, created: j.created, usage: j.usage } };
}

/** the model's raw reply for one report ("" when it returned nothing) */
export default async function read(r: RadReport): Promise<string> {
  const file = join(CACHE, `${r.id}.txt`);
  const EMPTY = "<empty reply>";
  if (existsSync(file)) { const t = readFileSync(file, "utf8"); return t === EMPTY ? "" : t; }
  if (process.env.OFFLINE) throw new Error("not in the cache (offline)");
  for (let attempt = 0; ; attempt++) {
    try {
      const got = await call(r);
      writeFileSync(file, got.text || EMPTY);
      writeFileSync(join(CACHE, `${r.id}.meta.json`), JSON.stringify({ requested: MODEL, prompt: "prompt.md v3 2026-12-09", ...got.meta, saved: new Date().toISOString() }, null, 1) + "\n");
      return got.text;
    } catch (e) { if (attempt || stopped) throw e; }
  }
}
