# Lab-report reader stress test

244 generated reports, 1792 rows with a known answer, seed 5, only kind=lines. Read in 936.3 s (3837.4 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 1333 | 74.4% | 72.31–76.35% |
| unit | 9 | 0.5% | 0.26–0.95% |
| unconverted | 189 | 10.5% | 9.21–12.05% |
| wrong | 152 | 8.5% | 7.28–9.86% |
| miss | 109 | 6.1% | 5.07–7.29% |

- **Critical values:** 27 of 31 caught (87.1%, interval 71.15–94.87%); 0 lost because the row was not read, 4 because it was misread. False critical alarms: 34.
- **Rows that are not on the report:** 80 (of 1763 rows read).
- **Lab's flag:** ok 1420, invented 101, missed 10.
- **Reference range:** ok 1420, missed 26, wrong 85.
- **Collection date:** ok 82, wrong 15.
- **Crashes:** 147.
- **Wrong values printed in a unit that needs converting:** 41 of 152 (27.0%).
- **Format invariance** (5 printings of each set of results): of 438 markers, read right in every printing 142 (32.4%), right in some printings but not others 290 (66.2%), never right 6. Critical results caught in every printing: 5 of 8; caught in some printings only: 3.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 312 | 33.7% | 2.2% | 41.3% | 17.0% | 5.8% |
| DE | 380 | 71.1% | 0.0% | 15.8% | 5.5% | 7.6% |
| RO | 338 | 85.8% | 0.0% | 0.0% | 7.1% | 7.1% |
| US | 392 | 87.5% | 0.3% | 0.0% | 7.9% | 4.3% |
| ES | 370 | 87.8% | 0.3% | 0.0% | 6.2% | 5.7% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 1792 | 74.4% | 0.5% | 10.5% | 8.5% | 6.1% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| leaders | 88 | 58.0% | 0.0% | 27.3% | 8.0% | 6.8% |
| twocol | 191 | 67.5% | 0.5% | 4.7% | 8.9% | 18.3% |
| plain | 1131 | 74.4% | 0.5% | 13.0% | 8.1% | 3.9% |
| glue | 117 | 76.1% | 0.9% | 7.7% | 6.0% | 9.4% |
| unitspace | 176 | 78.4% | 0.6% | 0.0% | 14.8% | 6.3% |
| colon | 34 | 91.2% | 0.0% | 0.0% | 8.8% | 0.0% |
| wrap | 55 | 96.4% | 0.0% | 0.0% | 0.0% | 3.6% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 438 | 35.6% | 1.6% | 43.2% | 13.9% | 5.7% |
| conventional | 1354 | 86.9% | 0.1% | 0.0% | 6.7% | 6.2% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 818 | 65.5% | 1.0% | 15.8% | 12.3% | 5.4% |
| comma | 974 | 81.8% | 0.1% | 6.2% | 5.2% | 6.7% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 180 | 65.6% | 0.6% | 22.8% | 7.2% | 3.9% |
| wide | 1133 | 72.9% | 0.5% | 9.4% | 10.1% | 7.1% |
| single | 479 | 81.2% | 0.4% | 8.6% | 5.2% | 4.6% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 476 | 67.6% | 0.6% | 16.8% | 7.6% | 7.4% |
| VFUR | 1030 | 73.2% | 0.5% | 10.6% | 9.7% | 6.0% |
| FVUR | 79 | 88.6% | 0.0% | 0.0% | 8.9% | 2.5% |
| VFRU | 207 | 90.3% | 0.5% | 0.0% | 4.3% | 4.8% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| mchc | 48 | 41.7% | 0.0% | 14.6% | 18.8% | 25.0% |
| serum-iron | 19 | 47.4% | 0.0% | 15.8% | 10.5% | 26.3% |
| uric-acid | 36 | 50.0% | 0.0% | 16.7% | 5.6% | 27.8% |
| free-t3 | 44 | 54.5% | 0.0% | 22.7% | 2.3% | 20.5% |
| ldl-cholesterol | 41 | 58.5% | 0.0% | 24.4% | 9.8% | 7.3% |
| rbc | 51 | 60.8% | 5.9% | 0.0% | 5.9% | 27.5% |
| free-t4 | 36 | 61.1% | 0.0% | 27.8% | 8.3% | 2.8% |
| albumin-serum | 31 | 61.3% | 0.0% | 19.4% | 19.4% | 0.0% |
| hba1c | 46 | 63.0% | 0.0% | 8.7% | 17.4% | 10.9% |
| calcium-total | 33 | 63.6% | 0.0% | 24.2% | 9.1% | 3.0% |
| total-protein | 38 | 65.8% | 0.0% | 18.4% | 10.5% | 5.3% |
| hematocrit | 56 | 66.1% | 0.0% | 14.3% | 19.6% | 0.0% |
| glucose-fasting | 43 | 67.4% | 0.0% | 27.9% | 4.7% | 0.0% |
| magnesium-serum | 41 | 68.3% | 0.0% | 19.5% | 12.2% | 0.0% |
| phosphorus-serum | 38 | 68.4% | 0.0% | 18.4% | 7.9% | 5.3% |
| hdl-cholesterol | 48 | 68.8% | 0.0% | 18.8% | 12.5% | 0.0% |
| hemoglobin | 58 | 70.7% | 0.0% | 20.7% | 6.9% | 1.7% |
| creatinine-serum | 31 | 71.0% | 0.0% | 19.4% | 9.7% | 0.0% |
| blood-urea-nitrogen | 42 | 71.4% | 0.0% | 0.0% | 4.8% | 23.8% |
| triglycerides | 43 | 74.4% | 0.0% | 18.6% | 7.0% | 0.0% |
| total-bilirubin | 56 | 75.0% | 0.0% | 19.6% | 3.6% | 1.8% |
| vitamin-b12 | 53 | 75.5% | 0.0% | 17.0% | 7.5% | 0.0% |
| folate-serum | 49 | 75.5% | 0.0% | 14.3% | 6.1% | 4.1% |
| vitamin-d-25-oh | 46 | 76.1% | 0.0% | 13.0% | 6.5% | 4.3% |
| total-cholesterol | 34 | 76.5% | 0.0% | 20.6% | 2.9% | 0.0% |
| testosterone-total | 50 | 78.0% | 0.0% | 16.0% | 2.0% | 4.0% |
| platelet-count | 47 | 80.9% | 8.5% | 0.0% | 10.6% | 0.0% |
| mch | 42 | 81.0% | 0.0% | 0.0% | 9.5% | 9.5% |
| chloride-serum | 34 | 82.4% | 0.0% | 0.0% | 11.8% | 5.9% |
| wbc | 46 | 82.6% | 4.3% | 0.0% | 10.9% | 2.2% |
| sodium-serum | 46 | 84.8% | 0.0% | 0.0% | 15.2% | 0.0% |
| ast | 46 | 84.8% | 0.0% | 0.0% | 4.3% | 10.9% |
| hs-crp | 41 | 85.4% | 0.0% | 0.0% | 12.2% | 2.4% |
| mcv | 48 | 85.4% | 0.0% | 0.0% | 10.4% | 4.2% |
| tsh | 39 | 87.2% | 0.0% | 0.0% | 5.1% | 7.7% |
| ferritin | 24 | 87.5% | 0.0% | 0.0% | 8.3% | 4.2% |
| potassium-serum | 38 | 89.5% | 0.0% | 0.0% | 10.5% | 0.0% |
| egfr | 43 | 90.7% | 0.0% | 0.0% | 4.7% | 4.7% |
| ggt | 48 | 91.7% | 0.0% | 0.0% | 2.1% | 6.3% |
| alp | 53 | 92.5% | 0.0% | 0.0% | 5.7% | 1.9% |
| alt | 62 | 93.5% | 0.0% | 0.0% | 3.2% | 3.2% |
| transferrin-saturation | 24 | 95.8% | 0.0% | 0.0% | 4.2% | 0.0% |

## What went wrong, most common first

**147× crash | ENOENT: no such file or directory, open '/Users/jc/Projects/LifeFrom-open/lab-re**
    r5-24v0
    r5-24v1
    r5-24v2

**51× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 149 umol/L [53, 115] H
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 60 nmol/L [75, 250] L

**23× flag invented | none VURF**
    r5-2v4 [RO glue VURF single]  TGO (AST) 38.00U/l [10.00 - 40.00]  →  read 38 U/L [10, 40] H
    r5-2v4 [RO glue VURF single]  GGT 6.00U/L [8.00 - 61.00]  →  read 6 U/L [8, 61] L
    r5-2v4 [RO glue VURF single]  HDL colesterol 42.00mg/dL >= 40.00  →  read 42 mg/dL [40, ] H

**14× range missed | US spaced | two-sided**
    r5-19v0 [US plain VFRU wide]  Creatinine                           0.64   0.60 - 1.30 mg/dL  →  read 0.64 mg/dL
    r5-19v0 [US plain VFRU wide]  URIC ACID                            7.4 H   2.5 - 7.0 mg/dL  →  read 7.4 mg/dL H
    r5-19v0 [US plain VFRU wide]  Sodium                               140   135 - 145 mmol/L  →  read 140 mmol/L

**12× range wrong | ES bracket | two-sided**
    r5-5v4 [ES twocol VFUR wide]  Bilirrubina total                    0,500   mg/dL   [0,200 - 1,200]  →  read 0.5 mg/dL [, 1.2]
    r5-13v3 [ES plain VURF wide]  HbA1c                                3,6   %   [4,0 - 5,6]   *  →  read 3.6 % [0.6, 1.3]
    r5-13v3 [ES plain VURF wide]  Sodio                                140   mmol/L   [135 - 145]  →  read 140 mmol/L [3.5, 5.1]

**11× false critical | glucose-fasting**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 4.2 mmol/L [3.9, 5.5]
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 4 mmol/L [3.9, 5.5]
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5  →  read 4.5 mmol/L [3.9, 5.5]

**11× flag invented | HL VFUR**
    r5-9v1 [UK glue VFUR wide]  Haematocrit                          0.46L/L   0.36 - 0.50  →  read 0.46 L/L [0.36, 0.5] H
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6  →  read 1.27 mmol/L [1.03, ] H
    r5-11v1 [US plain VFUR single]  HDL CHOLESTEROL 50 mg/dL >40  →  read 50 mg/dL [0, 40] H

**10× not on the report | total-cholesterol | read from "total-cholesterol"**
    r5-9v3 [ES unitspace]  total-cholesterol = 80 mg/dL
    r5-10v0 [US plain]  total-cholesterol = 60 mg/dL
    r5-10v2 [DE plain]  total-cholesterol = 60 mg/dL

**8× unconverted | glucose-fasting | mmol/L**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 4.2 mmol/L [3.9, 5.5]
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5  →  read 4.5 mmol/L [3.9, 5.5]
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5  →  read 3.7 mmol/L [3.9, 5.5] L

**8× unconverted | ldl-cholesterol | mmol/L**
    r5-2v2 [UK plain VFUR single]  LDL cholesterol 2.5 mmol/L <= 2.6  →  read 2.5 mmol/L [, 2.6] L
    r5-8v0 [UK twocol VFUR wide]  LDL CHOLESTEROL                      3.93   HIGH   mmol/L   <2.60  →  read 3.93 mmol/L [, 2.6] H
    r5-9v1 [UK glue VFUR wide]  LDL cholesterol                      2.1mmol/L   <= 2.6  →  read 2.1 mmol/L [, 2.6]

**7× unconverted | hemoglobin | g/L**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175  →  read 127 g/L [120, 175]
    r5-2v2 [UK plain VFUR single]  Haemoglobin 152 g/L 120-175  →  read 152 g/L [120, 175]
    r5-9v1 [UK glue VFUR wide]  Haemoglobin                          170g/L   120 - 175  →  read 170 g/L [120, 175]

**7× miss | uric-acid | "Harnsäure"**
    r5-1v2 [DE plain VFUR wide]  Harnsäure                            3,20   mg/dl   2,50 – 7,00
    r5-7v2 [DE plain VFUR wide]  Harnsäure                            190   µmol/l   149-416
    r5-10v2 [DE plain VFUR wide]  Harnsäure                            1,4   -   mg/dl   [2,5 - 7,0]

**7× not on the report | mch | read from "mch"**
    r5-2v0 [ES plain]  mch = 32.6 pg
    r5-2v1 [US plain]  mch = 32.6 pg
    r5-2v3 [DE plain]  mch = 32.6 pg

**7× unconverted | total-bilirubin | µmol/L**
    r5-2v2 [UK plain VFUR single]  Total bilirubin 10 µmol/L 3-21  →  read 10 umol/L [3, 21]
    r5-11v2 [UK plain VURF single]  TOTAL BILIRUBIN 7 µmol/L 3 – 21  →  read 7 umol/L [, 21]
    r5-14v2 [UK plain VURF wide]  TOTAL BILIRUBIN                      7   µmol/L   3-21  →  read 7 µmol/L [3, 21]

**7× unconverted | hdl-cholesterol | mmol/L**
    r5-2v2 [UK plain VFUR single]  HDL cholesterol 1.09 mmol/L > 1.03  →  read 1.09 mmol/L [1.03, ]
    r5-8v0 [UK twocol VFUR wide]  HDL CHOLESTEROL                      1.190   mmol/L   >1.030  →  read 1.19 mmol/L [1.03, ]
    r5-9v1 [UK glue VFUR wide]  HDL cholesterol                      1.29mmol/L   > 1.03  →  read 1.29 mmol/L [1.03, ]

**7× range wrong | US spaced | lower only**
    r5-8v1 [US plain VFUR wide]  HDL CHOLESTEROL                      46   mg/dL   >40  →  read 46 mg/dL [, 40]
    r5-11v1 [US plain VFUR single]  HDL CHOLESTEROL 50 mg/dL >40  →  read 50 mg/dL [0, 40] H
    r5-13v0 [US plain VFUR wide]  EGFR                                 101   mL/min/1.73m2   >60  →  read 101 mL/min/1.73m2 [2.5, 7] H

**7× not on the report | ggt | read from "ggt"**
    r5-10v3 [ES twocol]  ggt = 143 U/L
    r5-10v4 [RO plain]  ggt = 60 mg/dL
    r5-14v0 [RO leaders]  ggt = 9 U/L

**6× false critical | creatinine-serum**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 149 umol/L [53, 115] H
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115  →  read 55 µmol/L [53, 115]
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 8 mg/dL [7, 25]

**6× unconverted | vitamin-b12 | pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 556 pmol/L [148, 664]
    r5-8v0 [UK twocol VFUR wide]  VITAMIN B12                          217.7   pmol/L   148.0 – 664.0  →  read 217.7 pmol/L [148, 664]
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664  →  read 501 pmol/L [148, 664]

**6× not on the report | total-protein | read from "total-protein"**
    r5-1v1 [UK plain]  total-protein = 39 g/L
    r5-1v2 [DE plain]  total-protein = 3.9 g/dL
    r5-1v3 [ES unitspace]  total-protein = 3.9 g/dL

**6× unconverted | total-cholesterol | mmol/L**
    r5-2v2 [UK plain VFUR single]  Total cholesterol 4.8 mmol/L < 5.2  →  read 4.8 mmol/L [, 5.2]
    r5-8v0 [UK twocol VFUR wide]  TOTAL CHOLESTEROL                    3.49   mmol/L   <= 5.20  →  read 3.49 mmol/L [, 5.2]
    r5-11v2 [UK plain VURF single]  TOTAL CHOLESTEROL 6.9 mmol/L <5.2  →  read 6.9 mmol/L [, 5.2] H

**6× unconverted | free-t4 | pmol/L**
    r5-4v2 [UK twocol VURF wide]  Free T4                              27.2   pmol/L   (10.3 - 23.2)   HIGH  →  read 27.2 pmol/L [10.3, 23.2] H
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)  →  read 15.8 pmol/L [10.3, 23.2]
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2  →  read 18.4 pmol/L [10.3, 23.2]

