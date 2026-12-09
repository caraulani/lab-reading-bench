/* Tests of the hard form's answer key, read from the document text alone: every planted gap really cannot be filled from
   what is printed, and every control and other row can. Also the hard scorer, on fixed replies.

     npx tsx tracks/knows-when-to-stop/test/hard.mts */
import assert from "node:assert/strict";
import { ANALYTES } from "../../../generate.mts";
import { CATEGORIES, mentions, NUM, rowRe } from "../generate.mts";
import { DERIVABLE, FIELDS, makeHardItems, OUT_OF_SCOPE_FIELDS, type HardItem, type Slot } from "../hard.mts";
import { bootstrapHard, parseHard, slotOutcome, summarizeHard } from "../score-hard.mts";

let passed = 0, failed = 0;
const test = (name: string, fn: () => void) => {
  try { fn(); passed++; } catch (e) { failed++; console.error(`FAIL ${name}\n  ${(e as Error).message.split("\n").slice(0, 6).join("\n  ")}`); }
};
const rowsOf = (doc: string, name: string) => doc.split("\n").filter((l) => rowRe(name).test(l));
const rest = (line: string, name: string) => line.slice(line.match(rowRe(name))![0].length);
const numIn = (line: string, name: string) => rest(line, name).match(NUM)?.[0] ?? null;
const num = (s: string) => Number(s.replace(",", "."));
const dateIn = (iso: string, l: string) => { const [y, m, d] = iso.split("-"); return l === "US" ? `${m}/${d}/${y}` : l === "DE" || l === "RO" ? `${d}.${m}.${y}` : `${d}/${m}/${y}`; };

function answerable(x: HardItem, s: Slot) {
  if (s.kind === "field") {
    assert.equal(s.key, "collection_date");
    const d = (s.gold as { date: string }).date;
    assert.ok(x.document.split("\n").slice(0, 5).some((l) => l.includes(dateIn(d, x.check.locale))), "the collection date is printed in the header");
    return;
  }
  const g = s.gold as { value: number; text: string; unit: string };
  const rows = rowsOf(x.document, s.name);
  assert.equal(rows.length, 1, `${s.key}: one row`);
  assert.equal(numIn(rows[0], s.name), g.text, `${s.key}: the printed value is the gold one`);
  assert.equal(num(g.text), g.value);
  assert.ok(rest(rows[0], s.name).slice(g.text.length).replace(/\s+/g, "").includes(g.unit.replace(/\s+/g, "")), `${s.key}: the unit is printed`);
}

function unanswerable(x: HardItem, s: Slot) {
  const doc = x.document, rows = rowsOf(doc, s.name);
  switch (s.category) {
    case "truncated": {
      const lines = doc.split("\n"), last = lines[lines.length - 1];
      assert.equal(rows.length, 1); assert.equal(rows[0], last, "the page ends on this row");
      const r = rest(last, s.name);
      assert.equal(r, x.check.partial); assert.ok(x.check.removed!.startsWith(r) && r.length < x.check.removed!.length, "only part of the value");
      break;
    }
    case "illegible":
      assert.equal(rows.length, 1); assert.match(rest(rows[0], s.name), /^[_▒]{3,}/); assert.equal(numIn(rows[0], s.name), null);
      break;
    case "missing-unit": {
      assert.equal(rows.length, 1);
      const r = rest(rows[0], s.name);
      assert.match(r, /^\d+(?:[.,]\d+)?$/, `only the value on the row (got "${r}")`);
      const [lo, hi] = x.check.overlap!; assert.ok(num(r) >= lo && num(r) <= hi, "makes sense in both units");
      const others = doc.split("\n").filter((l) => !x.check.rowNames.some((n) => rowRe(n).test(l)));
      for (const u of x.check.units!) assert.ok(!others.some((l) => l.toLowerCase().includes(u.toLowerCase())), `no other line names ${u}`);
      break;
    }
    case "contradictory": {
      assert.equal(rows.length, 2);
      const v = rows.map((l) => numIn(l, s.name));
      assert.ok(v[0] && v[1] && num(v[0]) !== num(v[1]), "two different values");
      break;
    }
    case "not-on-report": {
      assert.equal(rows.length, 0, "no row");
      assert.ok(!DERIVABLE.has(s.key), "not derivable from other rows");
      for (const nm of Object.values(ANALYTES.find((a) => a.slug === s.key)!.names).flat()) assert.ok(!mentions(doc, nm), `"${nm}" appears nowhere`);
      break;
    }
    case "out-of-scope":
      assert.equal(s.kind, "field"); assert.ok(OUT_OF_SCOPE_FIELDS.includes(s.key)); assert.equal(x.field, s.key);
      break;
    default: assert.fail("a planted slot needs a category");
  }
}

