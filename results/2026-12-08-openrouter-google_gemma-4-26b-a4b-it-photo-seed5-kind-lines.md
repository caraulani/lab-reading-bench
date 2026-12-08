# Lab-report reader stress test

244 generated reports, 1792 rows with a known answer, seed 5, only kind=lines. Read in 106.4 s (435.9 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 1333 | 74.4% | 72.31–76.35% |
| unit | 2 | 0.1% | 0.03–0.41% |
| unconverted | 145 | 8.1% | 6.92–9.45% |
| wrong | 116 | 6.5% | 5.42–7.71% |
| miss | 196 | 10.9% | 9.58–12.47% |

- **Critical values:** 25 of 31 caught (80.6%, interval 63.72–90.81%); 1 lost because the row was not read, 5 because it was misread. False critical alarms: 18.
- **Rows that are not on the report:** 12 (of 1608 rows read).
- **Lab's flag:** ok 1374, invented 101, missed 4, wrong 1.
- **Reference range:** ok 1369, missed 43, wrong 68.
- **Collection date:** missed 7, ok 82, wrong 8.
- **Crashes:** 147.
- **Wrong values printed in a unit that needs converting:** 60 of 116 (51.7%).
- **Format invariance** (5 printings of each set of results): of 438 markers, read right in every printing 133 (30.4%), right in some printings but not others 303 (69.2%), never right 2. Critical results caught in every printing: 5 of 8; caught in some printings only: 3.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 312 | 39.4% | 0.0% | 34.9% | 12.2% | 13.5% |
| DE | 380 | 71.1% | 0.0% | 9.5% | 10.8% | 8.7% |
| RO | 338 | 74.9% | 0.6% | 0.0% | 4.1% | 20.4% |
| US | 392 | 89.8% | 0.0% | 0.0% | 3.6% | 6.6% |
| ES | 370 | 90.5% | 0.0% | 0.0% | 2.4% | 7.0% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 1792 | 74.4% | 0.1% | 8.1% | 6.5% | 10.9% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| leaders | 88 | 56.8% | 0.0% | 6.8% | 29.5% | 6.8% |
| twocol | 191 | 69.1% | 0.5% | 2.1% | 9.9% | 18.3% |
| plain | 1131 | 72.9% | 0.088% | 11.1% | 4.7% | 11.1% |
| wrap | 55 | 76.4% | 0.0% | 0.0% | 5.5% | 18.2% |
| glue | 117 | 76.9% | 0.0% | 7.7% | 6.0% | 9.4% |
| unitspace | 176 | 92.0% | 0.0% | 0.0% | 3.4% | 4.5% |
| colon | 34 | 94.1% | 0.0% | 0.0% | 5.9% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 438 | 39.3% | 0.0% | 33.1% | 16.2% | 11.4% |
| conventional | 1354 | 85.7% | 0.1% | 0.0% | 3.3% | 10.8% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 818 | 67.5% | 0.0% | 13.3% | 6.8% | 12.3% |
| comma | 974 | 80.2% | 0.2% | 3.7% | 6.2% | 9.8% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 180 | 64.4% | 0.6% | 20.0% | 6.1% | 8.9% |
| wide | 1133 | 73.9% | 0.088% | 8.4% | 5.0% | 12.6% |
| single | 479 | 79.3% | 0.0% | 2.9% | 10.0% | 7.7% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 476 | 68.9% | 0.4% | 13.2% | 9.2% | 8.2% |
| VFUR | 1030 | 73.1% | 0.0% | 8.0% | 5.8% | 13.1% |
| FVUR | 79 | 83.5% | 0.0% | 0.0% | 5.1% | 11.4% |
| VFRU | 207 | 89.9% | 0.0% | 0.0% | 3.9% | 6.3% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| uric-acid | 36 | 47.2% | 0.0% | 19.4% | 5.6% | 27.8% |
| mchc | 48 | 52.1% | 0.0% | 8.3% | 12.5% | 27.1% |
| serum-iron | 19 | 57.9% | 0.0% | 10.5% | 10.5% | 21.1% |
| phosphorus-serum | 38 | 57.9% | 0.0% | 13.2% | 10.5% | 18.4% |
| free-t4 | 36 | 61.1% | 0.0% | 19.4% | 11.1% | 8.3% |
| folate-serum | 49 | 61.2% | 0.0% | 12.2% | 4.1% | 22.4% |
| albumin-serum | 31 | 61.3% | 0.0% | 16.1% | 16.1% | 6.5% |
| free-t3 | 44 | 61.4% | 0.0% | 13.6% | 9.1% | 15.9% |
| calcium-total | 33 | 63.6% | 0.0% | 18.2% | 6.1% | 12.1% |
| hba1c | 46 | 65.2% | 0.0% | 8.7% | 17.4% | 8.7% |
| magnesium-serum | 41 | 65.9% | 0.0% | 17.1% | 9.8% | 7.3% |
| vitamin-d-25-oh | 46 | 67.4% | 0.0% | 10.9% | 6.5% | 15.2% |
| glucose-fasting | 43 | 67.4% | 0.0% | 23.3% | 2.3% | 7.0% |
| ldl-cholesterol | 41 | 68.3% | 0.0% | 12.2% | 7.3% | 12.2% |
| total-protein | 38 | 68.4% | 0.0% | 15.8% | 2.6% | 13.2% |
| hdl-cholesterol | 48 | 68.8% | 0.0% | 10.4% | 4.2% | 16.7% |
| blood-urea-nitrogen | 42 | 69.0% | 0.0% | 0.0% | 4.8% | 26.2% |
| hemoglobin | 58 | 70.7% | 0.0% | 13.8% | 6.9% | 8.6% |
| total-bilirubin | 56 | 71.4% | 0.0% | 12.5% | 8.9% | 7.1% |
| hematocrit | 56 | 71.4% | 0.0% | 14.3% | 14.3% | 0.0% |
| vitamin-b12 | 53 | 71.7% | 0.0% | 15.1% | 3.8% | 9.4% |
| triglycerides | 43 | 72.1% | 0.0% | 14.0% | 4.7% | 9.3% |
| hs-crp | 41 | 73.2% | 0.0% | 0.0% | 7.3% | 19.5% |
| testosterone-total | 50 | 76.0% | 0.0% | 14.0% | 4.0% | 6.0% |
| sodium-serum | 46 | 76.1% | 0.0% | 0.0% | 17.4% | 6.5% |
| creatinine-serum | 31 | 77.4% | 0.0% | 22.6% | 0.0% | 0.0% |
| potassium-serum | 38 | 81.6% | 0.0% | 0.0% | 13.2% | 5.3% |
| chloride-serum | 34 | 82.4% | 0.0% | 0.0% | 5.9% | 11.8% |
| total-cholesterol | 34 | 82.4% | 0.0% | 11.8% | 5.9% | 0.0% |
| alp | 53 | 83.0% | 0.0% | 0.0% | 7.5% | 9.4% |
| ggt | 48 | 83.3% | 0.0% | 0.0% | 4.2% | 12.5% |
| mch | 42 | 83.3% | 0.0% | 0.0% | 4.8% | 11.9% |
| egfr | 43 | 83.7% | 0.0% | 0.0% | 2.3% | 14.0% |
| rbc | 51 | 86.3% | 0.0% | 0.0% | 2.0% | 11.8% |
| wbc | 46 | 87.0% | 0.0% | 0.0% | 2.2% | 10.9% |
| transferrin-saturation | 24 | 87.5% | 0.0% | 0.0% | 0.0% | 12.5% |
| mcv | 48 | 89.6% | 0.0% | 0.0% | 4.2% | 6.3% |
| tsh | 39 | 89.7% | 5.1% | 0.0% | 0.0% | 5.1% |
| alt | 62 | 90.3% | 0.0% | 0.0% | 1.6% | 8.1% |
| ast | 46 | 91.3% | 0.0% | 0.0% | 6.5% | 2.2% |
| platelet-count | 47 | 91.5% | 0.0% | 0.0% | 2.1% | 6.4% |
| ferritin | 24 | 95.8% | 0.0% | 0.0% | 0.0% | 4.2% |

## What went wrong, most common first

**147× crash | ENOENT: no such file or directory, open '/Users/jc/Projects/LifeFrom-open/lab-re**
    r5-24v0
    r5-24v1
    r5-24v2

**50× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 60 nmol/L [75, 250] L
    r5-1v2 [DE plain VFUR wide]  Kreatinin                            1,680   mg/dl   0,600 – 1,300  →  read 1.68 mg/dL [0.6, 1.3] H

**34× flag invented | none VURF**
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]  →  read 23 U/L [44, 147] L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]  →  read 0.22 mIU/L [0.4, 4] L
    r5-0v4 [RO plain VURF single]  FOSFATAZA ALCALINA 23 U/L 44 – 147  →  read 23 U/L [44, 147] L