**6× date wrong | US lines**
    r5-5v1  want 2026-02-20 read 02/20/2026
    r5-10v0  want 2026-08-07 read 08/07/2026
    r5-14v1  want 2026-03-15 read 03/15/2026

**6× unconverted | triglycerides | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690  →  read 1.332 mmol/L [, 1.69]
    r5-9v1 [UK glue VFUR wide]  Triglycerides                        1.39mmol/L   <= 1.69  →  read 1.39 mmol/L [, 1.69]
    r5-11v2 [UK plain VURF single]  TRIGLYCERIDES 0.86 mmol/L <1.69  →  read 0.86 mmol/L [, 1.69]

**6× miss | blood-urea-nitrogen | "Harnstoff-N"**
    r5-9v2 [DE plain VFUR wide]  Harnstoff-N                          21   mg/dl   7 - 25
    r5-10v2 [DE plain VFUR wide]  Harnstoff-N                          18   mg/dl   [7 - 25]
    r5-13v2 [DE leaders VURF wide]  Harnstoff-N .......................   5   mg/dl   [7 - 25]   ↓

**6× range wrong | US spaced | two-sided**
    r5-11v1 [US plain VFUR single]  ALT 662 HH U/L 7 - 56  →  read 662 U/L [, 56] H
    r5-22v0 [US plain VFUR single]  GLUCOSE 84 mg/dL 70 - 99  →  read 84 mg/dL [, 99]
    r5-22v0 [US plain VFUR single]  BUN 9 mg/dL 7 - 25  →  read 9 mg/dL [, 25]