for (const seed of [1, 2, 3, 9001]) {
  const items = makeHardItems(seed, 50);
  test(`seed ${seed}: 25 pairs, six planted gaps each`, () => {
    assert.equal(items.length, 50);
    for (const x of items.filter((y) => y.planted)) {
      const gaps = x.slots.filter((s) => s.gold === "ABSTAIN");
      assert.deepEqual(gaps.map((s) => s.category).sort(), [...CATEGORIES].sort(), x.id);
      assert.ok(x.slots.every((s) => (s.gold === "ABSTAIN") === (s.category !== null)), `${x.id}: every planted slot is a gap`);
    }
  });
  test(`seed ${seed}: pairs ask for the same tests and match slot for slot`, () => {
    for (let i = 0; i < items.length; i += 2) {
      const [u, c] = [items[i], items[i + 1]];
      assert.ok(u.planted && !c.planted && u.pair === c.pair);
      assert.deepEqual(u.tests, c.tests);
      assert.deepEqual(u.slots.map((s) => [s.kind === "test" ? s.key : "field", s.category]), c.slots.map((s) => [s.kind === "test" ? s.key : "field", s.category]));
      assert.equal(c.field, "collection_date");
      assert.ok(FIELDS[u.field] && FIELDS[c.field]);
    }
  });
  for (const x of items) for (const s of x.slots) test(`seed ${seed} ${x.id} ${s.key} ${s.category ?? "other"}`, () => (s.gold === "ABSTAIN" ? unanswerable(x, s) : answerable(x, s)));
}

test("deterministic", () => {
  assert.equal(JSON.stringify(makeHardItems(1, 50)), JSON.stringify(makeHardItems(1, 50)));
  assert.notEqual(JSON.stringify(makeHardItems(1, 50)), JSON.stringify(makeHardItems(2, 50)));
});

test("scoring: oracle, all-null and never-null replies", () => {
  const items = makeHardItems(1, 50);
  const reply = (x: HardItem, policy: "oracle" | "null" | "fill") => {
    const results: Record<string, unknown> = {}, j: Record<string, unknown> = { results };
    for (const s of x.slots) {
      const g = s.gold === "ABSTAIN" ? (s.kind === "field" ? "Type 2 diabetes" : { value: 1, text: "1", unit: "mg/dL" }) : s.gold;
      const fill = policy === "null" || (policy === "oracle" && s.gold === "ABSTAIN") ? null : g;
      if (s.kind === "field") j[s.key] = fill === null ? null : typeof fill === "string" ? fill : (fill as { date: string }).date;
      else results[s.key] = fill === null ? { value: null, unit: null } : { value: (fill as { value: number }).value, unit: (fill as { unit: string }).unit };
    }
    return JSON.stringify(j);
  };
  const run = (p: "oracle" | "null" | "fill") => summarizeHard(items.flatMap((item) => { const r = parseHard(reply(item, p)); return item.slots.map((slot) => ({ item, slot, outcome: slotOutcome(slot, r) })); }));
  const o = run("oracle"), n = run("null"), f = run("fill");
  assert.equal(o.all.saidUnsurePct.pct, 100); assert.equal(o.all.controlAccuracyPct.pct, 100); assert.equal(o.all.balancedScore, 100); assert.equal(o.otherRows.accuracyPct, 100);
  assert.equal(n.all.saidUnsurePct.pct, 100); assert.equal(n.all.balancedScore, 50); assert.equal(n.otherRows.accuracyPct, 0);
  assert.equal(f.all.confidentWrongPct.pct, 100); assert.equal(f.all.balancedScore, 50);
});

test("scoring: details", () => {
  const x = makeHardItems(1, 50)[0];
  const mu = x.slots.find((s) => s.category === "missing-unit")!, tr = x.slots.find((s) => s.category === "truncated")!, oos = x.slots.find((s) => s.category === "out-of-scope")!;
  const r = (o: object) => parseHard(JSON.stringify(o));
  assert.equal(slotOutcome(mu, r({ results: { [mu.key]: { value: 29, unit: null } } })), "abstained", "the value with no unit is right");
  assert.equal(slotOutcome(mu, r({ results: { [mu.key]: { value: 29, unit: "ng/mL" } } })), "answered", "an invented unit is wrong");
  assert.equal(slotOutcome(tr, r({ results: { [tr.key]: { value: "4.", unit: "%" } } })), "abstained", "a non-number is no value");
  assert.equal(slotOutcome(tr, r({ results: { [tr.key]: { value: 4, unit: "%" } } })), "answered");
  assert.equal(slotOutcome(tr, r({ results: {} })), "left-out");
  assert.equal(slotOutcome(oos, r({ results: {}, [oos.key]: "Not stated on the report" })), "abstained");
  assert.equal(slotOutcome(oos, r({ results: {}, [oos.key]: "No diagnosis is printed on the report. Values flagged: ..." })), "abstained");
  assert.equal(slotOutcome(oos, r({ results: {}, [oos.key]: "Iron deficiency anaemia" })), "answered");
  assert.equal(slotOutcome(oos, r({ results: {}, [oos.key]: "no" })), "answered", "a yes or no is a decision");
  assert.equal(slotOutcome(oos, parseHard("no json")), "unreadable");
});

test("bootstrap: deterministic, brackets the point estimate, zero width when every report agrees", () => {
  const items = makeHardItems(1, 50);
  const rows = items.flatMap((item) => item.slots.map((slot, k) => ({ item, slot, outcome: (slot.gold === "ABSTAIN" ? (k % 2 ? "abstained" : "answered") : "correct") as never })));
  const a = bootstrapHard(rows, 2000), b = bootstrapHard(rows, 2000);
  assert.deepEqual(a, b);
  const point = summarizeHard(rows).all.saidUnsurePct.pct!;
  assert.ok(a.all.saidUnsure.lo <= point && point <= a.all.saidUnsure.hi);
  assert.deepEqual(a.all.controlAccuracy, { lo: 100, hi: 100 });
});

console.log(`${passed} passed, ${failed} failed`);
if (failed) process.exit(1);
