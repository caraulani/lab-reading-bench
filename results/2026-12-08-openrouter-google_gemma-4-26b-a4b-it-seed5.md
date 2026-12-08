# Lab-report reader stress test

300 generated reports, 4950 rows with a known answer, seed 5. Read in 344.6 s (1148.8 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 4545 | 91.8% | 91.02–92.55% |
| unit | 0 | 0.0% | 0.00–0.08% |
| unconverted | 28 | 0.6% | 0.39–0.82% |
| wrong | 301 | 6.1% | 5.45–6.78% |
| miss | 76 | 1.5% | 1.23–1.92% |

- **Critical values:** 60 of 60 caught (100.0%, interval 93.98–100.00%); 0 lost because the row was not read, 0 because it was misread. False critical alarms: 5.
- **Rows that are not on the report:** 6 (of 4880 rows read).
- **Lab's flag:** ok 4188, invented 382, wrong 1, missed 2.
- **Reference range:** ok 4450, wrong 99, missed 24.
- **Collection date:** ok 274, missed 4, wrong 1.
- **Wrong values printed in a unit that needs converting:** 298 of 301 (99.0%).
- **Format invariance** (5 printings of each set of results): of 990 markers, read right in every printing 642 (64.8%), right in some printings but not others 348 (35.2%), never right 0. Critical results caught in every printing: 12 of 12.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 990 | 68.1% | 0.0% | 2.6% | 24.2% | 5.1% |
| DE | 990 | 93.6% | 0.0% | 0.2% | 5.8% | 0.4% |
| RO | 990 | 97.8% | 0.0% | 0.0% | 0.0% | 2.2% |
| US | 990 | 99.6% | 0.0% | 0.0% | 0.4% | 0.0% |
| ES | 990 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| fhir | 455 | 82.4% | 0.0% | 3.3% | 5.7% | 8.6% |
| csv | 434 | 91.5% | 0.0% | 0.0% | 7.6% | 0.9% |
| lines | 4061 | 92.9% | 0.0% | 0.3% | 6.0% | 0.8% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| fhir:loinc+text | 213 | 68.1% | 0.0% | 7.0% | 8.5% | 16.4% |
| csv:comma | 74 | 82.4% | 0.0% | 0.0% | 17.6% | 0.0% |
| csv:lowhigh | 108 | 83.3% | 0.0% | 0.0% | 16.7% | 0.0% |
| leaders | 223 | 87.0% | 0.0% | 0.4% | 11.7% | 0.9% |
| plain | 2382 | 91.8% | 0.0% | 0.5% | 6.7% | 1.0% |
| fhir:text-only | 154 | 92.2% | 0.0% | 0.0% | 5.2% | 2.6% |
| glue | 348 | 92.5% | 0.0% | 0.0% | 6.6% | 0.9% |
| twocol | 441 | 94.8% | 0.0% | 0.0% | 5.0% | 0.2% |
| unitspace | 296 | 96.3% | 0.0% | 0.0% | 2.7% | 1.0% |
| csv:semicolon | 252 | 97.6% | 0.0% | 0.0% | 0.8% | 1.6% |
| wrap | 253 | 98.4% | 0.0% | 0.0% | 1.6% | 0.0% |
| fhir:loinc-only | 88 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| colon | 118 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1246 | 69.3% | 0.0% | 2.2% | 24.2% | 4.3% |
| conventional | 3704 | 99.4% | 0.0% | 0.0% | 0.0% | 0.6% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2609 | 87.3% | 0.0% | 1.0% | 9.4% | 2.3% |
| comma | 2341 | 96.8% | 0.0% | 0.085% | 2.4% | 0.6% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| wide | 3312 | 91.0% | 0.0% | 0.8% | 6.3% | 2.0% |
| tab | 434 | 92.6% | 0.0% | 0.0% | 7.1% | 0.2% |
| single | 1204 | 93.8% | 0.0% | 0.2% | 5.2% | 0.8% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 1701 | 89.9% | 0.0% | 0.9% | 7.1% | 2.1% |
| VFUR | 2654 | 91.4% | 0.0% | 0.5% | 6.7% | 1.5% |
| VFRU | 481 | 99.2% | 0.0% | 0.0% | 0.8% | 0.0% |
| FVUR | 114 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| magnesium-serum | 95 | 74.7% | 0.0% | 4.2% | 20.0% | 1.1% |
| free-t4 | 125 | 75.2% | 0.0% | 1.6% | 21.6% | 1.6% |
| folate-serum | 160 | 75.6% | 0.0% | 1.3% | 20.6% | 2.5% |
| free-t3 | 145 | 75.9% | 0.0% | 1.4% | 20.0% | 2.8% |
| vitamin-b12 | 155 | 76.1% | 0.0% | 1.3% | 21.3% | 1.3% |
| hba1c | 105 | 76.2% | 0.0% | 0.0% | 22.9% | 1.0% |
| phosphorus-serum | 90 | 78.9% | 0.0% | 2.2% | 18.9% | 0.0% |
| calcium-total | 90 | 81.1% | 0.0% | 1.1% | 16.7% | 1.1% |
| testosterone-total | 170 | 81.2% | 0.0% | 1.2% | 15.3% | 2.4% |
| mchc | 125 | 81.6% | 0.0% | 0.8% | 0.0% | 17.6% |
| serum-iron | 90 | 84.4% | 0.0% | 0.0% | 15.6% | 0.0% |
| vitamin-d-25-oh | 155 | 85.8% | 0.0% | 1.3% | 11.0% | 1.9% |
| triglycerides | 95 | 86.3% | 0.0% | 0.0% | 13.7% | 0.0% |
| uric-acid | 90 | 86.7% | 0.0% | 1.1% | 11.1% | 1.1% |
| creatinine-serum | 90 | 93.3% | 0.0% | 1.1% | 4.4% | 1.1% |
| glucose-fasting | 95 | 93.7% | 0.0% | 1.1% | 4.2% | 1.1% |
| hdl-cholesterol | 130 | 94.6% | 0.0% | 0.8% | 4.6% | 0.0% |
| rbc | 120 | 96.7% | 0.0% | 0.0% | 0.0% | 3.3% |
| ferritin | 95 | 96.8% | 0.0% | 0.0% | 3.2% | 0.0% |
| wbc | 130 | 96.9% | 0.0% | 0.0% | 0.0% | 3.1% |
| hemoglobin | 140 | 97.1% | 0.0% | 0.7% | 0.0% | 2.1% |
| total-cholesterol | 105 | 97.1% | 0.0% | 1.0% | 1.9% | 0.0% |
| ldl-cholesterol | 120 | 97.5% | 0.0% | 0.8% | 1.7% | 0.0% |
| mch | 125 | 97.6% | 0.0% | 0.0% | 0.0% | 2.4% |
| albumin-serum | 90 | 97.8% | 0.0% | 1.1% | 0.0% | 1.1% |
| total-bilirubin | 150 | 98.0% | 0.0% | 0.0% | 2.0% | 0.0% |
| platelet-count | 105 | 98.1% | 0.0% | 0.0% | 0.0% | 1.9% |
| hematocrit | 120 | 98.3% | 0.0% | 0.0% | 0.0% | 1.7% |
| mcv | 135 | 98.5% | 0.0% | 0.0% | 0.0% | 1.5% |
| blood-urea-nitrogen | 80 | 98.8% | 0.0% | 0.0% | 0.0% | 1.3% |
| chloride-serum | 90 | 98.9% | 0.0% | 0.0% | 0.0% | 1.1% |
| total-protein | 90 | 98.9% | 0.0% | 0.0% | 0.0% | 1.1% |
| potassium-serum | 95 | 98.9% | 0.0% | 0.0% | 0.0% | 1.1% |
| transferrin-saturation | 100 | 99.0% | 0.0% | 0.0% | 0.0% | 1.0% |
| sodium-serum | 105 | 99.0% | 0.0% | 0.0% | 0.0% | 1.0% |
| hs-crp | 105 | 99.0% | 0.0% | 0.0% | 0.0% | 1.0% |
| tsh | 140 | 99.3% | 0.0% | 0.0% | 0.0% | 0.7% |
| alt | 175 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| alp | 160 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ggt | 150 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| egfr | 85 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ast | 135 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## What went wrong, most common first

**135× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 1.68 mg/dL [0.6, 1.29] H
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 24 ng/mL [29.5, 98] L

**112× flag invented | none VURF**
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]  →  read 23 U/L [44, 147] L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]  →  read 0.22 mIU/L [0.4, 4] L
    r5-0v4 [RO plain VURF single]  FOSFATAZA ALCALINA 23 U/L 44 – 147  →  read 23 U/L [44, 147] L