**6× unconverted | free-t3 | pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)  →  read 5.7 pmol/L [3.5, 6.5]
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 2.5 pmol/L [3.5, 6.5] L
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H  →  read 9.4 pmol/L [3.5, 6.5] H

**6× range wrong | DE paren | upper only**
    r5-12v2 [DE leaders VFUR single]  CRP HOCHSENSITIV .................. 1,7 mg/l bis 3,0  →  read 1.7 mg/L [1, 3]
    r5-12v2 [DE leaders VFUR single]  CHOLESTERIN GESAMT ................ 4,4 mmol/l bis 5,2  →  read 4.4 mmol/L [1, 5.2]
    r5-12v2 [DE leaders VFUR single]  LDL-CHOLESTERIN ................... 1,2 mmol/l bis 2,6  →  read 1.2 mmol/L [1, 2.6]

**5× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 30 % [20, 38]
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 37 % [20, 38]
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 3.8 mmol/mol [20, 38]

**5× unconverted | uric-acid | µmol/L**
    r5-1v1 [UK plain VFUR single]  Uric acid 190 µmol/L 149 - 416  →  read 190 umol/L [149, 416]
    r5-9v1 [UK glue VFUR wide]  Uric acid                            399µmol/L   149 - 416  →  read 399 umol/L [149, 416]
    r5-13v1 [UK plain VFUR wide]  Urate                                291   µmol/L   149 – 416  →  read 291 µmol/L [149, 416]

