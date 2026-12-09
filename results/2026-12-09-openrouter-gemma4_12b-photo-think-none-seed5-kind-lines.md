# Lab-report reader stress test

244 generated reports, 1792 rows with a known answer, seed 5, only kind=lines. Read in 1973.2 s (8086.7 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 1478 | 82.5% | 80.65–84.17% |
| unit | 2 | 0.1% | 0.03–0.41% |
| unconverted | 16 | 0.9% | 0.55–1.45% |
| wrong | 215 | 12.0% | 10.57–13.58% |
| miss | 81 | 4.5% | 3.65–5.58% |

- **Critical values:** 17 of 31 caught (54.8%, interval 37.77–70.84%); 0 lost because the row was not read, 14 because it was misread. False critical alarms: 5.
- **Rows that are not on the report:** 16 (of 1727 rows read).
- **Lab's flag:** ok 1436, invented 51, missed 9.
- **Reference range:** ok 1482, wrong 9, missed 5.
- **Collection date:** ok 88, wrong 9.
- **Crashes:** 147.
- **Wrong values printed in a unit that needs converting:** 190 of 215 (88.4%).
- **Format invariance** (5 printings of each set of results): of 438 markers, read right in every printing 207 (47.3%), right in some printings but not others 229 (52.3%), never right 2. Critical results caught in every printing: 2 of 8; caught in some printings only: 5.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 312 | 46.8% | 0.0% | 1.0% | 48.4% | 3.8% |
| DE | 380 | 77.6% | 0.3% | 3.4% | 13.9% | 4.7% |
| RO | 338 | 91.7% | 0.0% | 0.0% | 0.6% | 7.7% |
| ES | 370 | 94.6% | 0.3% | 0.0% | 0.8% | 4.3% |
| US | 392 | 96.2% | 0.0% | 0.0% | 1.5% | 2.3% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 1792 | 82.5% | 0.1% | 0.9% | 12.0% | 4.5% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| leaders | 88 | 58.0% | 0.0% | 0.0% | 34.1% | 8.0% |
| plain | 1131 | 81.4% | 0.2% | 1.1% | 13.9% | 3.4% |
| twocol | 191 | 82.2% | 0.0% | 0.0% | 8.4% | 9.4% |
| glue | 117 | 88.0% | 0.0% | 2.6% | 3.4% | 6.0% |
| unitspace | 176 | 90.9% | 0.0% | 0.0% | 4.5% | 4.5% |
| wrap | 55 | 94.5% | 0.0% | 0.0% | 0.0% | 5.5% |
| colon | 34 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 438 | 46.8% | 0.0% | 3.7% | 45.7% | 3.9% |
| conventional | 1354 | 94.0% | 0.1% | 0.0% | 1.1% | 4.7% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 818 | 76.8% | 0.0% | 0.4% | 19.3% | 3.5% |
| comma | 974 | 87.3% | 0.2% | 1.3% | 5.9% | 5.3% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 180 | 70.6% | 0.0% | 0.0% | 23.3% | 6.1% |
| wide | 1133 | 83.1% | 0.2% | 1.4% | 10.4% | 4.9% |
| single | 479 | 85.6% | 0.0% | 0.0% | 11.5% | 2.9% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 476 | 75.8% | 0.0% | 1.1% | 18.7% | 4.4% |
| VFUR | 1030 | 81.3% | 0.2% | 1.1% | 12.1% | 5.3% |
| FVUR | 79 | 97.5% | 0.0% | 0.0% | 0.0% | 2.5% |
| VFRU | 207 | 98.1% | 0.0% | 0.0% | 0.5% | 1.4% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| mchc | 48 | 60.4% | 0.0% | 0.0% | 6.3% | 33.3% |
| free-t3 | 44 | 63.6% | 0.0% | 2.3% | 22.7% | 11.4% |
| ldl-cholesterol | 41 | 70.7% | 0.0% | 2.4% | 24.4% | 2.4% |
| creatinine-serum | 31 | 71.0% | 0.0% | 0.0% | 29.0% | 0.0% |
| uric-acid | 36 | 72.2% | 0.0% | 2.8% | 22.2% | 2.8% |
| free-t4 | 36 | 72.2% | 0.0% | 2.8% | 25.0% | 0.0% |
| calcium-total | 33 | 72.7% | 0.0% | 6.1% | 21.2% | 0.0% |
| hematocrit | 56 | 73.2% | 0.0% | 1.8% | 25.0% | 0.0% |
| alp | 53 | 73.6% | 0.0% | 0.0% | 3.8% | 22.6% |
| hba1c | 46 | 73.9% | 0.0% | 0.0% | 19.6% | 6.5% |
| glucose-fasting | 43 | 74.4% | 0.0% | 0.0% | 20.9% | 4.7% |
| phosphorus-serum | 38 | 76.3% | 0.0% | 0.0% | 23.7% | 0.0% |
| hdl-cholesterol | 48 | 77.1% | 0.0% | 4.2% | 16.7% | 2.1% |
| vitamin-b12 | 53 | 77.4% | 0.0% | 1.9% | 20.8% | 0.0% |
| folate-serum | 49 | 77.6% | 0.0% | 0.0% | 22.4% | 0.0% |
| testosterone-total | 50 | 78.0% | 0.0% | 2.0% | 20.0% | 0.0% |
| total-bilirubin | 56 | 78.6% | 0.0% | 0.0% | 19.6% | 1.8% |
| serum-iron | 19 | 78.9% | 0.0% | 0.0% | 15.8% | 5.3% |
| triglycerides | 43 | 79.1% | 0.0% | 4.7% | 16.3% | 0.0% |
| total-cholesterol | 34 | 79.4% | 0.0% | 0.0% | 20.6% | 0.0% |
| vitamin-d-25-oh | 46 | 80.4% | 0.0% | 2.2% | 17.4% | 0.0% |
| magnesium-serum | 41 | 80.5% | 0.0% | 0.0% | 19.5% | 0.0% |
| mch | 42 | 81.0% | 0.0% | 0.0% | 0.0% | 19.0% |
| rbc | 51 | 82.4% | 3.9% | 0.0% | 2.0% | 11.8% |
| hemoglobin | 58 | 82.8% | 0.0% | 1.7% | 15.5% | 0.0% |
| total-protein | 38 | 84.2% | 0.0% | 2.6% | 10.5% | 2.6% |
| hs-crp | 41 | 85.4% | 0.0% | 0.0% | 0.0% | 14.6% |
| mcv | 48 | 85.4% | 0.0% | 0.0% | 2.1% | 12.5% |
| platelet-count | 47 | 87.2% | 0.0% | 0.0% | 8.5% | 4.3% |
| sodium-serum | 46 | 89.1% | 0.0% | 0.0% | 8.7% | 2.2% |
| ggt | 48 | 89.6% | 0.0% | 0.0% | 0.0% | 10.4% |
| alt | 62 | 90.3% | 0.0% | 0.0% | 9.7% | 0.0% |
| wbc | 46 | 95.7% | 0.0% | 0.0% | 0.0% | 4.3% |
| transferrin-saturation | 24 | 95.8% | 0.0% | 0.0% | 0.0% | 4.2% |
| albumin-serum | 31 | 96.8% | 0.0% | 0.0% | 3.2% | 0.0% |
| tsh | 39 | 97.4% | 0.0% | 0.0% | 2.6% | 0.0% |
| blood-urea-nitrogen | 42 | 97.6% | 0.0% | 0.0% | 2.4% | 0.0% |
| ferritin | 24 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| egfr | 43 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| potassium-serum | 38 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| chloride-serum | 34 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ast | 46 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## What went wrong, most common first

**147× crash | ENOENT: no such file or directory, open '/Users/jc/Projects/LifeFrom-open/lab-re**
    r5-24v0
    r5-24v1
    r5-24v2

**22× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v2 [DE plain VFUR wide]  Kreatinin                            1,680   mg/dl   0,600 – 1,300  →  read 1.68 mg/dL [0.6, 1.3] H
    r5-1v2 [DE plain VFUR wide]  Kalium                               2,80   mmol/l   3,50 – 5,10  →  read 2.8 mmol/L [3.5, 5.1] L

**14× flag invented | none VURF**
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]  →  read 23 U/L [44, 147] L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]  →  read 0.22 mIU/L [0.4, 4] L
    r5-9v4 [RO plain VURF wide]  Sodiu seric                          133   mmol/l   135 – 145  →  read 133 mmol/L [135, 145] L