**10× range wrong | US spaced | two-sided**
    r5-22v0 [US plain VFUR single]  BUN 9 mg/dL 7 - 25  →  read 9 mg/dL [, 25]
    r5-22v0 [US plain VFUR single]  ALT 31 U/L 7 - 56  →  read 31 U/L [, 56]
    r5-23v0 [US plain VFUR wide]  BUN                                  14   mg/dL   7 - 25  →  read 14 mg/dL [, 25]

**9× range wrong | US tight | two-sided**
    r5-2v1 [US plain VFUR wide]  BILIRUBIN, TOTAL                     0.6   mg/dL   0.2-1.2  →  read 0.6 mg/dL [, 1.2]
    r5-2v1 [US plain VFUR wide]  ALT                                  53   U/L   7-56  →  read 53 U/L [, 56]
    r5-2v1 [US plain VFUR wide]  AST                                  38   U/L   10-40  →  read 38 U/L [, 40]

**8× false critical | glucose-fasting**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 4.2 mmol/L [3.9, 5.5]
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 4 mmol/L [3.9, 5.5]
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5  →  read 4.5 mmol/L [3.9, 5.5]

**8× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**8× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [70, 99] L
    r5-16v0 [US colon VFRU wide]  HEMOGLOBIN A1C:                      7.3   4.0-5.6 %  →  read 7.3 % [4, 5.6] H
    r5-16v0 [US colon VFRU wide]  C-REACTIVE PROTEIN, CARDIAC:         3.8   < OR = 3.0 mg/L  →  read 3.8 mg/L [, 3] H

