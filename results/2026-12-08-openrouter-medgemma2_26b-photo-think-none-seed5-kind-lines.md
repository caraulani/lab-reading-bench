# Lab-report reader stress test

244 generated reports, 1792 rows with a known answer, seed 5, only kind=lines. Read in 2679.3 s (10980.9 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 1635 | 91.2% | 89.84–92.46% |
| unit | 0 | 0.0% | 0.00–0.21% |
| unconverted | 27 | 1.5% | 1.04–2.18% |
| wrong | 118 | 6.6% | 5.53–7.83% |
| miss | 12 | 0.7% | 0.38–1.17% |

- **Critical values:** 29 of 31 caught (93.5%, interval 79.28–98.21%); 0 lost because the row was not read, 2 because it was misread. False critical alarms: 3.
- **Rows that are not on the report:** 15 (of 1795 rows read).
- **Lab's flag:** ok 1558, invented 103, wrong 1.
- **Reference range:** ok 1632, wrong 30.
- **Collection date:** ok 94, wrong 3.
- **Crashes:** 147.
- **Wrong values printed in a unit that needs converting:** 107 of 118 (90.7%).
- **Format invariance** (5 printings of each set of results): of 438 markers, read right in every printing 309 (70.5%), right in some printings but not others 129 (29.5%), never right 0. Critical results caught in every printing: 6 of 8; caught in some printings only: 2.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 312 | 68.9% | 0.0% | 3.8% | 26.9% | 0.3% |
| DE | 380 | 87.1% | 0.0% | 3.9% | 7.4% | 1.6% |
| US | 392 | 98.5% | 0.0% | 0.0% | 1.5% | 0.0% |
| RO | 338 | 98.5% | 0.0% | 0.0% | 0.0% | 1.5% |
| ES | 370 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 1792 | 91.2% | 0.0% | 1.5% | 6.6% | 0.7% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| leaders | 88 | 75.0% | 0.0% | 13.6% | 10.2% | 1.1% |
| colon | 34 | 85.3% | 0.0% | 0.0% | 14.7% | 0.0% |
| plain | 1131 | 90.5% | 0.0% | 1.3% | 7.5% | 0.6% |
| twocol | 191 | 94.2% | 0.0% | 0.0% | 5.2% | 0.5% |
| glue | 117 | 94.9% | 0.0% | 0.0% | 3.4% | 1.7% |
| unitspace | 176 | 96.6% | 0.0% | 0.0% | 2.8% | 0.6% |
| wrap | 55 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 438 | 68.0% | 0.0% | 6.2% | 25.1% | 0.7% |
| conventional | 1354 | 98.7% | 0.0% | 0.0% | 0.6% | 0.7% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 818 | 87.0% | 0.0% | 1.5% | 11.0% | 0.5% |
| comma | 974 | 94.8% | 0.0% | 1.5% | 2.9% | 0.8% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 180 | 86.1% | 0.0% | 0.0% | 13.9% | 0.0% |
| wide | 1133 | 90.6% | 0.0% | 2.4% | 6.0% | 1.0% |
| single | 479 | 94.6% | 0.0% | 0.0% | 5.2% | 0.2% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 476 | 87.4% | 0.0% | 2.5% | 9.5% | 0.6% |
| VFUR | 1030 | 91.1% | 0.0% | 1.5% | 6.6% | 0.9% |
| VFRU | 207 | 97.6% | 0.0% | 0.0% | 2.4% | 0.0% |
| FVUR | 79 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| free-t4 | 36 | 72.2% | 0.0% | 5.6% | 22.2% | 0.0% |
| calcium-total | 33 | 72.7% | 0.0% | 9.1% | 15.2% | 3.0% |
| phosphorus-serum | 38 | 73.7% | 0.0% | 5.3% | 21.1% | 0.0% |
| hba1c | 46 | 73.9% | 0.0% | 4.3% | 21.7% | 0.0% |
| free-t3 | 44 | 75.0% | 0.0% | 0.0% | 25.0% | 0.0% |
| vitamin-b12 | 53 | 77.4% | 0.0% | 3.8% | 18.9% | 0.0% |
| folate-serum | 49 | 77.6% | 0.0% | 4.1% | 18.4% | 0.0% |
| uric-acid | 36 | 77.8% | 0.0% | 8.3% | 11.1% | 2.8% |
| magnesium-serum | 41 | 78.0% | 0.0% | 4.9% | 14.6% | 2.4% |
| serum-iron | 19 | 78.9% | 0.0% | 0.0% | 21.1% | 0.0% |
| mchc | 48 | 79.2% | 0.0% | 0.0% | 8.3% | 12.5% |
| testosterone-total | 50 | 82.0% | 0.0% | 4.0% | 14.0% | 0.0% |
| triglycerides | 43 | 83.7% | 0.0% | 0.0% | 14.0% | 2.3% |
| creatinine-serum | 31 | 87.1% | 0.0% | 6.5% | 6.5% | 0.0% |
| total-cholesterol | 34 | 88.2% | 0.0% | 0.0% | 11.8% | 0.0% |
| albumin-serum | 31 | 90.3% | 0.0% | 6.5% | 3.2% | 0.0% |
| total-protein | 38 | 92.1% | 0.0% | 2.6% | 5.3% | 0.0% |
| ldl-cholesterol | 41 | 92.7% | 0.0% | 0.0% | 7.3% | 0.0% |
| hdl-cholesterol | 48 | 93.8% | 0.0% | 0.0% | 6.3% | 0.0% |
| total-bilirubin | 56 | 94.6% | 0.0% | 0.0% | 5.4% | 0.0% |
| glucose-fasting | 43 | 95.3% | 0.0% | 4.7% | 0.0% | 0.0% |
| sodium-serum | 46 | 95.7% | 0.0% | 0.0% | 4.3% | 0.0% |
| hemoglobin | 58 | 96.6% | 0.0% | 0.0% | 3.4% | 0.0% |
| potassium-serum | 38 | 97.4% | 0.0% | 0.0% | 2.6% | 0.0% |
| blood-urea-nitrogen | 42 | 97.6% | 0.0% | 0.0% | 0.0% | 2.4% |
| vitamin-d-25-oh | 46 | 97.8% | 0.0% | 0.0% | 2.2% | 0.0% |
| ggt | 48 | 97.9% | 0.0% | 0.0% | 0.0% | 2.1% |
| alp | 53 | 98.1% | 0.0% | 0.0% | 1.9% | 0.0% |
| hematocrit | 56 | 98.2% | 0.0% | 0.0% | 1.8% | 0.0% |
| alt | 62 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ferritin | 24 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| transferrin-saturation | 24 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| tsh | 39 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| egfr | 43 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| chloride-serum | 34 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| hs-crp | 41 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| wbc | 46 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| rbc | 51 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| mcv | 48 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| mch | 42 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| platelet-count | 47 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ast | 46 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## What went wrong, most common first

**147× crash | ENOENT: no such file or directory, open '/Users/jc/Projects/LifeFrom-open/lab-re**
    r5-24v0
    r5-24v1
    r5-24v2

**57× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 1.68 mg/dL [0.6, 1.28] H
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 24 ng/mL [75, 250] L

**34× flag invented | none VURF**
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]  →  read 23 U/L [44, 147] L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]  →  read 0.22 mIU/L [0.4, 4] L
    r5-0v4 [RO plain VURF single]  FOSFATAZA ALCALINA 23 U/L 44 – 147  →  read 23 U/L [44, 147] L

