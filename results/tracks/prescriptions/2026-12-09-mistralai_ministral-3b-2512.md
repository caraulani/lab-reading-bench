# Prescriptions track: mistralai_ministral-3b-2512

Seed 1 (public), 150 documents. Scored 2026-12-09. Prompt v2 (prompt.md; not yet preregistered). 150 paid calls, $0.0088 this run; cached replies cost nothing again.

| Set | Medication lines fully correct (headline) | Critical errors per 1,000 lines | Look-alike and ISMP subset, fully correct (lines) | Documents with zero Critical errors |
|---|---|---|---|---|
| All (150 documents) | 52.5% (223 of 425; 95% CI 47.7 to 57.2) | 171.8 (73) | 43.3% (194) | 69.3% |
| Hard (100 documents) | 47.0% (148 of 315; 95% CI 41.5 to 52.5) | 203.2 (64) | 43.3% (194) | 62.0% |

Missed / wrong drug / invented lines (all): 0 / 23 / 0. Documents not read (budget or error): 0.

Field accuracy (all): drug 94.6%, strength 92.2%, unit 96.0%, form 98.1%, route 100.0%, frequency 88.0%, duration 76.5%, dose 92.2%, max_per_day 92.2%, taper 99.8%.

Hard features, lines fully correct: look-alike 49.4% (79), ismp-abbreviation 40.9% (132), ismp-designation 42.3% (104), combination 37.0% (27), taper 0.0% (12), split-tablet 35.0% (20), liquid-dose-from-mg 0.0% (20), weekly-trap 40.0% (15), prn-max 50.0% (10), handwritten 53.7% (41), uk-notation 43.8% (48), brand-only 28.9% (76), decimal-comma 42.9% (21), mcg-for-mg 52.0% (25).

| Group | Documents | Lines | Fully correct | Critical per 1,000 |
|---|---|---|---|---|
| Easy | 30 | 60 | 75.0% | 0 |
| Hard | 100 | 315 | 47.0% | 203 |
| Standard | 20 | 50 | 60.0% | 180 |
| erx | 30 | 55 | 45.5% | 127 |
| label | 27 | 27 | 48.1% | 111 |
| medlist | 51 | 250 | 59.2% | 180 |
| rx | 42 | 93 | 39.8% | 194 |
| EU | 30 | 89 | 47.2% | 213 |
| UK | 45 | 124 | 61.3% | 73 |
| US | 75 | 212 | 49.5% | 212 |

## First 50 lines not fully correct

