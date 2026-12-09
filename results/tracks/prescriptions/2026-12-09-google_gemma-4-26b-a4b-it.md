# Prescriptions track: google_gemma-4-26b-a4b-it

Seed 1 (public), 150 documents. Scored 2026-12-09. Prompt v2 (prompt.md; not yet preregistered). 150 paid calls, $0.0179 this run; cached replies cost nothing again.

| Set | Medication lines fully correct (headline) | Critical errors per 1,000 lines | Look-alike and ISMP subset, fully correct (lines) | Documents with zero Critical errors |
|---|---|---|---|---|
| All (150 documents) | 82.6% (351 of 425; 95% CI 78.7 to 85.9) | 122.4 (52) | 77.8% (194) | 77.3% |
| Hard (100 documents) | 78.1% (246 of 315; 95% CI 73.2 to 82.3) | 158.7 (50) | 77.8% (194) | 68.0% |

Missed / wrong drug / invented lines (all): 0 / 14 / 0. Documents not read (budget or error): 0.

Field accuracy (all): drug 96.7%, strength 97.6%, unit 99.5%, form 98.4%, route 100.0%, frequency 96.7%, duration 96.5%, dose 93.2%, max_per_day 99.3%, taper 100.0%.

Hard features, lines fully correct: look-alike 82.3% (79), ismp-abbreviation 78.0% (132), ismp-designation 77.9% (104), combination 77.8% (27), taper 8.3% (12), split-tablet 65.0% (20), liquid-dose-from-mg 65.0% (20), weekly-trap 80.0% (15), prn-max 70.0% (10), handwritten 75.6% (41), uk-notation 77.1% (48), brand-only 65.8% (76), decimal-comma 81.0% (21), mcg-for-mg 72.0% (25).

| Group | Documents | Lines | Fully correct | Critical per 1,000 |
|---|---|---|---|---|
| Easy | 30 | 60 | 96.7% | 0 |
| Hard | 100 | 315 | 78.1% | 159 |
| Standard | 20 | 50 | 94.0% | 40 |
| erx | 30 | 55 | 89.1% | 55 |
| label | 27 | 27 | 88.9% | 37 |
| medlist | 51 | 250 | 82.4% | 148 |
| rx | 42 | 93 | 77.4% | 118 |
| EU | 30 | 89 | 78.7% | 169 |
| UK | 45 | 124 | 84.7% | 73 |
| US | 75 | 212 | 83.0% | 132 |

## First 50 lines not fully correct

