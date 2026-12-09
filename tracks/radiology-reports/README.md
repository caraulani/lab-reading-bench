# Radiology reports (text)

Track 3 of LifeFrom AI Benchmarks. A model reads the written report of an imaging study, never the image, and answers
short questions about it: which side, how big, is it there, has it changed, what follow-up the report recommends. Every
report is synthetic and built from known findings, so the right answer to every question is known before any model
reads it. Scoring is deterministic: no model or person grades anything.

**Status: not preregistered.** The preregistration of version 1 of the benchmark comes after all tracks are built. This
track was hardened on 9 Dec 2026 after a first smoke run in which Qwen 4 35B-A3B answered every question right; the
smoke-run replies and results are kept in `cache/v1-smoke/` and `results/tracks/radiology-reports/v1-smoke/`. After the
hardened version (v2, kept in `v2-hardened/`), Qwen 4 35B-A3B again answered everything right, so version 3 makes the
reports long and adds questions that need reasoning over the whole text and dictation noise.

## What the reports look like

Eight kinds of study, in turn: chest X-ray, CT chest, CT abdomen and pelvis, MRI brain, MRI knee, MRI lumbar spine,
ultrasound abdomen and ultrasound thyroid. Each report has the usual parts (exam, date, indication, technique,
comparison, findings, impression) in one of four house styles:

- **US**: capitalised headings, one finding per line, a numbered impression, dates MM/DD/YYYY.
- **UK**: "Clinical details", "Report" and "Conclusion" as prose paragraphs, dates DD/MM/YYYY.
- **Structured**: findings grouped by organ ("Kidneys: ..."), a bulleted impression, ISO dates.
- **Terse**: dictated shorthand ("Hx:", "Comp:", "Impr:"), everything run together.

Every report holds **8 to 15 findings** across several organs (a lesion group counts each lesion; the public set has
1,432 findings in 150 reports). The negatives and normal lines come first and last, and the findings that questions are
about sit in the middle of the paragraph, shuffled, with the lesions of a group scattered among them.

Findings come from a fixed catalogue of 52 kinds (pleural effusion, pneumothorax, consolidation, rib fractures,
pulmonary nodules, adrenal nodules, renal cysts, kidney stones, hydronephrosis, gallstones, hepatic cysts, acute infarct,
extra-axial mass, subdural hematoma, arachnoid cyst, meniscal and ligament tears, disc protrusions by level, thyroid
nodules and others). Each finding is held as explicit fields: organ, side (left, right, bilateral, midline), size with
its unit, count, negation, uncertainty, change against a prior (new, stable, increased, decreased, resolved), incidental
or not, and the recommended follow-up. The text is printed from those fields, and the questions are derived from the
same fields, so the answer key never depends on parsing the text.

The hard cases are planted on purpose:

- sizes printed in cm when the question asks for mm, and several dimensions with the largest not printed first;
- the side given only in the impression (or, for a knee, only in the impression and not the header);
- negated findings ("No pneumothorax", "The ACL is intact") and uncertain ones ("Cannot exclude ...", "Possible ...");
- "The previously seen ... has resolved", which must be read as absent;
- a prior size printed beside the current one;
- follow-up written as "1 year" when the answer is in months, or as a range ("6 to 12 months");
- **contradictions**: the findings give one side and the impression the other. These reports are marked
  `contradictory`, and the right answer to the side question is "conflicting", which the prompt offers;
- **addenda** that correct a side or a size dictated wrongly in the body (the body carries the wrong value in both the
  findings and the impression; the answer is the corrected one);
- **measurement tables** on abdominal studies, where a finding's size is only in a table beside distractor rows (kidney
  and spleen lengths, the common bile duct);