**39× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [70, 99] L
    r5-16v0 [US colon VFRU wide]  HEMOGLOBIN A1C:                      7.3   4.0-5.6 %  →  read 7.3 % [4, 5.6] H
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [60, ] L

**21× flag invented | HL VURF**
    r5-11v3 [DE fhir:loinc-only VURF wide]  GPT (ALT) 662 U/L  →  read 662 U/L [7, 56] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  GESAMTCHOLESTERIN 268 mg/dL  →  read 268 mg/dL [, 200] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  25-OH-VITAMIN D 22 ng/mL  →  read 22 ng/mL [30, 100] L

**17× flag invented | star VURF**
    r5-5v2 [UK fhir:text-only VURF wide]  GGT 7 U/L  →  read 7 U/L [8, 61] L
    r5-5v2 [UK fhir:text-only VURF wide]  WHITE CELL COUNT 19.0 10*3/uL  →  read 19 Thousand/uL [4, 11] H
    r5-5v2 [UK fhir:text-only VURF wide]  HAEMOGLOBIN 216 g/L  →  read 21.6 g/dL [12, 17.5] H

**16× range wrong | UK spaced | two-sided**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 1.68 mg/dL [0.6, 1.29] H
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 24 ng/mL [29.5, 98] L
    r5-6v2 [UK unitspace VURF single]  Vitamin D 52 nmol / L 75 - 250 *  →  read 20.64 ng/mL [75, 250] L

