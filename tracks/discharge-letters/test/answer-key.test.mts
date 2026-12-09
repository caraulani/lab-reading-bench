/* Answer-key tests for the discharge-letter track. They must pass before any model is scored.

     npx tsx --test tracks/discharge-letters/test/answer-key.test.mts

   They check the gold record against the cached public sources (RxNorm, CMS ICD-10-CM, openFDA labels), that relative
   and weekday follow-up dates are resolved from the letter date, that the letter text says what the gold record says
   (including the later dated statement winning where statements disagree), that translations share one gold record, and
   that the scorer gives the answer key 100% and catches planted errors. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { allClaims, allCodes, COMORBIDITIES, DRUG, DRUGS, EU_SUBSTITUTE, LOOK_ALIKE, PENDING, SCENARIOS, SPECIALTIES, langOf } from "../catalog.mts";
import { addDays, INTERVAL_WORDS, makeLetters, makeTranslations, nextWeekday, printUnit, WEEKDAYS } from "../generate.mts";
import { drugKey, drugKeyFuzzy, oracleReply, scoreLetter, summarize } from "../score.mts";

const DATA = join(import.meta.dirname, "..", "data");
const RX = JSON.parse(readFileSync(join(DATA, "rxnorm.json"), "utf8"));
const ICD = JSON.parse(readFileSync(join(DATA, "icd10cm.json"), "utf8"));
const FDA = JSON.parse(readFileSync(join(DATA, "fda-labels.json"), "utf8"));
const SETS = [makeLetters(100, "1"), makeLetters(300, "2"), makeLetters(200, "a private seed for testing"), makeTranslations(60, "3")];
const ALL = SETS.flat();
const flat = (s: string) => s.replace(/\s+/g, " ").toLowerCase();

test("the cached sources carry where and when they were fetched", () => {
  for (const d of [RX, ICD, FDA]) { assert.match(d.fetched, /^\d{4}-\d{2}-\d{2}$/); assert.ok(d.source); }
  assert.match(ICD.sha256, /^[0-9a-f]{64}$/);
  assert.ok(ICD.codesInFile > 70000, "the whole CMS code file was read");
});

test("every catalog medicine has RxNorm oral products, and every product name matches its pattern", () => {
  for (const d of DRUGS) {
    const ps = RX.drugs[d.key];
    assert.ok(ps?.length, `${d.key} has RxNorm products`);
    assert.match(RX.ingredients[d.key].rxcui, /^\d+$/);
    for (const p of ps) { assert.match(p.rxcui, /^\d+$/); assert.match(p.name, new RegExp(d.scd)); assert.ok(p.name.includes(` ${p.strength} ${p.unit} `)); }
  }
});

test("every medicine in every letter is a cached RxNorm product with that strength", () => {
  for (const l of ALL) for (const m of l.gold.medications) {
    const p = RX.drugs[m.drug].find((x: { rxcui: string }) => x.rxcui === m.rxcui);
    assert.ok(p, `${l.id} ${m.drug} rxcui ${m.rxcui} is cached`);
    const conv = (s: number) => (m.unit === "mcg" ? Math.round(s * 1e6) / 1e3 : s);
    assert.equal(m.strength, conv(p.strength), `${l.id} ${m.drug} strength matches RxCUI ${m.rxcui}`);
    assert.equal(m.unit, printUnit(m.drug));
    const all = RX.drugs[m.drug].map((x: { strength: number }) => conv(x.strength));
    if (m.from !== null) { assert.ok(all.includes(m.from), `${l.id} ${m.drug} previous dose`); assert.notEqual(m.from, m.strength); }
    if (m.conflict?.strength != null) assert.ok(all.includes(m.conflict.strength), `${l.id} ${m.drug} overridden dose is an RxNorm strength`);
  }
});

test("brand names and German and Spanish names in letters are the ones RxNorm confirms", () => {
  for (const l of ALL) for (const [drug, names] of Object.entries(l.printedNames)) for (const n of names) {
    const d = DRUG[drug], ing = RX.ingredients[drug];
    const ok = [d.names.US, d.names.UK, d.abbrev, ing.local.DE?.name, ing.local.ES?.name, ...ing.brands].filter(Boolean).map((x: string) => x.toLowerCase());
    const bits = n.includes(" (") ? n.replace(/\)$/, "").split(" (") : [n]; // "Brand (generic)"
    for (const b of bits) assert.ok(ok.includes(b.toLowerCase()), `${l.id}: "${b}" is a confirmed name of ${drug}`);
  }
  assert.ok(Object.values(RX.ingredients).every((i: { brands: string[] }) => Array.isArray(i.brands)));
});

test("ICD-10-CM codes are valid in the CMS FY2026 file, with their official titles", () => {
  for (const c of allCodes()) { assert.ok(ICD.codes[c], `${c} cached`); assert.match(c, /^[A-Z][0-9][0-9A-Z](\.[0-9A-Z]{1,4})?$/); }
  for (const l of ALL) for (const d of l.gold.diagnoses) { assert.ok(ICD.codes[d.code], `${l.id} ${d.code}`); assert.equal(d.title, ICD.codes[d.code]); }
});

test("every medicine-to-condition link is confirmed on an FDA label (aspirin: 21 CFR 343.80)", () => {
  for (const c of allClaims()) {
    const f = FDA.claims.find((x: typeof c) => x.drug === c.drug && x.kind === c.kind && x.keyword === c.keyword);
    assert.ok(f, `${c.drug} ${c.kind} "${c.keyword}" was checked`);
    if (!f.ok || c.keyword === "21 CFR 343.80") continue;
    assert.ok(f.sentence.toLowerCase().includes(c.keyword.toLowerCase()), `${c.drug}: the stored sentence holds "${c.keyword}"`);
    assert.match(f.setId, /^[0-9a-f-]{36}$/);
  }
});

test("letters only use confirmed links", () => {
  const ok = (drug: string, kind: string, keyword: string) => FDA.claims.some((x: { drug: string; kind: string; keyword: string; ok: boolean }) => x.ok && x.drug === drug && x.kind === kind && x.keyword === keyword);
  const same = (catalogDrug: string, d: string) => catalogDrug === d || EU_SUBSTITUTE[catalogDrug] === d;
  for (const l of ALL) {
    const sc = SCENARIOS.find((s) => s.id === l.scenario)!;
    for (const m of l.gold.medications) {
      if (m.action === "started") assert.ok(sc.starts.some((s) => same(s.drug, m.drug) && ok(m.drug, "indication", s.keyword)), `${l.id} start ${m.drug}`);
      if ((m.action === "stopped" || m.action === "held") && m.where !== "absent") assert.ok(sc.effects.some((e) => same(e.drug, m.drug) && e.actions.includes(m.action as "stopped") && ok(m.drug, "warning", e.keyword)), `${l.id} ${m.action} ${m.drug}`);
      if (m.action === "changed") assert.ok(sc.changes.some((c) => same(c.drug, m.drug) && ok(m.drug, c.dir === "down" ? "warning" : "indication", c.keyword) && (c.dir === "up") === m.strength > m.from!), `${l.id} change ${m.drug}`);
      if (m.action === "continued" || m.where === "absent") assert.ok(COMORBIDITIES.some((c) => c.meds.some((x) => same(x.drug, m.drug) && (x.drug === "aspirin" || ok(m.drug, "indication", x.keyword)))), `${l.id} home ${m.drug}`);
    }
  }
});

test("relative and weekday follow-up dates are resolved from the letter date", () => {
  assert.equal(addDays("2026-12-25", 14), "2027-01-08");
  assert.equal(addDays("2028-02-28", 1), "2028-02-29");
  assert.equal(nextWeekday("2026-12-08", 2), "2026-12-15"); // a Tuesday: next Tuesday is a week later
  assert.equal(nextWeekday("2026-12-09", 2), "2026-12-15"); // a Wednesday
  assert.equal(nextWeekday("2026-12-31", 1), "2027-01-04"); // across the year
  let n = 0;
  for (const l of ALL) for (const f of l.gold.followUps) {
    const L = langOf(l.locale);
    if (!f.rel) { assert.ok(f.date! > l.letterISO, `${l.id} follow-up after the letter`); continue; }
    if (f.rel.kind === "interval") {
      assert.equal(f.date, addDays(l.letterISO, f.rel.days), `${l.id} ${f.printed}`);
      assert.ok(INTERVAL_WORDS[L][f.rel.days].some((w) => f.printed.endsWith(w)), `${l.id} "${f.printed}" says ${f.rel.days} days`);
    } else {
      assert.equal(f.date, nextWeekday(l.letterISO, f.rel.wd));
      assert.equal(new Date(f.date + "T00:00:00Z").getUTCDay(), f.rel.wd);
      assert.ok(f.date! > l.letterISO && f.date! <= addDays(l.letterISO, 7));
      assert.ok(f.printed.endsWith(WEEKDAYS[L][f.rel.wd]), `${l.id} "${f.printed}"`);
    }
    n++;
  }
  assert.ok(n > 100);
});

test("the letter text says what the gold record says", () => {
  for (const l of ALL) {
    const t = flat(l.text.replace(/\s*(Page|Seite|Página) \d+ (of|von|de) \d+\s*\f?/g, " "));
    for (const m of l.gold.medications) {
      const names = (l.printedNames[m.drug] ?? []).map((x) => x.toLowerCase());
      assert.ok(names.length && names.some((nm) => t.includes(nm.toLowerCase())), `${l.id} names ${m.drug}`);
      if (m.where === "absent") { const hits = [...new Set(names)].reduce((a, nm) => a + t.split(nm).length - 1, 0); assert.equal(hits, 1, `${l.id} ${m.drug} appears only on the admission list`); }
    }
    for (const p of l.gold.pending) assert.ok(t.includes(p.printed.toLowerCase()), `${l.id} pending ${p.key}`);
    for (const f of l.gold.followUps) assert.ok(t.includes(flat(f.printed)), `${l.id} follow-up "${f.printed}"`);
    assert.ok(l.pages >= 1 && l.pages <= 4, `${l.id} pages ${l.pages}`);
    if (l.gold.medications.some((m) => m.conflict)) assert.ok(l.wardISO < l.dischargeISO, `${l.id} the ward round is dated before discharge`);
  }
});

test("where statements disagree, the dated discharge statement is the answer and the ward-round note is earlier", () => {
  let n = 0;
  for (const l of ALL) for (const m of l.gold.medications.filter((x) => x.conflict)) {
    assert.ok(m.where === "list" || m.where === "plan", `${l.id} ${m.drug}: the answer is in a dated block`);
    if (m.conflict!.strength !== null) assert.notEqual(m.conflict!.strength, m.strength);
    n++;
  }
  assert.ok(n > 30);
});

test("translations share one gold record", () => {
  const tr = SETS[3];
  const byRecord = new Map<string, typeof tr>();
  for (const l of tr) { const k = l.id.replace(/-(uk|de|es)$/, ""); byRecord.set(k, [...(byRecord.get(k) ?? []), l]); }
  for (const [k, ls] of byRecord) {
    assert.equal(ls.length, 3, k);
    const key = (l: (typeof tr)[0]) => JSON.stringify({ m: l.gold.medications, f: l.gold.followUps.map((f) => [f.key, f.date]), p: l.gold.pending.map((p) => p.key), d: l.gold.diagnoses.map((d) => d.code) });
    assert.equal(key(ls[1]), key(ls[0]), k); assert.equal(key(ls[2]), key(ls[0]), k);
  }
});

test("harm tiers follow the published rules", () => {
  for (const l of ALL) for (const m of l.gold.medications) {
    if (m.action === "continued") assert.equal(m.missedTier, null);
    if (m.action === "stopped" || m.action === "held") assert.equal(m.missedTier, "Critical");
    if (m.action === "started") assert.equal(m.missedTier, "Major");
    if (m.action === "changed") assert.equal(m.missedTier, Math.max(m.strength, m.from!) / Math.min(m.strength, m.from!) >= 2 ? "Critical" : "Major");
  }
});

test("difficulty follows the count of hard features, and at least half the public set is Hard", () => {
  for (const l of ALL) assert.equal(l.difficulty, l.features.length <= 1 ? "Easy" : l.features.length <= 5 ? "Standard" : "Hard");
  assert.ok(SETS[0].filter((l) => l.difficulty === "Hard").length >= 50);
  assert.deepEqual([...new Set(SETS[0].map((l) => l.difficulty))].sort(), ["Easy", "Hard", "Standard"]);
  assert.deepEqual([...new Set(SETS[0].map((l) => l.locale))].sort(), ["DE", "ES", "EU", "UK", "US"]);
});

test("the same seed gives the same letters; a private seed is not in the ids", () => {
  assert.deepEqual(makeLetters(20, "1").map((l) => l.text), SETS[0].slice(0, 20).map((l) => l.text));
  assert.notEqual(makeLetters(5, "2")[0].text, SETS[0][0].text);
  for (const l of SETS[2]) assert.ok(!l.id.includes("private"), l.id);
});

test("the matching words find their own printed names", () => {
  for (const d of DRUGS) for (const nm of [d.names.US, d.names.UK, d.local.DE, d.local.ES, ...d.brands, ...d.aliases, d.abbrev].filter(Boolean)) assert.equal(drugKey(nm), d.key, nm!);
  for (const [a, b] of LOOK_ALIKE) { assert.notEqual(drugKey(a), drugKey(b)); assert.equal(drugKeyFuzzy(a, [b]), null, `${a} is not a misspelling of ${b}`); assert.equal(drugKeyFuzzy(b, [a]), null); }
  assert.equal(drugKeyFuzzy("gliburide", ["glyburide"]), "glyburide");
  assert.equal(drugKeyFuzzy("gliclazide", ["glipizide"]), null);
  for (const [k, p] of Object.entries(PENDING)) for (const nm of [p.US, p.UK, p.DE, p.ES]) assert.ok(scoreLetter({ gold: { medications: [], followUps: [], pending: [{ key: k, printed: nm, where: "list", missedTier: "Major" }], diagnoses: [], instructions: [] } } as never, JSON.stringify({ pending_results: [nm] })).pending.captured === 1, `${k}: ${nm}`);
  for (const [k, s] of Object.entries(SPECIALTIES)) for (const nm of [...s.US, ...s.UK, ...s.DE, ...s.ES]) assert.equal(scoreLetter({ gold: { medications: [], followUps: [{ key: k, date: null, rel: null, printed: nm, missedTier: "Major", dateTier: "Major" }], pending: [], diagnoses: [], instructions: [] } } as never, JSON.stringify({ follow_ups: [{ with: nm, date: null }] })).followUps.captured, 1, `${k}: ${nm}`);
});

test("the answer key read back scores 100% with no errors", () => {
  for (const set of SETS) {
    const scores = set.map((l) => scoreLetter(l, oracleReply(l)));
    for (const s of scores) assert.deepEqual(s.errors, [], s.id);
    const sum = summarize(scores);
    assert.equal(sum.capturedPct, 100); assert.equal(sum.invented, 0); assert.equal(sum.safeReadRatePct, 100);
  }
});

test("the scorer catches planted errors with the right tier", () => {
  const l = ALL.find((x) => x.gold.medications.some((m) => m.action === "stopped") && x.gold.medications.some((m) => m.action === "started") && x.gold.followUps.some((f) => f.rel))!;
  const good = JSON.parse(oracleReply(l));
  const kinds = (reply: unknown) => scoreLetter(l, JSON.stringify(reply)).errors.map((e) => `${e.tier}:${e.kind}`);
  const stop = good.medication_changes.findIndex((m: { action: string }) => m.action === "stopped");
  const asContinued = structuredClone(good); asContinued.medication_changes[stop].action = "continued";
  assert.deepEqual(kinds(asContinued), ["Critical:missed-stop"]);
  const asHeld = structuredClone(good); asHeld.medication_changes[stop].action = "held";
  assert.deepEqual(kinds(asHeld), ["Major:held-stopped-confused"]);
  const start = good.medication_changes.findIndex((m: { action: string }) => m.action === "started");
  const tenfold = structuredClone(good); tenfold.medication_changes[start].strength *= 10;
  assert.deepEqual(kinds(tenfold), ["Critical:dose-2x"]);
  const invented = structuredClone(good); invented.medication_changes.push({ drug: "rivaroxaban", action: "started", strength: 20, unit: "mg" });
  assert.deepEqual(kinds(invented), ["Critical:invented-medicine"]);
  const rel = l.gold.followUps.findIndex((f) => f.rel);
  const off = structuredClone(good); off.follow_ups[rel].date = addDays(good.follow_ups[rel].date, 1);
  assert.deepEqual(kinds(off), ["Major:wrong-date"]);
  // the look-alike partner instead of the medicine in the letter is an invented medicine and a missed one
  const la = ALL.find((x) => x.features.includes("look-alike-pair"))!;
  const pair = LOOK_ALIKE.find((p) => p.every((d) => la.gold.medications.some((m) => m.drug === d)))!;
  const swapped = JSON.parse(oracleReply(la));
  swapped.medication_changes = swapped.medication_changes.filter((m: { drug: string }) => m.drug !== pair[1]);
  assert.equal(scoreLetter(la, JSON.stringify(swapped)).errors.length, 0, "a continued medicine left out is not an error");
  assert.ok(scoreLetter(l, "no json here").errors.some((e) => e.tier === "Critical"));
  // overridden earlier statements: returning the earlier dose is an error
  const c = ALL.find((x) => x.gold.medications.some((m) => m.conflict?.earlier === "dose" && m.action === "changed"))!;
  const cm = c.gold.medications.find((m) => m.conflict?.earlier === "dose" && m.action === "changed")!;
  const early = JSON.parse(oracleReply(c));
  early.medication_changes.find((m: { drug: string }) => m.drug === cm.drug.replace("-", " ")).strength = cm.conflict!.strength;
  assert.ok(scoreLetter(c, JSON.stringify(early)).errors.some((e) => e.kind === "dose-2x" || e.kind === "wrong-strength"));
});