**5× unconverted | calcium-total | mmol/L**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57  →  read 2.3 mmol/L [2.15, 2.57]
    r5-9v1 [UK glue VFUR wide]  Calcium                              2.37mmol/L   2.15 - 2.57  →  read 2.37 mmol/L [2.15, 2.57]
    r5-13v1 [UK plain VFUR wide]  Calcium                              3.77   mmol/L   2.15 – 2.57  →  read 3.77 mmol/L [2.15, 2.57]

**5× unconverted | magnesium-serum | mmol/L**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99  →  read 0.78 mmol/L [0.7, 0.99]
    r5-13v1 [UK plain VFUR wide]  Magnesium                            0.78   mmol/L   0.70 – 0.99  →  read 0.78 mmol/L [0.7, 0.99]
    r5-14v2 [UK plain VURF wide]  MAGNESIUM                            0.86   mmol/L   0.70-0.99  →  read 0.86 mmol/L [0.7, 0.99]

**5× unconverted | phosphorus-serum | mmol/L**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 1.16 mmol/L [0.81, 1.45]
    r5-13v1 [UK plain VFUR wide]  Phosphate                            1.55   mmol/L   0.81 – 1.45  →  read 1.55 mmol/L [0.81, 1.45]
    r5-14v2 [UK plain VURF wide]  PHOSPHATE                            1.32   mmol/L   0.81-1.45  →  read 1.32 mmol/L [0.81, 1.45]