**16× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**15× wrong | folate-serum | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 5.3 ng/mL [2.67, 17.7]
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3  →  read 1.9 ng/mL [1, 6.5]
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 15.1 ng/mL [2.8, 18.3]

**14× wrong | vitamin-b12 | point plain | unit pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 208.5 pg/mL [57.1, 256.1]
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664  →  read 65.1 pg/mL [19.2, 85.8]
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 121.1 pg/mL [188.4, 858.4] L

**14× wrong | testosterone-total | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 1911.5 ng/dL [571.5, 1958.5]
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8  →  read 641.5 ng/dL [295.2, 941.5]
    r5-13v1 [UK plain VFUR wide]  Testosterone                         10.7   nmol/L   9.2 – 31.8  →  read 187.3 ng/dL [9.2, 31.8]

**14× range wrong | UK dash | two-sided**
    r5-10v1 [UK plain VFUR wide]  Urate                                83   L   µmol/L   149 – 416  →  read 1.35 mg/dL [2.45, 6.75] L
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8  →  read 435.1 ng/dL [267.5, 925.5]
    r5-13v1 [UK plain VFUR wide]  Fasting glucose                      1.7   mmol/L   3.9 – 5.5  →  read 30.6 mg/dL [3.9, 5.5] L

**14× wrong | free-t3 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)  →  read 0.74 ng/dL [3.5, 6.5]
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 0.38 ng/dL [0.45, 1.04] L
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H  →  read 1.33 pg/mL [3.5, 6.5] H

**12× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 4.8 % [2.8, 5.2]
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 3.7 % [2, 3.8]
    r5-13v1 [UK plain VFUR wide]  HbA1c                                16   mmol/mol   20 – 38  →  read 1.44 % [20, 38] L

**11× flag invented | star VFUR**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Alkaline phosphatase,23,U/L,44,147,2026-06-06  →  read 23 U/L [44, 147] L
    r5-0v1 [UK csv:lowhigh VFUR wide]  TSH,0.220,mIU/L,0.4,4,2026-06-06  →  read 0.22 mIU/L [0.4, 4] L
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Total protein 50 g/L  →  read 5 g/dL [6, 8.3] L

**11× wrong | magnesium-serum | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99  →  read 0.018 mg/dL [0.017, 0.024]
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 20.64 mg/dL [0.7, 0.99]
    r5-13v1 [UK plain VFUR wide]  Magnesium                            0.78   mmol/L   0.70 – 0.99  →  read 0.19 mg/dL [0.7, 0.99]

**11× flag invented | HL VFUR**
    r5-15v0 [US csv:lowhigh VFUR wide]  GGT,94,U/L,8,61,2026-08-21  →  read 94 U/L [8, 61] H
    r5-15v0 [US csv:lowhigh VFUR wide]  "Folate (Folic Acid), Serum",2.3,ng/mL,3,20,2026-08-21  →  read 2.3 ng/mL [3, 20] L
    r5-27v1 [US csv:lowhigh VFUR wide]  ALKALINE PHOSPHATASE,205,U/L,44,147,2026-04-13  →  read 205 U/L [44, 147] H

**10× wrong | free-t4 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)  →  read 1.31 ng/dL [10.3, 23.2]
    r5-18v2 [UK plain VURF wide]  Free T4                              13.6   pmol/L   10.3 – 23.2  →  read 1.1 ng/dL [0.73, 1.64]
    r5-22v1 [UK plain VURF tab]  Free T4	27.2	pmol/L	10.3 - 23.2	HIGH  →  read 4.38 ng/dL [1.65, 3.73] H

**9× wrong | calcium-total | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57  →  read 0.0575 mg/dL
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57  →  read 0.058 mg/dL [0.054, 0.064]
    r5-13v1 [UK plain VFUR wide]  Calcium                              3.77   mmol/L   2.15 – 2.57  →  read 0.15 mg/dL [2.15, 2.57]

**9× range wrong | UK bracket | two-sided**
    r5-3v2 [UK csv:comma VURF wide]  25-OH Vitamin D,192,,nmol/L,[75 - 250]  →  read 76.4 ng/mL [29.5, 99.5]
    r5-5v2 [UK fhir:text-only VURF wide]  FREE T3 7.4 pmol/L  →  read 4.85 pg/mL [3.5, 6.5] H
    r5-5v2 [UK fhir:text-only VURF wide]  TESTOSTERONE 17.2 nmol/L  →  read 498.4 ng/dL [266.4, 880.4]

