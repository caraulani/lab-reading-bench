# Lab-report reader stress test

244 generated reports, 1792 rows with a known answer, seed 5, only kind=lines. Read in 251.7 s (1031.5 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 1576 | 87.9% | 86.36–89.37% |
| unit | 0 | 0.0% | 0.00–0.21% |
| unconverted | 6 | 0.3% | 0.15–0.73% |
| wrong | 198 | 11.0% | 9.68–12.58% |
| miss | 12 | 0.7% | 0.38–1.17% |

- **Critical values:** 25 of 31 caught (80.6%, interval 63.72–90.81%); 0 lost because the row was not read, 6 because it was misread. False critical alarms: 0.
- **Rows that are not on the report:** 5 (of 1785 rows read).
- **Lab's flag:** ok 1474, invented 93, missed 15.
- **Reference range:** ok 1532, wrong 43, missed 7.
- **Collection date:** ok 90, wrong 7.
- **Crashes:** 147.
- **Wrong values printed in a unit that needs converting:** 168 of 198 (84.8%).
- **Format invariance** (5 printings of each set of results): of 438 markers, read right in every printing 261 (59.6%), right in some printings but not others 177 (40.4%), never right 0. Critical results caught in every printing: 3 of 8; caught in some printings only: 5.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 312 | 56.7% | 0.0% | 1.9% | 41.0% | 0.3% |
| DE | 380 | 87.1% | 0.0% | 0.0% | 11.8% | 1.1% |
| RO | 338 | 96.7% | 0.0% | 0.0% | 2.1% | 1.2% |
| ES | 370 | 96.8% | 0.0% | 0.0% | 2.4% | 0.8% |
| US | 392 | 97.7% | 0.0% | 0.0% | 2.3% | 0.0% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 1792 | 87.9% | 0.0% | 0.3% | 11.0% | 0.7% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| leaders | 88 | 72.7% | 0.0% | 0.0% | 23.9% | 3.4% |
| plain | 1131 | 86.0% | 0.0% | 0.4% | 13.1% | 0.4% |
| twocol | 191 | 91.6% | 0.0% | 0.0% | 7.3% | 1.0% |
| glue | 117 | 94.0% | 0.0% | 0.9% | 4.3% | 0.9% |
| wrap | 55 | 94.5% | 0.0% | 0.0% | 5.5% | 0.0% |
| unitspace | 176 | 95.5% | 0.0% | 0.0% | 4.0% | 0.6% |
| colon | 34 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 438 | 58.2% | 0.0% | 1.4% | 39.5% | 0.9% |
| conventional | 1354 | 97.6% | 0.0% | 0.0% | 1.8% | 0.6% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 818 | 82.3% | 0.0% | 0.7% | 16.7% | 0.2% |
| comma | 974 | 92.7% | 0.0% | 0.0% | 6.3% | 1.0% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 180 | 77.2% | 0.0% | 0.0% | 22.8% | 0.0% |
| single | 479 | 88.3% | 0.0% | 0.0% | 10.9% | 0.8% |
| wide | 1133 | 89.5% | 0.0% | 0.5% | 9.3% | 0.7% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 476 | 83.4% | 0.0% | 0.0% | 16.0% | 0.6% |
| VFUR | 1030 | 87.7% | 0.0% | 0.6% | 11.0% | 0.8% |
| FVUR | 79 | 92.4% | 0.0% | 0.0% | 6.3% | 1.3% |
| VFRU | 207 | 98.1% | 0.0% | 0.0% | 1.9% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| uric-acid | 36 | 69.4% | 0.0% | 0.0% | 27.8% | 2.8% |
| phosphorus-serum | 38 | 71.1% | 0.0% | 0.0% | 28.9% | 0.0% |
| free-t4 | 36 | 72.2% | 0.0% | 0.0% | 25.0% | 2.8% |
| calcium-total | 33 | 72.7% | 0.0% | 3.0% | 24.2% | 0.0% |
| magnesium-serum | 41 | 73.2% | 0.0% | 0.0% | 26.8% | 0.0% |
| hba1c | 46 | 73.9% | 0.0% | 0.0% | 26.1% | 0.0% |
| creatinine-serum | 31 | 74.2% | 0.0% | 0.0% | 25.8% | 0.0% |
| free-t3 | 44 | 75.0% | 0.0% | 0.0% | 22.7% | 2.3% |
| vitamin-b12 | 53 | 75.5% | 0.0% | 1.9% | 22.6% | 0.0% |
| folate-serum | 49 | 75.5% | 0.0% | 2.0% | 20.4% | 2.0% |
| ldl-cholesterol | 41 | 75.6% | 0.0% | 0.0% | 22.0% | 2.4% |
| triglycerides | 43 | 76.7% | 0.0% | 0.0% | 23.3% | 0.0% |
| testosterone-total | 50 | 78.0% | 0.0% | 2.0% | 20.0% | 0.0% |
| serum-iron | 19 | 78.9% | 0.0% | 0.0% | 21.1% | 0.0% |
| hdl-cholesterol | 48 | 79.2% | 0.0% | 0.0% | 20.8% | 0.0% |
| total-cholesterol | 34 | 79.4% | 0.0% | 0.0% | 20.6% | 0.0% |
| vitamin-d-25-oh | 46 | 80.4% | 0.0% | 2.2% | 17.4% | 0.0% |
| total-bilirubin | 56 | 83.9% | 0.0% | 0.0% | 16.1% | 0.0% |
| mchc | 48 | 89.6% | 0.0% | 0.0% | 6.3% | 4.2% |
| hs-crp | 41 | 92.7% | 0.0% | 0.0% | 0.0% | 7.3% |
| sodium-serum | 46 | 93.5% | 0.0% | 0.0% | 6.5% | 0.0% |
| rbc | 51 | 94.1% | 0.0% | 0.0% | 5.9% | 0.0% |
| hematocrit | 56 | 94.6% | 0.0% | 0.0% | 5.4% | 0.0% |
| potassium-serum | 38 | 94.7% | 0.0% | 0.0% | 5.3% | 0.0% |
| total-protein | 38 | 94.7% | 0.0% | 2.6% | 2.6% | 0.0% |
| blood-urea-nitrogen | 42 | 95.2% | 0.0% | 0.0% | 4.8% | 0.0% |
| wbc | 46 | 95.7% | 0.0% | 0.0% | 4.3% | 0.0% |
| ggt | 48 | 95.8% | 0.0% | 0.0% | 2.1% | 2.1% |
| ferritin | 24 | 95.8% | 0.0% | 0.0% | 4.2% | 0.0% |
| hemoglobin | 58 | 96.6% | 0.0% | 0.0% | 3.4% | 0.0% |
| alt | 62 | 96.8% | 0.0% | 0.0% | 3.2% | 0.0% |
| albumin-serum | 31 | 96.8% | 0.0% | 0.0% | 3.2% | 0.0% |
| mch | 42 | 97.6% | 0.0% | 0.0% | 0.0% | 2.4% |
| glucose-fasting | 43 | 97.7% | 0.0% | 0.0% | 2.3% | 0.0% |
| egfr | 43 | 97.7% | 0.0% | 0.0% | 2.3% | 0.0% |
| ast | 46 | 97.8% | 0.0% | 0.0% | 2.2% | 0.0% |
| mcv | 48 | 97.9% | 0.0% | 0.0% | 2.1% | 0.0% |
| alp | 53 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| transferrin-saturation | 24 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| tsh | 39 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| chloride-serum | 34 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| platelet-count | 47 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## What went wrong, most common first

**147× crash | ENOENT: no such file or directory, open '/Users/jc/Projects/LifeFrom-open/lab-re**
    r5-24v0
    r5-24v1
    r5-24v2

**49× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v2 [DE plain VFUR wide]  Kreatinin                            1,680   mg/dl   0,600 – 1,300  →  read 1.68 mg/dL [0.6, 1.3] H
    r5-1v2 [DE plain VFUR wide]  Kalium                               2,80   mmol/l   3,50 – 5,10  →  read 2.8 mmol/L [3.5, 5.15] L

**33× flag invented | none VURF**
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]  →  read 23 U/L [44, 147] L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]  →  read 0.22 mIU/L [0.4, 4] L
    r5-0v4 [RO plain VURF single]  FOSFATAZA ALCALINA 23 U/L 44 – 147  →  read 23 U/L [44, 147] L