**10× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [70, 99] L
    r5-16v0 [US colon VFRU wide]  HEMOGLOBIN A1C:                      7.3   4.0-5.6 %  →  read 7.3 % [4, 5.6] H
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [60, ] L

**7× wrong | glucose-fasting | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 3.9 mg/dL [3.82, 5.55]
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5  →  read 6.3 mg/dL [7.2, 11.1] L
    r5-12v1 [UK plain VURF wide]  Fasting glucose                      5.2   mmol/L   (3.9 - 5.5)  →  read 103.6 mg/dL [72.2, 111]

**7× wrong | phosphorus-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 1.16 mg/dL [0.81, 1.45]
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45  →  read 0.97 mg/dL [0.81, 1.45]
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)  →  read 1.71 mg/dL [0.81, 1.45]

**7× wrong | vitamin-b12 | point plain | unit pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 556 pg/mL [148, 664]
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664  →  read 501 pg/mL [148, 664]
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 94 pg/mL [148, 664] L

**7× wrong | folate-serum | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 34.7 ng/mL [6.8, 45.3]
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3  →  read 8.2 ng/mL [6.8, 45.3]
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 47.4 ng/mL [6.8, 45.3] H

**7× wrong | total-bilirubin | point plain | unit µmol/L**
    r5-11v2 [UK plain VURF single]  TOTAL BILIRUBIN 7 µmol/L 3 – 21  →  read 0.54 mg/dL [0.3, 1.2]
    r5-14v2 [UK plain VURF wide]  TOTAL BILIRUBIN                      7   µmol/L   3-21  →  read 0.14 mg/dL [0.3, 2.1]
    r5-15v1 [UK plain VFUR wide]  Total bilirubin                      12   µmol/L   [3 - 21]  →  read 0.6 mg/dL [0.15, 1.2]