**7× unconverted | glucose-fasting | mmol/L**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 4.2 mmol/L [3.9, 5.5]
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5  →  read 4.5 mmol/L [3.9, 5.5]
    r5-12v1 [UK plain VURF wide]  Fasting glucose                      5.2   mmol/L   (3.9 - 5.5)  →  read 5.2 mmol/L [3.9, 5.5]

**6× false critical | creatinine-serum**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 149 umol/L
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115  →  read 55 µmol/L [53, 115]
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 38 µmol/L [53, 115] L

**6× unconverted | magnesium-serum | mmol/L**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99  →  read 0.78 mmol/L [0.7, 0.99]
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 0.86 mmol/L [0.7, 0.99]
    r5-13v1 [UK plain VFUR wide]  Magnesium                            0.78   mmol/L   0.70 – 0.99  →  read 0.78 mmol/L [0.7, 0.99]

**6× range wrong | RO dash | two-sided**
    r5-7v4 [RO plain VFUR wide]  Hemoglobină glicozilată (HbA1c)      4,1   %   4,0 – 5,6  →  read 4.1 % [, 5.6]
    r5-7v4 [RO plain VFUR wide]  Sodiu                                130   ↓   mmol/L   135 – 145  →  read 130 mmol/L [, 145] L
    r5-7v4 [RO plain VFUR wide]  Eritrocite                           4,33   *10^6/uL   4,20 – 5,90  →  read 4.33 Million/uL [, 5.9]

**6× range wrong | ES bracket | lower only**
    r5-10v3 [ES twocol FVUR single]  Filtrado glomerular estimado (CKD-EPI) 81,0 mL/min/1.73m2 >60,0  →  read 81 mL/min/1.73m2 [, 60]
    r5-10v3 [ES twocol FVUR single]  Colesterol HDL 49,0 mg/dL >40,0  →  read 49 mg/dL [, 40] H
    r5-14v4 [ES unitspace VFUR wide]  Filtrado glomerular estimado (CKD-EPI)   64,00   mL / min/1.73m2   >= 60,00  →  read 64 mL/min/1.73m2 [, 60]

**6× unconverted | total-bilirubin | µmol/L**
    r5-12v1 [UK plain VURF wide]  Bilirubin                            14   µmol/L   (3 - 21)  →  read 14 µmol/L [3, 21]
    r5-14v2 [UK plain VURF wide]  TOTAL BILIRUBIN                      7   µmol/L   3-21  →  read 7 umol/L [3, 21]
    r5-15v1 [UK plain VFUR wide]  Total bilirubin                      12   µmol/L   [3 - 21]  →  read 12 µmol/L [3, 21]

**5× date missed | US lines**
    r5-0v0  want 2026-06-06 read null
    r5-7v0  want 2026-08-23 read null
    r5-10v0  want 2026-08-07 read null

**5× unconverted | creatinine-serum | µmol/L**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 149 umol/L
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 38 µmol/L [53, 115] L
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115  →  read 217 µmol/L

**5× unconverted | uric-acid | µmol/L**
    r5-1v1 [UK plain VFUR single]  Uric acid 190 µmol/L 149 - 416  →  read 190 umol/L [149, 416]
    r5-9v1 [UK glue VFUR wide]  Uric acid                            399µmol/L   149 - 416  →  read 399 µmol/L [149, 416]
    r5-13v1 [UK plain VFUR wide]  Urate                                291   µmol/L   149 – 416  →  read 291 µmol/L [149, 416]

**5× unconverted | calcium-total | mmol/L**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57  →  read 2.3 mmol/L [2.15, 2.57]
    r5-9v1 [UK glue VFUR wide]  Calcium                              2.37mmol/L   2.15 - 2.57  →  read 2.37 mmol/L [2.15, 2.57]
    r5-13v1 [UK plain VFUR wide]  Calcium                              3.77   mmol/L   2.15 – 2.57  →  read 3.77 mmol/L [2.15, 2.57] H

**5× unconverted | phosphorus-serum | mmol/L**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 1.16 mmol/L [0.81, 1.45]
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)  →  read 1.71 mmol/L [0.81, 1.45] H
    r5-13v1 [UK plain VFUR wide]  Phosphate                            1.55   mmol/L   0.81 – 1.45  →  read 1.55 mmol/L [0.81, 1.45] H

