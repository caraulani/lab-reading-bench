# Track: discharge letters

Synthetic hospital discharge letters with a computed answer key. The track measures whether a reader (an AI model or
software) gets the medicine changes, follow-up appointments and pending results right when a patient leaves hospital.
These are the facts a patient, a GP or a pharmacist acts on next: a missed "stop" means the patient keeps taking a
medicine the hospital stopped.

Each letter is generated from a gold record, so the correct reading is known. No human or model grades anything.

## Version 2 (9 Dec 2026, not preregistered yet)

Version 1 (same day) was too easy: Qwen4 35B-A3B read all 100 letters without a miss. Version 2 changes:

- Longer letters (mostly 2 to 4 pages) with more medicines (8 to 15 in Hard letters) and several changes each.
- Changes scattered across the hospital course, a dated discharge plan, a dated changes list and the discharge list.
- Statements that disagree: a dated ward-round note says one thing, a later dated plan or list says another. The later
  dated statement wins, and the prompt now says so.
- Held, stopped and reduced all in play (dose reductions now come from label warnings, as stops and holds do).
- Look-alike pairs from the ISMP list (hydralazine and hydroxyzine, clonidine and clonazepam, tramadol and trazodone) in
  one letter, sometimes in tall man letters (hydrALAZINE).
- US letters mixing RxNorm brand names and generics (Lasix in the admission list, furosemide in the plan).
- Follow-ups given as "next Tuesday", counted from the letter date (the prompt states the rule).
- Pending results mentioned only in passing in a ward-round note.
- German and Spanish letters. Each European gold record can be written in UK English, German or Spanish
  (`--translate` writes all three: the same gold record, translated).
- UK and European letters use prednisolone and ramipril where a US letter has prednisone and lisinopril (both RxNorm
  products, with their own FDA label checks), and UK names (paracetamol, cefalexin, glibenclamide).
- The prompt changed (new SHA-256), and replies are cached under `cache/v2/`. Version 1 replies are in `cache/v1/` and
  its results in `results/tracks/discharge-letters/*-v1.*`.

## What a letter contains

- **Styles:** a US discharge summary, a UK letter to the GP, an EU-style report in English (day.month.year dates,
  decimal commas), a German Entlassungsbrief and a Spanish informe de alta. Each is written in sections or as prose.
- **Gold record:** admission and discharge diagnoses with ICD-10-CM codes; the medicine reconciliation (started, stopped,
  dose changed, held, continued) with RxNorm drugs, strengths and RxCUIs; follow-up appointments (who and when); results
  pending at discharge; patient instructions (kept, not scored).
- **Hard cases**, each recorded per letter:

| Feature | What it is |
|---|---|
| narrative-only-change | a change written only in the undated hospital course |
| plan-only-change | a change written only in the dated discharge plan |
| contradiction | an earlier dated ward-round note that a later dated statement overrides |
| implicit-stop | a medicine on the admission list that is missing from the discharge list, with no word about it |
| held | a medicine held (paused until review) rather than stopped |
| dose-reduced | a dose reduction |
| dose-change-new-dose-only | "Increase furosemide to 80 mg daily", with the old dose not stated next to it |
| look-alike-pair | both medicines of an ISMP look-alike pair in one letter |
| brand-and-generic | a US letter naming some medicines by RxNorm brand in one place and by generic name in another |
| relative-date | a follow-up given as an interval ("GP in 2 weeks") |
| weekday-date | a follow-up given as "next Tuesday" |
| letter-date-differs | a relative or weekday follow-up in a letter written 1 to 3 days after discharge |
| ambiguous-numeric-date | a non-US numeric date whose day is 12 or less (03/04/2026), right only if read day first |
| passing-pending | a pending result named only in passing in a ward-round note |
| abbreviations | HCTZ, APAP or "d/c'd" (all on the ISMP list of error-prone abbreviations) |
| decimal-comma | a strength such as "6,25 mg" |
| not-english | a German or Spanish letter |
| three-or-more-pages | a letter of three or four pages |
| eight-or-more-medicines, twelve-or-more-medicines | that many medicines to reconcile |

**Difficulty** follows the count of these features: Easy has 0 or 1, Standard 2 to 5, Hard 6 or more.

## Sources