**6× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 5.85 % [4, 7.5]
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 6.5 %
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 6.5 % [5.6, 10]

**6× wrong | magnesium-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99  →  read 0.78 mg/dL [0.7, 0.99]
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99  →  read 0.74 mg/dL [0.7, 0.99]
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 0.86 mg/dL [0.7, 0.99]

**6× wrong | vitamin-d-25-oh | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 60 ng/mL [75, ] L
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250  →  read 95 ng/mL [75, 250]
    r5-11v2 [UK plain VURF single]  25-OH VITAMIN D 55 nmol/L 75 – 250  →  read 55 ng/mL [75, 250] L

**6× wrong | testosterone-total | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 31.2 ng/dL [9.2, 31.8]
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8  →  read 22.1 ng/dL [9.2, 31.8]
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8  →  read 15 ng/dL [9.2, 31.8]

**6× wrong | ldl-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  LDL cholesterol 2.5 mmol/L <= 2.6  →  read 120.5 mg/dL [, 130.2]
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6  →  read 1.6 mg/dL [, 2.6]
    r5-11v2 [UK plain VURF single]  LDL CHOLESTEROL 2.3 mmol/L <= 2.6  →  read 78.1 mg/dL [, 88.2]

**6× wrong | hdl-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  HDL cholesterol 1.09 mmol/L > 1.03  →  read 50.1 mg/dL [38.7, ]
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 1.27 mg/dL [1.03, ]
    r5-11v2 [UK plain VURF single]  HDL CHOLESTEROL 1.29 mmol/L > 1.03  →  read 49.2 mg/dL [40.5, ] H

**6× miss | mchc | "CHEM"**
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00
    r5-6v0 [RO glue VFUR wide]  CHEM                                 35,9g/dL   32,0 – 36,0

**6× critical not caught (misread) | alt**
    r5-11v1 [US plain VFUR single]  ALT 662 HH U/L 7 - 56  →  read 66 U/L [7, 56] H
    r5-12v0 [US plain VFRU wide]  ALT (SGPT)                           665 High   7 - 56 U/L  →  read 66 U/L [7, 56] H
    r5-12v1 [UK plain VURF wide]  Alanine aminotransferase             665   U/L   (7 - 56)  →  read 6.6 U/L [7, 56]

**6× wrong | free-t3 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)  →  read 5.7 pg/mL [3.5, 6.5]
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 2.5 pg/mL [3.5, 6.5] L
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H  →  read 9.4 pg/mL [3.5, 6.5] H

**5× wrong | creatinine-serum | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 1.13 mg/dL [0.53, 1.15]
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 1.3 mg/dL [0.7, 1.3]
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115  →  read 1.3 mg/dL [0.53, 1.15] H