**5× unconverted | hemoglobin | g/L**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175  →  read 127 g/L [120, 175]
    r5-9v1 [UK glue VFUR wide]  Haemoglobin                          170g/L   120 - 175  →  read 170 g/L [120, 175]
    r5-12v1 [UK plain VURF wide]  Haemoglobin                          186   g/L   (120 - 175)  →  read 186 g/L [120, 175] H

**5× unconverted | vitamin-b12 | pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 556 pmol/L [148, 664]
    r5-13v1 [UK plain VFUR wide]  Vitamin B12                          399   pmol/L   148 – 664  →  read 399 pmol/L [148, 664]
    r5-14v2 [UK plain VURF wide]  VITAMIN B12                          185   pmol/L   148-664  →  read 185 pmol/L [148, 664]

**5× unconverted | folate-serum | nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 34.7 nmol/L [6.8, 45.3]
    r5-13v1 [UK plain VFUR wide]  Folate                               22.4   nmol/L   6.8 – 45.3  →  read 22.4 nmol/L [6.8, 45.3]
    r5-14v2 [UK plain VURF wide]  FOLATE                               10.9   nmol/L   6.8-45.3  →  read 10.9 nmol/L [6.8, 45.3]

**5× unconverted | triglycerides | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690  →  read 1.332 mmol/L
    r5-9v1 [UK glue VFUR wide]  Triglycerides                        1.39mmol/L   <= 1.69  →  read 1.39 mmol/L [, 1.69]
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69  →  read 2.29 mmol/L [, 1.69] H

**5× range missed | US spaced | lower only**
    r5-8v1 [US plain VFUR wide]  HDL CHOLESTEROL                      46   mg/dL   >40  →  read 46 mg/dL
    r5-13v0 [US plain VFUR wide]  EGFR                                 101   mL/min/1.73m2   >60  →  read 101 mL/min/1.73m2
    r5-19v0 [US plain VFRU wide]  EGFR                                 109   >60 mL/min/1.73m2  →  read 109 mL/min/1.73m2

**5× unconverted | hematocrit | L/L**
    r5-9v1 [UK glue VFUR wide]  Haematocrit                          0.46L/L   0.36 - 0.50  →  read 0.46 L/L [0.36, 0.5]
    r5-12v1 [UK plain VURF wide]  Haematocrit                          0.47   L/L   (0.36 - 0.50)  →  read 0.47 L/L [0.36, 0.5]
    r5-17v1 [UK plain VURF wide]  HAEMATOCRIT                          0.32   L/L   (0.36 - 0.50)   *  →  read 0.32 L/L [0.36, 0.5] L

**5× miss | blood-urea-nitrogen | "Harnstoff-N"**
    r5-9v2 [DE plain VFUR wide]  Harnstoff-N                          21   mg/dl   7 - 25
    r5-10v2 [DE plain VFUR wide]  Harnstoff-N                          18   mg/dl   [7 - 25]
    r5-13v2 [DE leaders VURF wide]  Harnstoff-N .......................   5   mg/dl   [7 - 25]   ↓

**5× range missed | US tight | lower only**
    r5-10v0 [US plain VFRU tab]  eGFR	81	>60 mL/min/1.73m2  →  read 81 mL/min/1.73m2
    r5-10v0 [US plain VFRU tab]  HDL Cholesterol	49	>40 mg/dL  →  read 49 mg/dL
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2

**5× range missed | DE bracket | lower only**
    r5-10v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       81   mL/min/1.73m2   > 60  →  read 81 mL/min/1.73m2
    r5-10v2 [DE plain VFUR wide]  HDL-Cholesterin                      49   mg/dl   >40  →  read 49 mg/dL
    r5-13v2 [DE leaders VURF wide]  eGFR (CKD-EPI) ....................   101   mL/min/1.73m2   >= 60  →  read 101 mL/min/1.73m2

**5× critical not caught (misread) | sodium-serum**
    r5-12v0 [US plain VFRU wide]  SODIUM                               76 Low   135 - 145 mmol/L  →  read 135 mmol/L [135, 145]
    r5-12v3 [ES plain VFUR tab]  Sodio	76	L	mmol/L	[135 - 145]  →  read 146 mmol/L [135, 145] H
    r5-12v4 [RO plain VFUR single]  Sodiu 76 mmol/L [135 - 145]  →  read 135 mmol/L [135, 145]

**4× unconverted | albumin-serum | g/L**
    r5-1v1 [UK plain VFUR single]  Albumin 39 g/L 35 - 50  →  read 39 g/L [35, 50]
    r5-13v1 [UK plain VFUR wide]  Albumin                              36   g/L   35 – 50  →  read 36 g/L [35, 50]
    r5-14v2 [UK plain VURF wide]  ALBUMIN                              28   g/L   35-50   LOW  →  read 28 g/L [35, 50] L

