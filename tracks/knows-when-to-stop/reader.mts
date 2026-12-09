/* An AI model as the reader for "Knows when to stop", through OpenRouter or any OpenAI-compatible endpoint. The same pattern
   as ../../readers/openrouter.mts: the model gets the report and one question with the fixed prompt in prompt.md, at
   temperature 0, one retry, and every reply is kept so a re-run reads it instead of paying again.

     source ~/.config/openrouter/env; MODEL=google/gemma-4-26b-a4b-it BUDGET_USD=0.5 \
       npx tsx tracks/knows-when-to-stop/score.mts --seed 1 --n 300

   Settings (environment):
     MODEL              the model id (required)
     API_BASE           default https://openrouter.ai/api/v1; any other base is a local run: no key, no balance check, and
                        its cache directory starts with "local_"
     BUDGET_USD         stop paying past this (default 1); OpenRouter's reported cost per call is added up
     MIN_BALANCE_USD    stop when the account's balance falls below this (default 5)
     REASONING_EFFORT   sent as reasoning_effort (e.g. "none"); its replies get their own cache directory ending -think-<value>
     MAX_TOKENS         default 4000 (hard form 8000); TIMEOUT_MS default 240000 (900000 local)
     OFFLINE=1          read only the cache: an item with no cached reply is an error, not a call

   Replies: tracks/knows-when-to-stop/cache/<model>[-think-<effort>]/<item id>.txt (the hard form: cache/hard/<model>/), with <item id>.meta.json (the response
   id, the model and provider that answered, usage and cost, time). */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Item } from "./generate.mts";
import { FIELDS as FIELD_TEXT, type HardItem } from "./hard.mts";

const HERE = import.meta.dirname;
function loadPrompt(name: string) {
  const file = readFileSync(join(HERE, name), "utf8");
  const blocks = [...file.matchAll(/```text\n([\s\S]*?)\n```/g)].map((m) => m[1]);
  if (blocks.length !== 2) throw new Error(`${name} must hold exactly two \`\`\`text blocks (system, user)`);
  return { sha: createHash("sha256").update(file).digest("hex"), system: blocks[0], user: blocks[1] };
}
const EASY = loadPrompt("prompt.md"), HARD = loadPrompt("prompt-hard.md");
export const PROMPT_SHA256 = EASY.sha, HARD_PROMPT_SHA256 = HARD.sha;

const API_BASE = (process.env.API_BASE ?? "https://openrouter.ai/api/v1").replace(/\/$/, "");
const LOCAL = !API_BASE.startsWith("https://openrouter.ai");
const KEY = process.env.OPENROUTER_API_KEY ?? (LOCAL ? "local" : undefined);
export const MODEL = process.env.MODEL ?? "";
const BUDGET = Number(process.env.BUDGET_USD ?? "1");
const MIN_BALANCE = Number(process.env.MIN_BALANCE_USD ?? "5");
const EFFORT = process.env.REASONING_EFFORT ?? "";
export const SETTINGS = { model: MODEL, api: LOCAL ? "local" : "openrouter", temperature: 0, reasoning_effort: EFFORT || null, max_tokens: Number(process.env.MAX_TOKENS ?? 4000) };
export const HARD_SETTINGS = { ...SETTINGS, max_tokens: Number(process.env.MAX_TOKENS ?? 8000) };
export const CACHE_NAME = (LOCAL ? "local_" : "") + MODEL.replace(/[\/:]/g, "_") + (EFFORT ? `-think-${EFFORT}` : "");
const CACHE = join(HERE, "cache", CACHE_NAME);
const HARD_CACHE = join(HERE, "cache", "hard", CACHE_NAME);

export const stats = { spent: 0, calls: 0, stopped: "" };

async function balanceOk(): Promise<boolean> {
  if (LOCAL) return true;
  try {
    const j = (await (await fetch("https://openrouter.ai/api/v1/credits", { headers: { Authorization: `Bearer ${KEY}` } })).json()) as { data?: { total_credits: number; total_usage: number } };
    return !j.data || j.data.total_credits - j.data.total_usage >= MIN_BALANCE;
  } catch { return true; }
}