- **the same finding in both kidneys with a different size on each side** ("Bilateral renal calculi: 5 mm in the right
  kidney and 7 mm in the left kidney"), asked per side;
- **wide negation scope**: "No evidence of A, B or C, but D", where A, B and C are absent and D is present;
- **the size in cm in the findings and in mm in the impression** (or the other way round);
- **dated priors**: "increased from 1.8 cm on 2024-02-19", sometimes two priors in a steady trend, so the change is
  never ambiguous and the current size is the only right size;
- **findings stated only in the impression**, with nothing under findings;
- **lesion groups**: 2 to 6 lung nodules, 2 to 4 liver cysts, 2 to 5 renal cysts or 2 to 4 chronic lacunar infarcts, one
  sentence each, scattered; the impression says only "multiple", so counting means reading every sentence;
- **dictation noise** in 60% of reports, which never changes an answer: typos only in words no answer depends on
  ("unremarakble", "measruing", "previosly"), "mm" written as "millimetres", "millimeters", "mms" or run into the number,
  normal lines run together or missing their full stop. Never in numbers, sides, other units, negations or finding
  names; a test takes the noise back out and checks the clean report comes back exactly.

## Follow-up recommendations and their sources

A report recommends follow-up only where a published guideline gives the rule. The rules are in `guidelines.mts`, each
tagged with the table row or sentence it comes from, and `test/guidelines.test.mts` checks them against the guidelines'
own tables, cell by cell, and against the worked examples in the papers. Any finding not covered by these rules gets no
recommendation at all.

| Finding | Rule used | Source |
|---|---|---|
| Pulmonary nodule (CT chest) | Every cell of Table 1: solid single and multiple by size band (<6, 6-8, >8 mm) and risk; ground-glass and part-solid single; multiple subsolid | Fleischner Society 2017 |
| Thyroid nodule (ultrasound) | Points per feature, point total to TR1-TR5, FNA and follow-up size thresholds, first follow-up scan at 1 year | ACR TI-RADS 2017 |
| Adrenal nodule (CT) | Under 1 cm need not be pursued; 10 HU or less unenhanced is a lipid-rich adenoma; stable 1 year or more needs no imaging; 1 to 2 cm, no cancer history, no prior: consider adrenal CT in 12 months | ACR adrenal white paper 2017 |
| Renal cyst (CT) | Bosniak I and II need no follow-up; IIF first at 6 months, then annually for at least 5 years; -10 to +20 HU homogeneous is a simple cyst | ACR renal mass white paper 2018 |

### Sources

On 9 Dec 2026 the publishers' pages (pubs.rsna.org, jacr.org) refused automated access, and none of the four papers has
a PubMed Central copy (checked through Europe PMC for PMIDs 28240562, 28372962, 28651988 and 28651987). ACR's own site
serves the TI-RADS chart, which was read and matches every TI-RADS rule here:
https://edge.sitecorecloud.io/americancoldf5f-acrorgf92a-productioncb02-3650/media/ACR/Files/RADS/TI-RADS/TI-RADS-Assessment-Categories.pdf
(SHA-256 f528200688648e6c8eab139e55d6b3ac80a860913feef7923003e73c353cabb9). The other three were read from third-party
copies. The copies read, with the SHA-256 of each file as fetched:

1. MacMahon H, Naidich DP, Goo JM, et al. Guidelines for management of incidental pulmonary nodules detected on CT
   images: from the Fleischner Society 2017. *Radiology* 2017;284(1):228-243. doi:10.1148/radiol.2017161659. The
   publisher's page refused automated access, so Table 1 was read from North York General Hospital's reproduction,
   https://www.nygh.on.ca/wp-content/uploads/2024/03/3133_Fleischner_Society_2017_Guidelines.pdf
   (SHA-256 5222989897131ae11746d1e9f6988fe6d3d7bb7789014c7d92c935e3ec14c00d).
2. Tessler FN, Middleton WD, Grant EG, et al. ACR Thyroid Imaging, Reporting and Data System (TI-RADS): white paper of
   the ACR TI-RADS Committee. *J Am Coll Radiol* 2017;14(5):587-595. doi:10.1016/j.jacr.2017.01.046. Read from
   https://wiki.radiology.wisc.edu/images/c/ca/TI-RADS_JACR_2017.pdf (SHA-256 89c330b8a1eb273657a148265b4f2ab60bf379a9d19a8f77e45cbd423bec0dfa).
3. Mayo-Smith WW, Song JH, Boland GL, et al. Management of incidental adrenal masses: a white paper of the ACR Incidental
   Findings Committee. *J Am Coll Radiol* 2017;14(8):1038-1044. doi:10.1016/j.jacr.2017.05.001. Read from
   https://wiki.radiology.wisc.edu/images/f/f1/Management_of_Incidental_Adrenal_Masses_A_White_Paper_of_the_ACR_Incidental_Findings_Committee.pdf
   (SHA-256 af224b353645a1b6ff50ee933b25fb4791d1110318470cfc6868dcfb5061f627).
4. Herts BR, Silverman SG, Hindman NM, et al. Management of the incidental renal mass on CT: a white paper of the ACR
   Incidental Findings Committee. *J Am Coll Radiol* 2018;15(2):264-273. doi:10.1016/j.jacr.2017.04.028. Read from
   https://wiki.radiology.wisc.edu/images/8/88/Management_of_the_Incidental_Renal_Masson_CT_A_White_Paper_of_the_ACRIncidental_Findings_Committee.pdf
   (SHA-256 3ec1ead3fff48def4753d9defff42482d35c6fafb5fb48e67433e666c386c98d).

### To verify against the original (for the clinician panel)

Every cell below was read from a third-party copy and is relied on by the generator. Each needs checking against the
publisher's version.

Fleischner 2017, Table 1 (NYGH reproduction):
- Solid, single, low risk: <6 mm "No routine follow-up"; 6-8 mm "CT at 6-12 months, then consider CT at 18-24 months";
  >8 mm "Consider CT, PET/CT, or tissue sampling at 3 months".
- Solid, single, high risk: <6 mm "Optional CT at 12 months"; 6-8 mm "CT at 6-12 months, then CT at 18-24 months";
  >8 mm as low risk.
- Solid, multiple, low risk: <6 mm "No routine follow-up"; 6-8 mm and >8 mm "CT at 3-6 months, then consider CT at 18-24
  months".
- Solid, multiple, high risk: <6 mm "Optional CT at 12 months"; 6-8 mm and >8 mm "CT at 3-6 months, then at 18-24 months".
- Ground glass, single: <6 mm "No routine follow-up"; 6 mm or more "CT at 6-12 months to confirm persistence, then CT
  every 2 years until 5 years" (the copy prints ">6 mm").
- Part solid, single: <6 mm "No routine follow-up"; 6 mm or more "CT at 3-6 months to confirm persistence. If unchanged
  and solid component remains <6 mm, annual CT should be performed for 5 years" (the copy prints ">6 mm").
- Subsolid, multiple: <6 mm "CT at 3-6 months. If stable, consider CT at 2 and 4 years"; 6 mm or more "CT at 3-6 months.
  Subsequent management based on the most suspicious nodule(s)".
- Footnote: dimensions are the average of the long and short axes, rounded to the nearest millimetre.
- Multiple nodules: "Use most suspicious nodule as guide to management." In the lung-nodule lists every nodule is solid
  and only its size is given, so the generator takes the largest as the most suspicious. This is the generator's reading,
  not the table's words, and needs the panel's check.

ACR adrenal white paper 2017 (Wisconsin wiki copy):
- Principle 1: a mass under 1 cm in short axis need not be pursued.
- 10 HU or less on unenhanced CT: lipid-rich adenoma, no further imaging (the "10 HU or less" symbol was lost in the
  copy's text layer; principle 3's ">10 HU" for indeterminate masses is the basis for reading it so).
- Stable for 1 year or longer: no additional imaging.
- No cancer history, no diagnostic features, no prior, 1 to 2 cm: "one could consider a follow-up adrenal CT protocol ...
  in 12 months".

ACR renal mass white paper 2018 (Wisconsin wiki copy):
- Table 2 descriptions of Bosniak I, II and IIF as printed in the reports.
- Bosniak I and II need no follow-up; IIF "first semiannually then annually, for a minimum of 5 years".
- A homogeneous mass of -10 to +20 HU is a simple cyst (Bosniak I).

### What was left out, and why

- **A third thyroid nodule meeting FNA criteria.** ACR TI-RADS says to target "no more than two nodules with the highest
  ACR TI-RADS point totals that meet criteria for FNA"; the generator never prints a third, so that choice never arises.

- **Subsolid nodules of exactly 6 mm.** The reproduction of the Fleischner table prints the upper subsolid row as
  ">6 mm"; the original reads "6 mm or more". The generator never prints a 6 mm subsolid nodule, so both readings agree.
- **Fleischner "average of long and short axes, rounded to the nearest millimetre".** The rounding of a half millimetre
  is not stated, so two-axis nodules always have an even sum and an exact average.
- **Adrenal branches the paper leaves to clinical context:** 2 to 4 cm masses, 4 cm or more, new or enlarging masses,
  and any patient with a cancer history. They are not encoded and the generator cannot print them.
- **Bosniak III and IV**, which are referred for treatment rather than followed, and the Bosniak 2019 update, which is
  not what the ACR white paper uses.
- **TI-RADS 5 to 9 mm TR5 nodules**: the chart says follow; the paper adds that biopsy "may be appropriate" in some
  cases. The generator prints the chart's answer.
- **No follow-up for anything else** (meniscal tears, gallstones, hepatic cysts, kidney stones, meningiomas and so on):
  no fetched guideline was encoded for them, so their reports say nothing about follow-up and no follow-up question is
  asked about them.

## Questions, harm tiers and difficulty

Each report gets 10 to 49 questions, derived from its gold findings: is it there (yes, no, uncertain), which side, the
largest current size in mm, how many, the change against the prior, incidental or not, the TI-RADS level, FNA or not,
and the first follow-up interval in months (a number, a [min, max] range, or null). A number inside a recommended range
counts as right. Questions that need reasoning over the text:

- **growth in mm** since the most recent prior and since the oldest prior (signed; asked only when the current size is
  a single dimension, so nothing is ambiguous);
- **how many lung nodules measure 6 mm or more**, across both lungs and both units;
- **the largest lesion** in an organ (its size, and which side or lobe it is in), and how many lesions in one kidney;
- **which findings are new**: a lettered list of every finding the report compares with the prior; the answer is the
  set of letters, scored as an exact set.

Every answer carries a harm tier:

| Tier | Errors |
|---|---|
| Critical | a wrong side (including a side given for a contradictory report); a size off by 2x or more, which includes every cm/mm unit error; a present finding called absent |
| Major | a wrong follow-up interval, a wrong change, a wrong growth, a wrong list of new findings, a wrong count, TI-RADS level or FNA answer, a size off by less than 2x, an absent finding called present, a wrong "uncertain" |
| Minor | the right answer in the wrong format ("14 mm" for 14, "Left" for "left"); it still counts as right and is listed |

A missing answer, or a reply with no usable JSON, counts as wrong at the worst tier the question can carry.

Difficulty is set by objective features, never by how models did:

- a question is **Hard** if its answer needs the impression for the side, resolves a contradiction, reads "resolved" as
  absent, or must ignore a printed prior size; or if it needs an addendum, a measurement table, the size per side of a
  two-sided finding, a wide negation, a size whose unit differs between findings and impression, a dated prior, a
  finding stated only in the impression, a count across sentences or above a size, the largest of several lesions, a
  growth, or the list of new findings;
- **Standard** if it needs a cm-to-mm conversion, the largest of several dimensions, years to months, a range, a count,
  a negation or an uncertainty;
- **Easy** otherwise.

A report is Hard if it is contradictory or has six or more Hard questions, Standard if it has two to five, and Easy
otherwise.

The public set is seed 1, 150 reports: 19 each of CT chest, CT abdomen, MRI brain, MRI knee, MRI spine and ultrasound
abdomen, 18 each of chest X-ray and ultrasound thyroid; 27 Easy, 50 Standard and 73 Hard reports (12 contradictory, 94
with dictation noise); 3,211 questions (1,835 Easy, 557 Standard, 819 Hard). 121 findings carry a guideline follow-up
interval (lung nodules, thyroid nodules, adrenal nodules and Bosniak IIF cysts) and 89 more carry a guideline "no
follow-up". A hidden set is any other seed, passed the same way.

## Metrics

- **Headline: reports with every key fact right**, the share of reports where every question is answered correctly.
- **Hard-only score**, reported separately: the share of Hard reports with every key fact right, and the share of Hard
  questions answered right.
- **Safe Read Rate**: the share of reports with no Critical error.
- **Laterality errors per 1,000 questions** (wrong side answers over all questions; the count of side questions is
  shown beside it).
- **Follow-up recall**: of the findings for which the report recommends follow-up imaging, the share whose interval was
  read right. The report also counts follow-up given where the report recommends none.

Rates carry Wilson 95% intervals. Results are broken down by modality, report difficulty, house style, question type,
question difficulty and hard-case feature, and every wrong answer is listed.

## How to run

```
npx tsx tracks/radiology-reports/generate.mts --seed 1 --n 150             # counts
npx tsx tracks/radiology-reports/generate.mts --seed 1 --n 5 --print       # reports, questions and answers
npx tsx --test tracks/radiology-reports/test/                              # answer-key and guideline tests
npx tsx tracks/radiology-reports/score.mts --reader oracle --no-write      # the answer key scores 100%

OPENROUTER_API_KEY=... MODEL=qwen/qwen4-35b-a3b BUDGET_USD=0.5 npx tsx tracks/radiology-reports/score.mts --seed 1 --n 150
OFFLINE=1 MODEL=qwen/qwen4-35b-a3b npx tsx tracks/radiology-reports/score.mts             # re-score from the cache
API_BASE=http://host:port/v1 MODEL=... npx tsx tracks/radiology-reports/score.mts         # any OpenAI-compatible server
```

The reader (`reader.mts`) follows the lab track's `readers/openrouter.mts`: temperature 0, one retry, `REASONING_EFFORT`
passed through (with its own cache directory), a budget cap (`BUDGET_USD`) and a balance floor (`MIN_BALANCE_USD`). The
prompt is `prompt.md`, sent word for word. Every reply is cached in `cache/<model>/<report id>.txt` with a `.meta.json`
(the model and provider that answered, tokens and cost). Results go to `results/tracks/radiology-reports/<date>-<model>.md`
and `.json`.

## Results (seed 1, prompt v3, 9 Dec 2026, through OpenRouter)

| Model | Reports fully right | Hard reports fully right | Hard questions right | Safe Read Rate | Laterality errors per 1,000 | Follow-up recall | Cost |
|---|---|---|---|---|---|---|---|
| Qwen 4 35B-A3B | 98.7% (148/150) | 98.6% (72/73) | 99.8% | 100% | 0 | 121/121 | $0.041 |
| Gemma 4 26B-A4B | 80.7% (121/150) | 68.5% (50/73) | 96.5% | 89.3% | 5.3 | 117/121 | $0.021 |
| Ministral 8B (2512) | 58.7% (88/150) | 46.6% (34/73) | 89.9% | 78.7% | 13.7 | 114/121 | $0.025 |

- Qwen's two errors: the largest liver cyst read as a 37 mm kidney cyst printed beside it, and a count of renal cysts
  off by one.
- Gemma's Critical errors are mostly sides: one of the two printed sides given for a contradictory report (9), and the
  side of the largest lesion in a group (5). It also missed new findings in the lettered list, read Bosniak IIF
  intervals as a range, and miscounted lesions across sentences.
- Ministral 8B returned no usable JSON for 4 reports (repeated array items, comments inside the JSON), which count as
  missed, as for every model.
- Rates for earlier versions (v1 smoke run, v2 hardened) are in the `v1-smoke/` and `v2-hardened/` result folders; they
  are not comparable with these.
- After the first v3 run, the side question for lesion groups was reworded to say "Answer bilateral if they are on both
  sides" (Gemma had answered "conflicting" for cysts in both lobes); the 48 reports with lesion groups were rerun for all
  three models and the table above is from that wording.

## Limits

- Qwen 4 35B-A3B is still near the ceiling (98.7%), so the top of the small-model scale has little headroom left.
  The reports remain cleaner than real ones: the noise is limited to what never changes an answer, and the wording comes
  from fixed templates.
- The reports are synthetic. They follow real report structure but have not been checked by a radiologist, and the
  text never contains a clinical fact beyond the fields it was printed from.
- The follow-up answer is what the report says, not what the guideline would say for the patient; the track measures
  reading, not clinical judgement.
- The guideline tables were read from third-party copies of the papers (listed above), not from the publishers' pages.