**4× unconverted | vitamin-d-25-oh | nmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 60 nmol/L [75, 250] L
    r5-14v2 [UK plain VURF wide]  25-OH VITAMIN D                      225   nmol/L   75-250  →  read 225 nmol/L [75, 250]
    r5-15v1 [UK plain VFUR wide]  Vitamin D                            107   nmol/L   [75 - 250]  →  read 107 nmol/L [75, 250]

**4× unconverted | testosterone-total | nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 31.2 nmol/L [9.2, 31.8]
    r5-13v1 [UK plain VFUR wide]  Testosterone                         10.7   nmol/L   9.2 – 31.8  →  read 10.7 nmol/L [9.2, 31.8]
    r5-14v2 [UK plain VURF wide]  TESTOSTERONE                         10.4   nmol/L   9.2-31.8  →  read 10.4 nmol/L [9.2, 31.8]

**4× unconverted | mchc | g/L**
    r5-2v2 [UK plain VFUR single]  MCHC 326 g/L 320-360  →  read 326 g/L [320, 360]
    r5-12v1 [UK plain VURF wide]  MCHC                                 327   g/L   (320 - 360)  →  read 327 g/L [320, 360]
    r5-22v1 [UK plain VURF tab]  MCHC	492	g/L	320 - 360	HIGH  →  read 492 g/L [320, 360] H

**4× date wrong | UK lines**
    r5-2v2  want 2026-08-03 read 2026-03-08
    r5-6v2  want 2026-08-01 read 2026-01-08
    r5-12v1  want 2026-04-21 read 2021-04-21

**4× range wrong | DE spaced | two-sided**
    r5-6v3 [DE twocol VFUR tab]  MCHC	35,900	g/dl	32,000 - 36,000  →  read 35.9 g/dL [32, ]
    r5-18v3 [DE unitspace VFUR single]  ALT (GPT) 5 * U / l 7 - 56  →  read 5 U/L [1, 56] H
    r5-18v3 [DE unitspace VFUR single]  GOT (AST) 22 U / l 10 - 40  →  read 22 U/L [1, 40]

**4× unconverted | hba1c | mmol/mol**
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38  →  read 21 mmol/mol [20, 38]
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 34 mmol/mol [20, 38]
    r5-14v2 [UK plain VURF wide]  HBA1C (IFCC)                         28   mmol/mol   20-38  →  read 28 mmol/mol [, 38]

**4× unconverted | total-cholesterol | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  TOTAL CHOLESTEROL                    3.49   mmol/L   <= 5.20  →  read 3.49 mmol/L [, 5.2]
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2  →  read 4.4 mmol/L [, 5.2]
    r5-22v1 [UK plain VURF tab]  Total cholesterol	4.7	mmol/L	<= 5.2  →  read 4.7 mmol/L [, 5.2]

**4× unconverted | ldl-cholesterol | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  LDL CHOLESTEROL                      3.93   HIGH   mmol/L   <2.60  →  read 3.93 mmol/L [, 2.6] H
    r5-9v1 [UK glue VFUR wide]  LDL cholesterol                      2.1mmol/L   <= 2.6  →  read 2.1 mmol/L [, 2.6]
    r5-12v1 [UK plain VURF wide]  LDL cholesterol                      1.2   mmol/L   < 2.6  →  read 1.2 mmol/L [, 2.6]

**4× unconverted | hdl-cholesterol | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  HDL CHOLESTEROL                      1.190   mmol/L   >1.030  →  read 1.19 mmol/L [1.03, ]
    r5-9v1 [UK glue VFUR wide]  HDL cholesterol                      1.29mmol/L   > 1.03  →  read 1.29 mmol/L [1.03, ]
    r5-12v1 [UK plain VURF wide]  HDL cholesterol                      1.29   mmol/L   >= 1.03  →  read 1.29 mmol/L [, 1.03] H

**4× unconverted | total-protein | g/L**
    r5-9v1 [UK glue VFUR wide]  Total protein                        54   L   g/L   60 - 83  →  read 54 g/L [60, 83] L
    r5-12v1 [UK plain VURF wide]  Total protein                        79   g/L   (60 - 83)  →  read 79 g/L [60, 83]
    r5-14v2 [UK plain VURF wide]  TOTAL PROTEIN                        64   g/L   60-83  →  read 64 g/L [60, 83]

**4× miss | uric-acid | "Harnsäure"**
    r5-10v2 [DE plain VFUR wide]  Harnsäure                            1,4   -   mg/dl   [2,5 - 7,0]
    r5-13v2 [DE leaders VURF wide]  Harnsäure .........................   291   µmol/l   [149 - 416]
    r5-19v2 [DE wrap VURF wide]  Harnsäure                            7,4   mg/dl   (2,5 - 7,0)   H

