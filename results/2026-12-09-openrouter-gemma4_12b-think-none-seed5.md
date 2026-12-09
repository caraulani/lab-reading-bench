# Lab-report reader stress test

300 generated reports, 4950 rows with a known answer, seed 5. Read in 5279.9 s (17599.7 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 4296 | 86.8% | 85.82–87.70% |
| unit | 2 | 0.040% | 0.01–0.15% |
| unconverted | 1 | 0.020% | 0.00–0.11% |
| wrong | 545 | 11.0% | 10.17–11.91% |
| miss | 106 | 2.1% | 1.77–2.58% |

- **Critical values:** 56 of 60 caught (93.3%, interval 84.07–97.38%); 0 lost because the row was not read, 4 because it was misread. False critical alarms: 11.
- **Rows that are not on the report:** 14 (of 4858 rows read).
- **Lab's flag:** ok 4029, invented 263, missed 7.
- **Reference range:** ok 4266, wrong 33.
- **Collection date:** ok 274, wrong 5.
- **Wrong values printed in a unit that needs converting:** 540 of 545 (99.1%).
- **Format invariance** (5 printings of each set of results): of 990 markers, read right in every printing 460 (46.5%), right in some printings but not others 530 (53.5%), never right 0. Critical results caught in every printing: 9 of 12; caught in some printings only: 3.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 990 | 52.4% | 0.1% | 0.1% | 44.1% | 3.2% |
| DE | 990 | 88.5% | 0.0% | 0.0% | 10.1% | 1.4% |
| RO | 990 | 95.9% | 0.0% | 0.0% | 0.1% | 4.0% |
| US | 990 | 98.6% | 0.1% | 0.0% | 0.7% | 0.6% |
| ES | 990 | 98.6% | 0.0% | 0.0% | 0.0% | 1.4% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| fhir | 455 | 83.7% | 0.0% | 0.2% | 15.2% | 0.9% |
| csv | 434 | 84.8% | 0.0% | 0.0% | 14.5% | 0.7% |
| lines | 4061 | 87.3% | 0.049% | 0.0% | 10.2% | 2.4% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| csv:comma | 74 | 64.9% | 0.0% | 0.0% | 33.8% | 1.4% |
| csv:lowhigh | 108 | 72.2% | 0.0% | 0.0% | 26.9% | 0.9% |
| fhir:loinc+text | 213 | 74.6% | 0.0% | 0.5% | 24.4% | 0.5% |
| leaders | 223 | 80.7% | 0.0% | 0.0% | 13.5% | 5.8% |
| glue | 348 | 83.9% | 0.0% | 0.0% | 14.1% | 2.0% |
| plain | 2382 | 86.4% | 0.042% | 0.0% | 11.6% | 1.9% |
| fhir:text-only | 154 | 87.0% | 0.0% | 0.0% | 11.0% | 1.9% |
| twocol | 441 | 90.7% | 0.0% | 0.0% | 5.7% | 3.6% |
| unitspace | 296 | 91.9% | 0.3% | 0.0% | 4.7% | 3.0% |
| wrap | 253 | 92.5% | 0.0% | 0.0% | 5.9% | 1.6% |
| colon | 118 | 93.2% | 0.0% | 0.0% | 3.4% | 3.4% |
| csv:semicolon | 252 | 96.0% | 0.0% | 0.0% | 3.6% | 0.4% |
| fhir:loinc-only | 88 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1246 | 52.7% | 0.080% | 0.080% | 43.7% | 3.5% |
| conventional | 3704 | 98.2% | 0.027% | 0.0% | 0.027% | 1.7% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2609 | 80.6% | 0.077% | 0.038% | 17.1% | 2.2% |
| comma | 2341 | 93.6% | 0.0% | 0.0% | 4.3% | 2.1% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 434 | 85.3% | 0.0% | 0.0% | 13.8% | 0.9% |
| wide | 3312 | 86.5% | 0.030% | 0.030% | 11.3% | 2.1% |
| single | 1204 | 88.1% | 0.083% | 0.0% | 9.2% | 2.6% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 1701 | 84.6% | 0.0% | 0.059% | 13.2% | 2.1% |
| VFUR | 2654 | 85.8% | 0.038% | 0.0% | 11.8% | 2.4% |
| VFRU | 481 | 97.5% | 0.2% | 0.0% | 1.5% | 0.8% |
| FVUR | 114 | 98.2% | 0.0% | 0.0% | 0.0% | 1.8% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| glucose-fasting | 95 | 72.6% | 0.0% | 1.1% | 26.3% | 0.0% |
| free-t4 | 125 | 73.6% | 0.0% | 0.0% | 19.2% | 7.2% |
| hba1c | 105 | 74.3% | 0.0% | 0.0% | 25.7% | 0.0% |
| creatinine-serum | 90 | 74.4% | 0.0% | 0.0% | 25.6% | 0.0% |
| uric-acid | 90 | 74.4% | 0.0% | 0.0% | 25.6% | 0.0% |
| calcium-total | 90 | 74.4% | 0.0% | 0.0% | 25.6% | 0.0% |
| phosphorus-serum | 90 | 74.4% | 0.0% | 0.0% | 25.6% | 0.0% |
| free-t3 | 145 | 74.5% | 0.0% | 0.0% | 22.1% | 3.4% |
| testosterone-total | 170 | 75.3% | 0.0% | 0.0% | 21.2% | 3.5% |
| folate-serum | 160 | 75.6% | 0.0% | 0.0% | 19.4% | 5.0% |
| vitamin-b12 | 155 | 76.1% | 0.0% | 0.0% | 21.3% | 2.6% |
| total-cholesterol | 105 | 76.2% | 0.0% | 0.0% | 23.8% | 0.0% |
| serum-iron | 90 | 76.7% | 0.0% | 0.0% | 23.3% | 0.0% |
| vitamin-d-25-oh | 155 | 76.8% | 0.0% | 0.0% | 20.0% | 3.2% |
| triglycerides | 95 | 76.8% | 0.0% | 0.0% | 23.2% | 0.0% |
| ldl-cholesterol | 120 | 78.3% | 0.0% | 0.0% | 21.7% | 0.0% |
| magnesium-serum | 95 | 78.9% | 0.0% | 0.0% | 21.1% | 0.0% |
| mchc | 125 | 79.2% | 0.0% | 0.0% | 4.8% | 16.0% |
| total-bilirubin | 150 | 79.3% | 0.0% | 0.0% | 18.7% | 2.0% |
| hdl-cholesterol | 130 | 81.5% | 0.0% | 0.0% | 18.5% | 0.0% |
| hemoglobin | 140 | 85.7% | 0.0% | 0.0% | 14.3% | 0.0% |
| hs-crp | 105 | 88.6% | 0.0% | 0.0% | 0.0% | 11.4% |
| hematocrit | 120 | 89.2% | 0.0% | 0.0% | 10.0% | 0.8% |
| mcv | 135 | 91.9% | 0.0% | 0.0% | 0.0% | 8.1% |
| mch | 125 | 92.8% | 0.0% | 0.0% | 0.8% | 6.4% |
| total-protein | 90 | 94.4% | 0.0% | 0.0% | 4.4% | 1.1% |
| ferritin | 95 | 96.8% | 0.0% | 0.0% | 3.2% | 0.0% |
| alp | 160 | 96.9% | 0.0% | 0.0% | 0.0% | 3.1% |
| ggt | 150 | 97.3% | 0.0% | 0.0% | 0.0% | 2.7% |
| rbc | 120 | 97.5% | 1.7% | 0.0% | 0.0% | 0.8% |
| wbc | 130 | 98.5% | 0.0% | 0.0% | 0.8% | 0.8% |
| albumin-serum | 90 | 98.9% | 0.0% | 0.0% | 1.1% | 0.0% |
| transferrin-saturation | 100 | 99.0% | 0.0% | 0.0% | 0.0% | 1.0% |
| ast | 135 | 99.3% | 0.0% | 0.0% | 0.0% | 0.7% |
| alt | 175 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| tsh | 140 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| egfr | 85 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| sodium-serum | 105 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| potassium-serum | 95 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| chloride-serum | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| platelet-count | 105 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| blood-urea-nitrogen | 80 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## What went wrong, most common first

**82× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v2 [DE plain VFUR wide]  Kalium                               2,80   mmol/l   3,50 – 5,10  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v2 [DE plain VFUR wide]  Vitamin D (25-OH)                    24,0   ng/ml   30,0 – 100,0  →  read 24 ng/mL [30, 100] L

**70× flag invented | none VURF**
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]  →  read 23 U/L [44, 147] L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]  →  read 0.22 mIU/L [0.4, 4] L
    r5-0v4 [RO plain VURF single]  FOSFATAZA ALCALINA 23 U/L 44 – 147  →  read 23 U/L [44, 147] L