**10× flag missed | HL VFUR**
    r5-10v1 [UK plain VFUR wide]  Albumin                              25   L   g/L   35 – 50  →  read 2.5 g/dL
    r5-11v1 [US plain VFUR single]  VITAMIN B12 128 L pg/mL 200 - 900  →  read 128 pg/mL [200, 900]
    r5-16v4 [RO plain VFUR single]  Rata de filtrare glomerulară estimată 38,00 L mL/min/1.73m2 >60,00  →  read 38 mL/min/1.73m2 [60, ]

**9× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [70, 99] L
    r5-16v0 [US colon VFRU wide]  HEMOGLOBIN A1C:                      7.3   4.0-5.6 %  →  read 7.3 % [4, 5.6] H
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [60, ] L

**7× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 5.4 % [5.4, 10.3]
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 5.4 %
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 5.4 %

**7× wrong | magnesium-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99  →  read 0.78 mg/dL [0.7, 0.99]
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99  →  read 0.74 mg/dL [0.7, 0.99]
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 0.86 mg/dL [0.7, 0.99]

**7× wrong | phosphorus-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 1.16 mg/dL [0.81, 1.45]
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45  →  read 0.97 mg/dL [0.8, 1.45]
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)  →  read 1.71 mg/dL [0.81, 1.45] H