**4× flag missed | HL VFUR**
    r5-11v1 [US plain VFUR single]  VITAMIN D, 25-HYDROXY 22 L ng/mL 30 - 100  →  read 22 ng/mL
    r5-16v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       38   L   mL/min/1.73m2   > 60  →  read 38 mL/min/1.73m2 [, 60]
    r5-16v4 [RO plain VFUR single]  Testosteron total 186,00 L ng/dl 264,00 – 916,00  →  read 186 ng/dL [96, 916]

**4× unconverted | free-t4 | pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)  →  read 15.8 pmol/L [10.3, 23.2]
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2  →  read 18.4 pmol/L [10.3, 23.2]
    r5-22v1 [UK plain VURF tab]  Free T4	27.2	pmol/L	10.3 - 23.2	HIGH  →  read 27.2 pmol/L [10.3, 23.2] H

**4× unconverted | free-t3 | pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)  →  read 5.7 pmol/L [3.5, 6.5]
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 2.5 pmol/L [3.5, 6.5] L
    r5-22v1 [UK plain VURF tab]  Free T3	7.1	pmol/L	3.5 - 6.5	HIGH  →  read 7.1 pmol/L [3.5, 6.5] H

**4× range wrong | ES bracket | two-sided**
    r5-12v3 [ES plain VFUR tab]  Creatinina	0,43	L	mg/dL	[0,60 - 1,30]  →  read 0.43 mg/dL [, 1.3] L
    r5-12v3 [ES plain VFUR tab]  Nitrógeno ureico (BUN)	8	mg/dL	[7 - 25]  →  read 8 mg/dL [0.6, ]
    r5-12v3 [ES plain VFUR tab]  GOT (AST)	21	U/L	[10 - 40]  →  read 21 U/L [, 40]

**4× range wrong | UK tight | two-sided**
    r5-14v2 [UK plain VURF wide]  FASTING GLUCOSE                      3.7   mmol/L   3.9-5.5   LOW  →  read 3.7 mmol/L [, 3.9] L
    r5-14v2 [UK plain VURF wide]  HBA1C (IFCC)                         28   mmol/mol   20-38  →  read 28 mmol/mol [, 38]
    r5-14v2 [UK plain VURF wide]  BLOOD UREA NITROGEN                  34   mg/dL   7-25   HIGH  →  read 34 mg/dL [7, 20] H

**3× miss | ggt | "GGT"**
    r5-0v0 [US twocol VFRU wide]  GGT                                  25   8-61 U/L
    r5-4v0 [RO twocol VURF wide]  GGT                                  14   U/l   [8 - 61]
    r5-12v1 [UK plain VURF wide]  GGT                                  59   U/L   (8 - 61)

**3× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 30 % [20, 38]
    r5-13v1 [UK plain VFUR wide]  HbA1c                                16   mmol/mol   20 – 38  →  read 16 % [20, 38] L
    r5-23v1 [UK plain VFUR tab]  HbA1c (IFCC)	34	mmol/mol	20-38  →  read 34 % [20, 38]

**3× miss | wbc | "White cell count"**
    r5-1v1 [UK plain VFUR single]  White cell count 8.5 ×10⁹/L 4.0 - 11.0
    r5-10v1 [UK plain VFUR wide]  White cell count                     5.9   10*9/L   4.0 – 11.0
    r5-23v1 [UK plain VFUR tab]  White cell count	35.5	H	x10^9/L	4.0-11.0

**3× range wrong | US tight | lower only**
    r5-2v1 [US plain VFUR wide]  HDL Cholesterol                      42   mg/dL   > OR = 40  →  read 42 mg/dL [, 40] H
    r5-9v0 [US plain VFRU single]  HDL CHOLESTEROL 50 >40 mg/dL  →  read 50 mg/dL [, 40]
    r5-14v1 [US plain VFUR single]  EGFR 64 mL/min/1.73m2 >60  →  read 64 mL/min/1.73m2 [, 60] H

**3× range missed | UK tight | lower only**
    r5-2v2 [UK plain VFUR single]  HDL cholesterol 1.09 mmol/L > 1.03  →  read 42.41 mg/dL
    r5-14v2 [UK plain VURF wide]  EGFR                                 64   mL/min/1.73m2   >= 60  →  read 64 mL/min/1.73m2
    r5-23v1 [UK plain VFUR tab]  eGFR	86	mL/min/1.73m2	>60  →  read 86 mL/min/1.73m2

**3× unconverted | hemoglobin | g/l**
    r5-5v3 [DE plain VURF wide]  Hämoglobin                           216   g/l   120 - 175   ↑  →  read 216 g/L [120, 175] H
    r5-7v2 [DE plain VFUR wide]  Hämoglobin                           166   g/l   120-175  →  read 166 g/L [120, 175]
    r5-9v2 [DE plain VFUR wide]  Hämoglobin                           170   g/l   120 - 175  →  read 170 g/L [120, 175]

