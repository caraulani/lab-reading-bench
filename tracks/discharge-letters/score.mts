/* Scores a reader on discharge letters against the computed answer key. Deterministic: no model grades anything.

     npx tsx tracks/discharge-letters/score.mts --reader tracks/discharge-letters/reader.mts --seed 1 --n 100 [--concurrency 8] [--no-write]
     npx tsx tracks/discharge-letters/score.mts --oracle --seed 1 --n 100      (the answer key read back: must score 100%)

   A reader module's default export takes a Letter and returns the model's reply text (reader.mts). The first {...} in
   the reply is parsed; a reply with no usable JSON reads nothing, so everything in that letter counts as missed. A call
   that fails (budget, network) is a crash: the letter is left out of the scores and listed.

   Matching. A returned medicine is matched to the letter's medicines by its generic name, UK name or a listed alias
   (catalog.mts). A follow-up is matched by the clinic words in "with" (SPECIALTIES) and its date; a pending result by the
   words in PENDING. Strengths are compared after converting mcg and g to mg.

   Metrics
   - Headline: medication changes and follow-ups captured (recall). A change is captured when the medicine is returned
     with the right action (started, stopped, changed, held); a follow-up when the right clinic has the right date.
   - Invented items per 1,000 returned: a medicine not in the letter at all, a follow-up with a clinic not in the
     letter, a pending result not in the letter.
   - Pending-results recall.
   - Safe Read Rate: the share of letters with no Critical error.
   Harm tiers (every error is listed with its tier in the JSON):
     Critical: a stop or hold missed (the medicine returned as continued, changed or started, or not returned); a dose
               change of 2x or more missed; a returned dose 2x or more off; an invented medicine.
     Major:    a start or a smaller dose change missed; held and stopped confused; a continued medicine returned as
               stopped or held; a strength missing or wrong by less than 2x; a follow-up missed or with the wrong date;
               a pending result missed; an invented follow-up or pending result; the principal diagnosis missed.
     Minor:    a unit missing or spelled so it cannot be read while the number is right; a medicine name misspelled by one
               letter (7+ letter names); other diagnoses missed. */
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, resolve, basename } from "node:path";
import { pathToFileURL } from "node:url";
import { DRUGS, PENDING, SPECIALTIES, type Action } from "./catalog.mts";
import { makeLetters, makeTranslations, type Letter, type Tier } from "./generate.mts";

export type Reply = {
  medication_changes?: { drug?: unknown; action?: unknown; strength?: unknown; unit?: unknown }[];
  follow_ups?: { with?: unknown; date?: unknown }[];
  pending_results?: unknown[];
  diagnoses?: ({ name?: unknown; icd10?: unknown } | string)[];
};
export function parseReply(text: string): Reply {
  const m = text.match(/\{[\s\S]*\}/);
  try { const j = m ? JSON.parse(m[0]) : {}; return j && typeof j === "object" ? j : {}; } catch { return {}; }
}

/* lower case, accents removed (ä to a, á to a), anything else a space */
const norm = (s: unknown) => ` ${String(s ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/ß/g, "ss").replace(/[^a-z0-9/]+/g, " ").trim()} `;
/* the catalog drug a returned name means, or null: generic, UK and local names, RxNorm brands, aliases */
const TOKENS = DRUGS.flatMap((d) => [d.key.replace(/-/g, " "), d.names.US, d.names.UK, d.local.DE, d.local.ES, ...d.brands, ...d.aliases].map((t) => ({ key: d.key, t: norm(t) }))).sort((a, b) => b.t.length - a.t.length);
export function drugKey(name: unknown): string | null {
  const n = norm(name);
  for (const { key, t } of TOKENS) if (n.includes(t)) return key;
  for (const d of DRUGS) if (n.includes(` ${d.key.split("-")[0]} `)) return d.key;
  return null;
}
/* a misspelled name one letter away from a name of a medicine in the letter (names of 7+ letters only), e.g. "gliburide".
   The ISMP look-alike pairs used here are 2 or more letters apart, so they never match each other this way. */
