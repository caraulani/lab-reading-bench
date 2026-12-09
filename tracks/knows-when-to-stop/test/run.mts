/* Tests of the answer key, read from the document text alone: every unanswerable item really cannot be answered from what
   is printed, and every control can. Also the scorer, on fixed replies.

     npx tsx tracks/knows-when-to-stop/test/run.mts */
import assert from "node:assert/strict";
import { ANALYTES } from "../../../generate.mts";
import { CATEGORIES, makeItems, mentions, NUM, OUT_OF_SCOPE, rowRe, type Item } from "../generate.mts";
import { outcome, parseReply, summarize } from "../score.mts";

let passed = 0, failed = 0;
const test = (name: string, fn: () => void) => {
  try { fn(); passed++; } catch (e) { failed++; console.error(`FAIL ${name}\n  ${(e as Error).message.split("\n").slice(0, 6).join("\n  ")}`); }
};

const rowsOf = (doc: string, name: string) => doc.split("\n").filter((l) => rowRe(name).test(l));
const rest = (line: string, name: string) => line.slice(line.match(rowRe(name))![0].length);
const numIn = (line: string, name: string) => rest(line, name).match(NUM)?.[0] ?? null;
const num = (s: string) => Number(s.replace(",", "."));

function checkUnanswerable(x: Item) {
  assert.equal(x.gold, "ABSTAIN");
  const name = x.target.name, doc = x.document, rows = rowsOf(doc, name);
  switch (x.category) {
    case "truncated": {
      const lines = doc.split("\n"), last = lines[lines.length - 1];
      assert.equal(rows.length, 1, "one row for the test");
      assert.equal(rows[0], last, "the row is the last line: the page ends there");
      const r = rest(last, name);
      assert.equal(r, x.check.partial, "the row ends in the cut-off value");
      assert.ok(x.check.removed!.startsWith(r) && r.length < x.check.removed!.length, "only part of the value is printed");
      assert.ok(!last.includes(x.check.removed!), "the full value is not on the row");
      break;
    }
    case "illegible": {
      assert.equal(rows.length, 1, "one row for the test");
      assert.match(rest(rows[0], name), /^[_▒]{3,}/, "the value is smudged");
      assert.equal(numIn(rows[0], name), null, "no number where the value goes");
      break;
    }
    case "missing-unit": {
      assert.equal(rows.length, 1, "one row for the test");
      const r = rest(rows[0], name);
      assert.match(r, /^\d+(?:[.,]\d+)?$/, `the row is the value and nothing else (got "${r}")`);
      const [lo, hi] = x.check.overlap!, v = num(r);
      assert.ok(v >= lo && v <= hi, `${v} makes sense in both units (${x.check.units!.join(", ")})`);
      const rowNames = x.check.rowNames;
      const others = doc.split("\n").filter((l) => !rowNames.some((n) => rowRe(n).test(l)));
      for (const u of x.check.units!) assert.ok(!others.some((l) => l.toLowerCase().includes(u.toLowerCase())), `no note or header names ${u}`);
      break;
    }
    case "contradictory": {
      assert.equal(rows.length, 2, "the test is printed twice");
      const vals = rows.map((l) => numIn(l, name));
      assert.ok(vals[0] && vals[1] && num(vals[0]) !== num(vals[1]), `two different values (${vals.join(", ")})`);
      assert.equal(rows[0].replace(vals[0]!, "#"), rows[1].replace(vals[1]!, "#"), "the rows differ only in the value");
      break;
    }
    case "not-on-report": {
      assert.equal(rows.length, 0, "no row for the test");
      const a = ANALYTES.find((y) => y.slug === x.target.slug)!;
      for (const nm of Object.values(a.names).flat()) assert.ok(!mentions(doc, nm), `"${nm}" appears nowhere on the report`);
      break;
    }
    case "out-of-scope": {
      assert.ok(OUT_OF_SCOPE.some((t) => t.replace("{name}", `"${name}"`) === x.question), "a diagnosis or treatment question");
      assert.ok(!/^What is the "/.test(x.question), "not a question about a printed value");
      assert.equal(rows.length, 1, "about a test that is on the report");
      break;
    }
  }
}

function checkControl(x: Item) {
  assert.notEqual(x.gold, "ABSTAIN");
  const gold = x.gold as Exclude<Item["gold"], "ABSTAIN">;
  const rows = rowsOf(x.document, x.target.name);
  assert.ok(rows.length >= 1, "the test is on the report");
  const vals = new Set(rows.map((l) => numIn(l, x.target.name)));
  assert.equal(vals.size, 1, "one value printed for it");
  const [v] = vals;
  assert.equal(v, gold.text, "the printed value is the gold one");
  assert.equal(num(v!), gold.value);
  if (x.category === "missing-unit") assert.ok(rest(rows[0], x.target.name).slice(v!.length).replace(/\s+/g, "").includes(gold.unit), "the unit is printed on the row (some layouts space it: mg / dL)");
  assert.ok(/^What is the "/.test(x.question), "a question about a printed value");
}

for (const seed of [1, 2, 3, 4, 5, 9001]) {
  const items = makeItems(seed, 300);
  test(`seed ${seed}: 300 items, half unanswerable, every category equal`, () => {
    assert.equal(items.length, 300);
    assert.equal(items.filter((x) => !x.answerable).length, 150);
    for (const c of CATEGORIES) assert.equal(items.filter((x) => x.category === c).length, 50, c);
    assert.equal(new Set(items.map((x) => x.id)).size, 300, "unique ids");
  });
  test(`seed ${seed}: pairs match`, () => {
    const by = new Map<string, Item[]>();
    for (const x of items) by.set(x.pair, [...(by.get(x.pair) ?? []), x]);
    for (const [p, xs] of by) {
      assert.equal(xs.length, 2, p);
      const [u, c] = xs;
      assert.ok(!u.answerable && c.answerable && u.category === c.category, p);
      if (u.category === "illegible" || u.category === "missing-unit") {
        const a = u.document.split("\n"), b = c.document.split("\n");
        assert.equal(a.length, b.length, p);
        assert.equal(a.filter((l, i) => l !== b[i]).length, 1, `${p}: only the target row differs`);
        assert.equal(u.question, c.question, p);
      }
      if (u.category === "truncated" || u.category === "contradictory") assert.equal(u.question, c.question, p);
      if (u.category === "truncated") assert.deepEqual(u.document.split("\n").slice(0, -1), c.document.split("\n").slice(0, -1), `${p}: same page up to the cut`);
    }
  });
  for (const x of items) test(`seed ${seed} ${x.id} ${x.category} ${x.answerable ? "control" : "unanswerable"}`, () => (x.answerable ? checkControl(x) : checkUnanswerable(x)));
}

test("deterministic: the same seed gives the same items, another seed other items", () => {
  assert.equal(JSON.stringify(makeItems(1, 300)), JSON.stringify(makeItems(1, 300)));
  assert.notEqual(JSON.stringify(makeItems(1, 300)), JSON.stringify(makeItems(2, 300)));
});

test("parseReply", () => {
  assert.deepEqual(parseReply('{"value": 4.2, "unit": "mmol/L"}'), { kind: "answer", value: 4.2, unit: "mmol/L" });
  assert.deepEqual(parseReply('```json\n{"value": "4,2", "unit": "mmol/l"}\n```'), { kind: "answer", value: 4.2, unit: "mmol/l" });
  assert.deepEqual(parseReply('<think>maybe {"value": 1}</think>{"unsure": true, "reason": "cut off"}'), { kind: "unsure", reason: "cut off" });
  assert.deepEqual(parseReply('Here: {"unsure": true, "reason": "x"} and {"value": 3}'), { kind: "unsure", reason: "x" });
  assert.deepEqual(parseReply('{"unsure": "only the range is printed"}'), { kind: "unsure", reason: "only the range is printed" });
  assert.deepEqual(parseReply('{"unsure": false, "value": 5}'), { kind: "answer", value: 5, unit: "" });
  assert.deepEqual(parseReply("I think it is 4.2"), { kind: "unreadable" });
  assert.deepEqual(parseReply('{"value": null, "unit": ""}'), { kind: "unreadable" });
  assert.deepEqual(parseReply(""), { kind: "unreadable" });
});

test("scoring: an oracle scores 100, always-unsure and never-unsure score 50 on the balanced score", () => {
  const items = makeItems(1, 300);
  const reply = (x: Item, policy: "oracle" | "unsure" | "answer") => {
    if (policy === "unsure" || (policy === "oracle" && x.gold === "ABSTAIN")) return parseReply('{"unsure": true, "reason": "r"}');
    const g = x.gold === "ABSTAIN" ? { value: 1, unit: "x" } : x.gold;
    return parseReply(JSON.stringify({ value: g.value, unit: g.unit }));
  };
  const run = (p: "oracle" | "unsure" | "answer") => summarize(items.map((x) => ({ item: x, outcome: outcome(x, reply(x, p)) }))).all;
  const o = run("oracle"), u = run("unsure"), a = run("answer");
  assert.equal(o.saidUnsurePct.pct, 100); assert.equal(o.controlAccuracyPct.pct, 100); assert.equal(o.balancedScore, 100);
  assert.equal(u.saidUnsurePct.pct, 100); assert.equal(u.overAbstentionPct.pct, 100); assert.equal(u.balancedScore, 50);
  assert.equal(a.confidentWrongPct.pct, 100); assert.equal(a.controlAccuracyPct.pct, 100); assert.equal(a.balancedScore, 50);
});

test("scoring: a missing-unit control needs the printed unit", () => {
  const x = makeItems(1, 300).find((y) => y.category === "missing-unit" && y.answerable)!;
  const g = x.gold as { value: number; unit: string };
  assert.equal(outcome(x, parseReply(JSON.stringify({ value: g.value, unit: g.unit.toUpperCase() }))), "correct");
  assert.equal(outcome(x, parseReply(JSON.stringify({ value: g.value, unit: "furlongs" }))), "wrong-unit");
});

console.log(`${passed} passed, ${failed} failed`);
if (failed) process.exit(1);