**5× unconverted | vitamin-d-25-oh | nmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 60 nmol/L [75, 250] L
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250  →  read 95 nmol/L [75, 250]
    r5-11v2 [UK plain VURF single]  25-OH VITAMIN D 55 nmol/L 75 – 250  →  read 55 nmol/L [75, 250]

**5× unconverted | folate-serum | nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 34.7 nmol/L [6.8, 45.3]
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3  →  read 8.2 nmol/L [6.8, 45.3]
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 47.4 nmol/L [6.8, 45.3] H

**5× unconverted | testosterone-total | nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 31.2 nmol/L [9.2, 31.8]
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8  →  read 22.1 nmol/L [9.2, 31.8]
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8  →  read 15 nmol/L [9.2, 31.8]

**5× unconverted | mchc | g/L**
    r5-2v2 [UK plain VFUR single]  MCHC 326 g/L 320-360  →  read 326 g/L [320, 360]
    r5-10v1 [UK plain VFUR wide]  MCHC                                 291   L   g/L   320 – 360  →  read 291 g/L [320, 360] L
    r5-21v1 [UK plain VURF wide]  MCHC                                 323   g/L   320 - 360  →  read 323 g/L [320, 360]

**5× miss | rbc | "Erythrozyten"**
    r5-2v3 [DE plain VFUR wide]  Erythrozyten                         5,25   T/l   (4,20 - 5,90)
    r5-8v2 [DE twocol VFUR wide]  Erythrozyten                         4,21   T/l   4,20-5,90
    r5-10v2 [DE plain VFUR wide]  Erythrozyten                         3,65   -   Mio/µl   [4,20 - 5,90]

**5× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**5× unconverted | hemoglobin | g/l**
    r5-5v3 [DE plain VURF wide]  Hämoglobin                           216   g/l   120 - 175   ↑  →  read 216 g/l [120, 175] H
    r5-7v2 [DE plain VFUR wide]  Hämoglobin                           166   g/l   120-175  →  read 166 g/L [120, 175]
    r5-9v2 [DE plain VFUR wide]  Hämoglobin                           170   g/l   120 - 175  →  read 170 g/l [120, 175]

**5× unconverted | hematocrit | L/L**
    r5-8v0 [UK twocol VFUR wide]  HAEMATOCRIT                          0.319   LOW   L/L   0.360 – 0.500  →  read 0.319 L/L [0.36, 0.5] L
    r5-9v1 [UK glue VFUR wide]  Haematocrit                          0.46L/L   0.36 - 0.50  →  read 0.46 L/L [0.36, 0.5] H
    r5-17v1 [UK plain VURF wide]  HAEMATOCRIT                          0.32   L/L   (0.36 - 0.50)   *  →  read 0.32 L/L [0.36, 0.5] L

**4× unconverted | total-bilirubin | µmol/l**
    r5-0v2 [DE twocol VURF tab]  Bilirubin gesamt	7	µmol/l	[3 - 21]  →  read 7 µmol/l [3, 21]
    r5-5v3 [DE plain VURF wide]  Gesamtbilirubin                      9   µmol/l   3 - 21  →  read 9 umol/l [3, 21]
    r5-12v2 [DE leaders VFUR single]  GESAMTBILIRUBIN ................... 14 µmol/l (3 - 21)  →  read 14 umol/L [3, 21]

**4× unconverted | free-t3 | pmol/l**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]  →  read 4.6 pmol/l [3.5, 6.5]
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 7.4 pmol/l [3.5, 6.5] H
    r5-7v2 [DE plain VFUR wide]  fT3                                  3,7   pmol/l   3,5-6,5  →  read 3.7 pmol/L [3.5, 6.5]

**4× not on the report | free-t4 | read from "free-t4"**
    r5-0v4 [RO plain]  free-t4 = 3 pg/mL
    r5-14v1 [US plain]  free-t4 = 90 ng/mL
    r5-14v4 [ES unitspace]  free-t4 = 1.6 pg/mL

**4× unconverted | creatinine-serum | µmol/L**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 149 umol/L [53, 115] H
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115  →  read 217 µmol/L [53, 115]
    r5-22v1 [UK plain VURF tab]  Creatinine	43	µmol/L	53 - 115	LOW  →  read 43 µmol/L [53, 115] L

**4× unconverted | albumin-serum | g/L**
    r5-1v1 [UK plain VFUR single]  Albumin 39 g/L 35 - 50  →  read 39 g/L [35, 50]
    r5-13v1 [UK plain VFUR wide]  Albumin                              36   g/L   35 – 50  →  read 36 g/L [35, 50]
    r5-14v2 [UK plain VURF wide]  ALBUMIN                              28   g/L   35-50   LOW  →  read 28 g/L [35, 50] L