**9× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [70, 99] L
    r5-16v0 [US colon VFRU wide]  HEMOGLOBIN A1C:                      7.3   4.0-5.6 %  →  read 7.3 % [4, 5.6] H
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [60, ] L

**8× range wrong | UK spaced | two-sided**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 1.68 mg/dL [0.6, 1.28] H
    r5-1v1 [UK plain VFUR single]  Uric acid 190 µmol/L 149 - 416  →  read 3.16 mg/dL [2.48, 7.11]
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 24 ng/mL [75, 250] L

**8× not on the report | mch | read from "mch"**
    r5-2v0 [ES plain]  mch = 32.6 pg
    r5-2v1 [US plain]  mch = 32.6 pg
    r5-2v3 [DE plain]  mch = 32.6 pg

**6× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 4.6 % [4, 6]
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 3.7 % [4, 5.7] L
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 3.4 % [2, 3.8]

**6× wrong | phosphorus-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 3.54 mg/dL [2.15, 4.5]
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45  →  read 0.97 mg/dL [0.81, 1.45]
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)  →  read 1.71 mg/dL [0.81, 1.45] H

**6× wrong | vitamin-b12 | point plain | unit pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 146.4 pg/mL [148, 664] L
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664  →  read 50.1 pg/mL [148, 664]
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 387.1 pg/mL [186.4, 864]

**6× wrong | folate-serum | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 14.6 ng/mL [6.8, 45.3]
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3  →  read 8.2 ng/mL [6.8, 45.3]
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 11.3 ng/mL [2.7, 18.1]