**5× wrong | uric-acid | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Uric acid 190 µmol/L 149 - 416  →  read 1.85 mg/dL [1.49, 4.16]
    r5-10v1 [UK plain VFUR wide]  Urate                                83   L   µmol/L   149 – 416  →  read 149 mg/dL [135, 145] H
    r5-13v1 [UK plain VFUR wide]  Urate                                291   µmol/L   149 – 416  →  read 2.91 mg/dL [1.49, 4.16]

**5× wrong | calcium-total | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57  →  read 2.3 mg/dL [2.15, 2.57]
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57  →  read 2.35 mg/dL [2.15, 2.57]
    r5-13v1 [UK plain VFUR wide]  Calcium                              3.77   mmol/L   2.15 – 2.57  →  read 3.77 mg/dL [2.15, 2.57] H

**5× wrong | total-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  Total cholesterol 4.8 mmol/L < 5.2  →  read 192.1 mg/dL [, 205.3]
    r5-11v2 [UK plain VURF single]  TOTAL CHOLESTEROL 6.9 mmol/L <5.2  →  read 156.3 mg/dL [, 130.4] H
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2  →  read 113 mg/dL [, 111]

**5× wrong | hematocrit | point plain | unit L/L**
    r5-2v2 [UK plain VFUR single]  Haematocrit 0.42 L/L 0.36-0.50  →  read 37 % [36, 50]
    r5-12v1 [UK plain VURF wide]  Haematocrit                          0.47   L/L   (0.36 - 0.50)  →  read 0.47 % [0.36, 0.5]
    r5-17v1 [UK plain VURF wide]  HAEMATOCRIT                          0.32   L/L   (0.36 - 0.50)   *  →  read 0.32 % [0.36, 0.5] L

**5× miss | mchc | "MCHC"**
    r5-2v2 [UK plain VFUR single]  MCHC 326 g/L 320-360
    r5-8v1 [US plain VFUR wide]  MCHC                                 34.2   g/dL   32.0 - 36.0
    r5-8v2 [DE twocol VFUR wide]  MCHC                                 34,2   g/dl   32,0-36,0

**5× date wrong | UK lines**
    r5-2v2  want 2026-08-03 read 2026-03-08
    r5-6v2  want 2026-08-01 read 2026-01-08
    r5-8v0  want 2026-05-11 read 2026-11-05

**5× miss | mchc | "CHCM"**
    r5-4v4 [ES unitspace VURF wide]  CHCM                                 35,00   g / dL   (32,00 - 36,00)
    r5-5v4 [ES twocol VFUR wide]  CHCM                                 18,300   L   g/dL   [32,000 - 36,000]
    r5-8v3 [ES plain VFUR single]  CHCM 34,2 g/dL 32,0-36,0

**5× wrong | triglycerides | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69  →  read 1.91 mg/dL [, 1.69] H
    r5-11v2 [UK plain VURF single]  TRIGLYCERIDES 0.86 mmol/L <1.69  →  read 41.1 mg/dL [, 65.2]
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69  →  read 41 mg/dL [, 1.69]

**5× flag missed | plusminus VFUR**
    r5-10v2 [DE plain VFUR wide]  Glucose                              67   -   mg/dl   [70 - 99]  →  read 67 mg/dL [70, 99]
    r5-10v2 [DE plain VFUR wide]  Albumin                              2,5   -   g/dl   [3,5 - 5,0]  →  read 2.5 g/dL [3.5, 5]
    r5-10v2 [DE plain VFUR wide]  Erythrozyten                         3,65   -   Mio/µl   [4,20 - 5,90]  →  read 3.65 Million/uL [4.2, 5.9]

**5× wrong | free-t4 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)  →  read 15.8 ng/dL [10.3, 23.2]
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2  →  read 18.4 ng/dL [10.3, 23.2]
    r5-18v2 [UK plain VURF wide]  Free T4                              13.6   pmol/L   10.3 – 23.2  →  read 13.6 ng/dL [10.3, 23.2]

**4× wrong | hemoglobin | point plain | unit g/L**
    r5-2v2 [UK plain VFUR single]  Haemoglobin 152 g/L 120-175  →  read 12.2 g/dL [12, 17.5]
    r5-10v1 [UK plain VFUR wide]  Haemoglobin                          140   g/L   120 – 175  →  read 10 g/dL [12, 17.5]
    r5-12v1 [UK plain VURF wide]  Haemoglobin                          186   g/L   (120 - 175)  →  read 11.8 g/dL [12, 17.5]