**23× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [70, 99] L
    r5-16v0 [US colon VFRU wide]  HEMOGLOBIN A1C:                      7.3   4.0-5.6 %  →  read 7.3 % [4, 5.6] H
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [60, ] L

**18× flag invented | HL VURF**
    r5-11v3 [DE fhir:loinc-only VURF wide]  GPT (ALT) 662 U/L  →  read 662 U/L [7, 56] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  GESAMTCHOLESTERIN 268 mg/dL  →  read 268 mg/dL [, 200] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  25-OH-VITAMIN D 22 ng/mL  →  read 22 ng/mL [30, 100] L

**16× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**16× flag invented | star VURF**
    r5-5v2 [UK fhir:text-only VURF wide]  GGT 7 U/L  →  read 7 U/L [8, 61] L
    r5-5v2 [UK fhir:text-only VURF wide]  WHITE CELL COUNT 19.0 10*3/uL  →  read 19 Thousand/uL [4, 11] H
    r5-5v2 [UK fhir:text-only VURF wide]  MCV 145.6 fL  →  read 145.6 fL [80, 100] H

**16× wrong | free-t3 | point plain | unit pmol/L**
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 0.13 pg/mL [0.35, 0.65] L
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H  →  read 9.4 pg/mL [3.5, 6.5] H
    r5-21v1 [UK plain VURF wide]  Free T3                              4.9   pmol/L   3.5 - 6.5  →  read 4.9 pg/mL [3.5, 6.5]