**6× wrong | free-t3 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)  →  read 5.7 pg/mL [3.5, 6.5]
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 0.36 ng/dL [0.45, 0.87] L
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H  →  read 1.22 pg/mL [0.45, 0.84] H

**5× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**4× wrong | testosterone-total | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 18.4 ng/dL [9.2, 31.8]
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8  →  read 22.1 ng/dL [9.2, 31.8]
    r5-14v2 [UK plain VURF wide]  TESTOSTERONE                         10.4   nmol/L   9.2-31.8  →  read 10.4 ng/dL [9.2, 31.8]

**4× range wrong | UK dash | upper only**
    r5-8v0 [UK twocol VFUR wide]  LDL CHOLESTEROL                      3.93   HIGH   mmol/L   <2.60  →  read 152.1 mg/dL [, 101.6] H
    r5-11v2 [UK plain VURF single]  TOTAL CHOLESTEROL 6.9 mmol/L <5.2  →  read 267.3 mg/dL [, 270.4]
    r5-11v2 [UK plain VURF single]  LDL CHOLESTEROL 2.3 mmol/L <= 2.6  →  read 88.4 mg/dL [, 135.2]

**4× wrong | free-t4 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)  →  read 1.58 ng/dL [1.03, 2.32]
    r5-18v2 [UK plain VURF wide]  Free T4                              13.6   pmol/L   10.3 – 23.2  →  read 0.87 ng/dL [0.64, 1.45]
    r5-22v1 [UK plain VURF tab]  Free T4	27.2	pmol/L	10.3 - 23.2	HIGH  →  read 1.81 ng/dL [0.8, 1.7] H

**3× wrong | calcium-total | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57  →  read 8.4 mg/dL [8.5, 10.2] L
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57  →  read 2.35 mg/dL [2.15, 2.57]
    r5-23v1 [UK plain VFUR tab]  Calcium	2.22	mmol/L	2.15-2.57  →  read 8.8 mg/dL [8.5, 10.2]

**3× wrong | serum-iron | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4  →  read 11.4 mcg/dL [5.6, 18.1]
    r5-18v2 [UK plain VURF wide]  Iron                                 14.1   µmol/L   9.0 – 30.4  →  read 86.4 mcg/dL [55.6, 186.4]
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4  →  read 96.4 mcg/dL [60, 170]

**3× range wrong | UK dash | two-sided**
    r5-8v0 [UK twocol VFUR wide]  25-OH VITAMIN D                      102.3   nmol/L   75.0 – 250.0  →  read 41.1 ng/mL [29.5, 100]
    r5-11v2 [UK plain VURF single]  25-OH VITAMIN D 55 nmol/L 75 – 250  →  read 21.6 ng/mL [29.5, 100] L
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8  →  read 434.4 ng/dL [295.2, 1017.6]

**3× wrong | uric-acid | point plain | unit µmol/L**
    r5-10v1 [UK plain VFUR wide]  Urate                                83   L   µmol/L   149 – 416  →  read 149 mg/dL [135, 416] H
    r5-22v1 [UK plain VURF tab]  Uric acid	333	µmol/L	149 - 416  →  read 2.16 mg/dL [0.84, 2.63]
    r5-23v1 [UK plain VFUR tab]  Urate	404	µmol/L	149-416  →  read 24.1 mg/dL [2.5, 7]

**3× wrong | magnesium-serum | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99  →  read 0.74 mg/dL [0.7, 0.99]
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 0.86 mg/dL [0.7, 0.99]
    r5-14v2 [UK plain VURF wide]  MAGNESIUM                            0.86   mmol/L   0.70-0.99  →  read 13.7 mg/dL [11.2, 15.8]

**3× wrong | triglycerides | point plain | unit mmol/L**
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69  →  read 88.8 mg/dL [, 65.6] H
    r5-22v1 [UK plain VURF tab]  Triglycerides	1.31	mmol/L	<1.69  →  read 42.6 mg/dL [, 65]
    r5-23v1 [UK plain VFUR tab]  Triglycerides	1.45	mmol/L	<1.69  →  read 54.1 mg/dL [, 150]

**2× wrong | free-t4 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  fT4                                  16,5   pmol/l   10,3 - 23,2  →  read 1.03 ng/dL [0.65, 1.45]
    r5-7v2 [DE plain VFUR wide]  fT4                                  20,1   pmol/l   10,3-23,2  →  read 1.26 ng/dL [0.8, 1.76]