**9× range wrong | UK spaced | upper only**
    r5-9v1 [UK glue VFUR wide]  LDL cholesterol                      2.1mmol/L   <= 2.6  →  read 81.4 mg/dL [, 135.2]
    r5-16v1 [UK csv:comma VFUR wide]  LDL CHOLESTEROL,2.1,,mmol/L,< 2.6  →  read 81.3 mg/dL [, 2.6]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Cholesterol 5.1 mmol/L  →  read 198 mg/dL [, 198.4]

**9× range missed | RO paren | two-sided**
    r5-31v0 [RO plain VFUR wide]  Număr de leucocite                   10,400   mii/µL   (4,000 - 11,000)  →  read 10.4 Thousand/uL
    r5-31v0 [RO plain VFUR wide]  Eritrocite                           5,0200   mil./µL   (4,2000 - 5,9000)  →  read 5.02 Million/uL
    r5-31v0 [RO plain VFUR wide]  Hemoglobina                          12,900   g/dL   (12,000 - 17,500)  →  read 12.9 g/dL

**8× wrong | phosphorus-serum | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45  →  read 0.03 mg/dL [0.02, 0.04]
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)  →  read 5.45 mg/dL [0.81, 1.45]
    r5-13v1 [UK plain VFUR wide]  Phosphate                            1.55   mmol/L   0.81 – 1.45  →  read 0.48 mg/dL [0.81, 1.45]

**8× flag invented | arrows VFUR**
    r5-23v4 [RO fhir:text-only VFUR wide]  Creatinina 4.49 mg/dL  →  read 4.49 mg/dL [0.6, 1.3] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Sodiu 197 mmol/L  →  read 197 mmol/L [135, 145] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Potasiu seric 3.4 mmol/L  →  read 3.4 mmol/L [3.5, 5.1] L

**7× range wrong | UK tight | two-sided**
    r5-2v2 [UK plain VFUR single]  Total bilirubin 10 µmol/L 3-21  →  read 0.58 mg/dL [3, 21]
    r5-14v2 [UK plain VURF wide]  25-OH VITAMIN D                      225   nmol/L   75-250  →  read 89.9 ng/mL [30, 98]
    r5-23v1 [UK plain VFUR tab]  Creatinine	397	H	µmol/L	53-115  →  read 4.49 mg/dL [0.6, 1.29] H

**7× wrong | vitamin-d-25-oh | point plain | unit nmol/L**
    r5-11v2 [UK plain VURF single]  25-OH VITAMIN D 55 nmol/L 75 – 250  →  read 21.4 ng/mL [29.9, 99.9] L
    r5-30v2 [UK plain VFUR wide]  Vitamin D                            187.2   nmol/L   [75.0 - 250.0]  →  read 7.47 ng/mL [29.52, 98]
    r5-34v1 [UK plain VURF wide]  Vitamin D                            40   nmol/L   75 – 250   LOW  →  read 9.8 ng/mL [18.7, 62.1] L

**7× flag invented | words VFUR**
    r5-25v1 [US csv:lowhigh VFUR wide]  WHITE BLOOD CELL COUNT,3.4,K/uL,4,11,2026-10-19  →  read 3.4 Thousand/uL [4, 11] L
    r5-25v1 [US csv:lowhigh VFUR wide]  MCH,39.3,pg,27,33,2026-10-19  →  read 39.3 pg [27, 33] H
    r5-25v1 [US csv:lowhigh VFUR wide]  "T4,Free(Direct)",1.99,ng/dL,0.8,1.8,2026-10-19  →  read 1.99 ng/dL [0.8, 1.8] H

**6× flag invented | arrows VURF**
    r5-0v3 [ES fhir:loinc+text VURF wide]  Fosfatasa alcalina 23 U/L  →  read 23 U/L [44, 147] L
    r5-0v3 [ES fhir:loinc+text VURF wide]  TSH 0.22 m[IU]/L  →  read 0.22 mIU/L [0.4, 4] L
    r5-21v4 [RO fhir:loinc+text VURF wide]  NUMĂR DE ERITROCITE 6.31 M/uL  →  read 6.31 Million/uL [4.2, 5.9] H

**6× range wrong | UK tight | upper only**
    r5-2v2 [UK plain VFUR single]  Total cholesterol 4.8 mmol/L < 5.2  →  read 185.6 mg/dL [, 202.7]
    r5-23v1 [UK plain VFUR tab]  Total cholesterol	4.0	mmol/L	< 5.2  →  read 155.2 mg/dL [, 260]
    r5-23v1 [UK plain VFUR tab]  LDL cholesterol	2.3	mmol/L	<2.6  →  read 88.4 mg/dL [, 135]

**6× wrong | triglycerides | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69  →  read 16.1 mg/dL [, 14.9] H
    r5-11v2 [UK plain VURF single]  TRIGLYCERIDES 0.86 mmol/L <1.69  →  read 30.1 mg/dL [, 61.1]
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69  →  read 259.4 mg/dL [, 95.6]