**15× wrong | testosterone-total | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 1.56 ng/dL [0.92, 3.18]
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8  →  read 1.5 ng/dL [0.92, 31.8]
    r5-14v2 [UK plain VURF wide]  TESTOSTERONE                         10.4   nmol/L   9.2-31.8  →  read 1 ng/dL [0.9, 31.8]

**14× wrong | folate-serum | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 1.7 ng/mL [6.8, ] L
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 1.1 ng/mL [0.68, 4.53] H
    r5-14v2 [UK plain VURF wide]  FOLATE                               10.9   nmol/L   6.8-45.3  →  read 0.5 ng/mL [0.3, 15]

**13× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 6.5 % [5.3, 7.5]
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 6.5 % [4, 7.5]
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 6.5 % [5.6, 7.5]

**13× wrong | vitamin-d-25-oh | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 13.3 ng/mL [15, ] L
    r5-11v2 [UK plain VURF single]  25-OH VITAMIN D 55 nmol/L 75 – 250  →  read 11.5 ng/mL [18, 73] L
    r5-14v2 [UK plain VURF wide]  25-OH VITAMIN D                      225   nmol/L   75-250  →  read 110.2 ng/mL [37.5, 100]

**12× wrong | glucose-fasting | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 2.36 mg/dL [2.21, 3.31]
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5  →  read 5.25 mg/dL [7.22, 11.02] L
    r5-12v1 [UK plain VURF wide]  Fasting glucose                      5.2   mmol/L   (3.9 - 5.5)  →  read 114.4 mg/dL [153.5, 310.1]

**12× wrong | vitamin-b12 | point plain | unit pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 110.2 pg/mL [148, ] L
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 11.5 pg/mL [14.8, 66.4] L
    r5-13v1 [UK plain VFUR wide]  Vitamin B12                          399   pmol/L   148 – 664  →  read 399 pg/mL [148, 664]

**11× wrong | phosphorus-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 1.16 mg/dL [0.81, 1.45]
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45  →  read 2.34 mg/dL [1.62, 3.6]
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)  →  read 1.71 mg/dL [0.81, 1.45] H

**11× wrong | total-bilirubin | point plain | unit µmol/L**
    r5-11v2 [UK plain VURF single]  TOTAL BILIRUBIN 7 µmol/L 3 – 21  →  read 0.35 mg/dL [0.15, 1.05]
    r5-12v1 [UK plain VURF wide]  Bilirubin                            14   µmol/L   (3 - 21)  →  read 0.65 mg/dL [0.3, 2.1]
    r5-14v2 [UK plain VURF wide]  TOTAL BILIRUBIN                      7   µmol/L   3-21  →  read 0.6 mg/dL [0.3, 2.1]

**10× flag invented | star VFUR**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Alkaline phosphatase,23,U/L,44,147,2026-06-06  →  read 23 U/L [44, 147] L
    r5-0v1 [UK csv:lowhigh VFUR wide]  TSH,0.220,mIU/L,0.4,4,2026-06-06  →  read 0.22 mIU/L [0.4, 4] L
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Total protein 50 g/L  →  read 5 g/dL [6, 8.3] L

**10× wrong | creatinine-serum | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 1.44 mg/dL [0.63, 1.11]
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 0.44 mg/dL [0.53, 1.15] L
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115  →  read 1.3 mg/dL [0.32, 0.69]

**10× wrong | uric-acid | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Uric acid 190 µmol/L 149 - 416  →  read 1.88 mg/dL [1.44, 4.1]
    r5-10v1 [UK plain VFUR wide]  Urate                                83   L   µmol/L   149 – 416  →  read 4.15 mg/dL [1.49, 4.16] L
    r5-13v1 [UK plain VFUR wide]  Urate                                291   µmol/L   149 – 416  →  read 14.5 mg/dL [0.7, 1.7]

**10× wrong | calcium-total | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57  →  read 2.3 mg/dL [2.15, 2.57]
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57  →  read 4.68 mg/dL [4.28, 5.04]
    r5-13v1 [UK plain VFUR wide]  Calcium                              3.77   mmol/L   2.15 – 2.57  →  read 10 mg/dL [5, 6.3]

**10× wrong | magnesium-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99  →  read 0.78 mg/dL [0.7, 0.99]
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99  →  read 1.88 mg/dL [1.74, 2.97]
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 0.86 mg/dL [0.7, 0.99]

**10× wrong | ldl-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  LDL cholesterol 2.5 mmol/L <= 2.6  →  read 98.1 mg/dL [, 103.1]
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6  →  read 38.7 mg/dL [, 66.7]
    r5-11v2 [UK plain VURF single]  LDL CHOLESTEROL 2.3 mmol/L <= 2.6  →  read 92 mg/dL [, 102]

**10× wrong | hdl-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  HDL cholesterol 1.09 mmol/L > 1.03  →  read 50.8 mg/dL [34.3, ]
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 31.8 mg/dL [25.8, ]
    r5-12v1 [UK plain VURF wide]  HDL cholesterol                      1.29   mmol/L   >= 1.03  →  read 31.8 mg/dL [25.8, ]

