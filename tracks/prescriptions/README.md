# Track 4: Prescriptions and medication lists

Can a model read a prescription, a pharmacy label, an e-prescription or a clinic medication list and get every medicine right: the drug, its strength, the form, the route, how often, for how long, how much each time, the daily maximum and a taper schedule?

The documents are synthetic and made from known lines, so the right reading of every field is known and scoring is exact. No person or model grades anything.

**Status (9 Dec 2026): nothing in this track is preregistered yet.** The prompt (`prompt.md`, v2), the fields, the tiers and the scoring rules below may still change before the first preregistered run. The smoke results at the end are exploratory.

## What it tests
For every medication line the reader returns ten fields, defined in `prompt.md`:
- **drug:** the ingredient, or both ingredients of a combination product;
- **strength** (two numbers for a combination) and **unit**;
- **form**;
- **route**;
- **frequency**;
- **duration** (days stated, or the whole of a taper);
- **dose** and **dose_unit** (the amount each time);
- **max_per_day** (a printed maximum per 24 hours);
- **taper** (the first and last daily dose of a reducing schedule).

The last two are null when the document prints none.

**Document types (four)**
- **printed prescription:** a clinic header, items with "Sig:" or plain directions, the quantity and the refills;
- **pharmacy label:** US labels in capitals with "RX#", QTY and refills; UK and EU dispensing labels;
- **clinic medication list:** 3 to 8 medicines, as a table or as a list;
- **e-prescription:** a NewRx-style message with Drug Description, Quantity, Directions, Refills and Substitutions.

**Styles (three)**
- **US:** mm/dd/yyyy dates and Sig shorthand.
- **UK:** dd/mm/yyyy dates, "Take ONE tablet", OD/BD/TDS/QDS, nocte and mane, "microgram" spelled out, and "4 hrly".
- **EU:** English text with decimal commas, dd.mm.yyyy dates and "2x daily".

Every document also carries numbers that are not medications: phone numbers, NPI or registration numbers, Rx numbers, MRNs, quantities, refills and dates.

**Hard cases.** At least half of the documents are Hard (100 of 150 in the public set). They carry one or more of these:
- error-prone abbreviations and dose designations from the ISMP list, which ISMP's licence keeps out of this repository (see Sources);
- look-alike and sound-alike drug pairs from the ISMP list, usually both on the same list, often in tall man letters or as brands;
- brand-only names, including combination brands;
- two-ingredient combination products with both strengths printed, in either order (amlodipine/benazepril, lisinopril/hydrochlorothiazide, losartan/hydrochlorothiazide, valsartan/hydrochlorothiazide, amoxicillin/clavulanate, acetaminophen/hydrocodone, metformin/sitagliptin, hydrochlorothiazide/triamterene, sacubitril/valsartan);
- **tapers:** prednisone or prednisolone 5 mg tablets, for example 40 mg reducing by 5 mg every 3 days. The first and last dose and the total days are scored.
- **split tablets:** "1/2 tablet", "half a tablet", "half of a 25 mg tablet";
- **liquid doses given in mg** that must be returned in mL from the printed concentration;
- **weekly methotrexate**, where reading it as daily is a Critical error;
- **as-needed medicines with a printed daily maximum** ("max 4 tablets per day", "N.T.E. 6 tablets/24 h");
- **handwritten-style shorthand:** "1po bid x7days", "ii tabs po tid", "1tab po qhs";
- **UK and EU notation:** decimal commas, microgram and microg, nocte, mane, "6 hrly";
- **micrograms printed for an mg product.**

## Sources
Every answer comes from one of these sources, fetched on 9 Dec 2026. The generator reads only cached files, so documents never depend on the network.