**7× wrong | total-bilirubin | point plain | unit µmol/L**
    r5-2v2 [UK plain VFUR single]  Total bilirubin 10 µmol/L 3-21  →  read 17.1 mg/dL [5.4, 17.1]
    r5-11v2 [UK plain VURF single]  TOTAL BILIRUBIN 7 µmol/L 3 – 21  →  read 12.2 mg/dL [, 34.8]
    r5-12v1 [UK plain VURF wide]  Bilirubin                            14   µmol/L   (3 - 21)  →  read 0.39 mg/dL [3, 21]

**6× wrong | vitamin-b12 | point plain | unit pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 556 pg/mL [148, 664]
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 248.6 pg/mL [148, 664]
    r5-13v1 [UK plain VFUR wide]  Vitamin B12                          399   pmol/L   148 – 664  →  read 399 pg/mL [148, 664]

**6× wrong | folate-serum | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 34.7 ng/mL [6.8, 45.3]
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 13.1 ng/mL [6.8, 45.3]
    r5-13v1 [UK plain VFUR wide]  Folate                               22.4   nmol/L   6.8 – 45.3  →  read 22.4 ng/mL [6.8, 45.3]

**6× wrong | free-t3 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)  →  read 5.7 pg/mL [3.5, 6.5]
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 2.5 pg/mL [3.5, 6.5] L
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H  →  read 9.4 pg/mL [3.5, 6.5] H

**5× wrong | creatinine-serum | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 1.44 mg/dL [0.53, 1.15] H
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 0.42 mg/dL
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115  →  read 1.92 mg/dL [53, 115]

**5× wrong | uric-acid | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Uric acid 190 µmol/L 149 - 416  →  read 3.42 mg/dL [1.49, 4.16]
    r5-10v1 [UK plain VFUR wide]  Urate                                83   L   µmol/L   149 – 416  →  read 8.3 mg/dL [7.4, 10.1] L
    r5-13v1 [UK plain VFUR wide]  Urate                                291   µmol/L   149 – 416  →  read 4.4 mg/dL [149, 416]

**5× wrong | calcium-total | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57  →  read 2.3 mg/dL [2.15, 2.57]
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57  →  read 9.3 mg/dL [8.6, 9.8]
    r5-13v1 [UK plain VFUR wide]  Calcium                              3.77   mmol/L   2.15 – 2.57  →  read 3.77 mg/dL [2.15, 2.57] H