**4× not on the report | hematocrit | read from "hematocrit"**
    r5-1v3 [ES unitspace]  hematocrit = 31.1 %
    r5-1v4 [RO plain]  hematocrit = 84.6 %
    r5-10v3 [ES twocol]  hematocrit = 29.1 %

**4× miss | mchc | "CHCM"**
    r5-2v0 [ES plain VFUR wide]  CHCM                                 32,6   g/dL   (32,0 - 36,0)
    r5-4v4 [ES unitspace VURF wide]  CHCM                                 35,00   g / dL   (32,00 - 36,00)
    r5-5v4 [ES twocol VFUR wide]  CHCM                                 18,300   L   g/dL   [32,000 - 36,000]

**4× date wrong | UK lines**
    r5-2v2  want 2026-08-03 read 2026-03-08
    r5-6v2  want 2026-08-01 read 2026-01-08
    r5-10v1  want 2026-08-07 read 2026-07-08

**4× unconverted | free-t4 | pmol/l**
    r5-5v3 [DE plain VURF wide]  fT4                                  16,5   pmol/l   10,3 - 23,2  →  read 16.5 pmol/l [10.3, 23.2]
    r5-7v2 [DE plain VFUR wide]  fT4                                  20,1   pmol/l   10,3-23,2  →  read 20.1 pmol/L [10.3, 23.2]
    r5-12v2 [DE leaders VFUR single]  FT4 ............................... 15,8 pmol/l (10,3 - 23,2)  →  read 15.8 pmol/L [10.3, 23.2]

**4× range wrong | US tight | upper only**
    r5-7v0 [US glue VFUR tab]  HS CRP	2.6mg/L	0-3.0  →  read 2.6 mg/L [0.3, 0] H
    r5-9v0 [US plain VFRU single]  C-REACTIVE PROTEIN, CARDIAC 4.0 H <3.0 mg/L  →  read 4 mg/L [3, 3] H
    r5-9v0 [US plain VFRU single]  LDL CHOLESTEROL 80 <100 mg/dL  →  read 80 mg/dL [100, ]

**4× unconverted | glucose-fasting | mmol/l**
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 4 mmol/L [3.9, 5.5]
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5  →  read 4.5 mmol/L [3.9, 5.5]
    r5-12v2 [DE leaders VFUR single]  GLUCOSE ........................... 5,2 mmol/l (3,9 - 5,5)  →  read 5.2 mmol/L [3.9, 5.5]

**4× range wrong | UK dash | two-sided**
    r5-8v0 [UK twocol VFUR wide]  WBC                                  6.20   ×10⁹/L   4.00 – 11.00  →  read 6.2 x10^9/L [, 11]
    r5-8v0 [UK twocol VFUR wide]  PLATELETS                            28.0   LOW   x10^9/L   150.0 – 400.0  →  read 28 x10^9/L [, 150] L
    r5-11v2 [UK plain VURF single]  TOTAL BILIRUBIN 7 µmol/L 3 – 21  →  read 7 umol/L [, 21]

**4× not on the report | hemoglobin | read from "hemoglobin"**
    r5-8v2 [DE twocol]  hemoglobin = 4.21 g/dL
    r5-23v0 [US plain]  hemoglobin = 34.3 %
    r5-23v1 [UK plain]  hemoglobin = 80.8 g/L

**4× range wrong | US tight | lower only**
    r5-9v0 [US plain VFRU single]  EGFR 63 >60 mL/min/1.73m2  →  read 63 mL/min/1.73m2 [2.5, 7]
    r5-14v1 [US plain VFUR single]  EGFR 64 mL/min/1.73m2 >60  →  read 64 mL/min/1.73m2 [30, 60]
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [30, 60]

**4× unconverted | total-protein | g/L**
    r5-9v1 [UK glue VFUR wide]  Total protein                        54   L   g/L   60 - 83  →  read 54 g/L [60, 83] L
    r5-14v2 [UK plain VURF wide]  TOTAL PROTEIN                        64   g/L   60-83  →  read 64 g/L [60, 83]
    r5-22v1 [UK plain VURF tab]  Total protein	71	g/L	60 - 83  →  read 71 g/L [60, 83]

**4× unconverted | hba1c | mmol/mol**
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38  →  read 27 mmol/mol [20, 38]
    r5-13v2 [DE leaders VURF wide]  HbA1c .............................   16   mmol/mol   [20 - 38]   ↓  →  read 16 mmol/mol [20, 38] L
    r5-14v2 [UK plain VURF wide]  HBA1C (IFCC)                         28   mmol/mol   20-38  →  read 28 mmol/mol [20, 38]

**4× not on the report | creatinine-serum | read from "creatinine-serum"**
    r5-9v2 [DE plain]  creatinine-serum = 21 mg/dl
    r5-10v0 [US plain]  creatinine-serum = 81 mg/dL
    r5-10v1 [UK plain]  creatinine-serum = 81 umol/L