**2× wrong | free-t3 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 0.46 pg/mL [2.2, 4] H
    r5-7v2 [DE plain VFUR wide]  fT3                                  3,7   pmol/l   3,5-6,5  →  read 0.23 pg/mL [2.1, 4]

**2× wrong | vitamin-b12 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 151.2 pg/mL [58.5, 264]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 194.4 pg/mL [148, 664]

**2× wrong | testosterone-total | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 110 ng/dL [36.8, 125]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 13.8 ng/dL [9.2, 31.8]

**2× wrong | hba1c | comma plain | unit mmol/mol**
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38  →  read 4.75 % [4.5, 8.6]
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38  →  read 6.45 % [4.7, 8.9]

**2× range wrong | DE tight | two-sided**
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115  →  read 0.62 mg/dL [0.6, 1.28]
    r5-7v2 [DE plain VFUR wide]  Harnsäure                            190   µmol/l   149-416  →  read 3.15 mg/dL [2.45, 7.1]

**2× range wrong | UK spaced | upper only**
    r5-9v1 [UK glue VFUR wide]  LDL cholesterol                      2.1mmol/L   <= 2.6  →  read 81.4 mg/dL [, 103.6]
    r5-22v1 [UK plain VURF tab]  Total cholesterol	4.7	mmol/L	<= 5.2  →  read 181.4 mg/dL [, 187.2]

**2× unconverted | uric-acid | µmol/l**
    r5-9v2 [DE plain VFUR wide]  Harnsäure                            399   µmol/l   149 - 416  →  read 399 µmol/L [149, 416]
    r5-13v2 [DE leaders VURF wide]  Harnsäure .........................   291   µmol/l   [149 - 416]  →  read 291 µmol/L [149, 416]

**2× unconverted | calcium-total | mmol/l**
    r5-9v2 [DE plain VFUR wide]  Kalzium                              2,37   mmol/l   2,15 - 2,57  →  read 2.37 mmol/L [2.15, 2.57]
    r5-13v2 [DE leaders VURF wide]  Calcium ...........................   3,77   mmol/l   [2,15 - 2,57]   ↑  →  read 3.77 mmol/L [2.15, 2.57] H

**2× wrong | hdl-cholesterol | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 1.91 mg/dL H
    r5-23v1 [UK plain VFUR tab]  HDL cholesterol	1.27	mmol/L	> 1.03  →  read 48.4 mg/dL [40, ]

**2× date wrong | UK lines**
    r5-10v1  want 2026-08-07 read 2026-07-08
    r5-23v1  want 2026-02-10 read 2026-10-02

**2× wrong | creatinine-serum | point plain | unit µmol/L**
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 0.38 mg/dL [0.7, 2.5] L
    r5-23v1 [UK plain VFUR tab]  Creatinine	397	H	µmol/L	53-115  →  read 3.37 mg/dL [, 1.2] H

**2× wrong | sodium-serum | point plain | unit mmol/L**
    r5-12v1 [UK plain VURF wide]  Sodium                               76   mmol/L   (135 - 145)  →  read 135 mmol/L [135, 145]
    r5-23v1 [UK plain VFUR tab]  Sodium	197	H	mmol/L	135-145  →  read 8.5 mmol/L [135, 145] H

**2× wrong | total-cholesterol | point plain | unit mmol/L**
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2  →  read 172.4 mg/dL [, 186.4]
    r5-23v1 [UK plain VFUR tab]  Total cholesterol	4.0	mmol/L	< 5.2  →  read 156.3 mg/dL [, 180]

**2× wrong | mchc | point plain | unit g/L**
    r5-12v1 [UK plain VURF wide]  MCHC                                 327   g/L   (320 - 360)  →  read 327 g/dL [320, 360]
    r5-22v1 [UK plain VURF tab]  MCHC	492	g/L	320 - 360	HIGH  →  read 38.5 g/dL [32, 36] H

**2× range wrong | DE paren | two-sided**
    r5-12v2 [DE leaders VFUR single]  KREATININ ......................... 38 - µmol/l (53 - 115)  →  read 0.43 mg/dL [0.6, 1.28] L
    r5-12v2 [DE leaders VFUR single]  GESAMTBILIRUBIN ................... 14 µmol/l (3 - 21)  →  read 0.83 mg/dL [0.3, 2.1]