**6× range missed | UK tight | two-sided**
    r5-52v1 [UK plain VFUR tab]  Creatinine	96	µmol/L	53-115  →  read 1.08 mg/dL
    r5-52v1 [UK plain VFUR tab]  Uric acid	280	µmol/L	149-416  →  read 4.69 mg/dL
    r5-52v1 [UK plain VFUR tab]  Calcium	3.17	HIGH	mmol/L	2.15-2.57  →  read 12.68 mg/dL H

**5× flag invented | star FVUR**
    r5-7v3 [ES fhir:loinc+text FVUR wide]  SODIO 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v3 [ES fhir:loinc+text FVUR wide]  PROTEÍNAS TOTALES 12.6 g/dL  →  read 12.6 g/dL [6, 8.3] H
    r5-7v3 [ES fhir:loinc+text FVUR wide]  HCM 35.9 pg  →  read 35.9 pg [27, 33] H

**5× range wrong | UK paren | two-sided**
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 5.3 % [20, 38]
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 0.43 mg/dL [53, 115]
    r5-12v1 [UK plain VURF wide]  Bilirubin                            14   µmol/L   (3 - 21)  →  read 0.81 mg/dL [3, 21]

**5× range wrong | DE paren | two-sided**
    r5-12v2 [DE leaders VFUR single]  KREATININ ......................... 38 - µmol/l (53 - 115)  →  read 0.43 mg/dL [53, 115] L
    r5-12v2 [DE leaders VFUR single]  GESAMTBILIRUBIN ................... 14 µmol/l (3 - 21)  →  read 0.82 mg/dL [3, 21]
    r5-46v2 [DE plain VURF wide]  Vitamin D (25-OH)                    114,8   nmol/l   (75,0 - 250,0)  →  read 45.92 ng/mL [75, 250]

**4× range wrong | DE bracket | two-sided**
    r5-0v2 [DE twocol VURF tab]  Eisen	24,0	µmol/l	[9,0 - 30,4]  →  read 134.4 mcg/dL [52.6, 170.4]
    r5-13v2 [DE leaders VURF wide]  Phosphat ..........................   1,55   mmol/l   [0,81 - 1,45]   ↑  →  read 4.84 mg/dL [1.3, 2.2] H
    r5-17v2 [DE plain VFUR wide]  Gesamtbilirubin                      17,1   µmol/l   [3,0 - 21,0]  →  read 1.02 mg/dL [0.18, 1.28]

**4× wrong | serum-iron | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4  →  read 114.3 mcg/dL [54, 180.4]
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4  →  read 91.4 mcg/dL [56.1, 183.6]
    r5-24v0 [UK plain VURF wide]  Iron                                 4.8   µmol/L   9.0-30.4   L  →  read 2.7 mcg/dL [9, 30.4] L

**4× not on the report | total-protein | read from "total-protein"**
    r5-4v0 [RO twocol]  total-protein = 35 g/dL
    r5-6v0 [RO glue]  total-protein = 35.9 g/dL
    r5-45v4 [RO plain]  total-protein = 46.7 g/dL

**4× flag invented | words VFRU**
    r5-4v1 [US fhir:loinc-only VFRU wide]  ALT (SGPT) 4 U/L  →  read 4 U/L [7, 56] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  WBC 2.4 10*3/uL  →  read 2.4 Thousand/uL [4, 11] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  HEMATOCRIT 23.8 %  →  read 23.8 % [36, 50] L

**4× wrong | vitamin-b12 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 75.1 pg/mL [51.5, 228.5]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 596.3 pg/mL [112.5, 506.3] H
    r5-46v2 [DE plain VURF wide]  Vitamin B12                          110,0   pmol/l   (148,0 - 664,0)  →  read 14.4 pg/mL [148, 664] L

**4× wrong | hdl-cholesterol | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 32.8 mg/dL [26.8, ]
    r5-12v1 [UK plain VURF wide]  HDL cholesterol                      1.29   mmol/L   >= 1.03  →  read 43.7 mg/dL [53.4, ]
    r5-23v1 [UK plain VFUR tab]  HDL cholesterol	1.27	mmol/L	> 1.03  →  read 41.4 mg/dL [51, ]

**4× range wrong | UK paren | upper only**
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2  →  read 170.4 mg/dL [, 275.6]
    r5-38v0 [UK plain VFUR wide]  TOTAL CHOLESTEROL                    3.4   mmol/L   <5.2  →  read 131.4 mg/dL [, 5.2]
    r5-38v0 [UK plain VFUR wide]  LDL CHOLESTEROL                      2.0   mmol/L   <2.6  →  read 77.3 mg/dL [, 2.6]