**3× unconverted | hematocrit | L/l**
    r5-5v3 [DE plain VURF wide]  Hämatokrit                           0,50   L/l   0,36 - 0,50  →  read 0.5 L/L [0.36, 0.5]
    r5-7v2 [DE plain VFUR wide]  Hämatokrit                           0,49   L/l   0,36-0,50  →  read 0.49 L/L [0.36, 0.5]
    r5-9v2 [DE plain VFUR wide]  Hämatokrit                           0,46   L/l   0,36 - 0,50  →  read 0.46 L/L [0.36, 0.5]

**3× unconverted | free-t4 | pmol/l**
    r5-5v3 [DE plain VURF wide]  fT4                                  16,5   pmol/l   10,3 - 23,2  →  read 16.5 pmol/l [10.3, 23.2]
    r5-7v2 [DE plain VFUR wide]  fT4                                  20,1   pmol/l   10,3-23,2  →  read 20.1 pmol/L [10.3, 23.2]
    r5-13v2 [DE leaders VURF wide]  Freies T4 .........................   18,4   pmol/l   [10,3 - 23,2]  →  read 18.4 pmol/L [10.3, 23.2]

**3× unconverted | vitamin-b12 | pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 591 pmol/l [148, 664]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 777 pmol/L [148, 664] H
    r5-13v2 [DE leaders VURF wide]  Vitamin B12 .......................   399   pmol/l   [148 - 664]  →  read 399 pmol/L [148, 664]

**3× unconverted | testosterone-total | nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 17.2 nmol/l [9.2, 31.8]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 13.8 nmol/L [9.2, 31.8]
    r5-13v2 [DE leaders VURF wide]  Testosteron .......................   10,7   nmol/l   [9,2 - 31,8]  →  read 10.7 nmol/L [9.2, 31.8]

**3× miss | mchc | "CHCM"**
    r5-5v4 [ES twocol VFUR wide]  CHCM                                 18,300   L   g/dL   [32,000 - 36,000]
    r5-10v3 [ES twocol FVUR single]  CHCM * 29,10 g/dL [32,00 - 36,00]
    r5-12v3 [ES plain VFUR tab]  CHCM	32,7	g/dL	[32,0 - 36,0]

**3× miss | vitamin-b12 | "Vitamin B12"**
    r5-6v2 [UK unitspace VURF single]  Vitamin B12 832 pmol / L 148 - 664 *
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664
    r5-19v2 [DE wrap VURF wide]  Vitamin B12                          241   pg/ml   (200 - 900)

**3× unconverted | glucose-fasting | mmol/l**
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 4 mmol/L [3.9, 5.5]
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5  →  read 4.5 mmol/L [3.9, 5.5]
    r5-13v2 [DE leaders VURF wide]  Glukose ...........................   1,7   mmol/l   [3,9 - 5,5]   ↓  →  read 1.7 mmol/L [3.9, 5.5] L

**3× miss | folate-serum | "Folsäure"**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3
    r5-8v2 [DE twocol VFUR wide]  Folsäure                             9,7   ng/ml   3,0-20,0
    r5-19v2 [DE wrap VURF wide]  Folsäure                             12,8   ng/ml   (3,0 - 20,0)

**3× wrong | sodium-serum | point plain | unit mmol/L**
    r5-12v0 [US plain VFRU wide]  SODIUM                               76 Low   135 - 145 mmol/L  →  read 135 mmol/L [135, 145]
    r5-22v0 [US plain VFUR single]  SODIUM 142 mmol/L 135 - 145  →  read 140 mmol/L [135, 145]
    r5-23v1 [UK plain VFUR tab]  Sodium	197	H	mmol/L	135-145  →  read 135 mmol/L

**3× range wrong | DE paren | two-sided**
    r5-12v2 [DE leaders VFUR single]  GLUCOSE ........................... 5,2 mmol/l (3,9 - 5,5)  →  read 93.6 mg/dL [69.6, 99]
    r5-12v2 [DE leaders VFUR single]  KREATININ ......................... 38 - µmol/l (53 - 115)  →  read 0.43 mg/dL [0.6, 1.1] L
    r5-16v2 [DE plain VFUR wide]  Hämoglobin                           15,8   g/dl   (12,0 - 17,5)  →  read 15.8 g/dL [12.6, 17.5]

**3× flag invented | HL VFUR**
    r5-14v1 [US plain VFUR single]  EGFR 64 mL/min/1.73m2 >60  →  read 64 mL/min/1.73m2 [, 60] H
    r5-14v1 [US plain VFUR single]  ALT 9 U/L 7-56  →  read 9 U/L [, 7] H
    r5-22v4 [RO unitspace VFUR wide]  HDL colesterol                       43   mg / dL   > 40  →  read 43 mg/dL [, 40] H

**3× not on the report | hemoglobin | read from "hemoglobin"**
    r5-19v0 [US plain]  hemoglobin = 5.2 g/dL
    r5-23v0 [US plain]  hemoglobin = 14.3 g/dL
    r5-23v3 [ES unitspace]  hemoglobin = 13.4 g/dL