**5× wrong | vitamin-d-25-oh | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 60 ng/mL [75, 250] L
    r5-11v2 [UK plain VURF single]  25-OH VITAMIN D 55 nmol/L 75 – 250  →  read 55 ng/mL [75, 250] L
    r5-14v2 [UK plain VURF wide]  25-OH VITAMIN D                      225   nmol/L   75-250  →  read 22.5 ng/mL [7.5, 25]

**5× wrong | testosterone-total | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 31.2 ng/dL [9.2, 31.8]
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8  →  read 521.5 ng/dL [313.1, 886.4]
    r5-13v1 [UK plain VFUR wide]  Testosterone                         10.7   nmol/L   9.2 – 31.8  →  read 10.7 ng/dL [9.2, 31.8]

**5× wrong | ldl-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  LDL cholesterol 2.5 mmol/L <= 2.6  →  read 92.6 mg/dL [, 104]
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6  →  read 46.4 mg/dL [, 103.5]
    r5-11v2 [UK plain VURF single]  LDL CHOLESTEROL 2.3 mmol/L <= 2.6  →  read 64.7 mg/dL [, 64.7]

**5× wrong | hdl-cholesterol | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 31.1 mg/dL [38.7, ]
    r5-11v2 [UK plain VURF single]  HDL CHOLESTEROL 1.29 mmol/L > 1.03  →  read 35.4 mg/dL [25.8, ]
    r5-12v1 [UK plain VURF wide]  HDL cholesterol                      1.29   mmol/L   >= 1.03  →  read 49 mg/dL [36, ]

**5× wrong | triglycerides | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69  →  read 69.1 mg/dL [, 64.1] H
    r5-11v2 [UK plain VURF single]  TRIGLYCERIDES 0.86 mmol/L <1.69  →  read 77.3 mg/dL [, 153.4]
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69  →  read 88 mg/dL [, 153]

**5× wrong | free-t4 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)  →  read 15.8 ng/dL [10.3, 23.2]
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2  →  read 18.4 ng/dL [10.3, 23.2]
    r5-18v2 [UK plain VURF wide]  Free T4                              13.6   pmol/L   10.3 – 23.2  →  read 1.36 ng/dL [1.03, 2.32]

**5× range wrong | US spaced | two-sided**
    r5-22v0 [US plain VFUR single]  BUN 9 mg/dL 7 - 25  →  read 9 mg/dL [7, 20]
    r5-22v0 [US plain VFUR single]  SODIUM 142 mmol/L 135 - 145  →  read 142 mmol/L [135, ]
    r5-22v0 [US plain VFUR single]  ALT 31 U/L 7 - 56  →  read 31 U/L [, 56]

**4× date wrong | US lines**
    r5-2v1  want 2026-08-03 read 2026-03-08
    r5-5v1  want 2026-02-20 read 2020-02-20
    r5-10v0  want 2026-08-07 read 2026-07-08

**4× flag missed | plusminus VFUR**
    r5-9v2 [DE plain VFUR wide]  Natrium                              133   -   mmol/l   135 - 145  →  read 133 mmol/L [135, 145]
    r5-9v2 [DE plain VFUR wide]  Kalium                               2,8   -   mmol/l   3,5 - 5,1  →  read 2.8 mmol/L [3.5, 5.1]
    r5-9v2 [DE plain VFUR wide]  Gesamtprotein                        54   -   g/l   60 - 83  →  read 5.4 g/dL [6, 8.3]

**4× range wrong | UK dash | two-sided**
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5  →  read 66.6 mg/dL [69.8, 121.3] L
    r5-10v1 [UK plain VFUR wide]  Total protein                        71   g/L   60 – 83  →  read 71 g/L [35, 50]
    r5-13v1 [UK plain VFUR wide]  Fasting glucose                      1.7   mmol/L   3.9 – 5.5  →  read 30.6 mg/dL [3.9, 5.5]