**4× range missed | UK spaced | two-sided**
    r5-32v2 [UK twocol VFUR tab]  Total bilirubin	19	µmol/L	3 - 21  →  read 1.1 mg/dL
    r5-32v2 [UK twocol VFUR tab]  ALT	44	U/L	7 - 56  →  read 44 U/L
    r5-32v2 [UK twocol VFUR tab]  Aspartate aminotransferase	35	U/L	10 - 40  →  read 35 U/L

**3× wrong | free-t3 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 1.06 pg/mL [2.27, 4.21] H
    r5-7v2 [DE plain VFUR wide]  fT3                                  3,7   pmol/l   3,5-6,5  →  read 0.5 pg/mL [0.45, 0.85]
    r5-46v2 [DE plain VURF wide]  Freies T3                            7,99   pmol/l   (3,50 - 6,50)  →  read 0.0005 pg/mL [3.5, 6.5] H

**3× wrong | testosterone-total | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 500.1 ng/dL [265.5, 921.5]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 791.3 ng/dL [585.3, 1983.3]
    r5-46v2 [DE plain VURF wide]  Testosteron                          20,58   nmol/l   (9,20 - 31,80)  →  read 654.5 ng/dL [9.2, 31.8] H

**3× wrong | folate-serum | comma plain | unit nmol/l**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3  →  read 4.38 ng/mL [1.08, 7]
    r5-46v2 [DE plain VURF wide]  Folsäure                             14,73   nmol/l   (6,80 - 45,30)  →  read 4.4 ng/mL [6.8, 45.3]
    r5-59v0 [DE plain VFUR single]  Folsäure 17,0 nmol/l [6,8 - 45,3]  →  read 2.55 ng/mL [1.08, 6.85]

**3× miss | mchc | "CHEM" | fhir:text-only**
    r5-8v4 [RO fhir:text-only VURF wide]  CHEM 34.2 g/dL
    r5-23v4 [RO fhir:text-only VFUR wide]  CHEM 35.7 g/dL
    r5-24v4 [RO fhir:text-only VURF wide]  CHEM 34.6 g/dL

**3× range wrong | UK dash | upper only**
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6  →  read 62.1 mg/dL [, 67.6]
    r5-11v2 [UK plain VURF single]  LDL CHOLESTEROL 2.3 mmol/L <= 2.6  →  read 89.2 mg/dL [, 98.8]
    r5-20v2 [UK csv:lowhigh VFUR wide]  Total cholesterol,4.0,mmol/L,,5.2,2026-09-21  →  read 154.88 mg/dL [, 202.7]

**3× wrong | uric-acid | point plain | unit µmol/L**
    r5-13v1 [UK plain VFUR wide]  Urate                                291   µmol/L   149 – 416  →  read 4.84 mg/dL [149, 416]
    r5-23v1 [UK plain VFUR tab]  Urate	404	µmol/L	149-416  →  read 6.87 mg/dL [2.44, 6.75]
    r5-38v0 [UK plain VFUR wide]  URIC ACID                            636   HIGH   µmol/L   (149 - 416)  →  read 10.5 mg/dL [149, 416] H

**3× false critical | creatinine-serum**
    r5-13v2 [DE leaders VURF wide]  Kreatinin .........................   217   µmol/l   [53 - 115]   ↑  →  read 24.5 mg/dL [6, 12.9] H
    r5-26v2 [UK plain VFUR single]  Creatinine 59 µmol/L (53 - 115)  →  read 6.68 mg/dL [6, 12.99]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Creatinine 72 µmol/L  →  read 72 µmol/L [53, 115]

**3× wrong | free-t4 | point csv:lowhigh | unit pmol/L**
    r5-20v2 [UK csv:lowhigh VFUR wide]  Free T4,22.0,pmol/L,10.3,23.2,2026-09-21  →  read 1.57 ng/dL [0.72, 1.64]
    r5-26v1 [US csv:lowhigh VFRU wide]  "T4,Free(Direct)",23.0,pmol/L,10.3,23.2,2026-07-02  →  read 1.6 ng/dL [10.3, 23.2] L
    r5-48v2 [UK csv:lowhigh VFUR wide]  Free T4,7.5,pmol/L,10.3,23.2,2026-07-08  →  read 1.1 ng/dL [10.3, 23.2] L

**3× flag invented | HL VFRU**
    r5-26v1 [US csv:lowhigh VFRU wide]  Albumin,53,g/L,35,50,2026-07-02  →  read 5.3 g/dL [3.5, 5] H
    r5-26v1 [US csv:lowhigh VFRU wide]  Hemoglobin,88,g/L,120,175,2026-07-02  →  read 8.8 g/dL [12, 17.5] L
    r5-26v1 [US csv:lowhigh VFRU wide]  Iron,10.2,µmol/L,9,30.4,2026-07-02  →  read 57.1 mcg/dL [9, 30.4] H

