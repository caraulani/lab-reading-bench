# Track 2: Units and dosing

Part of LifeFrom AI Benchmarks. This track tests whether an AI model gets medical arithmetic right: converting a lab value
between SI and conventional units, working out a weight-based dose, a volume to draw up, or an infusion rate, and not
falling for unit-prefix traps (mcg vs mg, mmol vs µmol, g/L vs g/dL). Every item has one computed answer with a unit.
No AI grades anything.

## What is in it

| Category | What the item asks | Source of the answer |
|---|---|---|
| conversion | A lab value from SI to conventional units or back, for all 25 analytes in [docs/conversion-factors.md](../../docs/conversion-factors.md) (24 linear factors plus HbA1c NGSP/IFCC), drawn low, normal, high or critical | The factors already checked against PubChem, CIAAW and CDC NHANES (factors.mts) |
| dosing | The model reads a verbatim label excerpt and applies it to a patient and an order: weight-based doses, daily doses split into doses, caps that bind, weight and age cut-offs, renal-adjustment lookups from the label tables, volumes from the stocked concentration, tablet strength choice | FDA labels from DailyMed (drugs.mts) |
| infusion | The same, for rates: mcg/kg/min and mg/min to mL/h and back, bags given as mg in mL, bag duration, and multi-step orders (dose by weight and renal function, then diluted volume, then pump rate) | FDA labels from DailyMed |
| prefix | mcg vs mg, mmol vs µmol, g/L vs g/dL vs mg/dL, ng/dL vs ng/mL, mcg/dL vs µg/L, mcg/min vs mg/h | SI prefixes, and the labels' own strengths |

Dosing and infusion items never state the rule in the question. The prompt is the label excerpt (cut word for word
from the saved label, `EXCERPTS` in drugs.mts), then the patient and the order, then the question, as a pharmacist
would meet it. About 30% of them, and 20% of conversions, write the patient and order in UK/EU notation: decimal
commas, no thousands separators, "micrograms", "ml", "ml/hour" (the excerpt stays as the FDA label prints it).