**4× wrong | total-cholesterol | point plain | unit mmol/L**
    r5-11v2 [UK plain VURF single]  TOTAL CHOLESTEROL 6.9 mmol/L <5.2  →  read 175.5 mg/dL [, 143.3] H
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2  →  read 168 mg/dL [, 199]
    r5-22v1 [UK plain VURF tab]  Total cholesterol	4.7	mmol/L	<= 5.2  →  read 163.5 mg/dL [, 185.8]

**4× range wrong | DE paren | two-sided**
    r5-12v2 [DE leaders VFUR single]  GLUCOSE ........................... 5,2 mmol/l (3,9 - 5,5)  →  read 93.6 mg/dL [68.4, 99]
    r5-12v2 [DE leaders VFUR single]  HARNSTOFF-N ....................... 8 mg/dl (7 - 25)  →  read 8 mg/dL [7, ]
    r5-12v2 [DE leaders VFUR single]  GESAMTEIWEISS ..................... 79 g/l (60 - 83)  →  read 7.9 g/dL [6, 8]

**4× range wrong | UK tight | two-sided**
    r5-14v2 [UK plain VURF wide]  TOTAL PROTEIN                        64   g/L   60-83  →  read 6.4 g/dL [6, 8]
    r5-23v1 [UK plain VFUR tab]  Glucose	4.8	mmol/L	3.9-5.5  →  read 86.4 mg/dL [170.1, 283.5]
    r5-23v1 [UK plain VFUR tab]  Total protein	71	g/L	60-83  →  read 7.1 g/dL [6, 8]

**3× range wrong | DE bracket | two-sided**
    r5-0v2 [DE twocol VURF tab]  Bilirubin gesamt	7	µmol/l	[3 - 21]  →  read 0.41 mg/dL [0.12, 1.2]
    r5-17v2 [DE plain VFUR wide]  Gesamtbilirubin                      17,1   µmol/l   [3,0 - 21,0]  →  read 0.98 mg/dL [0.15, 2]
    r5-22v2 [DE glue VFUR wide]  GPT (ALT)                            31U/l   [7 - 56]  →  read 31 U/L [, 56]

**3× range wrong | UK spaced | two-sided**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 75.6 mg/dL [69.3, 99]
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5  →  read 81 mg/dL [68, 99]
    r5-22v1 [UK plain VURF tab]  Glucose	4.7	mmol/L	3.9 - 5.5  →  read 84.6 mg/dL [68.4, 99]

**3× wrong | serum-iron | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4  →  read 19 mcg/dL [9, 30.4]
    r5-18v2 [UK plain VURF wide]  Iron                                 14.1   µmol/L   9.0 – 30.4  →  read 50 mcg/dL [30, 105]
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4  →  read 16.5 mcg/dL [9, 30.4]

**3× range wrong | UK paren | two-sided**
    r5-4v2 [UK twocol VURF wide]  Bilirubin                            17   µmol/L   (3 - 21)  →  read 0.98 mg/dL [0.34, 1.2]
    r5-12v1 [UK plain VURF wide]  Fasting glucose                      5.2   mmol/L   (3.9 - 5.5)  →  read 93.6 mg/dL [68.4, 99]
    r5-17v1 [UK plain VURF wide]  BILIRUBIN                            17   µmol/L   (3 - 21)  →  read 0.96 mg/dL [0.17, 2.1]

**3× critical not caught (misread) | sodium-serum**
    r5-12v2 [DE leaders VFUR single]  NATRIUM ........................... 76 - mmol/l (135 - 145)  →  read 140 mmol/L [135, 145]
    r5-23v0 [US plain VFUR wide]  SODIUM                               197   H   mmol/L   135 - 145  →  read 137 mmol/L [135, 145] L
    r5-23v1 [UK plain VFUR tab]  Sodium	197	H	mmol/L	135-145  →  read 137 mmol/L [135, 145] H