**10× wrong | free-t4 | point plain | unit pmol/L**
    r5-18v2 [UK plain VURF wide]  Free T4                              13.6   pmol/L   10.3 – 23.2  →  read 13.6 ng/dL [10.3, 23.2]
    r5-22v1 [UK plain VURF tab]  Free T4	27.2	pmol/L	10.3 - 23.2	HIGH  →  read 1.36 ng/dL [0.44, 0.78] H
    r5-23v1 [UK plain VFUR tab]  Free T4	19.4	pmol/L	10.3-23.2  →  read 1.94 ng/dL [1.03, 2.32]

**9× false critical | glucose-fasting**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 2.36 mg/dL [2.21, 3.31]
    r5-7v1 [UK fhir:loinc+text VURF wide]  Fasting glucose 4.0 mmol/L  →  read 1.62 mg/dL [2.28, 3.63]
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5  →  read 5.25 mg/dL [7.22, 11.02] L

**9× wrong | total-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  Total cholesterol 4.8 mmol/L < 5.2  →  read 188.1 mg/dL [, 205.3]
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2  →  read 108.5 mg/dL [, 121.2]
    r5-22v1 [UK plain VURF tab]  Total cholesterol	4.7	mmol/L	<= 5.2  →  read 100.4 mg/dL [, 132.5]

**9× flag invented | arrows VFUR**
    r5-23v4 [RO fhir:text-only VFUR wide]  Creatinina 4.49 mg/dL  →  read 4.49 mg/dL [0.6, 1.3] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Sodiu 197 mmol/L  →  read 197 mmol/L [135, 145] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Potasiu seric 3.4 mmol/L  →  read 3.4 mmol/L [3.5, 5.1] L

**8× wrong | serum-iron | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4  →  read 1.5 mg/dL [0.9, 3]
    r5-18v2 [UK plain VURF wide]  Iron                                 14.1   µmol/L   9.0 – 30.4  →  read 110 mcg/dL [70, 240]
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4  →  read 1.1 mg/dL [0.9, 3]

**8× wrong | triglycerides | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69  →  read 66.7 mg/dL [, 50.8] H
    r5-11v2 [UK plain VURF single]  TRIGLYCERIDES 0.86 mmol/L <1.69  →  read 100 mg/dL [, 169]
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69  →  read 111.3 mg/dL [, 70.5] H

**7× miss | mcv | "Volum eritrocitar mediu (VEM)"**
    r5-2v4 [RO glue VURF single]  Volum eritrocitar mediu (VEM) 89.500fL [80.000 - 100.000]
    r5-6v0 [RO glue VFUR wide]  Volum eritrocitar mediu (VEM)        83,4fL   80,0 – 100,0
    r5-12v4 [RO plain VFUR single]  Volum eritrocitar mediu (VEM) 53,2 fL [80,0 - 100,0]

**7× flag invented | HL VFUR**
    r5-15v0 [US csv:lowhigh VFUR wide]  GGT,94,U/L,8,61,2026-08-21  →  read 94 U/L [8, 61] H
    r5-15v0 [US csv:lowhigh VFUR wide]  "Folate (Folic Acid), Serum",2.3,ng/mL,3,20,2026-08-21  →  read 2.3 ng/mL [3, 20] L
    r5-31v2 [UK fhir:loinc+text VFUR wide]  MCV 152.3 fL  →  read 152.3 fL [80, 100] H

**6× flag invented | arrows VURF**
    r5-0v3 [ES fhir:loinc+text VURF wide]  Fosfatasa alcalina 23 U/L  →  read 23 U/L [44, 147] L
    r5-0v3 [ES fhir:loinc+text VURF wide]  TSH 0.22 m[IU]/L  →  read 0.22 mIU/L [0.4, 4] L
    r5-21v4 [RO fhir:loinc+text VURF wide]  NUMĂR DE ERITROCITE 6.31 M/uL  →  read 6.31 Million/uL [4.2, 5.9] H

**6× wrong | hemoglobin | point plain | unit g/L**
    r5-2v2 [UK plain VFUR single]  Haemoglobin 152 g/L 120-175  →  read 13.3 g/dL [12, 17.5]
    r5-10v1 [UK plain VFUR wide]  Haemoglobin                          140   g/L   120 – 175  →  read 10 g/dL [8, 15.5]
    r5-12v1 [UK plain VURF wide]  Haemoglobin                          186   g/L   (120 - 175)  →  read 13.3 g/dL [12, 17.5]

**6× flag invented | words VFUR**
    r5-25v1 [US csv:lowhigh VFUR wide]  WHITE BLOOD CELL COUNT,3.4,K/uL,4,11,2026-10-19  →  read 3.4 Thousand/uL [4, 11] L
    r5-25v1 [US csv:lowhigh VFUR wide]  MCH,39.3,pg,27,33,2026-10-19  →  read 39.3 pg [27, 33] H
    r5-25v1 [US csv:lowhigh VFUR wide]  "T4,Free(Direct)",1.99,ng/dL,0.8,1.8,2026-10-19  →  read 1.99 ng/dL [0.8, 1.8] H