**4× miss | alp | "Fosfatasa alcalina"**
    r5-3v3 [ES plain VURF single]  Fosfatasa alcalina 68 U/L 44 - 147
    r5-5v4 [ES twocol VFUR wide]  Fosfatasa alcalina                   97,00   U/L   [44,00 - 147,00]
    r5-14v4 [ES unitspace VFUR wide]  Fosfatasa alcalina                   89,00   U / L   [44,00 - 147,00]

**4× not on the report | hemoglobin | read from "hemoglobin"**
    r5-8v1 [US plain]  hemoglobin = 4.21 g/dL
    r5-23v0 [US plain]  hemoglobin = 13 g/dL
    r5-23v1 [UK plain]  hemoglobin = 12.1 g/dL

**3× false critical | glucose-fasting**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 3.9 mg/dL [3.82, 5.55]
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5  →  read 6.3 mg/dL [7.2, 11.1] L
    r5-14v2 [UK plain VURF wide]  FASTING GLUCOSE                      3.7   mmol/L   3.9-5.5   LOW  →  read 3.9 mg/dL [3.9, 5.5] L

**3× wrong | serum-iron | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4  →  read 1.9 mg/dL [0.9, 3.04]
    r5-18v2 [UK plain VURF wide]  Iron                                 14.1   µmol/L   9.0 – 30.4  →  read 1.41 mg/dL [0.9, 3.04]
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4  →  read 165 mcg/dL [90, 304]

**3× date wrong | ES lines**
    r5-2v0  want 2026-08-03 read 2026-03-08
    r5-6v4  want 2026-08-01 read 2026-01-08
    r5-16v3  want 2026-11-11 read 2026-11-01

**3× wrong | hematocrit | comma plain | unit L/l**
    r5-5v3 [DE plain VURF wide]  Hämatokrit                           0,50   L/l   0,36 - 0,50  →  read 0.5 % [0.36, 0.5]
    r5-7v2 [DE plain VFUR wide]  Hämatokrit                           0,49   L/l   0,36-0,50  →  read 39 % [36, 50]
    r5-17v2 [DE plain VFUR wide]  Hämatokrit                           0,315   L/l   [0,360 - 0,500]  →  read 0.315 % [0.36, 0.5] L

**3× miss | mch | "MCH"**
    r5-6v3 [DE twocol VFUR tab]  MCH	27,200	pg	27,000 - 33,000
    r5-8v0 [UK twocol VFUR wide]  MCH                                  32.30   pg   27.00 – 33.00
    r5-8v1 [US plain VFUR wide]  MCH                                  32.3   pg   27.0 - 33.0

**3× miss | mch | "Hemoglobină eritrocitară medie (HEM)"**
    r5-7v4 [RO plain VFUR wide]  Hemoglobină eritrocitară medie (HEM)   35,9   ↑   pg   27,0 – 33,0
    r5-9v4 [RO plain VURF wide]  Hemoglobină eritrocitară medie (HEM)   44,9   pg   27,0 – 33,0
    r5-17v4 [RO wrap VFUR wide]  Hemoglobină eritrocitară medie (HEM) ⏎         31.5   pg   27.0-33.0

**3× wrong | sodium-serum | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  Sodium                               149   H   mmol/L   135 – 145  →  read 140 mmol/L [135, 145]
    r5-12v1 [UK plain VURF wide]  Sodium                               76   mmol/L   (135 - 145)  →  read 138 mmol/L [135, 145]
    r5-23v0 [US plain VFUR wide]  SODIUM                               197   H   mmol/L   135 - 145  →  read 137 mmol/L [135, 145] H

**3× range wrong | ES bracket | lower only**
    r5-10v3 [ES twocol FVUR single]  Filtrado glomerular estimado (CKD-EPI) 81,0 mL/min/1.73m2 >60,0  →  read 81 mL/min/1.73m2 [, 60]
    r5-13v3 [ES plain VURF wide]  Filtrado glomerular estimado (CKD-EPI)   101   mL/min/1.73m2   >60  →  read 101 mL/min/1.73m2 [, 60] H
    r5-16v3 [ES plain FVUR single]  Filtrado glomerular estimado (CKD-EPI) * 38,00 mL/min/1.73m2 > 60,00  →  read 38 mL/min/1.73m2 [, 60] L