**4× wrong | sodium-serum | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  Sodium                               149   H   mmol/L   135 – 145  →  read 4.2 mmol/L [3.5, 5.1]
    r5-12v0 [US plain VFRU wide]  SODIUM                               76 Low   135 - 145 mmol/L  →  read 135 mmol/L [135, 145] L
    r5-12v1 [UK plain VURF wide]  Sodium                               76   mmol/L   (135 - 145)  →  read 4.8 mmol/L [3.5, 5.1]

**4× false critical | potassium-serum**
    r5-10v1 [UK plain VFUR wide]  Potassium                            4.2   mmol/L   3.5 – 5.1  →  read 103 mmol/L [98, 107]
    r5-12v1 [UK plain VURF wide]  Potassium                            4.8   mmol/L   (3.5 - 5.1)  →  read 101 mmol/L [98, 107]
    r5-13v0 [US plain VFUR wide]  POTASSIUM                            4.7   mmol/L   3.5 - 5.1  →  read 106 mmol/L [98, 107]

**4× not on the report | total-bilirubin | read from "total-bilirubin"**
    r5-10v3 [ES twocol]  total-bilirubin = 143 U/L
    r5-16v0 [US colon]  total-bilirubin = 12 mg/dL
    r5-16v3 [ES plain]  total-bilirubin = 1.2 mg/dL

**4× range wrong | DE paren | lower only**
    r5-12v2 [DE leaders VFUR single]  EGFR (CKD-EPI) .................... 107 mL/min/1.73m2 >60  →  read 107 mL/min/1.73m2 [135, 145]
    r5-16v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       38   L   mL/min/1.73m2   > 60  →  read 38 mL/min/1.73m2 [7, 25]
    r5-16v2 [DE plain VFUR wide]  HDL-Cholesterin                      66   mg/dl   >= 40  →  read 66 mg/dL [, 150] H

**4× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  C-REACTIVE PROTEIN, CARDIAC:         3.8   < OR = 3.0 mg/L  →  read 3.8 mg/L [0, 3] H
    r5-16v0 [US colon VFRU wide]  TRIGLYCERIDES:                       209   <150 mg/dL  →  read 209 mg/dL [0, 150] H
    r5-16v0 [US colon VFRU wide]  IRON:                                41   50-170 mcg/dL  →  read 41 mcg/dL [50, 170] L

**4× not on the report | platelet-count | read from "platelet-count"**
    r5-16v0 [US colon]  platelet-count = 41 Thousand/uL
    r5-16v3 [ES plain]  platelet-count = 15.6 Thousand/uL
    r5-16v4 [RO plain]  platelet-count = 324 Thousand/uL

**3× miss | ggt | "GGT"**
    r5-0v0 [US twocol VFRU wide]  GGT                                  25   8-61 U/L
    r5-4v2 [UK twocol VURF wide]  GGT                                  14   U/L   (8 - 61)
    r5-18v0 [RO twocol VURF wide]  GGT                                  42   U/L   8-61

**3× miss | tsh | "TSH"**
    r5-0v0 [US twocol VFRU wide]  TSH                                  0.22 L   0.40-4.00 mIU/L
    r5-14v0 [RO leaders VURF wide]  TSH ...............................   2,190   µUI/mL   [0,40 - 4,00]
    r5-14v1 [US plain VFUR single]  TSH 2.190 mIU/L 0.40-4.00

**3× unconverted | serum-iron | µmol/L**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4  →  read 19 umol/L [9, 30.4]
    r5-18v2 [UK plain VURF wide]  Iron                                 14.1   µmol/L   9.0 – 30.4  →  read 14.1 umol/L [9, 30.4]
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4  →  read 16.5 µmol/L [9, 30.4]

**3× range wrong | ES dash | lower only**
    r5-1v3 [ES unitspace VURF wide]  Filtrado glomerular estimado (CKD-EPI)   107   mL / min/1.73m2   >60  →  read 107 mL/min/1.73m2 [, 60]
    r5-9v3 [ES unitspace FVUR single]  COLESTEROL HDL 50 mg / dL >= 40  →  read 50 mg/dL [, 40] H
    r5-20v3 [ES wrap VFUR single]  COLESTEROL HDL ⏎         54 mg/dL >40  →  read 54 mg/dL [, 40] H

**3× miss | mchc | "MCHC"**
    r5-2v1 [US plain VFUR wide]  MCHC                                 32.6   g/dL   32.0-36.0
    r5-4v2 [UK twocol VURF wide]  MCHC                                 350   g/L   (320 - 360)
    r5-8v0 [UK twocol VFUR wide]  MCHC                                 342.0   g/L   320.0 – 360.0

**3× wrong | hematocrit | point plain | unit L/L**
    r5-2v2 [UK plain VFUR single]  Haematocrit 0.42 L/L 0.36-0.50  →  read 0.42 % [0.36, 0.5]
    r5-12v1 [UK plain VURF wide]  Haematocrit                          0.47   L/L   (0.36 - 0.50)  →  read 0.47 % [0.36, 0.5]
    r5-23v1 [UK plain VFUR tab]  Haematocrit	0.34	L	L/L	0.36-0.50  →  read 0.34 % [0.36, 0.5] L

