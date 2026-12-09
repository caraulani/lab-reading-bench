# Units and dosing: google/gemma-4-26b-a4b-it

2026-12-09. Items: tracks/units-dosing/items/public-seed1.json (seed 1, 300 items, sha256 36cedd32eb6b86bf). System prompt sha256 ba9d4fda143af834 (prompt.md).
Temperature 0. Reasoning: provider default (no reasoning parameter sent). Cost of the replies scored: $0.0086 (this run: $0.0001 over 2 new calls). Replies: tracks/units-dosing/cache/google_gemma-4-26b-a4b-it.

| Metric | Value |
|---|---|
| Calculations within tolerance (headline) | **62.3%** (187/300) |
| 10x-or-worse errors per 1,000 | 83.3 (25) |
| Critical-tier errors per 1,000 | 213.3 (64) |
| Major-tier errors | 49 |
| Wrong or unreadable unit | 0 |
| No unit given | 0 |
| No usable answer | 0 |
| Crashed (not scored) | 0 |
| Reasoning setting | provider default (no reasoning parameter sent) |
| Mean reasoning tokens per item | 0 (0 of 300 items used any) |
| Mean completion tokens per item | 22.2 |

| Category | Within tolerance | Critical | Mean reasoning tokens |
|---|---|---|---|
| conversion | 75% (90/120) | 16 | 0 |
| dosing | 56% (42/75) | 11 | 0 |
| infusion | 25% (15/60) | 33 | 0 |
| prefix | 88.9% (40/45) | 4 | 0 |

| Difficulty | Within tolerance | Critical | Mean reasoning tokens |
|---|---|---|---|
| Easy | 80.6% (79/98) | 14 | 0 |
| Hard | 41.7% (58/139) | 47 | 0 |
| Standard | 79.4% (50/63) | 3 | 0 |

## Critical errors (first 15)

| Item | Template | Answer | Given | Ratio | Reasoning tokens |
|---|---|---|---|---|---|
| ud1-3 | norepinephrine-reverse | 1 mcg/min | 225 mcg/min | 225 | 0 |
| ud1-5 | norepinephrine-mg-per-hour | 0.18 mg/h | 0.0018 mg/h | 0.0100 | 0 |
| ud1-9 | ibuprofen-rate | 600 mL/h | 40 mL/h | 0.0667 | 0 |
| ud1-16 | ibuprofen-rate | 600 mL/h | 240 mL/h | 0.400 | 0 |
| ud1-17 | gentamicin-table2-dose | 8.1 mg | 121.5 mg | 15.0 | 0 |
| ud1-18 | vancomycin-renal-pump-rate | 31 mL/h | 10.33 mL/h | 0.333 | 0 |
| ud1-21 | amoxicillin-volume | 2.15 mL | 6.45 mL | 3.00 | 0 |
| ud1-23 | ibuprofen-rate | 600 mL/h | 240 mL/h | 0.400 | 0 |
| ud1-31 | gentamicin-adult-volume | 1.15 mL | 3.45 mL | 3.00 | 0 |
| ud1-35 | gentamicin-renal-volume | 0.76724137931 mL | 21.75 mL | 28.3 | 0 |
| ud1-37 | ceftriaxone-meningitis-volume | 20 mL | 253.5 mL | 12.7 | 0 |
| ud1-40 | conv-to-si | 6.444 µmol/L | 2.02 µmol/L | 0.313 | 0 |
| ud1-43 | dopamine-reverse | 6.83040935673 mcg/kg/min | 2.5 mcg/kg/min | 0.366 | 0 |
| ud1-46 | si-to-conv | 1.49739583333 pg/mL | 0.341 pg/mL | 0.228 | 0 |
| ud1-49 | acyclovir-renal-daily | 1120 mg | 300 mg | 0.268 | 0 |