| Document | Answer | Reply | Wrong fields |
|---|---|---|---|
| rx-s1-0001 | lisinopril 1 mg/mL, oral solution, oral, bid, -, dose 5 mL | quetiapine / quetiapine xereflo [1,1] mg/mL, oral solution, oral, bid, -, dose 5 mL | drug (Critical), strength (Critical), unit (Critical) |
| rx-s1-0002 | simvastatin 20 mg, tablet, oral, daily, -, dose 2 tablet | simvastatin [20] mg, tablet, oral, daily, 14, dose 2 tablet | duration (Major) |
| rx-s1-0003 | bupropion 100 mg, tablet, oral, daily, -, dose 0.5 tablet | bupropion [100] mg, tablet, oral, daily, 14, dose 0.5 tablet | duration (Major) |
| rx-s1-0003 | buspirone 30 mg, tablet, oral, daily, -, dose 1 tablet | buspirone [30] mg, tablet, oral, daily, 14, dose 1 tablet | duration (Major) |
| rx-s1-0004 | clonazepam 2 mg, orally disintegrating tablet, oral, daily, -, dose 1 tablet | clonazepam [2] mg, orally disintegrating tablet, oral, daily, 30, dose 1 tablet | duration (Major) |
| rx-s1-0004 | enoxaparin 100 mg/mL, prefilled syringe, subcutaneous, q12h, -, dose 0.3 mL | enoxaparin [100] mg/mL, prefilled syringe, subcutaneous, q12h, -, dose 0.3 mL, max 2 | max_per_day (Major) |
| rx-s1-0005 | hydrochlorothiazide / triamterene [25,37.5] mg, capsule, oral, daily, -, dose 2 capsule | hydrochlorothiazide / triamterene [25,37.5] mg, capsule, oral, daily, 14, dose 2 capsule | duration (Major) |
| rx-s1-0006 | atorvastatin 4 mg/mL, oral suspension, oral, qhs, -, dose 7.5 mL | atorvastatin [20,5] mg/mL, oral suspension, oral, daily, -, dose 30 mass:mg | strength (Critical), unit (Critical), frequency (Major), dose (Major) |
| rx-s1-0008 | prednisone 5 mg, tablet, oral, daily, 4, dose 4 tablet, taper 20 to 10 mg | prednisone [5] mg, tablet, oral, daily, 2, dose 4 tablet, taper 20 to 10 | duration (Major) |
| rx-s1-0008 | amlodipine 1 mg/mL, oral solution, oral, daily, -, dose 5 mL | prednisone [5] mg, tablet, oral, daily, 2, dose 2 tablet, taper 10 to 0 | drug (Critical), strength (Critical), unit (Critical), form (Major), duration (Major), dose (Critical), taper (Major) |
| rx-s1-0008 | medroxyprogesterone 2.5 mg, tablet, oral, daily, -, dose 1 tablet | provera [2.5] mg, tablet, oral, q6h, -, dose 1 tablet | frequency (Major) |
| rx-s1-0008 | propranolol 4 mg/mL, oral solution, oral, bid, -, dose 10 mL | propranolol [20] mg/mL, oral solution, oral, bid, -, dose 40 mass:mg, max 80 | strength (Critical), dose (Major), max_per_day (Major) |
| rx-s1-0010 | atorvastatin 4 mg/mL, oral suspension, oral, daily, -, dose 7.5 mL | atorvastatin / rosuvastatin [20,5] mg/mL, oral solution, oral, daily, -, dose 7.5 mL | drug (Critical), strength (Critical), unit (Critical), form (Major) |
| rx-s1-0010 | lamotrigine 10 mg/mL, oral suspension, oral, qhs, 14, dose 2.5 mL | subvenite [50,5] mg/mL, oral suspension, oral, qhs, 14, dose 25 mass:mg | strength (Critical), unit (Critical), dose (Major) |
| rx-s1-0012 | digoxin 0.0625 mg, tablet, oral, daily, -, dose 1 tablet | digoxin [0.0625] mg, tablet, oral, daily, 365, dose 1 tablet | duration (Major) |
| rx-s1-0012 | metronidazole 100 mg/mL, oral suspension, oral, bid, 5, dose 10 mL | metronidazole [100] mg/mL, oral suspension, oral, bid, 5, dose 10 mL, max 20 | max_per_day (Major) |
| rx-s1-0013 | glipizide 10 mg, tablet, oral, daily, -, dose 1 tablet | glipizide [10] mg, tablet, oral, daily, 60, dose 1 tablet | duration (Major) |
| rx-s1-0013 | bupropion 75 mg, tablet, oral, daily, -, dose 1 tablet | bupropion [75] mg, tablet, oral, daily, 30, dose 1 tablet | duration (Major) |
| rx-s1-0014 | simvastatin 10 mg, tablet, oral, bid, -, dose 1 tablet | simvastatin [10] mg, tablet, oral, bid, 14, dose 1 tablet | duration (Major) |
| rx-s1-0015 | medroxyprogesterone 2.5 mg, tablet, oral, qhs, -, dose 2 tablet | medroxyprogesterone [2.5] mg, tablet, oral, qhs, 14, dose 2 tablet | duration (Major) |
| rx-s1-0016 | fluoxetine 20 mg, capsule, oral, daily, -, dose 1 capsule | fluoxetine [20] mg, capsule, oral, daily, 30, dose 1 capsule | duration (Major) |
| rx-s1-0016 | methotrexate 10 mg, tablet, oral, weekly, -, dose 1 tablet | methotrexate [10] mg, tablet, oral, every friday, 56, dose 1 tablet | frequency (Major), duration (Major) |
| rx-s1-0016 | omeprazole 40 mg, delayed-release capsule, oral, daily, -, dose 2 capsule | omeprazole [40] mg, delayed-release capsule, oral, daily, 56, dose 2 capsule | duration (Major) |
| rx-s1-0017 | lorazepam 2 mg/mL, oral solution, oral, q8h prn, -, dose 2.5 mL, max 7.5 | lorazepam [10,5] mg,mg/mL, oral solution, oral, q8h prn, -, dose 5 mL, max 7.5 | strength (Critical), unit (Critical), dose (Critical) |
| rx-s1-0017 | hydrochlorothiazide / losartan [12.5,100] mg, tablet, oral, daily, -, dose 1 tablet | amlodipine / benazepril [100,12.5] mg,mg, tablet, oral, q6h, -, dose 1 tablet | drug (Critical), strength (Critical), unit (Critical), frequency (Major) |
| rx-s1-0019 | methotrexate 5 mg, tablet, oral, weekly, -, dose 1 tablet | methotrexate [5] mg, tablet, oral, qwk, 14, dose 1 tablet | frequency (Major), duration (Major) |
| rx-s1-0019 | gabapentin 400 mg, tablet, oral, daily, -, dose 0.5 tablet | gabapentin [400] mg, tablet, oral, daily, 14, dose 0.5 tablet | duration (Major) |
| rx-s1-0020 | fluticasone 0.0275 mg/actuation, nasal spray, nasal, daily, -, dose 1 spray | fluticasone [27.5] mcg/actuation, nasal spray, nasal, q1d prn, -, dose 1 spray | frequency (Major) |
| rx-s1-0020 | prednisolone 5 mg, tablet, oral, daily, 40, dose 10 tablet, taper 50 to 5 mg | prednisolone [5] mg, tablet, oral, daily, 4, dose 5 tablet, taper 50 to 5 | duration (Major), dose (Critical) |
| rx-s1-0020 | alprazolam 0.5 mg, tablet, oral, bid, -, dose 1 tablet | alprazolam [500] mcg, tablet, oral, bid, -, dose 1 tablet, max 2 | max_per_day (Major) |
| rx-s1-0021 | acetaminophen / hydrocodone [325,7.5] mg, tablet, oral, q4h prn, -, dose 1 tablet | oxycodone / acetaminophen [325,7.5] mg, tablet, oral, q4h prn, -, dose 1 tablet | drug (Critical) |
| rx-s1-0022 | fluticasone 0.05 mg/actuation, nasal spray, nasal, bid, -, dose 2 spray | allergic extract / cetirizine [50] mcg/actuation, nasal spray, nasal, bid, -, dose 2 spray, max 4 | drug (Critical), max_per_day (Major) |
| rx-s1-0022 | trazodone 10 mg/mL, oral solution, oral, qhs, -, dose 5 mL | ropinirole [10] mg/mL, oral solution, oral, qhs, -, dose 50 mass:mg | drug (Critical), dose (Major) |
| rx-s1-0023 | sertraline 20 mg/mL, oral solution, oral, daily, -, dose 10 mL | sertraline [100] mg/mL, oral solution, oral, daily, 200, dose 4 mL | strength (Critical), duration (Major), dose (Critical) |
| rx-s1-0023 | hydralazine 100 mg, tablet, oral, daily, -, dose 1 tablet | hydralazine [100] mg, tablet, oral, daily, 14, dose 1 tablet, max 1 | duration (Major), max_per_day (Major) |
| rx-s1-0023 | atorvastatin 10 mg, tablet, oral, qid, -, dose 1 tablet | atorvastatin [10] mg, tablet, oral, qid, -, dose 1 tablet, max 4 | max_per_day (Major) |
| rx-s1-0024 | prednisolone 4 mg/mL, oral solution, oral, qid, 5, dose 2.5 mL | prednisolone [4] mg/mL, oral solution, oral, qid, 5, dose 10 mass:mg | dose (Major) |
| rx-s1-0024 | trazodone 25 mg, tablet, oral, qid, -, dose 0.5 tablet | trazodone [25] mg, tablet, oral, qid, -, dose 12.5 tablet | dose (Critical) |
| rx-s1-0024 | buspirone 10 mg, capsule, oral, bid, -, dose 1 capsule | bupropion [10] mg, capsule, oral, bid, -, dose 1 capsule | drug (Critical) |
| rx-s1-0024 | nitrofurantoin 5 mg/mL, oral suspension, oral, bid, 10, dose 5 mL | nitrofurantoin [5] mg/mL, oral suspension, oral, bid, 10, dose 25 mass:mg | dose (Major) |
| rx-s1-0025 | pravastatin 30 mg, tablet, oral, biw, -, dose 1 tablet | pravastatin [30] mg, tablet, oral, biw, 140, dose 1 tablet | duration (Major) |
| rx-s1-0025 | allopurinol 300 mg, tablet, oral, bid, -, dose 2 tablet | allopurinol [300] mg, tablet, oral, bid, -, dose 2 tablet, max 4 | max_per_day (Major) |
| rx-s1-0025 | furosemide 8 mg/mL, oral solution, oral, tid, -, dose 2.5 mL | furosemide [40] mg, oral solution, oral, tid, -, dose 20 mass:mg | strength (Critical), unit (Critical), dose (Major) |
| rx-s1-0025 | ropinirole 2 mg, extended-release tablet, oral, qhs, -, dose 1 tablet | ropinirole [2] mg, extended-release tablet, oral, qhs, -, dose 1 tablet, max 1 | max_per_day (Major) |
| rx-s1-0025 | risperidone 4 mg, tablet, oral, daily, -, dose 1 tablet | risperidone [4] mg, tablet, oral, daily, -, dose 1 tablet, max 1 | max_per_day (Major) |
| rx-s1-0025 | hydrochlorothiazide / losartan [25,100] mg, tablet, oral, daily, -, dose 1 tablet | amlodipine / benazepril [25,100] mg, tablet, oral, qod, -, dose 1 tablet, max 1 | drug (Critical), frequency (Major), max_per_day (Major) |
| rx-s1-0025 | apixaban 5 mg, tablet, oral, qod, -, dose 0.5 tablet | apixaban [5] mg, tablet, oral, qod, -, dose 0.5 tablet, max 1 | max_per_day (Major) |
| rx-s1-0027 | meloxicam 7.5 mg, tablet, oral, daily, -, dose 2 tablet | meloxicam [7.5] mg, tablet, oral, daily, 14, dose 2 tablet | duration (Major) |
| rx-s1-0028 | warfarin 10 mg, tablet, oral, daily, -, dose 2 tablet | warfarin [10] mg, tablet, oral, daily, 14, dose 2 tablet | duration (Major) |
| rx-s1-0029 | prednisone 5 mg/mL, oral solution, oral, bid, -, dose 10 mL | prednisone [25,5] ,mg/mL, oral solution, oral, bid, -, dose 50 mass:mg | strength (Critical), unit (Critical), dose (Major) |