**3× range wrong | ES bracket | two-sided**
    r5-16v3 [ES plain FVUR single]  Ácido úrico 4,900 mg/dL [2,500 - 7,000]  →  read 4.9 mg/dL [2, 7]
    r5-23v3 [ES unitspace VFUR wide]  BILIRRUBINA TOTAL                    0,70   mg / dL   [0,20 - 1,20]  →  read 0.7 mg/dL [0, 1.2]
    r5-23v3 [ES unitspace VFUR wide]  ALT (GPT)                            18,0   U / L   [7,0 - 56,0]  →  read 18 U/L [7, 40]

**2× miss | mchc | "CHEM"**
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-10v4 [RO plain VFUR wide]  CHEM                                 29.100   ↓   g/dL   32.000 – 36.000

**2× wrong | free-t4 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  fT4                                  16,5   pmol/l   10,3 - 23,2  →  read 1.65 ng/dL [1.03, 2.32]
    r5-7v2 [DE plain VFUR wide]  fT4                                  20,1   pmol/l   10,3-23,2  →  read 20.1 ng/dL [10.3, 23.2]

**2× wrong | free-t3 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 7.4 pg/mL [3.5, 6.5] H
    r5-7v2 [DE plain VFUR wide]  fT3                                  3,7   pmol/l   3,5-6,5  →  read 3.7 pg/mL [3.5, 6.5]

**2× wrong | vitamin-b12 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 591 pg/mL [148, 664]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 777 pg/mL [148, 664] H

**2× wrong | testosterone-total | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 172 ng/dL [92, 318]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 1380 ng/dL [920, 3180]

**2× wrong | hba1c | comma plain | unit mmol/mol**
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38  →  read 5.1 %
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38  →  read 27 % [20, 38]

**2× wrong | uric-acid | comma plain | unit µmol/l**
    r5-7v2 [DE plain VFUR wide]  Harnsäure                            190   µmol/l   149-416  →  read 5.7 mg/dL [2.4, 7]
    r5-9v2 [DE plain VFUR wide]  Harnsäure                            399   µmol/l   149 - 416  →  read 6.4 mg/dL [2.3, 6.8]

**2× wrong | calcium-total | comma plain | unit mmol/l**
    r5-7v2 [DE plain VFUR wide]  Kalzium                              2,32   mmol/l   2,15-2,57  →  read 2.32 mg/dL [2.15, 2.57]
    r5-9v2 [DE plain VFUR wide]  Kalzium                              2,37   mmol/l   2,15 - 2,57  →  read 2.37 mg/dL [2.15, 2.57]

**2× range wrong | DE spaced | two-sided**
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5  →  read 81 mg/dL [68, 99]
    r5-18v3 [DE unitspace VFUR single]  ALT (GPT) 5 * U / l 7 - 56  →  read 5 U/L [17, 56] L

**2× wrong | hemoglobin | point plain | unit g/L**
    r5-10v1 [UK plain VFUR wide]  Haemoglobin                          140   g/L   120 – 175  →  read 140 g/dL [120, 175]
    r5-22v1 [UK plain VURF tab]  Haemoglobin	168	g/L	120 - 175  →  read 168 g/dL [120, 175]

**2× wrong | mchc | point plain | unit g/L**
    r5-10v1 [UK plain VFUR wide]  MCHC                                 291   L   g/L   320 – 360  →  read 291 g/dL [320, 360]
    r5-22v1 [UK plain VURF tab]  MCHC	492	g/L	320 - 360	HIGH  →  read 492 g/dL [320, 360] H

**2× wrong | hematocrit | point plain | unit L/L**
    r5-12v1 [UK plain VURF wide]  Haematocrit                          0.47   L/L   (0.36 - 0.50)  →  read 0.47 % [0.36, 0.5]
    r5-23v1 [UK plain VFUR tab]  Haematocrit	0.34	L	L/L	0.36-0.50  →  read 0.34 % [0.36, 0.5] L

**2× wrong | hba1c | comma leaders | unit mmol/mol**
    r5-12v2 [DE leaders VFUR single]  HBA1C ............................. 34 mmol/mol (20 - 38)  →  read 6.8 % [4.5, 8.5]
    r5-13v2 [DE leaders VURF wide]  HbA1c .............................   16   mmol/mol   [20 - 38]   ↓  →  read 6.5 % [4, 8] L

