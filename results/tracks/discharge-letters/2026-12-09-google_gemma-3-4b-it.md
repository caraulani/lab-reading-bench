# Discharge letters: google/gemma-3-4b-it

Seed 1, 100 letters, 100 scored, 0 crashed. Prompt SHA-256 b93400d83ea906ac. Run 2026-12-09.

| Metric | Result |
|---|---|
| **Medication changes and follow-ups captured** | **54.3%** (changes 141/214, follow-ups 53/143) |
| Invented items per 1,000 returned | 0.9 (1 of 1073) |
| Pending-results recall | 89.2% (58/65) |
| Safe Read Rate (letters with no Critical error) | 60% |
| Diagnoses recall | 90.1% |
| Replies with no usable JSON | 0 |

Errors by tier: Critical 45, Major 134, Minor 89. By kind: wrong-date 90, missed-diagnosis 89, missed-stop 35, held-stopped-confused 22, missed-start 8, missed-pending 7, missed-change 4, wrong-action 3, dose-2x 3, missed-hold 3, continued-reported-stopped 2, wrong-strength 1, invented-pending 1.

| By action | Captured |
|---|---|
| started | 87.7% (64/73) |
| held | 46.8% (22/47) |
| changed | 85.7% (24/28) |
| stopped | 47% (31/66) |

| Group | Letters | Captured | Safe Read Rate |
|---|---|---|---|
| difficulty: Easy | 12 | 96.8% | 100% |
| difficulty: Hard | 75 | 47% | 49.3% |
| difficulty: Standard | 13 | 74.4% | 84.6% |
| locale: DE | 19 | 50% | 57.9% |
| locale: ES | 18 | 49.3% | 66.7% |
| locale: EU | 11 | 60% | 63.6% |
| locale: UK | 16 | 56.9% | 56.3% |
| locale: US | 36 | 56.3% | 58.3% |
| style: narrative | 47 | 50% | 51.1% |
| style: sectioned | 53 | 58.3% | 67.9% |
| feature: abbreviations | 10 | 47.5% | 50% |
| feature: ambiguous-numeric-date | 9 | 63.9% | 44.4% |
| feature: brand-and-generic | 17 | 47.8% | 52.9% |
| feature: contradiction | 36 | 51% | 47.2% |
| feature: decimal-comma | 44 | 51.6% | 59.1% |
| feature: dose-change-new-dose-only | 18 | 50.6% | 33.3% |
| feature: dose-reduced | 15 | 50.7% | 46.7% |
| feature: eight-or-more-medicines | 82 | 49.5% | 51.2% |
| feature: held | 37 | 49.7% | 59.5% |
| feature: implicit-stop | 39 | 43.9% | 10.3% |
| feature: letter-date-differs | 47 | 42.1% | 48.9% |
| feature: look-alike-pair | 44 | 48.6% | 40.9% |
| feature: narrative-only-change | 42 | 49.4% | 57.1% |
| feature: not-english | 37 | 49.6% | 62.2% |
| feature: passing-pending | 33 | 47.4% | 57.6% |
| feature: plan-only-change | 62 | 50.2% | 46.8% |
| feature: relative-date | 37 | 46.4% | 45.9% |
| feature: three-or-more-pages | 41 | 48.3% | 46.3% |
| feature: twelve-or-more-medicines | 44 | 50.9% | 47.7% |
| feature: weekday-date | 49 | 43.9% | 55.1% |

Critical errors:
- dl-1-4: dose-2x, furosemide (changed): 80 mg for 20 mg
- dl-1-4: dose-2x, carvedilol (changed): 12.5 mg for 3.125 mg
- dl-1-4: missed-stop, hydralazine (stopped)
- dl-1-7: missed-stop, allopurinol (stopped)
- dl-1-9: dose-2x, atorvastatin (started): 10 mg for 40 mg
- dl-1-11: missed-stop, hydralazine (stopped)
- dl-1-12: missed-stop, clonazepam (stopped)
- dl-1-13: missed-stop, aspirin (stopped)
- dl-1-15: missed-hold, amlodipine (held)
- dl-1-15: missed-stop, ibuprofen (stopped)
- dl-1-17: missed-stop, glipizide (stopped)
- dl-1-20: missed-change, losartan (changed)
- dl-1-21: missed-stop, levothyroxine (stopped)
- dl-1-27: missed-hold, furosemide (held)
- dl-1-27: missed-stop, hydroxyzine (stopped)
- dl-1-29: missed-stop, clopidogrel (stopped)
- dl-1-32: missed-stop, clonazepam (stopped)
- dl-1-33: missed-stop, hydroxyzine (stopped)
- dl-1-35: missed-stop, potassium-chloride (stopped)
- dl-1-36: missed-stop, metoprolol (stopped)
- dl-1-38: missed-stop, potassium-chloride (stopped)
- dl-1-39: missed-change, furosemide (changed)
- dl-1-39: missed-stop, atorvastatin (stopped)
- dl-1-42: missed-stop, allopurinol (stopped)
- dl-1-45: missed-stop, allopurinol (stopped)
- dl-1-46: missed-stop, tamsulosin (stopped)
- dl-1-47: missed-stop, aspirin (stopped)
- dl-1-50: missed-change, amlodipine (changed)
- dl-1-54: missed-stop, sertraline (stopped)
- dl-1-56: missed-stop, hydroxyzine (stopped)
- dl-1-57: missed-stop, simvastatin (stopped)
- dl-1-58: missed-stop, digoxin (stopped)
- dl-1-59: missed-stop, warfarin (stopped)
- dl-1-60: missed-change, furosemide (changed)
- dl-1-66: missed-hold, furosemide (held)
- dl-1-71: missed-stop, losartan (stopped)
- dl-1-78: missed-stop, spironolactone (stopped)
- dl-1-80: missed-stop, hydralazine (stopped)
- dl-1-83: missed-stop, spironolactone (stopped)
- dl-1-84: missed-stop, metformin (stopped)
- dl-1-90: missed-stop, levothyroxine (stopped)
- dl-1-91: missed-stop, warfarin (stopped)
- dl-1-94: missed-stop, digoxin (stopped)
- dl-1-96: missed-stop, hydroxyzine (stopped)
- dl-1-100: missed-stop, digoxin (stopped)