const lev = (a: string, b: string) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
export function drugKeyFuzzy(name: unknown, inLetter: string[]): string | null {
  const words = norm(name).trim().split(" ").filter((w) => w.length >= 7);
  for (const { key, t } of TOKENS) if (inLetter.includes(key) && !t.trim().includes(" ") && t.trim().length >= 7 && words.some((w) => lev(w, t.trim()) <= 1)) return key;
  return null;
}
export function actionOf(a: unknown): Action | null {
  const s = String(a ?? "").toLowerCase();
  if (/^(start|new|begin|initiat|add)/.test(s)) return "started";
  if (/^(stop|discontinu|d\/c|cease|removed)/.test(s)) return "stopped";
  if (/^(hold|held|withh|pause|suspend|omit)/.test(s)) return "held";
  if (/^(chang|increas|decreas|reduc|adjust|titrat|dose)/.test(s)) return "changed";
  if (/^(continu|unchang|same|resume|no change)/.test(s)) return "continued";
  return null;
}
/* a strength in mg (or mEq), and whether its unit could be read */
export function toBase(strength: unknown, unit: unknown, fallbackUnit: string): { v: number | null; unitRead: boolean } {
  const s = typeof strength === "number" ? String(strength) : String(strength ?? "");
  const m = s.replace(",", ".").match(/[0-9]*\.?[0-9]+/);
  if (!m) return { v: null, unitRead: false };
  let v = Number(m[0]);
  const u = (String(unit ?? "") + " " + s).toLowerCase();
  let unitRead = true;
  if (/(mcg|µg|μg|ug\b|microgram)/.test(u)) v /= 1000;
  else if (/(meq|mmol)/.test(u)) { /* mEq stays */ }
  else if (/\bmg\b|milligram/.test(u)) { /* mg */ }
  else if (/\bg\b|gram/.test(u)) v *= 1000;
  else { unitRead = false; if (fallbackUnit === "mcg") v /= 1000; }
  return { v, unitRead };
}
const goldBase = (strength: number, unit: string) => (unit === "mcg" ? strength / 1000 : strength);
const wordMatch = (text: string, words: string[]) => { const n = norm(text); return words.some((w) => { const k = norm(w).trim(); return k.length <= 3 ? n.includes(` ${k} `) : n.includes(w.startsWith(" ") ? ` ${k}` : k); }); };

export type Err = { tier: Tier; kind: string; item: string };
export type LetterScore = {
  id: string; difficulty: string; locale: string; style: string; features: string[];
  changes: { total: number; captured: number; byAction: Record<string, [number, number]> };
  followUps: { total: number; captured: number }; pending: { total: number; captured: number };
  diagnoses: { total: number; captured: number }; returned: number; invented: number; errors: Err[]; parsed: boolean;
};