| Document | Answer | Reply | Wrong fields |
|---|---|---|---|
| rx-s1-0001 | lisinopril 1 mg/mL, oral solution, oral, bid, -, dose 5 mL | gabapentin [1] mg/mL, oral solution, oral, bid, -, dose 5 mL | drug (Critical) |
| rx-s1-0006 | glyburide 6 mg, tablet, oral, daily, 14, dose 1 tablet | glimepiride [6] mg, tablet, oral, daily, 14, dose 1 tablet | drug (Critical) |
| rx-s1-0006 | atorvastatin 4 mg/mL, oral suspension, oral, qhs, -, dose 7.5 mL | atorvastatin [4] mg/mL, oral solution, oral, qhs, -, dose 7.5 mL | form (Major) |
| rx-s1-0008 | prednisone 5 mg, tablet, oral, daily, 4, dose 4 tablet, taper 20 to 10 mg | prednisone [5] mg, tablet, oral, daily, 6, dose 4 tablet, taper 20 to 10 | duration (Major) |
| rx-s1-0008 | amlodipine 1 mg/mL, oral solution, oral, daily, -, dose 5 mL | risperidone [1] mg/mL, oral solution, oral, daily, -, dose 5 mass:mg | drug (Critical), dose (Major) |
| rx-s1-0010 | lamotrigine 10 mg/mL, oral suspension, oral, qhs, 14, dose 2.5 mL | levetiracetam [10] mg/mL, oral suspension, oral, qhs, 14, dose 2.5 mL | drug (Critical) |
| rx-s1-0012 | metronidazole 100 mg/mL, oral suspension, oral, bid, 5, dose 10 mL | metronidazole [100] mg/mL, oral suspension, oral, bid, 5, dose 10 mL, max 20 | max_per_day (Major) |
| rx-s1-0016 | fluoxetine 20 mg, capsule, oral, daily, -, dose 1 capsule | fluoxetine [20] mg, capsule, oral, daily, -, dose 20 capsule | dose (Critical) |
| rx-s1-0016 | methotrexate 10 mg, tablet, oral, weekly, -, dose 1 tablet | methotrexate [10] mg, tablet, oral, weekly, -, dose 10 tablet | dose (Critical) |
| rx-s1-0016 | omeprazole 40 mg, delayed-release capsule, oral, daily, -, dose 2 capsule | omeprazole [40] mg, delayed-release capsule, oral, daily, -, dose 80 capsule | dose (Critical) |
| rx-s1-0017 | lorazepam 2 mg/mL, oral solution, oral, q8h prn, -, dose 2.5 mL, max 7.5 | lorazepam [2] mg/mL, oral solution, oral, q8h prn, -, dose 5 mL, max 7.5 | dose (Critical) |
| rx-s1-0020 | prednisolone 5 mg, tablet, oral, daily, 40, dose 10 tablet, taper 50 to 5 mg | prednisolone [5] mg, tablet, oral, daily, 20, dose 50 tablet, taper 50 to 5 | duration (Major), dose (Critical) |
| rx-s1-0021 | acetaminophen / hydrocodone [325,7.5] mg, tablet, oral, q4h prn, -, dose 1 tablet | hydrocodone / acetaminophen [325,7.5] mg, tablet, oral, q4h prn, -, dose 1 tablet | strength (Critical) |
| rx-s1-0022 | fluticasone 0.05 mg/actuation, nasal spray, nasal, bid, -, dose 2 spray | azelastine / fluticasone [50] mcg/actuation, nasal spray, nasal, bid, -, dose 4 spray | dose (Critical) |
| rx-s1-0024 | trazodone 25 mg, tablet, oral, qid, -, dose 0.5 tablet | trazodone [25] mg, tablet, oral, qid, -, dose 12.5 tablet | dose (Critical) |
| rx-s1-0024 | buspirone 10 mg, capsule, oral, bid, -, dose 1 capsule | bupropion [10] mg, capsule, oral, bid, -, dose 1 capsule | drug (Critical) |
| rx-s1-0025 | furosemide 8 mg/mL, oral solution, oral, tid, -, dose 2.5 mL | furosemide [8] mg/mL, oral solution, oral, tid, -, dose 20 mL | dose (Critical) |
| rx-s1-0025 | ropinirole 2 mg, extended-release tablet, oral, qhs, -, dose 1 tablet | ropinirole [2] mg, extended-release capsule, oral, qhs, -, dose 1 tablet | form (Major) |
| rx-s1-0025 | hydrochlorothiazide / losartan [25,100] mg, tablet, oral, daily, -, dose 1 tablet | losartan / hydrochlorothiazide [25,100] mg, tablet, oral, daily, -, dose 1 tablet | strength (Critical) |
| rx-s1-0029 | hydralazine 25 mg, tablet, oral, tid, 30, dose 2 tablet | hydralazine [25] mg, tablet, oral, tid, 30, dose 1 tablet | dose (Critical) |
| rx-s1-0029 | prednisone 5 mg/mL, oral solution, oral, bid, -, dose 10 mL | prednisolone [5] mg/mL, oral solution, oral, bid, -, dose 10 mL | drug (Critical) |
| rx-s1-0031 | lorazepam 0.5 mg, tablet, oral, bid, -, dose 0.5 tablet | lorazepam [0.5] mg, tablet, oral, bid, -, dose 0.25 tablet | dose (Critical) |
| rx-s1-0031 | prednisone 5 mg, tablet, oral, daily, 20, dose 10 tablet, taper 50 to 5 mg | prednisone [5] mg, tablet, oral, daily, 8, dose 50 tablet, taper 50 to 5 | duration (Major), dose (Critical) |
| rx-s1-0032 | insulin glargine 300 units/mL, pen injector, subcutaneous, daily, -, dose 24 units | insulin glargine [300] mg/mL, pen injector, subcutaneous, daily, -, dose 24 units | strength (Critical), unit (Critical) |
| rx-s1-0038 | glyburide 5 mg, tablet, oral, daily, 30, dose 0.5 tablet | glyburide [5] mg, tablet, oral, daily, 30, dose 2.5 tablet | dose (Critical) |
| rx-s1-0038 | ibuprofen 200 mg, capsule, oral, q6h prn, 7, dose 1 capsule, max 4 | ibuprofen [200] mg, capsule, oral, q6h prn, 7, dose 200 capsule, max 800 | dose (Critical), max_per_day (Critical) |
| rx-s1-0038 | colchicine 0.5 mg, tablet, oral, as directed, -, dose 0.5 tablet | colchicine [0.5] mg, tablet, oral, as directed, -, dose 0.25 tablet | dose (Critical) |
| rx-s1-0038 | furosemide 40 mg, tablet, oral, tid, -, dose 1 tablet | furosemide [40] mg, tablet, oral, tid, -, dose 40 tablet | dose (Critical) |
| rx-s1-0038 | lisinopril 20 mg, tablet, oral, bid, -, dose 1 tablet | lisinopril [20] mg, tablet, oral, bid, -, dose 20 tablet | dose (Critical) |
| rx-s1-0041 | fluticasone 0.05 mg/actuation, nasal spray, nasal, daily, -, dose 1 spray | fluticasone [50] mcg/actuation, nasal spray, nasal, q6h prn, -, dose 1 spray | frequency (Major) |
| rx-s1-0045 | oxycodone 15 mg, tablet, oral, prn, 7, dose 1 tablet | oxycodone / acetaminophen [15] mg, tablet, oral, prn, 7, dose 1 tablet | drug (Critical) |
| rx-s1-0052 | prednisone 5 mg, tablet, oral, daily, 10, dose 4 tablet, taper 20 to 10 mg | prednisone [5] mg, tablet, oral, daily, 15, dose 20 mass:mg, taper 20 to 10 | duration (Major) |
| rx-s1-0053 | prednisone 5 mg, tablet, oral, daily, 20, dose 10 tablet, taper 50 to 10 mg | prednisone [5] mg, tablet, oral, daily, 16, dose 50 tablet, taper 50 to 10 | duration (Major), dose (Critical) |
| rx-s1-0055 | prednisolone 5 mg, tablet, oral, daily, 28, dose 4 tablet, taper 20 to 5 mg | prednisolone [5] mg, tablet, oral, daily, 28, dose 20 tablet, taper 20 to 5 | dose (Critical) |
| rx-s1-0059 | cephalexin 500 mg, tablet, oral, q12h, 5, dose 1 tablet | cephalexin [500] mg, tablet, oral, bid, 5, dose 1 tablet | frequency (Major) |
| rx-s1-0059 | fluticasone 0.055 mg/actuation, inhaler, inhalation, bid, -, dose 1 puff | fluticasone [55] mcg, inhaler, inhalation, bid, -, dose 1 puff | strength (Critical), unit (Critical) |
| rx-s1-0061 | enoxaparin 100 mg/mL, prefilled syringe, subcutaneous, q12h, -, dose 0.4 mL | enoxaparin [100] mg/mL, prefilled syringe, subcutaneous, bid, -, dose 0.4 mL | frequency (Major) |
| rx-s1-0062 | buspirone 2.5 mg, tablet, oral, daily, -, dose 1 tablet | buspirone [2.5] mg, tablet, oral, q6h, -, dose 1 tablet | frequency (Major) |
| rx-s1-0066 | bupropion 100 mg, tablet, oral, qhs, -, dose 2 tablet | bupropion [100] mg, tablet, oral, daily, -, dose 2 tablet | frequency (Major) |
| rx-s1-0066 | prednisone 5 mg, tablet, oral, daily, 35, dose 10 tablet, taper 50 to 10 mg | prednisone [5] mg, tablet, oral, daily, 21, dose 10 tablet, taper 50 to 10 | duration (Major) |
| rx-s1-0068 | ondansetron 8 mg, tablet, oral, tid, -, dose 2 tablet | ondansetron [8] mg, tablet, oral, tid, 14, dose 2 tablet | duration (Major) |
| rx-s1-0070 | glyburide 6 mg, tablet, oral, qhs, -, dose 1 tablet | glipizide [6] mg, tablet, oral, daily, -, dose 1 tablet | drug (Critical), frequency (Major) |
| rx-s1-0080 | hydralazine 10 mg, tablet, oral, daily, -, dose 1 tablet | hydralazine [10] mg, tablet, oral, daily, 30, dose 1 tablet | duration (Major) |
| rx-s1-0082 | cyclobenzaprine 10 mg, tablet, oral, bid, -, dose 2 tablet | cyclobenzaprine [10] mg, tablet, oral, bid, 14, dose 2 tablet | duration (Major) |
| rx-s1-0086 | prednisone 5 mg, tablet, oral, daily, 24, dose 4 tablet, taper 20 to 5 mg | prednisone [5] mg, tablet, oral, daily, 18, dose 20 tablet, taper 20 to 5 | duration (Major), dose (Critical) |
| rx-s1-0087 | prednisolone 5 mg, tablet, oral, daily, 40, dose 10 tablet, taper 50 to 5 mg | prednisolone [5] mg, tablet, oral, daily, 16, dose 50 tablet, taper 50 to 5 | duration (Major), dose (Critical) |
| rx-s1-0090 | escitalopram 1 mg/mL, oral solution, oral, bid, -, dose 10 mL | escitalopram [5] mg/mL, oral solution, oral, bid, -, dose 10 mL | strength (Critical) |
| rx-s1-0092 | celecoxib 50 mg, capsule, oral, bid, -, dose 1 capsule | celecoxib [50] mg, capsule, oral, bid, -, dose 1 capsule, max 2 | max_per_day (Major) |
| rx-s1-0093 | prednisolone 5 mg, tablet, oral, daily, 12, dose 6 tablet, taper 30 to 10 mg | prednisolone [5] mg, tablet, oral, daily, 16, dose 30 tablet, taper 30 to 10 | duration (Major), dose (Critical) |
| rx-s1-0093 | hydrochlorothiazide / triamterene [25,37.5] mg, tablet, oral, daily, -, dose 2 tablet | triamterene / hydrochlorothiazide [25,37.5] mg, tablet, oral, daily, -, dose 2 tablet | strength (Major) |