**2× unconverted | hba1c | mmol/mol**
    r5-13v1 [UK plain VFUR wide]  HbA1c                                16   mmol/mol   20 – 38  →  read 16 mmol/mol [20, 38] L
    r5-13v2 [DE leaders VURF wide]  HbA1c .............................   16   mmol/mol   [20 - 38]   ↓  →  read 16 mmol/mol [20, 38] L

**2× false critical | creatinine-serum**
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115  →  read 217 µmol/L [53, 115] H
    r5-13v2 [DE leaders VURF wide]  Kreatinin .........................   217   µmol/l   [53 - 115]   ↑  →  read 217 µmol/L [53, 115] H

**2× not on the report | chloride-serum | read from "chloride-serum"**
    r5-16v0 [US colon]  chloride-serum = 9.7 mmol/L
    r5-16v2 [DE plain]  chloride-serum = 9.7 mmol/L

**2× not on the report | hemoglobin | read from "hemoglobin"**
    r5-23v0 [US plain]  hemoglobin = 34.3 g/dL
    r5-23v3 [ES unitspace]  hemoglobin = 34.3 g/dL

**2× range wrong | UK tight | two-sided**
    r5-23v1 [UK plain VFUR tab]  Magnesium	0.91	mmol/L	0.70-0.99  →  read 2.2 mg/dL [1.5, 2.5]
    r5-23v1 [UK plain VFUR tab]  Total bilirubin	12	µmol/L	3-21  →  read 0.72 mg/dL [, 1.2]

**1× wrong | serum-iron | comma twocol | unit µmol/l**
    r5-0v2 [DE twocol VURF tab]  Eisen	24,0	µmol/l	[9,0 - 30,4]  →  read 1.51 mcg/dL [56.4, 188.6]

**1× wrong | free-t3 | comma twocol | unit pmol/l**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]  →  read 0.28 pg/mL [2.17, 4.03]

**1× wrong | hemoglobin | point plain | unit g/L**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175  →  read 127 g/dL [120, 175]

**1× range wrong | UK tight | upper only**
    r5-2v2 [UK plain VFUR single]  Total cholesterol 4.8 mmol/L < 5.2  →  read 185.6 mg/dL [, 185.6]

**1× wrong | total-bilirubin | point twocol | unit µmol/L**
    r5-4v2 [UK twocol VURF wide]  Bilirubin                            17   µmol/L   (3 - 21)  →  read 1.12 mg/dL [0.19, 1.27]

**1× wrong | free-t4 | point twocol | unit pmol/L**
    r5-4v2 [UK twocol VURF wide]  Free T4                              27.2   pmol/L   (10.3 - 23.2)   HIGH  →  read 1.71 ng/dL [0.71, 1.54] H

**1× wrong | free-t3 | point twocol | unit pmol/L**
    r5-4v2 [UK twocol VURF wide]  Free T3                              6.1   pmol/L   (3.5 - 6.5)  →  read 0.41 ng/dL [0.23, 0.43]

**1× miss | mchc | "MCHC"**
    r5-5v3 [DE plain VURF wide]  MCHC                                 183   g/l   320 - 360   ↓

**1× range wrong | DE spaced | two-sided**
    r5-5v3 [DE plain VURF wide]  Vitamin D (25-OH)                    210   nmol/l   75 - 250  →  read 84 ng/mL [29.5, 98]

**1× wrong | hemoglobin | point unitspace | unit g/L**
    r5-6v2 [UK unitspace VURF single]  Haemoglobin 248 g / L 120 - 175 *  →  read 248 g/dL [120, 175] H

**1× wrong | hematocrit | point unitspace | unit L/L**
    r5-6v2 [UK unitspace VURF single]  Haematocrit 0.58 L / L 0.36 - 0.50 *  →  read 0.58 % [0.36, 0.5] H

**1× wrong | mchc | point unitspace | unit g/L**
    r5-6v2 [UK unitspace VURF single]  MCHC 359 g / L 320 - 360  →  read 359 g/dL [320, 360]

**1× wrong | vitamin-b12 | point unitspace | unit pmol/L**
    r5-6v2 [UK unitspace VURF single]  Vitamin B12 832 pmol / L 148 - 664 *  →  read 344.4 pg/mL [59.2, 274.8]

**1× wrong | folate-serum | point unitspace | unit nmol/L**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3  →  read 16.5 ng/mL [2.7, 18.1]

**1× flag wrong | star VURF**
    r5-6v2 [UK unitspace VURF single]  Testosterone 6.4 nmol / L 9.2 - 31.8 *  →  read 184.4 ng/dL [36.8, 127.2] H