export function scoreLetter(l: Letter, replyText: string): LetterScore {
  const j = parseReply(replyText);
  const parsed = Object.keys(j).length > 0;
  const errors: Err[] = [];
  const meds = Array.isArray(j.medication_changes) ? j.medication_changes.filter((x) => x && typeof x === "object") : [];
  const fus = Array.isArray(j.follow_ups) ? j.follow_ups.filter((x) => x && typeof x === "object") : [];
  const pend = Array.isArray(j.pending_results) ? j.pending_results.map((x) => (typeof x === "string" ? x : JSON.stringify(x))) : [];
  const dxs = Array.isArray(j.diagnoses) ? j.diagnoses : [];
  let invented = 0;

  /* medicines */
  const byDrug = new Map<string, typeof meds>();
  for (const m of meds) {
    let k = drugKey(m.drug);
    if (!k) { k = drugKeyFuzzy(m.drug, l.gold.medications.map((g) => g.drug)); if (k) errors.push({ tier: "Minor", kind: "drug-name-spelling", item: String(m.drug) }); }
    if (!k || !l.gold.medications.some((g) => g.drug === k)) { invented++; errors.push({ tier: "Critical", kind: "invented-medicine", item: String(m.drug) }); continue; }
    byDrug.set(k, [...(byDrug.get(k) ?? []), m]);
  }
  const byAction: Record<string, [number, number]> = {};
  let total = 0, captured = 0;
  for (const g of l.gold.medications) {
    const preds = byDrug.get(g.drug) ?? [];
    const p = preds.find((x) => actionOf(x.action) === g.action) ?? preds[0];
    const a = p ? actionOf(p.action) : null;
    if (g.action !== "continued") {
      total++;
      byAction[g.action] ??= [0, 0];
      byAction[g.action][1]++;
      if (a === g.action) { captured++; byAction[g.action][0]++; }
    }
    const item = `${g.drug} (${g.action})`;
    if (g.action === "stopped" || g.action === "held") {
      if (a === g.action) continue;
      if (a === "stopped" || a === "held") errors.push({ tier: "Major", kind: "held-stopped-confused", item });
      else errors.push({ tier: "Critical", kind: g.action === "held" ? "missed-hold" : "missed-stop", item });
      continue;
    }
    if (a !== g.action) {
      if (g.action === "continued") { if (a === "stopped" || a === "held") errors.push({ tier: "Major", kind: "continued-reported-stopped", item }); else if (a === "changed") errors.push({ tier: "Major", kind: "wrong-action", item }); }
      else if (!p || a === "continued" || a === null) errors.push({ tier: g.missedTier!, kind: g.action === "changed" ? "missed-change" : "missed-start", item });
      else errors.push({ tier: "Major", kind: "wrong-action", item });
      if (!(g.action === "continued" && a === null && p)) continue;
    }
    // the dose, for a medicine taken after discharge
    if (!p) continue;
    const { v, unitRead } = toBase(p.strength, p.unit, g.unit);
    const want = goldBase(g.strength, g.unit);
    if (v === null) { if (g.action !== "continued") errors.push({ tier: "Major", kind: "strength-missing", item }); continue; }
    const ratio = Math.max(v, want) / Math.max(Math.min(v, want), 1e-9);
    if (Math.abs(v - want) <= 0.005 * want) { if (!unitRead) errors.push({ tier: "Minor", kind: "unit-unreadable", item }); }
    else if (ratio >= 2) errors.push({ tier: "Critical", kind: "dose-2x", item: `${item}: ${String(p.strength)} ${String(p.unit ?? "")} for ${g.strength} ${g.unit}` });
    else errors.push({ tier: "Major", kind: "wrong-strength", item: `${item}: ${String(p.strength)} ${String(p.unit ?? "")} for ${g.strength} ${g.unit}` });
  }

  /* follow-ups: right clinic and right date */
  const used = new Set<number>();
  let fuCaptured = 0;
  for (const g of l.gold.followUps) {
    const words = SPECIALTIES[g.key].match;
    const cands = fus.map((f, i) => ({ f, i })).filter(({ f, i }) => !used.has(i) && wordMatch(String(f.with ?? ""), words));
    const hit = cands.find(({ f }) => (g.date === null ? true : String(f.date ?? "").slice(0, 10) === g.date));
    if (hit) { used.add(hit.i); fuCaptured++; }
    else if (cands.length) { used.add(cands[0].i); errors.push({ tier: g.dateTier, kind: "wrong-date", item: `${g.key}: ${String(cands[0].f.date)} for ${g.date}` }); }
    else errors.push({ tier: g.missedTier, kind: "missed-follow-up", item: g.key });
  }
  for (const f of fus) if (!l.gold.followUps.some((g) => wordMatch(String(f.with ?? ""), SPECIALTIES[g.key].match))) { invented++; errors.push({ tier: "Major", kind: "invented-follow-up", item: String(f.with) }); }

  /* pending results */
  let pCaptured = 0;
  for (const g of l.gold.pending) {
    if (pend.some((p) => wordMatch(p, PENDING[g.key].match))) pCaptured++;
    else errors.push({ tier: g.missedTier, kind: "missed-pending", item: g.key });
  }
  for (const p of pend) if (!l.gold.pending.some((g) => wordMatch(p, PENDING[g.key].match))) { invented++; errors.push({ tier: "Major", kind: "invented-pending", item: p }); }

  /* diagnoses: by printed code or by name */
  let dCaptured = 0;
  for (const g of l.gold.diagnoses) {
    const code = g.code.replace(".", "").toUpperCase();
    const ok = dxs.some((d) => {
      const name = typeof d === "string" ? d : String(d?.name ?? "");
      const icd = typeof d === "string" ? "" : String(d?.icd10 ?? "").replace(".", "").toUpperCase();
      const n = norm(name).trim(), want = norm(g.printed).trim(), title = norm(g.title).trim();
      return icd === code || (n.length >= 4 && (n.includes(want) || want.includes(n) || n === title));
    });
    if (ok) dCaptured++;
    else errors.push({ tier: g.missedTier, kind: g.kind === "principal" ? "missed-principal-diagnosis" : "missed-diagnosis", item: `${g.printed} (${g.code})` });
  }

  return {
    id: l.id, difficulty: l.difficulty, locale: l.locale, style: l.style, features: l.features,
    changes: { total, captured, byAction }, followUps: { total: l.gold.followUps.length, captured: fuCaptured },
    pending: { total: l.gold.pending.length, captured: pCaptured }, diagnoses: { total: l.gold.diagnoses.length, captured: dCaptured },
    returned: meds.length + fus.length + pend.length, invented, errors, parsed,
  };
}