**3× wrong | free-t4 | point glue | unit pmol/L**
    r5-28v2 [UK glue VFUR wide]  Free T4                              30.5   HIGH   pmol/L   10.3-23.2  →  read 2.27 ng/dL [0.73, 1.63] H
    r5-29v1 [UK glue VURF wide]  FREE T4                              18.5pmol/L   10.3 – 23.2  →  read 1.32 ng/dL [0.72, 1.62]
    r5-35v2 [UK glue VFUR wide]  Free T4                              18.8pmol/L   [10.3 - 23.2]  →  read 2.7 ng/dL [1.47, 3.25]

**3× wrong | free-t3 | point glue | unit pmol/L**
    r5-28v2 [UK glue VFUR wide]  Free T3                              2.9   LOW   pmol/L   3.5-6.5  →  read 3.8 pg/mL [3.5, 6.5]
    r5-29v1 [UK glue VURF wide]  FREE T3                              5.1pmol/L   3.5 – 6.5  →  read 0.67 pg/mL [3.5, 6.5]
    r5-35v2 [UK glue VFUR wide]  Free T3                              2.5   L   pmol/L   [3.5 - 6.5]  →  read 0.32 pg/mL [0.54, 1] L

**3× flag invented | plusminus VURF**
    r5-45v0 [DE fhir:loinc-only VURF wide]  MCHC 46.7 g/dL  →  read 46.7 g/dL [32, 36] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  THROMBOZYTEN 557 K/uL  →  read 557 K/uL [150, 400] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  VITAMIN D (25-OH) 19 ng/mL  →  read 19 ng/mL [30, 100] L

**2× wrong | free-t3 | point csv:lowhigh | unit pmol/L**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Free T3,4.6,pmol/L,3.5,6.5,2026-06-06  →  read 0.6 pg/mL [3.5, 6.5] L
    r5-20v2 [UK csv:lowhigh VFUR wide]  Free T3,3.2,pmol/L,3.5,6.5,2026-09-21  →  read 0.42 pg/mL [0.24, 0.45]

**2× wrong | free-t3 | comma twocol | unit pmol/l**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]  →  read 0.72 ng/dL [0.22, 0.42]
    r5-55v2 [DE twocol VURF single]  Freies T3 4,76 pmol/l 3,50 - 6,50  →  read 6.18 pg/mL [3.5, 6.5]

**2× unconverted | magnesium-serum | mmol/L**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99  →  read 0.78 mmol/L [0.7, 0.99]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Magnesium 0.74 mmol/L  →  read 0.74 mmol/L [0.7, 0.99]

**2× unconverted | phosphorus-serum | mmol/L**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 1.16 mmol/L [0.81, 1.45]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Phosphate 0.65 mmol/L  →  read 0.65 mmol/L [0.81, 1.45] L

**2× wrong | vitamin-b12 | point csv:comma | unit pmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Vitamin B12,303,,pmol/L,[148 - 664]  →  read 391.1 pg/mL [208.1, 935.3]
    r5-16v1 [UK csv:comma VFUR wide]  VITAMIN B12,552,,pmol/L,148 - 664  →  read 408.4 pg/mL [148, 664]

**2× wrong | folate-serum | point csv:comma | unit nmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Serum folate,21.3,,nmol/L,[6.8 - 45.3]  →  read 3.3 ng/mL [1.07, 7]
    r5-16v1 [UK csv:comma VFUR wide]  FOLATE,33.8,,nmol/L,6.8 - 45.3  →  read 113.4 ng/mL [6.8, 45.3]

**2× wrong | free-t3 | point twocol | unit pmol/L**
    r5-4v2 [UK twocol VURF wide]  Free T3                              6.1   pmol/L   (3.5 - 6.5)  →  read 0.81 mg/dL [0.56, 1.04]
    r5-32v2 [UK twocol VFUR tab]  Free T3	5.7	pmol/L	3.5 - 6.5  →  read 0.86 pg/mL

**2× wrong | vitamin-d-25-oh | point fhir:text-only | unit nmol/L**
    r5-5v2 [UK fhir:text-only VURF wide]  25-OH VITAMIN D 210 nmol/L  →  read 82.8 ng/mL [29.5, 98]
    r5-59v2 [UK fhir:text-only VURF wide]  Vitamin D 240 nmol/L  →  read 93.7 ng/mL [29.5, 98.1]

**2× wrong | vitamin-b12 | point fhir:text-only | unit pmol/L**
    r5-5v2 [UK fhir:text-only VURF wide]  VITAMIN B12 591 pmol/L  →  read 721.1 pg/mL [148, 664]
    r5-59v2 [UK fhir:text-only VURF wide]  Vitamin B12 481 pmol/L  →  read 1885.1 pg/mL [57.5, 2574.4]

**2× wrong | free-t4 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  fT4                                  16,5   pmol/l   10,3 - 23,2  →  read 2.33 ng/dL [0.72, 1.61]
    r5-7v2 [DE plain VFUR wide]  fT4                                  20,1   pmol/l   10,3-23,2  →  read 1.58 ng/dL [0.79, 1.74]

