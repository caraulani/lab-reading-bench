# Discharge letters: google/gemma-4-26b-a4b-it

Seed 1, 100 letters, 100 scored, 0 crashed. Prompt SHA-256 4c8fc5a563e0829e. Run 2026-12-09, $0.018 spent on new calls.

| Metric | Result |
|---|---|
| **Medication changes and follow-ups captured** | **98.6%** (changes 157/159, follow-ups 125/127) |
| Invented items per 1,000 returned | 0 (0 of 599) |
| Pending-results recall | 100% (47/47) |
| Safe Read Rate (letters with no Critical error) | 99% |
| Diagnoses recall | 90.1% |
| Replies with no usable JSON | 0 |

Errors by tier: Critical 1, Major 3, Minor 54. By kind: missed-diagnosis 53, wrong-date 2, missed-stop 1, held-stopped-confused 1, unit-unreadable 1.

| By action | Captured |
|---|---|
| held | 97.3% (36/37) |
| changed | 100% (13/13) |
| started | 100% (66/66) |
| stopped | 97.7% (42/43) |

| Group | Letters | Captured | Safe Read Rate |
|---|---|---|---|
| difficulty: Easy | 17 | 100% | 100% |
| difficulty: Hard | 34 | 97.2% | 100% |
| difficulty: Standard | 49 | 99.3% | 98% |
| locale: EU | 28 | 97.6% | 100% |
| locale: UK | 27 | 98.7% | 100% |
| locale: US | 45 | 99.2% | 97.8% |
| style: narrative | 34 | 100% | 100% |
| style: sectioned | 66 | 97.9% | 98.5% |
| feature: abbreviations | 7 | 100% | 100% |
| feature: ambiguous-numeric-date | 9 | 96.3% | 100% |
| feature: decimal-comma | 14 | 100% | 100% |
| feature: dose-change-new-dose-only | 7 | 92.3% | 100% |
| feature: eight-or-more-medicines | 3 | 100% | 100% |
| feature: held | 32 | 98.9% | 100% |
| feature: implicit-stop | 11 | 100% | 100% |
| feature: letter-date-differs | 15 | 96.1% | 100% |
| feature: narrative-only-change | 54 | 97.4% | 98.1% |
| feature: narrative-only-pending | 1 | 100% | 100% |
| feature: relative-date | 49 | 98.7% | 100% |
| feature: three-pages | 6 | 94.7% | 100% |

Critical errors:
- dl-1-7: missed-stop, potassium-chloride (stopped)