**2× wrong | creatinine-serum | comma leaders | unit µmol/l**
    r5-12v2 [DE leaders VFUR single]  KREATININ ......................... 38 - µmol/l (53 - 115)  →  read 2.14 mg/dL [0.7, ]
    r5-13v2 [DE leaders VURF wide]  Kreatinin .........................   217   µmol/l   [53 - 115]   ↑  →  read 1.91 mg/dL [0.46, 1.02] H

**2× wrong | magnesium-serum | comma leaders | unit mmol/l**
    r5-12v2 [DE leaders VFUR single]  MAGNESIUM ......................... 0,86 mmol/l (0,70 - 0,99)  →  read 0.86 mg/dL [0.7, 0.99]
    r5-13v2 [DE leaders VURF wide]  Magnesium .........................   0,78   mmol/l   [0,70 - 0,99]  →  read 0.78 mg/dL [0.7, 0.99]

**2× wrong | phosphorus-serum | comma leaders | unit mmol/l**
    r5-12v2 [DE leaders VFUR single]  PHOSPHAT .......................... 1,71 + mmol/l (0,81 - 1,45)  →  read 1.71 mg/dL [0.81, 1.45] H
    r5-13v2 [DE leaders VURF wide]  Phosphat ..........................   1,55   mmol/l   [0,81 - 1,45]   ↑  →  read 1.55 mg/dL [0.81, 1.45] H

**2× range missed | US spaced | lower only**
    r5-13v0 [US plain VFUR wide]  EGFR                                 101   mL/min/1.73m2   >60  →  read 101 mL/min/1.73m2
    r5-23v0 [US plain VFUR wide]  eGFR                                 86   mL/min/1.73m2   > OR = 60  →  read 86 mL/min/1.73m2

**2× wrong | potassium-serum | comma plain | unit mmol/L**
    r5-16v3 [ES plain FVUR single]  Potasio 4,300 mmol/L [3,500 - 5,100]  →  read 3.5 mmol/L [3.5, 5.1]
    r5-16v4 [RO plain VFUR single]  Potasiu seric 4,300 mmol/L 3,500 – 5,100  →  read 4.2 mmol/L [3.5, 5.1]

**2× wrong | sodium-serum | point plain | unit mmol/L**
    r5-23v0 [US plain VFUR wide]  SODIUM                               197   H   mmol/L   135 - 145  →  read 137 mmol/L [135, 145] L
    r5-23v1 [UK plain VFUR tab]  Sodium	197	H	mmol/L	135-145  →  read 137 mmol/L [135, 145] H

**1× wrong | serum-iron | comma twocol | unit µmol/l**
    r5-0v2 [DE twocol VURF tab]  Eisen	24,0	µmol/l	[9,0 - 30,4]  →  read 43.2 mcg/dL [30, 110]

**1× wrong | free-t3 | comma twocol | unit pmol/l**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]  →  read 4.6 pg/mL [2.3, 4.3] H

**1× miss | uric-acid | "Harnsäure"**
    r5-1v2 [DE plain VFUR wide]  Harnsäure                            3,20   mg/dl   2,50 – 7,00

**1× range wrong | DE dash | two-sided**
    r5-1v2 [DE plain VFUR wide]  Kalium                               2,80   mmol/l   3,50 – 5,10  →  read 2.8 mmol/L [3.5, 5.15] L

**1× not on the report | blood-urea-nitrogen | read from "blood-urea-nitrogen"**
    r5-1v2 [DE plain]  blood-urea-nitrogen = 3.2 mg/dL

**1× range wrong | RO tight | two-sided**
    r5-1v4 [RO plain VFUR wide]  CLOR SERIC                           104,00   mmol/L   98,00-107,00  →  read 104 mmol/L [88, 107]

**1× wrong | phosphorus-serum | comma plain | unit mg/dL**
    r5-1v4 [RO plain VFUR wide]  FOSFOR SERIC                         3,600   mg/dL   2,500-4,500  →  read 2.6 mg/dL [2.5, 5]