**3× wrong | alt | point plain | unit U/L**
    r5-11v1 [US plain VFUR single]  ALT 662 HH U/L 7 - 56  →  read 66 U/L [7, 56] H
    r5-12v0 [US plain VFRU wide]  ALT (SGPT)                           665 High   7 - 56 U/L  →  read 66 U/L [7, 56] H
    r5-12v1 [UK plain VURF wide]  Alanine aminotransferase             665   U/L   (7 - 56)  →  read 6.6 U/L [7, 56]

**3× critical not caught (misread) | sodium-serum**
    r5-12v1 [UK plain VURF wide]  Sodium                               76   mmol/L   (135 - 145)  →  read 138 mmol/L [135, 145]
    r5-12v2 [DE leaders VFUR single]  NATRIUM ........................... 76 - mmol/l (135 - 145)  →  read 140 mmol/L [135, 145]
    r5-23v0 [US plain VFUR wide]  SODIUM                               197   H   mmol/L   135 - 145  →  read 137 mmol/L [135, 145] H

**3× wrong | total-protein | point plain | unit g/L**
    r5-12v1 [UK plain VURF wide]  Total protein                        79   g/L   (60 - 83)  →  read 7 g/dL [6, 8.3]
    r5-22v1 [UK plain VURF tab]  Total protein	71	g/L	60 - 83  →  read 6.8 g/dL [6, 8.3]
    r5-23v1 [UK plain VFUR tab]  Total protein	71	g/L	60-83  →  read 6.8 g/dL [6, 8.3]

**3× miss | ggt | "GGT"**
    r5-12v1 [UK plain VURF wide]  GGT                                  59   U/L   (8 - 61)
    r5-12v2 [DE leaders VFUR single]  GGT ............................... 59 U/l (8 - 61)
    r5-22v0 [US plain VFUR single]  GGT 68 U/L 8 - 61

**3× critical not caught (misread) | platelet-count**
    r5-12v1 [UK plain VURF wide]  Platelet count                       1149   x10^9/L   (150 - 400)  →  read 114.9 Thousand/uL [150, 400]
    r5-12v2 [DE leaders VFUR single]  THROMBOZYTEN ...................... 1149 + /nl (150 - 400)  →  read 114.9 Thousand/uL [150, 400] L
    r5-12v3 [ES plain VFUR tab]  Plaquetas	1149	H	10^3/µL	[150 - 400]  →  read 114.9 Thousand/uL [150, 400] H

**3× not on the report | alp | read from "alp"**
    r5-12v1 [UK plain]  alp = 59 U/L
    r5-12v2 [DE leaders]  alp = 59 U/L
    r5-12v4 [RO plain]  alp = 59 U/L

**3× flag missed | HL VFUR**
    r5-16v4 [RO plain VFUR single]  Rata de filtrare glomerulară estimată 38,00 L mL/min/1.73m2 >60,00  →  read 38 mL/min/1.73m2 [, 60]
    r5-16v4 [RO plain VFUR single]  Fier seric 41,00 L µg/dL 50,00 – 170,00  →  read 41 mcg/dL [50, 170]
    r5-16v4 [RO plain VFUR single]  Testosteron total 186,00 L ng/dl 264,00 – 916,00  →  read 186 ng/dL [264, 916]

**2× miss | hs-crp | "PCR ultrasensible"**
    r5-1v3 [ES unitspace VURF wide]  PCR ultrasensible                    2,7   mg / L   < 3,0
    r5-14v4 [ES unitspace VFUR wide]  PCR ultrasensible                    2,400   mg / L   < 3,000

**2× flag invented | star VFUR**
    r5-1v4 [RO plain VFUR wide]  ERITROCITE                           5,3500   *10^6/uL   4,2000-5,9000  →  read 5.35 Million/uL [4.2, 5.9] H
    r5-22v2 [DE glue VFUR wide]  Magnesium                            1,9mg/dl   [1,7 - 2,4]  →  read 1.9 mg/dL [1.7, 2.4] L

**2× not on the report | hematocrit | read from "hematocrit"**
    r5-1v4 [RO plain]  hematocrit = 84.6 %
    r5-10v3 [ES twocol]  hematocrit = 29.1 %

**2× miss | rbc | "RED BLOOD CELL COUNT"**
    r5-2v1 [US plain VFUR wide]  RED BLOOD CELL COUNT                 5.25   x10E6/uL   4.20-5.90
    r5-8v1 [US plain VFUR wide]  RED BLOOD CELL COUNT                 4.21   M/uL   4.20 - 5.90

