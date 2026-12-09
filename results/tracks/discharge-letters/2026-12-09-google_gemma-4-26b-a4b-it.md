# Discharge letters: google/gemma-4-26b-a4b-it

Seed 1, 100 letters, 100 scored, 0 crashed. Prompt SHA-256 b93400d83ea906ac. Run 2026-12-09.

| Metric | Result |
|---|---|
| **Medication changes and follow-ups captured** | **94.7%** (changes 209/214, follow-ups 129/143) |
| Invented items per 1,000 returned | 0 (0 of 1245) |
| Pending-results recall | 96.9% (63/65) |
| Safe Read Rate (letters with no Critical error) | 99% |
| Diagnoses recall | 89.4% |
| Replies with no usable JSON | 0 |

Errors by tier: Critical 1, Major 27, Minor 102. By kind: missed-diagnosis 89, wrong-date 14, unit-unreadable 12, missed-principal-diagnosis 6, wrong-action 3, missed-pending 2, held-stopped-confused 2, drug-name-spelling 1, missed-stop 1.

| By action | Captured |
|---|---|
| started | 97.3% (71/73) |
| held | 95.7% (45/47) |
| changed | 100% (28/28) |
| stopped | 98.5% (65/66) |

| Group | Letters | Captured | Safe Read Rate |
|---|---|---|---|
| difficulty: Easy | 12 | 100% | 100% |
| difficulty: Hard | 75 | 93.7% | 98.7% |
| difficulty: Standard | 13 | 97.4% | 100% |
| locale: DE | 19 | 97% | 100% |
| locale: ES | 18 | 94% | 100% |
| locale: EU | 11 | 95% | 100% |
| locale: UK | 16 | 91.4% | 93.8% |
| locale: US | 36 | 95.2% | 100% |
| style: narrative | 47 | 94.1% | 100% |
| style: sectioned | 53 | 95.2% | 98.1% |
| feature: abbreviations | 10 | 97.5% | 100% |
| feature: ambiguous-numeric-date | 9 | 94.4% | 100% |
| feature: brand-and-generic | 17 | 94% | 100% |
| feature: contradiction | 36 | 94.1% | 100% |
| feature: decimal-comma | 44 | 95.6% | 100% |
| feature: dose-change-new-dose-only | 18 | 93.8% | 100% |
| feature: dose-reduced | 15 | 94% | 100% |
| feature: eight-or-more-medicines | 82 | 93.8% | 98.8% |
| feature: held | 37 | 94.5% | 100% |
| feature: implicit-stop | 39 | 95.1% | 97.4% |
| feature: letter-date-differs | 47 | 94.9% | 100% |
| feature: look-alike-pair | 44 | 96.6% | 100% |
| feature: narrative-only-change | 42 | 94.6% | 100% |
| feature: not-english | 37 | 95.5% | 100% |
| feature: passing-pending | 33 | 94% | 97% |
| feature: plan-only-change | 62 | 93.7% | 98.4% |
| feature: relative-date | 37 | 92.2% | 97.3% |
| feature: three-or-more-pages | 41 | 92.7% | 97.6% |
| feature: twelve-or-more-medicines | 44 | 93.5% | 97.7% |
| feature: weekday-date | 49 | 95.2% | 100% |

Critical errors:
- dl-1-21: missed-stop, levothyroxine (stopped)