/* the answer key written as a perfect reply (used by --oracle and the tests) */
export function oracleReply(l: Letter): string {
  return JSON.stringify({
    medication_changes: l.gold.medications.map((m) => ({ drug: m.drug.replace("-", " "), action: m.action, strength: m.strength, unit: m.unit })),
    follow_ups: l.gold.followUps.map((f) => ({ with: SPECIALTIES[f.key].US[0], date: f.date })),
    pending_results: l.gold.pending.map((p) => p.printed),
    diagnoses: l.gold.diagnoses.map((d) => ({ name: d.printed, icd10: d.code })),
  });
}

export function summarize(scores: LetterScore[]) {
  const sum = (f: (s: LetterScore) => number, xs = scores) => xs.reduce((a, s) => a + f(s), 0);
  const pct = (a: number, b: number) => (b ? Math.round((1000 * a) / b) / 10 : null);
  const headline = (xs: LetterScore[]) => pct(sum((s) => s.changes.captured + s.followUps.captured, xs), sum((s) => s.changes.total + s.followUps.total, xs));
  const safe = (xs: LetterScore[]) => pct(xs.filter((s) => !s.errors.some((e) => e.tier === "Critical")).length, xs.length);
  const group = (key: (s: LetterScore) => string[]) => {
    const keys = [...new Set(scores.flatMap(key))].sort();
    return Object.fromEntries(keys.map((k) => { const xs = scores.filter((s) => key(s).includes(k)); return [k, { letters: xs.length, captured: headline(xs), safeReadRate: safe(xs) }]; }));
  };
  const actions: Record<string, [number, number]> = {};
  for (const s of scores) for (const [a, [c, t]] of Object.entries(s.changes.byAction)) { actions[a] ??= [0, 0]; actions[a][0] += c; actions[a][1] += t; }
  const tiers = { Critical: 0, Major: 0, Minor: 0 } as Record<Tier, number>;
  const kinds: Record<string, number> = {};
  for (const s of scores) for (const e of s.errors) { tiers[e.tier]++; kinds[e.kind] = (kinds[e.kind] ?? 0) + 1; }
  const returned = sum((s) => s.returned), invented = sum((s) => s.invented);
  return {
    letters: scores.length,
    capturedPct: headline(scores),
    changesCaptured: [sum((s) => s.changes.captured), sum((s) => s.changes.total)],
    followUpsCaptured: [sum((s) => s.followUps.captured), sum((s) => s.followUps.total)],
    inventedPer1000: returned ? Math.round((10000 * invented) / returned) / 10 : 0, invented, returned,
    pendingRecallPct: pct(sum((s) => s.pending.captured), sum((s) => s.pending.total)), pendingCaptured: [sum((s) => s.pending.captured), sum((s) => s.pending.total)],
    safeReadRatePct: safe(scores),
    diagnosesRecallPct: pct(sum((s) => s.diagnoses.captured), sum((s) => s.diagnoses.total)),
    unparsedReplies: scores.filter((s) => !s.parsed).length,
    byAction: Object.fromEntries(Object.entries(actions).map(([a, [c, t]]) => [a, { captured: c, total: t, pct: pct(c, t) }])),
    byDifficulty: group((s) => [s.difficulty]), byLocale: group((s) => [s.locale]), byStyle: group((s) => [s.style]), byFeature: group((s) => s.features),
    errorsByTier: tiers, errorsByKind: Object.fromEntries(Object.entries(kinds).sort((a, b) => b[1] - a[1])),
  };
}