**2× miss | rbc | "Erythrozyten"**
    r5-2v3 [DE plain VFUR wide]  Erythrozyten                         5,25   T/l   (4,20 - 5,90)
    r5-8v2 [DE twocol VFUR wide]  Erythrozyten                         4,21   T/l   4,20-5,90

**2× miss | alp | "Fosfatază alcalină"**
    r5-4v0 [RO twocol VURF wide]  Fosfatază alcalină                   136   U/l   [44 - 147]
    r5-17v4 [RO wrap VFUR wide]  Fosfatază alcalină ⏎         87   U/L   44-147

**2× wrong | hematocrit | point twocol | unit L/L**
    r5-4v2 [UK twocol VURF wide]  Haematocrit                          0.24   L/L   (0.36 - 0.50)   LOW  →  read 0.24 % [0.36, 0.5] L
    r5-8v0 [UK twocol VFUR wide]  HAEMATOCRIT                          0.319   LOW   L/L   0.360 – 0.500  →  read 0.319 % [0.36, 0.5] L

**2× wrong | hemoglobin | comma plain | unit g/l**
    r5-5v3 [DE plain VURF wide]  Hämoglobin                           216   g/l   120 - 175   ↑  →  read 12 g/dL [12, 17.5] H
    r5-7v2 [DE plain VFUR wide]  Hämoglobin                           166   g/l   120-175  →  read 13.3 g/dL [12, 17.5]

**2× miss | mcv | "Volum eritrocitar mediu (VEM)"**
    r5-6v0 [RO glue VFUR wide]  Volum eritrocitar mediu (VEM)        83,4fL   80,0 – 100,0
    r5-17v4 [RO wrap VFUR wide]  Volum eritrocitar mediu (VEM) ⏎         67.4   L   fL   80.0-100.0

**2× flag invented | star VURF**
    r5-6v2 [UK unitspace VURF single]  MCHC 359 g / L 320 - 360  →  read 35.9 g/dL [32, 36] L
    r5-13v3 [ES plain VURF wide]  Filtrado glomerular estimado (CKD-EPI)   101   mL/min/1.73m2   >60  →  read 101 mL/min/1.73m2 [, 60] H

**2× range wrong | DE tight | two-sided**
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 72.2 mg/dL [63, 110.5]
    r5-7v2 [DE plain VFUR wide]  Magnesium                            0,74   mmol/l   0,70-0,99  →  read 1.8 mg/dL [0.7, 1]

**2× miss | glucose-fasting | "Glucose"**
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5

**2× miss | hba1c | "HbA1c"**
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38
    r5-22v1 [UK plain VURF tab]  HbA1c	37	mmol/mol	20 - 38

**2× not on the report | total-cholesterol | read from "total-cholesterol"**
    r5-10v0 [US plain]  total-cholesterol = 60 mg/dL
    r5-10v4 [RO plain]  total-cholesterol = 60 mg/dL

**2× wrong | glucose-fasting | comma leaders | unit mmol/l**
    r5-12v2 [DE leaders VFUR single]  GLUCOSE ........................... 5,2 mmol/l (3,9 - 5,5)  →  read 117 mg/dL [70.2, 120.5]
    r5-13v2 [DE leaders VURF wide]  Glukose ...........................   1,7   mmol/l   [3,9 - 5,5]   ↓  →  read 3.6 mg/dL [7.2, 11] L

**2× wrong | hba1c | comma leaders | unit mmol/mol**
    r5-12v2 [DE leaders VFUR single]  HBA1C ............................. 34 mmol/mol (20 - 38)  →  read 6.5 % [5.8, 7.5]
    r5-13v2 [DE leaders VURF wide]  HbA1c .............................   16   mmol/mol   [20 - 38]   ↓  →  read 6.5 % [3.9, 5.5] H

**2× wrong | creatinine-serum | comma leaders | unit µmol/l**
    r5-12v2 [DE leaders VFUR single]  KREATININ ......................... 38 - µmol/l (53 - 115)  →  read 1.1 mg/dL [0.7, 1.3]
    r5-13v2 [DE leaders VURF wide]  Kreatinin .........................   217   µmol/l   [53 - 115]   ↑  →  read 1.1 mg/dL [0.53, 1.15] H

**2× wrong | magnesium-serum | comma leaders | unit mmol/l**
    r5-12v2 [DE leaders VFUR single]  MAGNESIUM ......................... 0,86 mmol/l (0,70 - 0,99)  →  read 0.86 mg/dL [0.7, 0.99]
    r5-13v2 [DE leaders VURF wide]  Magnesium .........................   0,78   mmol/l   [0,70 - 0,99]  →  read 0.78 mg/dL [0.7, 0.99]