Each item holds: `id`, `prompt` (a clinician-style question or a printed lab line), `answer` (value and unit),
`tolerance`, `difficulty` with the `features` it is computed from, `harm` (the tier rule), `source` (factor and its
citation, or the label's setid, SPL version, URL and the exact sentences used), and `meta`.

The public set is `items/public-seed1.json`: seed 1, 300 items (120 conversion, 75 dosing, 60 infusion, 45 prefix;
98 Easy, 63 Standard, 139 Hard, so 67% Standard or Hard; 61 templates; 135 with a label excerpt; 67 in UK/EU
notation). Every analyte appears in both directions.

## Sources

Sixteen FDA labels, each fetched from DailyMed on 9 Dec 2026 and saved as text in `sources/dailymed/` (the first line
names the setid, SPL version and effective date). Items use only rules quoted word for word in `drugs.mts`.

| Drug | Product (setid) | Rules used |
|---|---|---|
| amoxicillin | Sandoz capsules/tablets/suspension (13bd4214-9b7f-425b-af5f-fc1ddc678230) | 25 or 20 mg/kg/day, 45 or 40 mg/kg/day under 40 kg; 125-400 mg/5 mL |
| acetaminophen injection | OFIRMEV (9a38f63a-8852-6dab-e053-2a95a90a90d6) | 15 mg/kg, 1000 mg at 50 kg and over, 75 mg/kg/day, neonates 12.5 mg/kg and 50 mg/kg/day; 10 mg/mL |
| ibuprofen injection | CALDOLOR (1eaa7790-f1a1-4f51-b10a-cbbaf033f684) | 10 mg/kg up to 400 mg; 40 mg/kg or 2,400 mg a day; infants up to 100 mg; 100 mg/mL vial, 4 mg/mL or less |
| gentamicin | Hospira 40 mg/mL (977180b3-a222-4282-d485-4a3217674305) | 3 and 5 mg/kg/day in three doses; renal: interval = serum creatinine x 8 hours, reduced dose = usual dose / serum creatinine, and Table 2 (percent of the usual dose by serum creatinine) |
| vancomycin | Civica (fb999465-0e30-49b9-8452-aa94e1a140d3) | 10 mg/kg q6h; 5 mg/mL; 10 mg/min or 60 minutes, whichever is longer; renal dose table |
| enoxaparin | Sanofi-Aventis (20635579-c92d-4f6c-a332-1096d51002f2) | 1 mg/kg q12h, 1.5 mg/kg daily; 1 mg/kg once daily at creatinine clearance under 30 (Table 1); STEMI cap of 100 mg for the first two doses |
| dopamine | Hospira premix (08f23f6e-150d-45ea-098e-f2edf64c21a1) | mL/h formula; 1,600 and 3,200 mcg/mL |
| dobutamine | Hospira premix (9943a961-3b50-4847-8a84-d8414ce38daa) | mL/h formula; bags of 250, 500 and 1,000 mg in 250 mL |
| norepinephrine | Sandoz (728734e7-1684-4b37-980c-f1dfd408b436) | 8 to 12 and 2 to 4 mcg/min; 4 mg in 1,000 mL = 4 mcg/mL |
| amiodarone injection | Slate Run (3a53668c-adda-44c2-a743-e79e467437e3) | 15, 1 and 0.5 mg/min; 1.5, 1.8 and 1 to 6 mg/mL |
| ceftriaxone | Hospira bulk package (36c07ebf-b091-483e-b2c4-f0fc0c2b4186) | 50 to 75 mg/kg/day up to 2 g; meningitis 100 mg/kg/day up to 4 g; 100 mg/mL |
| cefazolin | Civica (1367568c-7d27-479f-a4c5-58e99942f686) | up to 100 mg/kg/day in 3 or 4 doses; pediatric renal Table 5 (60%, 25%, 10% of the daily dose) |
| ondansetron injection | Hospira 2 mg/mL (6a11f61b-2318-4382-2b91-4366e4bb53fa) | 0.15 mg/kg up to 16 mg; 0.1 mg/kg at 40 kg or less, 4 mg above |
| acyclovir injection | AuroMedics 50 mg/mL (d3ab226c-677d-4cb7-85cb-1c2e5012f40d) | 5, 10 and 20 mg/kg q8h; renal Table 5 (percent of dose and interval by creatinine clearance); 7 mg/mL over 1 hour |
| levothyroxine | Alvogen tablets (4ddcaec1-a58f-340b-9bc1-bbe048b8c885) | 1.6 mcg/kg/day; pediatric mcg/kg/day by age; the 12 tablet strengths |
| digoxin injection | Hikma via Henry Schein (98d2ad5b-9ffa-4456-9a01-567636c3a4d2) | 250 mcg/mL; maintenance = loading dose x (14 + CrCl/5)/100 |

Each label's page is `https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=<setid>`. The digoxin label's loading-dose
tables are images in the SPL file, so only its stated strength and maintenance formula are used.

## Metrics

All scoring is in `score.mts` and is deterministic. The reply's last `{"value", "unit"}` object is read. The value is
converted into the asked unit by SI prefixes (`units.mts`), so 0.25 mg for 250 mcg is right.

- **Headline: % of calculations within tolerance.** ±1% of the answer, or exact where the question states a rounding
  rule (nearest 0.1 mL, nearest tablet strength).
- **10x-or-worse errors per 1,000 items**: the answer is 10 times too big or too small, or worse.
- **Critical-tier errors per 1,000 items.**

Harm tier of a wrong answer: **Critical** if it is off by 2x or more (in either direction) or its unit is of another
kind or cannot be read (mg where mg/h was asked, % where mmol/mol was asked); **Major** if it is outside the tolerance
but less than 2x off. A bare number with no unit is always wrong and is counted on its own ("no unit"); it is Major
unless the number itself is 2x or more off, then Critical. A reply with no usable answer counts against the headline
but gets no tier. A failed call (budget,
provider error) is left out and reported as a crash. Two unit readings are lenient on purpose: "mg/day" for a daily
total asked in mg, and "/dose" endings, are read as the asked unit.

## Difficulty

Computed from the item's features (`difficulty()` in generate.mts), never by hand. One point for each arithmetic
operation after the first, and one point each for: a cap or cut-off that decides the answer, a prefix change, a
reverse calculation (pump rate back to dose), a distractor (numbers in the text that must not be used, such as a
reference range or a rule for another weight), a stated rounding rule, a rule that must be found in a label excerpt,
a row that must be picked from a label table or list, and UK/EU notation. **Easy** is 0 points, **Standard** 1 or 2,
**Hard** 3 or more.

## How to run

From the repository root:

    npx tsx tracks/units-dosing/generate.mts --seed 1 --n 300 --out tracks/units-dosing/items/public-seed1.json
    npx tsx --test tracks/units-dosing/test/answer-key.test.mts
    set -a; source ~/.config/openrouter/env; set +a
    MODEL=qwen/qwen4-35b-a3b BUDGET_USD=0.5 npx tsx tracks/units-dosing/score.mts --items tracks/units-dosing/items/public-seed1.json

`reader.mts` follows `readers/openrouter.mts`: `API_BASE` (any OpenAI-compatible endpoint; a local one needs no key),
`MODEL`, `BUDGET_USD`, `MIN_BALANCE_USD`, `REASONING_EFFORT`, `MAX_TOKENS`, temperature 0, one retry. Replies are cached
in `cache/<model>/<item id>-<hash of system prompt and item text>.txt` with a `.meta.json` (provider, usage, cost).
Each result records the reasoning setting and, per item, reasoning and completion tokens from that usage. `OFFLINE=1`
rescores from the cache. Results go to `results/tracks/units-dosing/<date>-<model>.md` and `.json` at the repo root.
`--reader tracks/units-dosing/test/oracle-reader.mts` returns the answer key and must score 100%.

The system prompt is in `prompt.md`; its SHA-256 is written into every result, and the cache key includes it, so a
changed prompt never reuses an old reply. It asks for JSON only, like Track 1. It is not preregistered yet: it will be
fixed and preregistered before the first published run.

Hidden sets are made with the same generator and a private seed (`--seed <private>`). Item i depends only on the seed and
i, so any seed gives a full, reproducible set.

## Tests of the answer key

`test/answer-key.test.mts` checks that every factor equals the one in `generate.mts` and in docs/conversion-factors.md,
agrees with its independent molar-mass value to within 0.1% and round-trips; that HbA1c agrees with the NGSP master
equation; that every quoted label sentence is in the saved label text; that the rules reproduce the labels' worked
examples and tables (every excerpt is verbatim and free of em dashes; the acyclovir, cefazolin, levothyroxine,
amoxicillin, enoxaparin and dobutamine tables used by the generator match the label text; the two gentamicin renal
worked examples and Table 2 row by row; dopamine and dobutamine mL/h examples, amiodarone Table 1, gentamicin Table 1, cefazolin pediatric
Tables 6 to 9, the vancomycin renal table, the Caldolor dilution examples, enoxaparin syringe strengths); that items are
deterministic, well formed, at least 40% Standard or Hard, and agree with an independent recomputation from their
inputs and the label tables (no creatinine clearance sits on a table boundary); and that the scorer's tolerance, tiers, 10x
rule and unit handling behave as stated.

## Limits

- Label excerpts are cut from flattened SPL text, so tables read as runs of words and numbers, much as a pasted label
  does. Where a label rule is ambiguous (amoxicillin's renal table, which leaves the dose to severity) it is not used. Excerpts
  are quoted exactly, so they may contain characters our own writing avoids (gentamicin Table 2 uses em dashes).
- Conversion items do not give the factor, so a model using another published convention (folate as
  5-methyltetrahydrofolate, vitamin D2) is marked wrong; docs/conversion-factors.md explains the convention used.
- Answers must carry a unit. A right number with no unit, or with "mg" where "mg/h" was asked, is a unit error.
- English only, clean text only, decimal points only. Photos, decimal commas and other languages belong to track 6.
- One label per drug. Other manufacturers' labels for the same drug can differ in strengths or wording.
- Weights and ages are drawn to be plausible, not from real patients.

## Changes before preregistration (9 Dec 2026)

Nothing is preregistered yet. After the first smoke runs, on the coordinator's decisions: the prompt asks for JSON only
(it allowed working before); a bare number with no unit is Major unless 2x or more off, and is counted separately;
dosing and infusion items no longer state the rule and instead print the label excerpt, with multi-step orders,
renal-table lookups, caps that bind and UK/EU notation. The smoke-run replies were discarded.

## Smoke run (9 Dec 2026, public set, OpenRouter, JSON-only prompt)

| Model | Reasoning (mean tokens per item) | Within tolerance | 10x per 1,000 | Critical per 1,000 | Conversion | Dosing | Infusion | Prefix | Cost |
|---|---|---|---|---|---|---|---|---|---|
| qwen/qwen4-35b-a3b | provider default; 90.5 | 98.7% | 0 | 6.7 | 98.3% | 98.7% | 98.3% | 100% | $0.019 |
| google/gemma-4-26b-a4b-it | provider default; 0 | 62.3% | 83.3 | 213.3 | 75% | 56% | 25% | 88.9% | $0.009 |

Qwen reasons before answering on every item (hidden reasoning tokens, recorded per item in the result files); Gemma
answers straight away, and without written working its
multi-step and infusion answers collapse. With the earlier prompt that allowed working, Gemma scored 96.3% on the
easier item set. Details in `results/tracks/units-dosing/`.