**1× range wrong | UK tight | lower only**
    r5-2v2 [UK plain VFUR single]  HDL cholesterol 1.09 mmol/L > 1.03  →  read 41.7 mg/dL [37, ]

**1× wrong | free-t4 | point twocol | unit pmol/L**
    r5-4v2 [UK twocol VURF wide]  Free T4                              27.2   pmol/L   (10.3 - 23.2)   HIGH  →  read 2.72 ng/dL [1.03, 2.32] H

**1× wrong | free-t3 | point twocol | unit pmol/L**
    r5-4v2 [UK twocol VURF wide]  Free T3                              6.1   pmol/L   (3.5 - 6.5)  →  read 6.1 pg/mL [3.5, 6.5]

**1× wrong | total-bilirubin | comma plain | unit µmol/l**
    r5-5v3 [DE plain VURF wide]  Gesamtbilirubin                      9   µmol/l   3 - 21  →  read 1.62 mg/dL [0.54, 3.78]

**1× wrong | vitamin-d-25-oh | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin D (25-OH)                    210   nmol/l   75 - 250  →  read 210 ng/mL [75, 250]

**1× miss | folate-serum | "Acid folic"**
    r5-6v0 [RO glue VFUR wide]  Acid folic                           18,1ng/mL   3,0 – 20,0

**1× wrong | vitamin-d-25-oh | point unitspace | unit nmol/L**
    r5-6v2 [UK unitspace VURF single]  Vitamin D 52 nmol / L 75 - 250 *  →  read 52 ng/mL [7.5, 25] H

**1× wrong | vitamin-b12 | point unitspace | unit pmol/L**
    r5-6v2 [UK unitspace VURF single]  Vitamin B12 832 pmol / L 148 - 664 *  →  read 832 pg/mL [148, 664] H

**1× wrong | folate-serum | point unitspace | unit nmol/L**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3  →  read 41 ng/mL [6.8, 45.3]

**1× wrong | testosterone-total | point unitspace | unit nmol/L**
    r5-6v2 [UK unitspace VURF single]  Testosterone 6.4 nmol / L 9.2 - 31.8 *  →  read 640 ng/dL [920, 3180] L

**1× range wrong | DE tight | two-sided**
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 72 mg/dL [63, 99]

**1× wrong | creatinine-serum | comma plain | unit µmol/l**
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115  →  read 0.61 mg/dL [0.53, 1.15]

**1× wrong | magnesium-serum | comma plain | unit mmol/l**
    r5-7v2 [DE plain VFUR wide]  Magnesium                            0,74   mmol/l   0,70-0,99  →  read 0.74 mg/dL [0.7, 0.99]

**1× flag invented | arrows VFUR**
    r5-7v2 [DE plain VFUR wide]  Hämatokrit                           0,49   L/l   0,36-0,50  →  read 49 % L

**1× range missed | DE tight | two-sided**
    r5-7v2 [DE plain VFUR wide]  Hämatokrit                           0,49   L/l   0,36-0,50  →  read 49 % L

**1× wrong | folate-serum | comma plain | unit nmol/l**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3  →  read 29.5 ng/mL [6.8, 45.3]

**1× miss | mch | "Hemoglobină eritrocitară medie (HEM)"**
    r5-7v4 [RO plain VFUR wide]  Hemoglobină eritrocitară medie (HEM)   35,9   ↑   pg   27,0 – 33,0

**1× not on the report | mcv | read from "mcv"**
    r5-7v4 [RO plain]  mcv = 35.9 fL

**1× wrong | total-cholesterol | point twocol | unit mmol/L**
    r5-8v0 [UK twocol VFUR wide]  TOTAL CHOLESTEROL                    3.49   mmol/L   <= 5.20  →  read 885 mg/dL [, 1476]

**1× wrong | ldl-cholesterol | point twocol | unit mmol/L**
    r5-8v0 [UK twocol VFUR wide]  LDL CHOLESTEROL                      3.93   HIGH   mmol/L   <2.60  →  read 1133 mg/dL [, 753] H

…and 88 smaller groups.