**5× date wrong | UK lines**
    r5-2v2  want 2026-08-03 read 2026-03-08
    r5-6v2  want 2026-08-01 read 2026-01-08
    r5-23v1  want 2026-02-10 read 2026-10-02

**5× flag invented | star FVUR**
    r5-7v3 [ES fhir:loinc+text FVUR wide]  SODIO 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v3 [ES fhir:loinc+text FVUR wide]  PROTEÍNAS TOTALES 12.6 g/dL  →  read 12.6 g/dL [6, 8.3] H
    r5-7v3 [ES fhir:loinc+text FVUR wide]  HCM 35.9 pg  →  read 35.9 pg [27, 33] H

**5× flag missed | plusminus VFUR**
    r5-10v2 [DE plain VFUR wide]  Glucose                              67   -   mg/dl   [70 - 99]  →  read 67 mg/dL [70, 99]
    r5-10v2 [DE plain VFUR wide]  Harnsäure                            1,4   -   mg/dl   [2,5 - 7,0]  →  read 1.4 mg/dL [2.5, 7]
    r5-10v2 [DE plain VFUR wide]  Albumin                              2,5   -   g/dl   [3,5 - 5,0]  →  read 2.5 g/dL [3.5, 5]

**5× wrong | hematocrit | point plain | unit L/L**
    r5-12v1 [UK plain VURF wide]  Haematocrit                          0.47   L/L   (0.36 - 0.50)  →  read 43 % [36, 50]
    r5-22v1 [UK plain VURF tab]  Haematocrit	0.44	L/L	0.36 - 0.50  →  read 36 % [36, 50]
    r5-30v2 [UK plain VFUR wide]  Haematocrit                          0.296   *   L/L   [0.360 - 0.500]  →  read 0.296 % [0.36, 0.5] L

**4× flag invented | words VFRU**
    r5-4v1 [US fhir:loinc-only VFRU wide]  ALT (SGPT) 4 U/L  →  read 4 U/L [7, 56] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  WBC 2.4 10*3/uL  →  read 2.4 Thousand/uL [4, 11] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  HEMATOCRIT 23.8 %  →  read 23.8 % [36, 50] L

**4× wrong | vitamin-b12 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 591 pg/mL [148, 664]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 777 pg/mL [148, 664] H
    r5-46v2 [DE plain VURF wide]  Vitamin B12                          110,0   pmol/l   (148,0 - 664,0)  →  read 33 pg/mL [30, 664]

**4× wrong | testosterone-total | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 17.2 ng/dL [9.2, 31.8]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 13.8 ng/dL [9.2, 31.8]
    r5-46v2 [DE plain VURF wide]  Testosteron                          20,58   nmol/l   (9,20 - 31,80)  →  read 1.03 ng/dL [0.37, 10.5]

**4× miss | mch | "HEM"**
    r5-6v0 [RO glue VFUR wide]  HEM                                  27,2pg   27,0 – 33,0
    r5-12v4 [RO plain VFUR single]  HEM 27,5 pg [27,0 - 33,0]
    r5-25v4 [RO colon VFUR wide]  HEM:                                 39.3   ↑   pg   [27.0 - 33.0]

**4× wrong | creatinine-serum | point fhir:loinc+text | unit µmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Creatinine 55 µmol/L  →  read 1.33 mg/dL [1.06, 3.45]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Creatinine 57 µmol/L  →  read 2.8 mg/dL [1.3, 1.3]
    r5-49v1 [UK fhir:loinc+text VFUR wide]  CREATININE 268 µmol/L  →  read 1.34 mg/dL [0.58, 1.15] H

**4× wrong | uric-acid | point fhir:loinc+text | unit µmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Uric acid 190 µmol/L  →  read 3.8 mg/dL [2.1, 7.3]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Urate 440 µmol/L  →  read 20.5 mg/dL [3.5, 7] H
    r5-49v1 [UK fhir:loinc+text VFUR wide]  URIC ACID 107 µmol/L  →  read 5.35 mg/dL [7.45, 11.7] L

**4× flag invented | words VURF**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Sodium 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v1 [UK fhir:loinc+text VURF wide]  Total protein 126 g/L  →  read 12.6 g/dL [6, 8.3] H
    r5-7v1 [UK fhir:loinc+text VURF wide]  MCH 35.9 pg  →  read 35.9 pg [27, 33] H

**4× wrong | hemoglobin | point fhir:loinc+text | unit g/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Haemoglobin 166 g/L  →  read 10 g/dL [8, 15.5]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Haemoglobin 129 g/L  →  read 13 g/dL [1.2, 1.75]
    r5-50v0 [UK fhir:loinc+text VURF wide]  Haemoglobin 142 g/L  →  read 13.6 g/dL [12, 17.5]

**4× wrong | vitamin-b12 | point fhir:loinc+text | unit pmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Vitamin B12 777 pmol/L  →  read 777 pg/mL [148, 664] H
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Vitamin B12 178 pmol/L  →  read 178 pg/mL [148, 664]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Vitamin B12 787 pmol/L  →  read 787 pg/mL [148, 664] H