**1× miss | calcium-total | "Kalzium"**
    r5-7v2 [DE plain VFUR wide]  Kalzium                              2,32   mmol/l   2,15-2,57

**1× wrong | magnesium-serum | comma plain | unit mmol/l**
    r5-7v2 [DE plain VFUR wide]  Magnesium                            0,74   mmol/l   0,70-0,99  →  read 1.86 mg/dL [1.7, 2.44]

**1× wrong | folate-serum | comma plain | unit nmol/l**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3  →  read 184.4 ng/mL [42.4, 281.1]

**1× wrong | total-cholesterol | point twocol | unit mmol/L**
    r5-8v0 [UK twocol VFUR wide]  TOTAL CHOLESTEROL                    3.49   mmol/L   <= 5.20  →  read 174.4 mg/dL [, 198.4]

**1× wrong | triglycerides | point twocol | unit mmol/L**
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690  →  read 51.1 mg/dL [, 65.6]

**1× wrong | vitamin-b12 | point twocol | unit pmol/L**
    r5-8v0 [UK twocol VFUR wide]  VITAMIN B12                          217.7   pmol/L   148.0 – 664.0  →  read 153.1 pg/mL [148, 664]

**1× wrong | folate-serum | point twocol | unit nmol/L**
    r5-8v0 [UK twocol VFUR wide]  SERUM FOLATE                         21.98   nmol/L   6.80 – 45.30  →  read 1.38 ng/mL [2.7, 18.1] L

**1× wrong | testosterone-total | point twocol | unit nmol/L**
    r5-8v0 [UK twocol VFUR wide]  TESTOSTERONE                         12.84   nmol/L   9.20 – 31.80  →  read 12.84 ng/dL [9.2, 31.8]

**1× wrong | hba1c | point glue | unit mmol/mol**
    r5-9v1 [UK glue VFUR wide]  HbA1c (IFCC)                         27mmol/mol   20 - 38  →  read 2.7 % [2, 3.8]

**1× wrong | uric-acid | point glue | unit µmol/L**
    r5-9v1 [UK glue VFUR wide]  Uric acid                            399µmol/L   149 - 416  →  read 6.4 mg/dL [2.48, 7]

**1× wrong | triglycerides | point glue | unit mmol/L**
    r5-9v1 [UK glue VFUR wide]  Triglycerides                        1.39mmol/L   <= 1.69  →  read 124.4 mg/dL [, 148.8]

**1× unconverted | total-protein | g/l**
    r5-9v2 [DE plain VFUR wide]  Gesamtprotein                        54   -   g/l   60 - 83  →  read 54 g/L [60, 83] L

**1× wrong | ldl-cholesterol | comma plain | unit mmol/l**
    r5-9v2 [DE plain VFUR wide]  LDL-Cholesterin                      2,1   mmol/l   < 2,6  →  read 103.4 mg/dL [, 144]

**1× wrong | hdl-cholesterol | comma plain | unit mmol/l**
    r5-9v2 [DE plain VFUR wide]  HDL-Cholesterin                      1,29   mmol/l   > 1,03  →  read 113.4 mg/dL [103, ]

**1× range wrong | DE spaced | upper only**
    r5-9v2 [DE plain VFUR wide]  Triglyceride                         1,39   mmol/l   bis 1,69  →  read 123.1 mg/dL [, 169]

**1× wrong | ldl-cholesterol | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6  →  read 1.27 mg/dL [1.03, ]

**1× miss | triglycerides | "Triglycerides"**
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69

**1× wrong | vitamin-d-25-oh | point plain | unit nmol/L**
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250  →  read 95 ng/mL [75, 250]

**1× not on the report | total-cholesterol | read from "total-cholesterol"**
    r5-10v1 [UK plain]  total-cholesterol = 1.6 mg/dL

**1× miss | blood-urea-nitrogen | "Harnstoff-N"**
    r5-10v2 [DE plain VFUR wide]  Harnstoff-N                          18   mg/dl   [7 - 25]

**1× miss | uric-acid | "Harnsäure"**
    r5-10v2 [DE plain VFUR wide]  Harnsäure                            1,4   -   mg/dl   [2,5 - 7,0]

**1× not on the report | creatinine-serum | read from "creatinine-serum"**
    r5-10v2 [DE plain]  creatinine-serum = 1.4 mg/dL

**1× range wrong | UK dash | lower only**
    r5-11v2 [UK plain VURF single]  HDL CHOLESTEROL 1.29 mmol/L > 1.03  →  read 50 mg/dL [43.2, ]

…and 53 smaller groups.