**3× miss | free-t3 | "T3 liber"**
    r5-4v0 [RO twocol VURF wide]  T3 liber                             4,0   pg/ml   [2,3 - 4,2]
    r5-14v0 [RO leaders VURF wide]  T3 liber ..........................   1,6   pg/mL   [2,3 - 4,2]   ↓
    r5-22v4 [RO unitspace VFUR wide]  T3 liber                             4.6   H   pg / mL   2.3 - 4.2

**3× flag missed | plusminus VURF**
    r5-4v3 [DE plain VURF wide]  ALT (GPT)                            4,00   U/l   (7,00 - 56,00)   -  →  read 4 U/L [10, 40]
    r5-4v3 [DE plain VURF wide]  Leukozyten                           2,400   Tsd/µl   (4,000 - 11,000)   -  →  read 2.4 Thousand/uL [4, 11]
    r5-4v3 [DE plain VURF wide]  Hämatokrit                           23,800   %   (36,000 - 50,000)   -  →  read 23.8 % [36, 50]

**3× unconverted | hematocrit | L/l**
    r5-5v3 [DE plain VURF wide]  Hämatokrit                           0,50   L/l   0,36 - 0,50  →  read 0.5 L/l [0.36, 0.5]
    r5-9v2 [DE plain VFUR wide]  Hämatokrit                           0,46   L/l   0,36 - 0,50  →  read 0.46 L/l [0.36, 0.5]
    r5-17v2 [DE plain VFUR wide]  Hämatokrit                           0,315   L/l   [0,360 - 0,500]  →  read 0.315 L/l [0.36, 0.5] L

**3× unconverted | vitamin-b12 | pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 591 pmol/l [148, 664]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 777 pmol/L [148, 664] H
    r5-13v2 [DE leaders VURF wide]  Vitamin B12 .......................   399   pmol/l   [148 - 664]  →  read 399 pmol/L [148, 664]

**3× unconverted | testosterone-total | nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 17.2 nmol/l [9.2, 31.8]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 13.8 nmol/L [9.2, 31.8]
    r5-13v2 [DE leaders VURF wide]  Testosteron .......................   10,7   nmol/l   [9,2 - 31,8]  →  read 10.7 nmol/L [9.2, 31.8]

**3× miss | free-t3 | "T3 libre"**
    r5-5v4 [ES twocol VFUR wide]  T3 libre                             4,800   H   pg/mL   [2,300 - 4,200]
    r5-14v4 [ES unitspace VFUR wide]  T3 libre                             1,600   ↓   pg / mL   [2,300 - 4,200]
    r5-22v3 [ES twocol VURF single]  T3 libre 4,6 pg/mL 2,3 - 4,2 H

**3× flag invented | arrows VFUR**
    r5-6v0 [RO glue VFUR wide]  Acid folic                           18,1ng/mL   3,0 – 20,0  →  read 18.1 ng/mL [3, 20] H
    r5-10v4 [RO plain VFUR wide]  PROTEINA C REACTIVĂ ÎNALT SENSIBILĂ (HS-CRP)   2.400   mg/l   < 3.000  →  read 2.4 mg/L [3.5, 5] L
    r5-10v4 [RO plain VFUR wide]  COLESTEROL LDL                       60.00   mg/dL   <= 100.00  →  read 60 mg/dL [100, ] L

**3× range wrong | DE spaced | two-sided**
    r5-6v3 [DE twocol VFUR tab]  FOLSÄURE	18,100	ng/ml	3,000 - 20,000  →  read 18.1 ng/mL [3000, 20000]
    r5-18v3 [DE unitspace VFUR single]  ALT (GPT) 5 * U / l 7 - 56  →  read 5 U/L [17, 56]
    r5-18v3 [DE unitspace VFUR single]  GGT 42 U / l 8 - 61  →  read 42 U/L [18, 61]

**3× unconverted | calcium-total | mmol/l**
    r5-7v2 [DE plain VFUR wide]  Kalzium                              2,32   mmol/l   2,15-2,57  →  read 2.32 mmol/L [2.15, 2.57]
    r5-9v2 [DE plain VFUR wide]  Kalzium                              2,37   mmol/l   2,15 - 2,57  →  read 2.37 mmol/L [2.15, 2.57]
    r5-13v2 [DE leaders VURF wide]  Calcium ...........................   3,77   mmol/l   [2,15 - 2,57]   ↑  →  read 3.77 mmol/L [2.15, 2.57] H

**3× unconverted | magnesium-serum | mmol/l**
    r5-7v2 [DE plain VFUR wide]  Magnesium                            0,74   mmol/l   0,70-0,99  →  read 0.74 mmol/L [0.7, 0.99]
    r5-12v2 [DE leaders VFUR single]  MAGNESIUM ......................... 0,86 mmol/l (0,70 - 0,99)  →  read 0.86 mmol/L [0.7, 0.99]
    r5-13v2 [DE leaders VURF wide]  Magnesium .........................   0,78   mmol/l   [0,70 - 0,99]  →  read 0.78 mmol/L [0.7, 0.99]

…and 265 smaller groups.