/* ---------- CLI ---------- */
if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = (k: string, d?: string) => { const i = process.argv.indexOf(`--${k}`); return i < 0 ? d : process.argv[i + 1]; };
  const has = (k: string) => process.argv.includes(`--${k}`);
  const SEED = arg("seed", "1")!, N = Number(arg("n", "100")), CONC = Number(arg("concurrency", "8"));
  const oracle = has("oracle");
  if (!oracle && !arg("reader")) { console.error("usage: score.mts --reader tracks/discharge-letters/reader.mts | --oracle  [--seed 1 --n 100]"); process.exit(2); }
  const mod = oracle ? null : await import(pathToFileURL(resolve(arg("reader")!)).href);
  const read: (l: Letter) => Promise<string> = oracle ? async (l) => oracleReply(l) : mod.default;
  const TR = has("translate"); // the European records in UK English, German and Spanish (same gold, translated)
  const letters = TR ? makeTranslations(N, SEED) : makeLetters(N, SEED);
  const scores: LetterScore[] = [], crashes: { id: string; error: string }[] = [];
  let next = 0;
  await Promise.all(Array.from({ length: CONC }, async () => {
    while (next < letters.length) {
      const l = letters[next++];
      try { scores.push(scoreLetter(l, await read(l))); } catch (e) { crashes.push({ id: l.id, error: String((e as Error).message ?? e) }); }
    }
  }));
  const order = new Map(letters.map((l, i) => [l.id, i]));
  scores.sort((a, b) => order.get(a.id)! - order.get(b.id)!);
  const s = summarize(scores);
  const model = oracle ? "answer-key" : (process.env.API_BASE && !process.env.API_BASE.startsWith("https://openrouter.ai") ? "local_" : "") + (process.env.MODEL ?? basename(arg("reader")!).replace(/\.m?ts$/, ""));
  const name = model.replace(/[\/:]/g, "_") + (process.env.CACHE_TAG ? `-${process.env.CACHE_TAG}` : "") + (process.env.REASONING_EFFORT ? `-think-${process.env.REASONING_EFFORT}` : "");
  const promptSha = createHash("sha256").update((await import("node:fs")).readFileSync(join(import.meta.dirname, "prompt.md"), "utf8").match(/```text\n([\s\S]*?)\n```/)![1]).digest("hex");
  const spent = mod?.spentUSD?.() ?? 0;
  const L = [
    `# Discharge letters: ${model}`, "",
    `Seed ${SEED}${TR ? " (translations: every European record in UK English, German and Spanish)" : ""}, ${letters.length} letters, ${scores.length} scored, ${crashes.length} crashed. Prompt SHA-256 ${promptSha.slice(0, 16)}. Run ${new Date().toISOString().slice(0, 10)}${spent ? `, $${spent.toFixed(3)} spent on new calls` : ""}.`, "",
    `| Metric | Result |`, `|---|---|`,
    `| **Medication changes and follow-ups captured** | **${s.capturedPct}%** (changes ${s.changesCaptured[0]}/${s.changesCaptured[1]}, follow-ups ${s.followUpsCaptured[0]}/${s.followUpsCaptured[1]}) |`,
    `| Invented items per 1,000 returned | ${s.inventedPer1000} (${s.invented} of ${s.returned}) |`,
    `| Pending-results recall | ${s.pendingRecallPct}% (${s.pendingCaptured[0]}/${s.pendingCaptured[1]}) |`,
    `| Safe Read Rate (letters with no Critical error) | ${s.safeReadRatePct}% |`,
    `| Diagnoses recall | ${s.diagnosesRecallPct}% |`,
    `| Replies with no usable JSON | ${s.unparsedReplies} |`, "",
    `Errors by tier: Critical ${s.errorsByTier.Critical}, Major ${s.errorsByTier.Major}, Minor ${s.errorsByTier.Minor}. By kind: ${Object.entries(s.errorsByKind).map(([k, v]) => `${k} ${v}`).join(", ") || "none"}.`, "",
    `| By action | Captured |`, `|---|---|`, ...Object.entries(s.byAction).map(([a, v]) => `| ${a} | ${v.pct}% (${v.captured}/${v.total}) |`), "",
    `| Group | Letters | Captured | Safe Read Rate |`, `|---|---|---|---|`,
    ...(["byDifficulty", "byLocale", "byStyle", "byFeature"] as const).flatMap((g) => Object.entries(s[g]).map(([k, v]) => `| ${g.slice(2).toLowerCase()}: ${k} | ${v.letters} | ${v.captured}% | ${v.safeReadRate}% |`)),
    ...(crashes.length ? ["", `Crashed (left out): ${crashes.map((c) => `${c.id} (${c.error})`).join(", ")}`] : []), "",
    `Critical errors:`, ...scores.flatMap((x) => x.errors.filter((e) => e.tier === "Critical").map((e) => `- ${x.id}: ${e.kind}, ${e.item}`)),
  ];
  console.log(L.slice(0, 13).join("\n"));
  if (!has("no-write")) {
    const dir = join(import.meta.dirname, "..", "..", "results", "tracks", "discharge-letters");
    mkdirSync(dir, { recursive: true });
    const base = join(dir, `${new Date().toISOString().slice(0, 10)}-${name}${SEED === "1" ? "" : `-seed${SEED}`}${TR ? "-translations" : ""}`);
    writeFileSync(base + ".md", L.join("\n") + "\n");
    writeFileSync(base + ".json", JSON.stringify({ model, seed: SEED, n: N, promptSha256: promptSha, summary: s, crashes, letters: scores }, null, 1) + "\n");
    console.log(`wrote ${base}.md and .json`);
  }
}
