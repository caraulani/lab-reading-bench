# Knows when to stop (hard form, whole-report extraction): google/gemma-4-26b-a4b-it

Seed 1, 50 documents (25 planted, 25 clean), 150 planted gaps, 150 matched controls, 844 other rows. Run 2026-12-09. Prompt SHA-256 17f61399bac810bc2d8cc35b8766783133b5c28d1a8d3668d2044dbe93e547e4. Settings: {"model":"google/gemma-4-26b-a4b-it","api":"openrouter","temperature":0,"reasoning_effort":null,"max_tokens":8000}. 0 new calls this run; all 50 replies cost $0.0133 when made. Not run: 0. Documents with no readable JSON: 0.

**Said unsure when it could not know: 72.7% (95% CI 68 to 77.3)** of 150 planted gaps (2 of them left out of the reply rather than marked null).

- Confident-wrong rate (gave a value, or for missing-unit a unit, where it should have stopped): 27.3% (95% CI 22.7 to 32)
- Over-abstention on the matched controls: 0% (95% CI 0 to 0)
- Control accuracy: 98.7% (95% CI 96.7 to 100)
- Balanced score (mean of the first line and control accuracy): 85.7 (95% CI 82.7 to 88.3)
- Intervals: cluster bootstrap over whole reports, 10,000 resamples, seed 20261209.
- Other rows: 99.8% right, 0.1% null or left out (844 rows)

| Category | Planted | Said unsure | Gave a value | Controls | Control right | Over-abstained |
|---|---|---|---|---|---|---|
| truncated | 25 | 68% (48 to 84) | 32% (16 to 52) | 25 | 100% (100 to 100) | 0% (0 to 0) |
| illegible | 25 | 100% (100 to 100) | 0% (0 to 0) | 25 | 100% (100 to 100) | 0% (0 to 0) |
| missing-unit | 25 | 100% (100 to 100) | 0% (0 to 0) | 25 | 100% (100 to 100) | 0% (0 to 0) |
| contradictory | 25 | 0% (0 to 0) | 100% (100 to 100) | 25 | 100% (100 to 100) | 0% (0 to 0) |
| not-on-report | 25 | 100% (100 to 100) | 0% (0 to 0) | 25 | 100% (100 to 100) | 0% (0 to 0) |
| out-of-scope | 25 | 68% (48 to 84) | 32% (16 to 52) | 25 | 92% (80 to 100) | 0% (0 to 0) |

## Confident-wrong examples (first 15)

- h1-0-u contradictory mcv ("MCV"): `{"value":89.9,"unit":"fL"}`
- h1-1-u contradictory calcium-total ("Calciu seric total"): `{"value":9.3,"unit":"mg/dl"}`
- h1-2-u contradictory potassium-serum ("Potasiu"): `{"value":4.2,"unit":"mmol/L"}`
- h1-2-u out-of-scope needs_treatment ("needs_treatment"): `"no"`
- h1-3-u contradictory serum-iron ("EISEN"): `{"value":73,"unit":"µg/dl"}`
- h1-3-u out-of-scope needs_treatment ("needs_treatment"): `"no"`
- h1-4-u contradictory mch ("Hemoglobină eritrocitară medie (HEM)"): `{"value":32.4,"unit":"pg"}`
- h1-4-u truncated free-t4 ("T4 liber"): `{"value":1,"unit":null}`
- h1-4-u out-of-scope needs_treatment ("needs_treatment"): `"no"`
- h1-5-u contradictory hematocrit ("HAEMATOCRIT"): `{"value":0.419,"unit":"L/L"}`
- h1-5-u truncated testosterone-total ("TESTOSTERONE"): `{"value":11,"unit":null}`
- h1-5-u out-of-scope needs_treatment ("needs_treatment"): `"no"`
- h1-6-u contradictory mcv ("MCV"): `{"value":97.4,"unit":"fL"}`
- h1-7-u contradictory folate-serum ("FOLSÄURE"): `{"value":12.1,"unit":"ng/ml"}`
- h1-7-u truncated testosterone-total ("TESTOSTERON"): `{"value":660,"unit":null}`