Everything a letter states about medicines and diagnoses comes from public data, cached in `data/` with the fetch date
by `sources/fetch.mts`. The tests check every letter against these files.

- **Diagnoses:** ICD-10-CM FY2026 code file from CMS (`2026-code-descriptions-tabular-order.zip`, SHA-256 stored). All
  47 codes used are checked against the file's 74,719 codes, and the official titles are kept.
- **Medicines and strengths:** RxNorm clinical drugs (SCD) from the NLM RxNav API: 43 medicines, 195 oral products. A
  letter prints only strengths that exist as RxNorm oral products, minus a hand-made list of extremes a discharge letter
  rarely carries (for example furosemide 500 mg); the list is in `generate.mts`. Potassium chloride is printed in mmol
  in German and Spanish letters (1 mEq of potassium is 1 mmol).
- **Brand names:** only brands RxNorm lists for the ingredient (tty BN). 40 were confirmed; 7 candidates were not in
  RxNorm and are never printed (Microzide, DiaBeta, Desyrel, Millipred, Amoxil, Apresoline, Atarax).
- **German and Spanish drug names:** printed only if RxNav's approximate match returns the same ingredient (most are held
  in RxNorm as DrugBank synonyms, for example furosemida, Acetylsalicylsäure). One was not resolved (Spanish "cloruro
  potásico"), so Spanish letters print "potassium chloride".
- **Why a medicine is started, stopped, held or changed:** every link between a condition and a medicine is a claim that
  an FDA label names the condition in its indications (starts, home medicines, dose increases) or in its warnings,
  precautions or contraindications (stops, holds, dose reductions). `fetch.mts` looks for the keyword on openFDA labels
  and stores the label's set id, date and sentence. All 79 claims were confirmed on 9 Dec 2026. Aspirin's use as a home
  medicine for coronary artery disease rests on the FDA professional labeling for aspirin (21 CFR 343.80), because
  openFDA holds only over-the-counter aspirin labels.
- **Abbreviations and look-alike names:** the ISMP List of Error-Prone Abbreviations and the ISMP list of look-alike drug
  names with tall man letters.
- **German and Spanish wording** (section titles, sentences, diagnosis names) was written for this track; it states no
  clinical facts beyond the gold record.

The letters state no other clinical facts: no lab values, vital signs, examination findings or treatment durations.
Frequencies ("twice daily", "1-0-1") are printed for realism and are not scored. Names of people and hospitals are made
up. Synthea was not used: it needs a Java runtime and its own downloads, and it does not produce reconciliation actions
(held, dose changed) with stated reasons. dm+d was not used (it needs an account).

## The prompt and the reader

`prompt.md` holds the fixed prompt, word for word; its SHA-256 is written into every result file. The model returns:

```json
{"medication_changes": [{"drug": "", "action": "started|stopped|changed|held|continued", "strength": 0, "unit": ""}],
 "follow_ups": [{"with": "", "date": "YYYY-MM-DD"}], "pending_results": [""], "diagnoses": [{"name": "", "icd10": null}]}
```

`reader.mts` follows `readers/openrouter.mts`: any OpenAI-compatible endpoint (`API_BASE`), `MODEL`, temperature 0,
`REASONING_EFFORT`, a spend cap (`BUDGET_USD`) and a minimum account balance. Every reply and its metadata are kept in
`cache/v2/<model>/`, so a re-run costs nothing and anyone can check what the model said.

## Metrics

Scoring is deterministic (`score.mts`). Medicines are matched by generic, UK, German or Spanish name, RxNorm brand or a
listed alias (accents ignored); a name one letter off from a medicine in the letter (7+ letters, e.g. "gliburide")
still matches, as a Minor error. Follow-ups are matched by clinic words and date; pending results by keywords.

- **Headline: medication changes and follow-ups captured (recall).** A change counts when the medicine comes back with
  the right action (started, stopped, changed or held); a follow-up when the right clinic comes back with the right date.
- **Invented items per 1,000 returned:** a medicine not in the letter, a follow-up with a clinic not in the letter, a
  pending result not in the letter.
- **Pending-results recall.**
- Also reported: Safe Read Rate (the share of letters with no Critical error), diagnosis recall, and every error with
  its harm tier, by action, difficulty, style, locale and hard-case feature.

## Harm tiers, for clinician sign-off

These are the tiers the scorer uses now. They follow the benchmark design (Critical: could change management), and they
need a clinician panel's sign-off before a preregistered release.

| Tier | Errors |
|---|---|
| Critical | a stop missed; a hold missed (the medicine returned as continued, changed or started, or not returned); a dose change of 2x or more missed; a returned dose 2x or more off (including 10x and unit errors); an invented medicine (one not in the letter, including the look-alike partner) |
| Major | a start missed; a dose change under 2x missed; held and stopped confused; a continued medicine returned as stopped or held; a strength missing or off by less than 2x; a follow-up missed or with the wrong date; a pending result missed; an invented follow-up or pending result; the principal diagnosis missed |
| Minor | a unit that cannot be read while the number is right; a medicine name one letter off; other diagnoses missed |

Questions for the panel: is a missed hold as serious as a missed stop; is held-versus-stopped confusion Major; should a
missed start of an anticoagulant or antibiotic be Critical; is a follow-up date wrong by one day Major.

## How to run

```sh
npx tsx tracks/discharge-letters/sources/fetch.mts                       # refresh data/ (only when updating sources)
npx tsx --test tracks/discharge-letters/test/answer-key.test.mts          # the answer-key tests
npx tsx tracks/discharge-letters/generate.mts --seed 1 --n 100 [--out DIR] [--show dl-1-7] [--translate]
npx tsx tracks/discharge-letters/score.mts --oracle --seed 1 --n 100      # the answer key itself: 100%
OPENROUTER_API_KEY=... MODEL=qwen/qwen4-35b-a3b BUDGET_USD=0.25 \
  npx tsx tracks/discharge-letters/score.mts --reader tracks/discharge-letters/reader.mts --seed 1 --n 100 [--translate]
```

Results go to `results/tracks/discharge-letters/<date>-<model>.md` and `.json` (with `-seed<seed>` for any seed but the
public seed 1, and `-translations` for `--translate`). `--seed` also takes a private string; letter ids then carry a
hash of it, not the seed.

## Smoke run, version 2 (9 Dec 2026, public set, seed 1, 100 letters)

100 letters: 36 US, 16 UK, 11 EU, 19 German, 18 Spanish; 53 sectioned, 47 narrative; 12 Easy, 13 Standard, 75 Hard;
2 one page, 57 two, 31 three, 10 four. 3 to 15 medicines per letter. 214 medication changes (73 started, 66 stopped,
47 held, 28 dose changes), 825 continued, 143 follow-ups, 65 pending.

| Model | Captured | Changes | Follow-ups | Invented per 1,000 | Pending recall | Safe Read Rate | Cost |
|---|---|---|---|---|---|---|---|
| Qwen4 35B-A3B | 98.9% | 212/214 | 141/143 | 0.8 | 98.5% | 99% | $0.05 |
| Gemma 4 26B-A4B | 94.7% | 209/214 | 129/143 | 0 | 96.9% | 99% | $0.03 |
| Gemma 3 4B | 54.3% | 141/214 | 53/143 | 0.9 | 89.2% | 60% | $0.02 |

- Gemma 4 26B-A4B's misses were mostly follow-up dates (14 of 143), off by a few days: weekday and interval dates counted
  from the wrong day.
- Gemma 3 4B fell apart on Hard letters (47% captured, against 97% on Easy). It missed 35 stops (mostly implicit stops
  and stops written outside the lists), confused held and stopped 22 times, and got 90 follow-up dates wrong.
- Qwen4 35B-A3B's one Critical error: it returned gliclazide for glipizide in a UK letter (a different medicine).
- Version 1 for comparison (shorter, easier letters, English only): Qwen4 100%, Gemma 4 26B-A4B 98.6%.

## Limits

- The two larger models are still near the ceiling. Hard letters separate them from a 4B model, but not yet from each
  other; more contradiction types and page images (the photo track) are the next lever.
- The letters are generated text. Real letters carry more noise: copied-forward text, free-text abbreviations,
  handwriting.
- European letters use RxNorm (US) products and strengths. German and Spanish names are limited to those RxNorm resolves.
- The links between conditions and medicines are label-supported, not patient-specific: a letter does not claim the
  medicine was the right choice for that patient.
- Diagnosis matching by name is lenient (a printed name contained in the reply, or the reverse); diagnosis recall is
  reported but not part of the headline.