**2× wrong | vitamin-b12 | point unitspace | unit pmol/L**
    r5-6v2 [UK unitspace VURF single]  Vitamin B12 832 pmol / L 148 - 664 *  →  read 1111.14 pg/mL [148, 664] H
    r5-56v2 [UK unitspace VFUR wide]  Vitamin B12                          359   pmol / L   148-664  →  read 461.1 pg/mL [181.1, 841.1]

**2× wrong | folate-serum | point unitspace | unit nmol/L**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3  →  read 16.34 ng/mL [6.8, 45.3]
    r5-56v2 [UK unitspace VFUR wide]  Folate                               11.3   nmol / L   6.8-45.3  →  read 3.3 ng/mL [2, 13.5]

**2× miss | wbc | "WBC" | fhir:loinc+text**
    r5-7v1 [UK fhir:loinc+text VURF wide]  WBC 10.8 K/uL
    r5-31v2 [UK fhir:loinc+text VFUR wide]  WBC 10.4 10*3/uL

**2× miss | hemoglobin | "Haemoglobin" | fhir:loinc+text**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Haemoglobin 166 g/L
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Haemoglobin 129 g/L

**2× miss | mch | "MCH" | fhir:loinc+text**
    r5-7v1 [UK fhir:loinc+text VURF wide]  MCH 35.9 pg
    r5-31v2 [UK fhir:loinc+text VFUR wide]  MCH 39.0 pg

**2× miss | platelet-count | "Platelets" | fhir:loinc+text**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Platelets 455 K/uL
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Platelets 114 10*3/uL

**2× miss | vitamin-b12 | "Vitamin B12" | fhir:loinc+text**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Vitamin B12 777 pmol/L
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Vitamin B12 787 pmol/L

**2× miss | testosterone-total | "Testosterone" | fhir:loinc+text**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Testosterone 13.8 nmol/L
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Testosterone 21.5 nmol/L

**2× date missed | UK fhir**
    r5-7v1  want 2026-08-23 read null
    r5-31v2  want 2026-09-28 read null

**2× wrong | hba1c | comma plain | unit mmol/mol**
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38  →  read 0.95 % [0.9, 1.7]
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38  →  read 2.7 % [2, 3.8]

**2× wrong | uric-acid | comma plain | unit µmol/l**
    r5-7v2 [DE plain VFUR wide]  Harnsäure                            190   µmol/l   149-416  →  read 3.1 mg/dL [2.45, 6.75]
    r5-9v2 [DE plain VFUR wide]  Harnsäure                            399   µmol/l   149 - 416  →  read 45.1 mg/dL [16.8, 47.1]

**2× unconverted | magnesium-serum | mmol/l**
    r5-7v2 [DE plain VFUR wide]  Magnesium                            0,74   mmol/l   0,70-0,99  →  read 0.74 mmol/L [0.7, 0.99]
    r5-13v2 [DE leaders VURF wide]  Magnesium .........................   0,78   mmol/l   [0,70 - 0,99]  →  read 0.78 mmol/L [0.7, 0.99]

**2× wrong | hba1c | point glue | unit mmol/mol**
    r5-9v1 [UK glue VFUR wide]  HbA1c (IFCC)                         27mmol/mol   20 - 38  →  read 4.7 % [2.9, 5.7]
    r5-28v2 [UK glue VFUR wide]  HbA1c                                23mmol/mol   20-38  →  read 2.5 % [2.1, 4]

**2× false critical | glucose-fasting**
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5  →  read 40.5 mg/dL [35.1, 49.5]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Fasting glucose 5.2 mmol/L  →  read 5.2 mmol/L [3.9, 5.5]

**2× range wrong | DE spaced | upper only**
    r5-9v2 [DE plain VFUR wide]  LDL-Cholesterin                      2,1   mmol/l   < 2,6  →  read 81.2 mg/dL [, 98.6]
    r5-20v0 [DE csv:semicolon VURF wide]  LDL-Cholesterin;1,6;mmol/l;< 2,6  →  read 62 mg/dL [, 102.4]

**2× wrong | hba1c | comma leaders | unit mmol/mol**
    r5-12v2 [DE leaders VFUR single]  HBA1C ............................. 34 mmol/mol (20 - 38)  →  read 5.7 % [20, 38]
    r5-13v2 [DE leaders VURF wide]  HbA1c .............................   16   mmol/mol   [20 - 38]   ↓  →  read 1.5 % [2, 3.8] L

**2× wrong | free-t4 | comma leaders | unit pmol/l**
    r5-12v2 [DE leaders VFUR single]  FT4 ............................... 15,8 pmol/l (10,3 - 23,2)  →  read 1.2 ng/dL [10.3, 23.2]
    r5-13v2 [DE leaders VURF wide]  Freies T4 .........................   18,4   pmol/l   [10,3 - 23,2]  →  read 2.6 ng/dL [1.48, 3.28]

…and 191 smaller groups.