**4× wrong | testosterone-total | point fhir:loinc+text | unit nmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Testosterone 13.8 nmol/L  →  read 13.8 ng/dL [9.2, 31.8]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Testosterone 29.5 nmol/L  →  read 29.5 ng/dL [9.2, 31.8]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Testosterone 21.5 nmol/L  →  read 21.5 ng/dL [9.2, 31.8]

**4× miss | mch | "Hemoglobină eritrocitară medie (HEM)"**
    r5-9v4 [RO plain VURF wide]  Hemoglobină eritrocitară medie (HEM)   44,9   pg   27,0 – 33,0
    r5-16v4 [RO plain VFUR single]  Hemoglobină eritrocitară medie (HEM) 28,400 pg 27,000 – 33,000
    r5-17v4 [RO wrap VFUR wide]  Hemoglobină eritrocitară medie (HEM) ⏎         31.5   pg   27.0-33.0

**4× miss | vitamin-d-25-oh | "Vitamin D"**
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250
    r5-15v1 [UK plain VFUR wide]  Vitamin D                            107   nmol/L   [75 - 250]
    r5-42v1 [UK leaders VURF single]  Vitamin D ......................... 150 nmol/L 75 - 250

**4× miss | hs-crp | "Proteína C reactiva ultrasensible"**
    r5-10v3 [ES twocol FVUR single]  Proteína C reactiva ultrasensible 2,40 mg/L <3,00
    r5-13v3 [ES plain VURF wide]  Proteína C reactiva ultrasensible    2,3   mg/L   <3,0
    r5-34v3 [ES twocol VFUR wide]  Proteína C reactiva ultrasensible    2,7   mg/L   Hasta 3,0

**4× miss | ggt | "GGT"**
    r5-12v0 [US plain VFRU wide]  GGT                                  59   8 - 61 U/L
    r5-12v1 [UK plain VURF wide]  GGT                                  59   U/L   (8 - 61)
    r5-12v2 [DE leaders VFUR single]  GGT ............................... 59 U/l (8 - 61)

**4× not on the report | alp | read from "alp"**
    r5-12v0 [US plain]  alp = 59 U/L
    r5-12v1 [UK plain]  alp = 59 U/L
    r5-12v2 [DE leaders]  alp = 59 U/L

**4× miss | free-t4 | "Free T4"**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2
    r5-26v2 [UK plain VFUR single]  Free T4 23.0 pmol/L (10.3 - 23.2)

**4× not on the report | hemoglobin | read from "hemoglobin"**
    r5-23v1 [UK plain]  hemoglobin = 12.5 g/dL
    r5-23v2 [DE fhir:loinc+text]  hemoglobin = 34.3 %
    r5-23v3 [ES unitspace]  hemoglobin = 14 g/dL

**3× miss | hs-crp | "PCR ultrasensible"**
    r5-1v3 [ES unitspace VURF wide]  PCR ultrasensible                    2,7   mg / L   < 3,0
    r5-14v4 [ES unitspace VFUR wide]  PCR ultrasensible                    2,400   mg / L   < 3,000
    r5-38v3 [ES plain VURF tab]  PCR ultrasensible	2,1	mg/L	< 3,0

**3× not on the report | hematocrit | read from "hematocrit"**
    r5-1v4 [RO plain]  hematocrit = 84.6 %
    r5-10v4 [RO plain]  hematocrit = 29.1 %
    r5-26v0 [RO twocol]  hematocrit = 35.5 %

**3× wrong | total-bilirubin | comma plain | unit µmol/l**
    r5-5v3 [DE plain VURF wide]  Gesamtbilirubin                      9   µmol/l   3 - 21  →  read 1 mg/dL [0.3, 2.1]
    r5-41v3 [DE plain VURF wide]  GESAMTBILIRUBIN                      10   µmol/l   3-21  →  read 1.11 mg/dL [0.33, 0.73]
    r5-59v0 [DE plain VFUR single]  Gesamtbilirubin 17 µmol/l [3 - 21]  →  read 0.6 mg/dL [0.3, 0.7]

**3× wrong | hemoglobin | comma plain | unit g/l**
    r5-5v3 [DE plain VURF wide]  Hämoglobin                           216   g/l   120 - 175   ↑  →  read 11.8 g/dL [7.2, 10.5] H
    r5-7v2 [DE plain VFUR wide]  Hämoglobin                           166   g/l   120-175  →  read 10 g/dL [7.4, 12.5]
    r5-9v2 [DE plain VFUR wide]  Hämoglobin                           170   g/l   120 - 175  →  read 10 g/dL [8, 14]

**3× wrong | free-t3 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 7.4 pg/mL [3.5, 6.5] H
    r5-7v2 [DE plain VFUR wide]  fT3                                  3,7   pmol/l   3,5-6,5  →  read 0.1 pg/mL [0, 0.3]
    r5-46v2 [DE plain VURF wide]  Freies T3                            7,99   pmol/l   (3,50 - 6,50)  →  read 7.99 pg/mL [3.5, 6.5]