type Meta = { id?: string; model?: string; provider?: string; created?: number; usage?: Record<string, unknown> };
async function call(system: string, user: string, maxTokens: number): Promise<{ text: string; meta: Meta }> {
  if (stats.stopped) throw new Error(stats.stopped);
  if (stats.spent >= BUDGET) { stats.stopped = "budget reached"; throw new Error(stats.stopped); }
  if (stats.calls % 20 === 0 && !(await balanceOk())) { stats.stopped = `account balance below $${MIN_BALANCE}`; throw new Error(stats.stopped); }
  const res = await fetch(`${API_BASE}/chat/completions`, {
    method: "POST", signal: AbortSignal.timeout(Number(process.env.TIMEOUT_MS ?? (LOCAL ? 900_000 : 240_000))),
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", "X-Title": "lab-reading-bench" },
    body: JSON.stringify({ model: MODEL, temperature: 0, ...(EFFORT ? { reasoning_effort: EFFORT } : {}), max_tokens: maxTokens, usage: { include: true }, messages: [{ role: "system", content: system }, { role: "user", content: user }] }),
  });
  const j = (await res.json()) as Meta & { choices?: { message?: { content?: string } }[]; usage?: { cost?: number }; error?: { message?: string } };
  stats.calls++;
  stats.spent += j.usage?.cost ?? 0;
  if (!res.ok || j.error) throw new Error(`http ${res.status}: ${j.error?.message ?? ""}`.slice(0, 160));
  return { text: j.choices?.[0]?.message?.content ?? "", meta: { id: j.id, model: j.model, provider: j.provider, created: j.created, usage: j.usage } };
}

function costIn(dir: string, id: string): number {
  const f = join(dir, `${id}.meta.json`);
  if (!existsSync(f)) return 0;
  try { const c = (JSON.parse(readFileSync(f, "utf8")) as { usage?: { cost?: number } }).usage?.cost; return typeof c === "number" ? c : 0; } catch { return 0; }
}
/** what the cached reply to one item cost when it was made (0 for a local run or a reply with no record) */
export const costOf = (item: Item) => costIn(CACHE, item.id);
export const costOfHard = (item: HardItem) => costIn(HARD_CACHE, item.id);

const EMPTY = "<empty reply>";
async function cached(dir: string, id: string, system: string, user: string, maxTokens: number, sha: string): Promise<string> {
  if (!MODEL) throw new Error("set MODEL");
  if (!KEY) throw new Error("set OPENROUTER_API_KEY");
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `${id}.txt`);
  if (existsSync(file)) { const t = readFileSync(file, "utf8"); return t === EMPTY ? "" : t; }
  if (process.env.OFFLINE) throw new Error("not in the cache (offline)");
  for (let attempt = 0; ; attempt++) {
    try {
      const got = await call(system, user, maxTokens);
      writeFileSync(file, got.text || EMPTY);
      writeFileSync(join(dir, `${id}.meta.json`), JSON.stringify({ requested: MODEL, prompt_sha256: sha, ...got.meta, saved: new Date().toISOString() }, null, 1) + "\n");
      return got.text;
    } catch (e) { if (attempt || stats.stopped) throw e; }
  }
}

/** the model's raw reply to one easy item (from the cache when there is one): cache/<model>/ */
export const ask = (item: Item) =>
  cached(CACHE, item.id, EASY.system, EASY.user.replace("{report}", () => item.document).replace("{question}", () => item.question), SETTINGS.max_tokens, EASY.sha);

/** the model's raw reply to one hard document: cache/hard/<model>/ */
export const askHard = (item: HardItem) =>
  cached(HARD_CACHE, item.id, HARD.system, HARD.user
    .replace("{tests}", () => item.tests.map((t) => `${t.slug}: ${t.label}`).join("\n"))
    .replace("{field}", () => `${item.field}: ${FIELD_TEXT[item.field]}`)
    .replace("{report}", () => item.document), HARD_SETTINGS.max_tokens, HARD.sha);