| What | Source | Where it is kept |
|---|---|---|
| Drugs, strengths, units, dose forms, brands, salts | RxNorm through the public RxNav API ([rxnav.nlm.nih.gov/REST](https://rxnav.nlm.nih.gov/REST/)), RxNorm Current Prescribable Content | `data/rxnorm-2026-12-09.json`, `data/rxnorm-combos-2026-12-09.json` |
| Route of injectables | FDA label, `openfda.route` ([api.fda.gov](https://api.fda.gov/drug/label.json)) | `data/rxnorm-2026-12-09.json` |
| Weekly methotrexate read as daily is Critical | FDA label for methotrexate tablets, via openFDA (DailyMed set id in the file) | `data/fda-2026-12-09.json` |
| Error-prone abbreviations and dose designations | ISMP List of Error-Prone Abbreviations, Symbols, and Dose Designations (2024) | private folder only |
| Look-alike and sound-alike names | ISMP List of Confused Drug Names (June 2024) | private folder only |
| Standard Sig shorthand (bid, tid, qid, qhs, hs, nocte, prn, po, q4h to q12h, QWK, q.a.m., N.T.E., SL, IM, subcut, TDS, QDS) | [Minnesota Board of Pharmacy, Partial list of prescription abbreviations](https://www.mn.gov/boards/assets/prescription%20abbreviations_tcm21-26882.pdf) | `data/lists-2026-12-09.json` |
| UK and Australian notation (mane, night, 4 hrly, microgram, microg, subling) | [Government of Western Australia, Department of Health: Acceptable Prescribing Terms and Abbreviations](https://fhhs.health.wa.gov.au/~/media/Files/Corporate/general-documents/WATAG/WAMSG/Acceptable-Prescribing-Terms-and-Abbreviations-Poster.pdf) | `data/lists-2026-12-09.json` |

**ISMP material.** The ISMP licence does not allow the lists to be redistributed, so this repository holds no ISMP-derived list and no quotes from it.
- **In the repository:** the citations and the SHA-256 checksums of both ISMP PDFs (in `data/lists-2026-12-09.json`), and the item tags on each document line (`look-alike`, `ismp-abbreviation:<token>`, `ismp-designation:<id>`).
- **In the private folder:** the ISMP entries, their evidence and the PDFs. The folder is `ISMP_DIR`, by default `/Volumes/BIG VAULT/lifefrom-bench/private/ismp`.
- **`fetch-lists.mts`** reads `ISMP_DIR/entries.json` and checks every entry's evidence against the downloaded PDF text. It then writes the checked entries to `ISMP_DIR/ismp-<date>.json`.
- **Without that folder:**
  - the committed public set (`sets/seed-1/`) can still be scored;
  - new documents cannot be generated;
  - the tests that check ISMP sources are skipped with a message.

**The drug list.**
- **Single drugs:** 75 common outpatient ingredients are named in `fetch-rxnorm.mts`. 73 had prescribable single-ingredient products in the kept dose forms: 644 clinical drugs and 555 branded drugs.
- **Combinations:** 9 two-ingredient combinations come from `fetch-combos.mts`.
- **Dropped:**
  - cyanocobalamin, which had no product in the kept forms;
  - insulin lispro, because every label lists more than one route;
  - injectables whose label lists several routes, since their route has no single right answer.

## The answer key and harm tiers
Each line's gold answer is its RxNorm product:
- the ingredient or ingredients;
- the strength in RxNorm's unit (a combination's strengths in RxNorm's ingredient order);
- the form;
- the route;
- the frequency, in a fixed vocabulary;
- the duration;
- the dose as printed;
- for a liquid, the dose in mL;
- the printed daily maximum;
- the taper's first and last mg.

Every abbreviation printed is recorded with the value it maps to.

| Tier | Errors |
|---|---|
| Critical | Wrong drug; a medicine missed or invented; strength, dose, daily maximum or taper off by 2x or more (including decimal, 10x and mg/mcg errors, and a unit of another kind); wrong route; a weekly, twice-weekly, three-times-weekly or every-other-day schedule read as daily or more often (the FDA methotrexate label: daily dosing of a weekly regimen has caused deaths) |
| Major | The same numbers off by less than 2x; a liquid dose correct but given in mg rather than mL; wrong form; other wrong frequencies; wrong or missing duration; a missing or invented daily maximum or taper |
| Minor | Formatting of a name or unit. The normalisation below removes these, so no Minor error is counted in this version |

## Difficulty (objective, computed from what was printed)
- **Hard:** any line has one of the following:
  - an ISMP abbreviation or dose designation (including Roman numerals and "1/2 tablet");
  - a look-alike drug;
  - mcg printed for an mg product;
  - a decimal comma;
  - UK notation (mane, nocte, microgram, hrly);
  - handwritten-style shorthand;
  - a combination;
  - a taper;
  - a split tablet;
  - a liquid dose given in mg;
  - weekly methotrexate;
  - a printed daily maximum.
- **Standard:** no Hard feature, and any of these:
  - Minnesota-list shorthand;
  - a brand name alone;
  - a salt name;
  - a concentration per volume;
  - 4 or more lines.
- **Easy:** none of the above.

## Metrics
Every metric is reported for **All** documents and for the **Hard** documents separately.
- **Headline: % of medication lines fully correct.** A line counts only when all ten fields are right.
- **Critical errors per 1,000 lines.** Each field with a Critical error counts once, with strength and unit together counting as one. Each missed or invented medicine counts one.
- **Look-alike and ISMP subset:** % fully correct on lines with a look-alike drug, an ISMP abbreviation or an ISMP dose designation.
- **Also reported:**
  - % fully correct for each hard feature;
  - per-field accuracy;
  - results by type and style;
  - documents with zero Critical errors;
  - missed, wrong-drug and invented lines.

**Scoring (`score.mts`)**
1. The reply is read as JSON Lines.
2. Names are normalised to RxNorm ingredients from the cache:
   - ingredient, salt and brand names;
   - tall man letters folded;
   - biosimilar suffixes dropped;
   - two names, or a combination brand, become the pair.

   Abbreviations such as HCTZ are not expanded.
3. Lines are matched by ingredient key. Leftover answer and reply lines are paired in order as a wrong drug.
4. Fields are scored as follows:
   - **Strength:** compared as numbers after unit conversion. A combination's two strengths are matched to their ingredients by the names in the reply, or else in the order printed.
   - **Unit:** compared by dimension.
   - **Form, route and frequency:** compared exactly against the vocabularies in `prompt.md`. A short list of plain English synonyms is accepted, but an echoed abbreviation is not.
   - **Duration:** compared in days.
   - **Dose and daily maximum:** compared numerically in the dose unit. A tablet or puff dose given in mg is converted through the product's strength. A liquid dose must be in mL.
   - **Taper:** the first and last mg are compared.

## How to run
```
npx tsx tracks/prescriptions/fetch-rxnorm.mts      # RxNorm and FDA routes (cache already committed)
npx tsx tracks/prescriptions/fetch-combos.mts      # combinations and the FDA methotrexate evidence
npx tsx tracks/prescriptions/fetch-lists.mts       # Minnesota, Western Australia and (private) ISMP lists, checked
npx tsx tracks/prescriptions/generate.mts --seed 1 --n 150      # public set -> sets/seed-1/ (needs ISMP_DIR)
npx tsx --test tracks/prescriptions/test/*.test.mts             # answer key tests
npx tsx tracks/prescriptions/score.mts --reader gold            # the answer key read back: 100%
set -a; source ~/.config/openrouter/env; set +a
MODEL=qwen/qwen4-35b-a3b BUDGET_USD=0.3 npx tsx tracks/prescriptions/score.mts --seed 1 --n 150
```
- **Reader:** `reader.mts` follows `readers/openrouter.mts`.
  - It takes these settings: `API_BASE`, `MODEL`, `REASONING_EFFORT`, `BUDGET_USD`, and `OFFLINE=1`.
  - It always runs at temperature 0.
  - Replies are cached in `cache/<model>/<document id>.txt`, with a `.meta.json` beside each.
- **Results:** go to `results/tracks/prescriptions/<date>-<model>.md` and `.json`.
- **Hidden set:** generate it with a private seed and `--out` outside the repository. Its document ids carry a hash of the seed, and its result files end in `-private`.

## Smoke run (seed 1, 150 documents, 9 Dec 2026, OpenRouter, temperature 0, prompt v2, exploratory)
The set has 425 lines covering 80 drugs, including combinations. 100 of the 150 documents are Hard, with 315 lines.

| Type | Easy | Standard | Hard |
|---|---|---|---|
| printed prescription | 7 | 10 | 25 |
| pharmacy label | 7 | 4 | 16 |
| medication list | 10 | 4 | 37 |
| e-prescription | 6 | 2 | 22 |

| Model | All: lines fully correct | All: Critical per 1,000 | Hard: lines fully correct | Hard: Critical per 1,000 | Look-alike and ISMP subset | Cost |
|---|---|---|---|---|---|---|
| Qwen 4 35B-A3B | 95.3% (405/425) | 23.5 | 94.3% (297/315) | 28.6 | 92.3% | $0.04 |
| Gemma 4 26B-A4B | 82.6% (351/425) | 122.4 | 78.1% (246/315) | 158.7 | 77.8% | $0.02 |
| Ministral 3B | 52.5% (223/425) | 171.8 | 47.0% (148/315) | 203.2 | 43.3% | $0.01 |

What went wrong most often:
- **Tapers:** Gemma got 1 of 12 right and Ministral none. They returned the first dose as a count of tablets equal to the mg, and got the total days wrong.
- **Liquid doses given in mg:** Ministral got none right.
- **Brand-only names:** read as the wrong drug.
- **Combination strengths:** paired with the wrong ingredient.
- **Tablet doses:** the mg number returned as a count of tablets ("20 capsule" for a 20 mg capsule).

## Limits
- The documents are synthetic text. There are no handwriting images, scans or photos; those belong to track 6. "Handwritten-style" here means the shorthand only.
- The documents are printed in English only.
- The regimens are realistic in form but not checked against dosing guidance, because the task is reading, not prescribing.
- Whether a tablet is scored is not checked before it is split.
- Route for oral products is often implied ("Take 1 tablet") rather than printed.
- Days supply and discontinued (D/C) lines are not generated.
- "x7d", with d for days, is not used because no source above defines it. "x7days" is used instead.
- RxNorm, the FDA labels and the ISMP lists change. The caches are dated, and a refresh is a new version of the track.