**3× wrong | vitamin-d-25-oh | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin D (25-OH)                    210   nmol/l   75 - 250  →  read 110 ng/mL [37.5, 125]
    r5-46v2 [DE plain VURF wide]  Vitamin D (25-OH)                    114,8   nmol/l   (75,0 - 250,0)  →  read 31.1 ng/mL [15, 75]
    r5-59v0 [DE plain VFUR single]  Vitamin D (25-OH) 240 nmol/l [75 - 250]  →  read 11.5 ng/mL [3.7, 12] H

**3× wrong | hba1c | point fhir:loinc+text | unit mmol/mol**
    r5-7v1 [UK fhir:loinc+text VURF wide]  HbA1c (IFCC) 21 mmol/mol  →  read 5.6 % [4, 8.3]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  HbA1c 33 mmol/mol  →  read 6.5 % [4, 6.5]
    r5-55v1 [UK fhir:loinc+text VURF wide]  HbA1c (IFCC) 26 mmol/mol  →  read 6.5 % [5.3, 11]

**3× wrong | calcium-total | point fhir:loinc+text | unit mmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Calcium 2.32 mmol/L  →  read 11.3 mg/dL [10.2, 12.6]
    r5-49v1 [UK fhir:loinc+text VFUR wide]  CALCIUM 2.17 mmol/L  →  read 50.8 mg/dL [50.2, 65.2]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Calcium 2.20 mmol/L  →  read 10.2 mg/dL [8.5, 10.5]

**3× wrong | free-t4 | point fhir:loinc+text | unit pmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Free T4 20.1 pmol/L  →  read 20.1 ng/dL [10.3, 23.2]
    r5-50v0 [UK fhir:loinc+text VURF wide]  Free T4 11.6 pmol/L  →  read 11.6 ng/dL [10.3, 23.2]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Free T4 15.7 pmol/L  →  read 15.7 ng/dL [10.3, 23.2]

**3× wrong | free-t3 | point fhir:loinc+text | unit pmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Free T3 3.7 pmol/L  →  read 3.7 pg/mL [3.5, 6.5]
    r5-50v0 [UK fhir:loinc+text VURF wide]  Free T3 5.1 pmol/L  →  read 5.1 pg/mL [3.5, 6.5]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Free T3 4.8 pmol/L  →  read 4.8 pg/mL [3.5, 6.5]

**3× wrong | folate-serum | point fhir:loinc+text | unit nmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Folate 29.5 nmol/L  →  read 29.5 ng/mL [6.8, 45.3]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Folate 29.0 nmol/L  →  read 29 ng/mL [6.8, 45.3]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Serum folate 10.2 nmol/L  →  read 10.2 ng/mL [6.8, 45.3]

**3× wrong | folate-serum | comma plain | unit nmol/l**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3  →  read 29.5 ng/mL [6.8, 45.3]
    r5-46v2 [DE plain VURF wide]  Folsäure                             14,73   nmol/l   (6,80 - 45,30)  →  read 3.6 ng/mL [0.8, 15]
    r5-59v0 [DE plain VFUR single]  Folsäure 17,0 nmol/l [6,8 - 45,3]  →  read 0.8 ng/mL [0.3, 2.1]

**3× miss | mchc | "CHEM" | fhir:text-only**
    r5-8v4 [RO fhir:text-only VURF wide]  CHEM 34.2 g/dL
    r5-23v4 [RO fhir:text-only VFUR wide]  CHEM 35.7 g/dL
    r5-24v4 [RO fhir:text-only VURF wide]  CHEM 34.6 g/dL

**3× wrong | hdl-cholesterol | point glue | unit mmol/L**
    r5-9v1 [UK glue VFUR wide]  HDL cholesterol                      1.29mmol/L   > 1.03  →  read 31.8 mg/dL [25.2, ]
    r5-29v1 [UK glue VURF wide]  HDL CHOLESTEROL                      1.06mmol/L   >= 1.03  →  read 35 mg/dL [33.5, ]
    r5-35v2 [UK glue VFUR wide]  HDL cholesterol                      1.27mmol/L   >= 1.03  →  read 41.8 mg/dL [33.1, ]

**3× wrong | ldl-cholesterol | comma plain | unit mmol/l**
    r5-9v2 [DE plain VFUR wide]  LDL-Cholesterin                      2,1   mmol/l   < 2,6  →  read 48.1 mg/dL [, 68.8]
    r5-40v0 [DE plain VURF tab]  LDL-Cholesterin	1,7	mmol/l	bis 2,6  →  read 66.8 mg/dL [, 101.6]
    r5-59v0 [DE plain VFUR single]  LDL-Cholesterin 1,9 mmol/l < 2,6  →  read 78.3 mg/dL [, 102.1]

**3× wrong | hdl-cholesterol | comma plain | unit mmol/l**
    r5-9v2 [DE plain VFUR wide]  HDL-Cholesterin                      1,29   mmol/l   > 1,03  →  read 32.2 mg/dL [25.2, ]
    r5-40v0 [DE plain VURF tab]  HDL-Cholesterin	1,53	mmol/l	>= 1,03  →  read 55.9 mg/dL [40.6, ]
    r5-59v0 [DE plain VFUR single]  HDL-Cholesterin 1,09 mmol/l >= 1,03  →  read 46.7 mg/dL [40.1, ]