**2× wrong | phosphorus-serum | comma leaders | unit mmol/l**
    r5-12v2 [DE leaders VFUR single]  PHOSPHAT .......................... 1,71 + mmol/l (0,81 - 1,45)  →  read 1.71 mg/dL [0.81, 1.45] H
    r5-13v2 [DE leaders VURF wide]  Phosphat ..........................   1,55   mmol/l   [0,81 - 1,45]   ↑  →  read 1.55 mg/dL [0.81, 1.45] H

**2× wrong | free-t4 | comma leaders | unit pmol/l**
    r5-12v2 [DE leaders VFUR single]  FT4 ............................... 15,8 pmol/l (10,3 - 23,2)  →  read 15.8 ng/dL [10.3, 23.2]
    r5-13v2 [DE leaders VURF wide]  Freies T4 .........................   18,4   pmol/l   [10,3 - 23,2]  →  read 18.4 ng/dL [10.3, 23.2]

**2× miss | hs-crp | "Proteína C reactiva ultrasensible"**
    r5-12v3 [ES plain VFUR tab]  Proteína C reactiva ultrasensible	1,7	mg/L	< 3,0
    r5-13v3 [ES plain VURF wide]  Proteína C reactiva ultrasensible    2,3   mg/L   <3,0

**2× wrong | alt | comma plain | unit U/L**
    r5-12v3 [ES plain VFUR tab]  GPT (ALT)	665	H	U/L	[7 - 56]  →  read 66.5 U/L [7, 56] H
    r5-12v4 [RO plain VFUR single]  TGP (ALT) 665 U/L [7 - 56]  →  read 66 U/L [7, 56]

**2× miss | alp | "Fosfataza alcalina"**
    r5-14v0 [RO leaders VURF wide]  Fosfataza alcalina ................   89   U/L   [44 - 147]
    r5-22v4 [RO unitspace VFUR wide]  Fosfataza alcalina                   54   U / L   44 - 147

**2× not on the report | chloride-serum | read from "chloride-serum"**
    r5-16v3 [ES plain]  chloride-serum = 100 mmol/L
    r5-23v1 [UK plain]  chloride-serum = 100 mmol/L

**2× not on the report | ast | read from "ast"**
    r5-22v0 [US plain]  ast = 54 U/L
    r5-22v2 [DE glue]  ast = 54 U/L

**2× critical not caught (misread) | creatinine-serum**
    r5-23v0 [US plain VFUR wide]  Creatinine                           4.49   H   mg/dL   0.60 - 1.30  →  read 1.3 mg/dL [0.6, 1.3] H
    r5-23v1 [UK plain VFUR tab]  Creatinine	397	H	µmol/L	53-115  →  read 1.3 mg/dL [0.6, 1.1] H

**2× range missed | US spaced | lower only**
    r5-23v0 [US plain VFUR wide]  eGFR                                 86   mL/min/1.73m2   > OR = 60  →  read 86 mL/min/1.73m2
    r5-23v0 [US plain VFUR wide]  HDL Cholesterol                      49   mg/dL   > OR = 40  →  read 49 mg/dL

**1× wrong | total-bilirubin | comma twocol | unit µmol/l**
    r5-0v2 [DE twocol VURF tab]  Bilirubin gesamt	7	µmol/l	[3 - 21]  →  read 0.35 mg/dL [0.15, 1.05]

**1× miss | serum-iron | "Eisen"**
    r5-0v2 [DE twocol VURF tab]  Eisen	24,0	µmol/l	[9,0 - 30,4]

**1× miss | transferrin-saturation | "Transferrinsättigung"**
    r5-0v2 [DE twocol VURF tab]  Transferrinsättigung	48	%	[20 - 50]

**1× wrong | free-t3 | comma twocol | unit pmol/l**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]  →  read 4.6 pg/mL [3.5, 6.5]

**1× miss | hs-crp | "CRP hochsensitiv"**
    r5-1v2 [DE plain VFUR wide]  CRP hochsensitiv                     2,70   mg/l   bis 3,00

**1× miss | mcv | "VEM"**
    r5-1v4 [RO plain VFUR wide]  VEM                                  84,600   fl   80,000-100,000

…and 124 smaller groups.