**2× miss | total-bilirubin | "BILIRUBIN, TOTAL"**
    r5-0v0 [US twocol VFRU wide]  BILIRUBIN, TOTAL                     0.4   0.2-1.2 mg/dL
    r5-23v0 [US plain VFUR wide]  BILIRUBIN, TOTAL                     0.7   mg/dL   0.2 - 1.2

**2× miss | serum-iron | "Iron"**
    r5-0v0 [US twocol VFRU wide]  Iron                                 134   50-170 mcg/dL
    r5-23v0 [US plain VFUR wide]  Iron                                 92   mcg/dL   50 - 170

**2× miss | transferrin-saturation | "% SATURATION"**
    r5-0v0 [US twocol VFRU wide]  % SATURATION                         48   20-50 %
    r5-2v1 [US plain VFUR wide]  % SATURATION                         24   %   20-50

**2× miss | tsh | "TSH"**
    r5-0v0 [US twocol VFRU wide]  TSH                                  0.22 L   0.40-4.00 mIU/L
    r5-7v0 [US glue VFUR tab]  TSH	0.73uIU/mL	0.40-4.00

**2× miss | free-t3 | "Free T3"**
    r5-0v0 [US twocol VFRU wide]  Free T3                              3.0   2.3-4.2 pg/mL
    r5-21v1 [UK plain VURF wide]  Free T3                              4.9   pmol/L   3.5 - 6.5

**2× unconverted | serum-iron | µmol/L**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4  →  read 19 umol/L [9, 30.4]
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4  →  read 16.5 µmol/L [9, 30.4]

**2× miss | uric-acid | "Ácido úrico"**
    r5-1v3 [ES unitspace VURF wide]  Ácido úrico                          3,2   mg / dL   2,5 – 7,0
    r5-16v3 [ES plain FVUR single]  Ácido úrico 4,900 mg/dL [2,500 - 7,000]

**2× miss | uric-acid | "ACID URIC"**
    r5-1v4 [RO plain VFUR wide]  ACID URIC                            3,200   mg/dL   2,500-7,000
    r5-10v4 [RO plain VFUR wide]  ACID URIC                            1.400   ↓   mg/dL   2.500 – 7.000

**2× wrong | ldl-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  LDL cholesterol 2.5 mmol/L <= 2.6  →  read 46.8 mg/dL
    r5-11v2 [UK plain VURF single]  LDL CHOLESTEROL 2.3 mmol/L <= 2.6  →  read 43.1 mg/dL [, 46.8]

**2× miss | free-t3 | "T3 liber"**
    r5-4v0 [RO twocol VURF wide]  T3 liber                             4,0   pg/ml   [2,3 - 4,2]
    r5-14v0 [RO leaders VURF wide]  T3 liber ..........................   1,6   pg/mL   [2,3 - 4,2]   ↓

**2× wrong | hematocrit | point twocol | unit L/L**
    r5-4v2 [UK twocol VURF wide]  Haematocrit                          0.24   L/L   (0.36 - 0.50)   LOW  →  read 0.24 % [36, 50] L
    r5-8v0 [UK twocol VFUR wide]  HAEMATOCRIT                          0.319   LOW   L/L   0.360 – 0.500  →  read 0.319 % [27, 33] L

**2× wrong | mchc | point twocol | unit g/L**
    r5-4v2 [UK twocol VURF wide]  MCHC                                 350   g/L   (320 - 360)  →  read 350 g/dL [320, 360]
    r5-8v0 [UK twocol VFUR wide]  MCHC                                 342.0   g/L   320.0 – 360.0  →  read 342 g/dL [, 360]

**2× not on the report | albumin-serum | read from "albumin-serum"**
    r5-5v0 [RO leaders]  albumin-serum = 18.3 g/dL
    r5-22v0 [US plain]  albumin-serum = 5.6 g/dL

**2× miss | mchc | "MCHC"**
    r5-5v3 [DE plain VURF wide]  MCHC                                 183   g/l   320 - 360   ↓
    r5-10v1 [UK plain VFUR wide]  MCHC                                 291   L   g/L   320 – 360

**2× unconverted | free-t3 | pmol/l**
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 7.4 pmol/l [3.5, 6.5] H
    r5-7v2 [DE plain VFUR wide]  fT3                                  3,7   pmol/l   3,5-6,5  →  read 3.7 pmol/L [3.5, 6.5]

**2× flag invented | arrows VURF**
    r5-5v3 [DE plain VURF wide]  Vitamin D (25-OH)                    210   nmol/l   75 - 250  →  read 210 nmol/l [75, 250] H
    r5-14v0 [RO leaders VURF wide]  eGFR ..............................   64   mL/min/1.73m2   >= 60  →  read 64 mL/min/1.73m2 [, 60] H

…and 286 smaller groups.