**3× wrong | mchc | point plain | unit g/L**
    r5-10v1 [UK plain VFUR wide]  MCHC                                 291   L   g/L   320 – 360  →  read 9.8 g/dL [32, 36] L
    r5-22v1 [UK plain VURF tab]  MCHC	492	g/L	320 - 360	HIGH  →  read 12.1 g/dL [3.2, 3.6] H
    r5-45v2 [UK plain VFUR single]  MCHC 467 HIGH g/L [320 - 360]  →  read 34.8 g/dL [32, 36] H

**3× miss | vitamin-b12 | "Vitamin B12"**
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664
    r5-15v1 [UK plain VFUR wide]  Vitamin B12                          418   pmol/L   [148 - 664]
    r5-43v1 [UK plain VFUR wide]  Vitamin B12                          980   pmol/L   [148 - 664]

**3× miss | testosterone-total | "Testosterone"**
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8
    r5-13v1 [UK plain VFUR wide]  Testosterone                         10.7   nmol/L   9.2 – 31.8
    r5-43v1 [UK plain VFUR wide]  Testosterone                         14.1   nmol/L   [9.2 - 31.8]

**3× range wrong | UK dash | upper only**
    r5-11v2 [UK plain VURF single]  TOTAL CHOLESTEROL 6.9 mmol/L <5.2  →  read 268 mg/dL [, 205] H
    r5-20v2 [UK csv:lowhigh VFUR wide]  LDL cholesterol,1.6,mmol/L,,2.6,2026-09-21  →  read 62.2 mg/dL [, 101.6]
    r5-29v1 [UK glue VURF wide]  LDL CHOLESTEROL                      1.2mmol/L   <= 2.6  →  read 46.6 mg/dL [, 98.8]

**3× wrong | phosphorus-serum | point fhir:loinc+text | unit mmol/L**
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Phosphate 1.36 mmol/L  →  read 1.36 mg/dL [0.81, 1.45]
    r5-49v1 [UK fhir:loinc+text VFUR wide]  PHOSPHATE 1.32 mmol/L  →  read 1.32 mg/dL [0.81, 1.45]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Phosphate 0.65 mmol/L  →  read 0.65 mg/dL [0.81, 1.45] L

**3× wrong | vitamin-d-25-oh | point fhir:loinc+text | unit nmol/L**
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Vitamin D 102 nmol/L  →  read 102 ng/mL [75, 250]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  25-OH Vitamin D 115 nmol/L  →  read 115 ng/mL [75, 250]
    r5-55v1 [UK fhir:loinc+text VURF wide]  25-OH Vitamin D 55 nmol/L  →  read 55 ng/mL [75, 250] L

**3× miss | total-bilirubin | "Bilirubin"**
    r5-22v1 [UK plain VURF tab]  Bilirubin	7	µmol/L	3 - 21
    r5-34v1 [UK plain VURF wide]  Bilirubin                            14   µmol/L   3 – 21
    r5-43v1 [UK plain VFUR wide]  Bilirubin                            10   µmol/L   [3 - 21]

**3× wrong | serum-iron | point glue | unit µmol/L**
    r5-28v2 [UK glue VFUR wide]  Iron                                 17.5µmol/L   9.0-30.4  →  read 1.1 mg/dL [0.45, 1.5]
    r5-29v1 [UK glue VURF wide]  IRON                                 11.3µmol/L   9.0 – 30.4  →  read 65.1 mcg/dL [41.3, 213.3]
    r5-35v2 [UK glue VFUR wide]  Iron                                 14.3µmol/L   [9.0 - 30.4]  →  read 1.1 mg/dL [0.7, 2.4]

**3× wrong | free-t4 | point glue | unit pmol/L**
    r5-28v2 [UK glue VFUR wide]  Free T4                              30.5   HIGH   pmol/L   10.3-23.2  →  read 30.5 ng/dL [1, 2.3] H
    r5-29v1 [UK glue VURF wide]  FREE T4                              18.5pmol/L   10.3 – 23.2  →  read 18.5 ng/dL [10.3, 23.2]
    r5-35v2 [UK glue VFUR wide]  Free T4                              18.8pmol/L   [10.3 - 23.2]  →  read 18.8 ng/dL [10.3, 23.2]

**3× wrong | free-t3 | point glue | unit pmol/L**
    r5-28v2 [UK glue VFUR wide]  Free T3                              2.9   LOW   pmol/L   3.5-6.5  →  read 2.9 pg/mL [3.5, 6.5] L
    r5-29v1 [UK glue VURF wide]  FREE T3                              5.1pmol/L   3.5 – 6.5  →  read 5.1 pg/mL [3.5, 6.5]
    r5-35v2 [UK glue VFUR wide]  Free T3                              2.5   L   pmol/L   [3.5 - 6.5]  →  read 2.5 pg/mL [3.5, 6.5] L

…and 250 smaller groups.
