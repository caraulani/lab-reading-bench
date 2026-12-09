# Lab-report reader stress test

244 generated reports, 1792 rows with a known answer, seed 5, only kind=lines. Read in 198.7 s (814.2 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 1504 | 83.9% | 82.16–85.56% |
| unit | 0 | 0.0% | 0.00–0.21% |
| unconverted | 0 | 0.0% | 0.00–0.21% |
| wrong | 5 | 0.3% | 0.12–0.65% |
| miss | 283 | 15.8% | 14.18–17.55% |

- **Critical values:** 20 of 31 caught (64.5%, interval 46.95–78.88%); 11 lost because the row was not read, 0 because it was misread. False critical alarms: 0.
- **Rows that are not on the report:** 0 (of 1509 rows read).
- **Lab's flag:** ok 1493, missed 7, invented 4.
- **Reference range:** ok 1502, wrong 2.
- **Collection date:** ok 85, missed 12.
- **Crashes:** 147.
- **Wrong values printed in a unit that needs converting:** 4 of 5 (80.0%).
- **Format invariance** (5 printings of each set of results): of 438 markers, read right in every printing 185 (42.2%), right in some printings but not others 253 (57.8%), never right 0. Critical results caught in every printing: 0 of 8; caught in some printings only: 8.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 312 | 46.5% | 0.0% | 0.0% | 1.3% | 52.2% |
| DE | 380 | 68.4% | 0.0% | 0.0% | 0.0% | 31.6% |
| ES | 370 | 99.7% | 0.0% | 0.0% | 0.3% | 0.0% |
| US | 392 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| RO | 338 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 1792 | 83.9% | 0.0% | 0.0% | 0.3% | 15.8% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| leaders | 88 | 43.2% | 0.0% | 0.0% | 0.0% | 56.8% |
| plain | 1131 | 81.3% | 0.0% | 0.0% | 0.4% | 18.2% |
| twocol | 191 | 92.1% | 0.0% | 0.0% | 0.0% | 7.9% |
| unitspace | 176 | 93.2% | 0.0% | 0.0% | 0.0% | 6.8% |
| glue | 117 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| colon | 34 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| wrap | 55 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 438 | 40.9% | 0.0% | 0.0% | 0.9% | 58.2% |
| conventional | 1354 | 97.9% | 0.0% | 0.0% | 0.074% | 2.1% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 818 | 79.6% | 0.0% | 0.0% | 0.5% | 19.9% |
| comma | 974 | 87.6% | 0.0% | 0.0% | 0.1% | 12.3% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 180 | 61.7% | 0.0% | 0.0% | 0.6% | 37.8% |
| single | 479 | 83.3% | 0.0% | 0.0% | 0.0% | 16.7% |
| wide | 1133 | 87.7% | 0.0% | 0.0% | 0.4% | 11.9% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 476 | 78.6% | 0.0% | 0.0% | 0.2% | 21.2% |
| VFUR | 1030 | 81.9% | 0.0% | 0.0% | 0.4% | 17.7% |
| VFRU | 207 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| FVUR | 79 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| creatinine-serum | 31 | 77.4% | 0.0% | 0.0% | 0.0% | 22.6% |
| hba1c | 46 | 78.3% | 0.0% | 0.0% | 2.2% | 19.6% |
| calcium-total | 33 | 78.8% | 0.0% | 0.0% | 0.0% | 21.2% |
| potassium-serum | 38 | 78.9% | 0.0% | 0.0% | 0.0% | 21.1% |
| glucose-fasting | 43 | 79.1% | 0.0% | 0.0% | 0.0% | 20.9% |
| chloride-serum | 34 | 79.4% | 0.0% | 0.0% | 0.0% | 20.6% |
| rbc | 51 | 80.4% | 0.0% | 0.0% | 2.0% | 17.6% |
| sodium-serum | 46 | 80.4% | 0.0% | 0.0% | 0.0% | 19.6% |
| wbc | 46 | 80.4% | 0.0% | 0.0% | 0.0% | 19.6% |
| magnesium-serum | 41 | 80.5% | 0.0% | 0.0% | 0.0% | 19.5% |
| hs-crp | 41 | 80.5% | 0.0% | 0.0% | 0.0% | 19.5% |
| ldl-cholesterol | 41 | 80.5% | 0.0% | 0.0% | 0.0% | 19.5% |
| uric-acid | 36 | 80.6% | 0.0% | 0.0% | 0.0% | 19.4% |
| free-t4 | 36 | 80.6% | 0.0% | 0.0% | 2.8% | 16.7% |
| platelet-count | 47 | 80.9% | 0.0% | 0.0% | 0.0% | 19.1% |
| mch | 42 | 81.0% | 0.0% | 0.0% | 0.0% | 19.0% |
| blood-urea-nitrogen | 42 | 81.0% | 0.0% | 0.0% | 0.0% | 19.0% |
| egfr | 43 | 81.4% | 0.0% | 0.0% | 0.0% | 18.6% |
| triglycerides | 43 | 81.4% | 0.0% | 0.0% | 0.0% | 18.6% |
| phosphorus-serum | 38 | 81.6% | 0.0% | 0.0% | 0.0% | 18.4% |
| total-protein | 38 | 81.6% | 0.0% | 0.0% | 0.0% | 18.4% |
| testosterone-total | 50 | 82.0% | 0.0% | 0.0% | 2.0% | 16.0% |
| total-cholesterol | 34 | 82.4% | 0.0% | 0.0% | 0.0% | 17.6% |
| hdl-cholesterol | 48 | 83.3% | 0.0% | 0.0% | 0.0% | 16.7% |
| folate-serum | 49 | 83.7% | 0.0% | 0.0% | 0.0% | 16.3% |
| albumin-serum | 31 | 83.9% | 0.0% | 0.0% | 0.0% | 16.1% |
| vitamin-b12 | 53 | 84.9% | 0.0% | 0.0% | 0.0% | 15.1% |
| mcv | 48 | 85.4% | 0.0% | 0.0% | 0.0% | 14.6% |
| mchc | 48 | 85.4% | 0.0% | 0.0% | 0.0% | 14.6% |
| hematocrit | 56 | 85.7% | 0.0% | 0.0% | 0.0% | 14.3% |
| hemoglobin | 58 | 86.2% | 0.0% | 0.0% | 0.0% | 13.8% |
| free-t3 | 44 | 86.4% | 0.0% | 0.0% | 2.3% | 11.4% |
| vitamin-d-25-oh | 46 | 87.0% | 0.0% | 0.0% | 0.0% | 13.0% |
| tsh | 39 | 87.2% | 0.0% | 0.0% | 0.0% | 12.8% |
| serum-iron | 19 | 89.5% | 0.0% | 0.0% | 0.0% | 10.5% |
| ggt | 48 | 89.6% | 0.0% | 0.0% | 0.0% | 10.4% |
| alt | 62 | 90.3% | 0.0% | 0.0% | 0.0% | 9.7% |
| total-bilirubin | 56 | 91.1% | 0.0% | 0.0% | 0.0% | 8.9% |
| ferritin | 24 | 91.7% | 0.0% | 0.0% | 0.0% | 8.3% |
| transferrin-saturation | 24 | 91.7% | 0.0% | 0.0% | 0.0% | 8.3% |
| ast | 46 | 93.5% | 0.0% | 0.0% | 0.0% | 6.5% |
| alp | 53 | 94.3% | 0.0% | 0.0% | 0.0% | 5.7% |

## What went wrong, most common first

**147× crash | ENOENT: no such file or directory, open '/Users/jc/Projects/LifeFrom-open/lab-re**
    r5-24v0
    r5-24v1
    r5-24v2

**8× miss | mch | "MCH"**
    r5-1v1 [UK plain VFUR single]  MCH 31.1 pg 27.0 - 33.0
    r5-6v2 [UK unitspace VURF single]  MCH 27.2 pg 27.0 - 33.0
    r5-7v2 [DE plain VFUR wide]  MCH                                  35,9   ↑   pg   27,0-33,0

**7× miss | hba1c | "HbA1c"**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38

**7× miss | magnesium-serum | "Magnesium"**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99
    r5-7v2 [DE plain VFUR wide]  Magnesium                            0,74   mmol/l   0,70-0,99
    r5-10v2 [DE plain VFUR wide]  Magnesium                            1,8   mg/dl   [1,7 - 2,4]

**7× miss | mcv | "MCV"**
    r5-1v1 [UK plain VFUR single]  MCV 84.6 fL 80.0 - 100.0
    r5-6v2 [UK unitspace VURF single]  MCV 83.4 fL 80.0 - 100.0
    r5-8v0 [UK twocol VFUR wide]  MCV                                  80.20   fL   80.00 – 100.00

**7× date missed | UK lines**
    r5-1v1  want 2026-02-02 read null
    r5-6v2  want 2026-08-01 read null
    r5-8v0  want 2026-05-11 read null

**7× miss | mchc | "MCHC"**
    r5-6v2 [UK unitspace VURF single]  MCHC 359 g / L 320 - 360
    r5-8v0 [UK twocol VFUR wide]  MCHC                                 342.0   g/L   320.0 – 360.0
    r5-10v2 [DE plain VFUR wide]  MCHC                                 29,1   -   g/dl   [32,0 - 36,0]

**6× miss | vitamin-b12 | "Vitamin B12"**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664
    r5-6v2 [UK unitspace VURF single]  Vitamin B12 832 pmol / L 148 - 664 *
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664

**6× flag missed | arrows VFUR**
    r5-14v4 [ES unitspace VFUR wide]  Glucosa                              67,00   ↓   mg / dL   [70,00 - 99,00]  →  read 67 mg/dL [70, 99]
    r5-14v4 [ES unitspace VFUR wide]  Nitrógeno ureico (BUN)               34,00   ↑   mg / dL   [7,00 - 25,00]  →  read 34 mg/dL [7, 25]
    r5-14v4 [ES unitspace VFUR wide]  Sodio                                130,00   ↓   mmol / L   [135,00 - 145,00]  →  read 130 mmol/L [135, 145]

**5× miss | glucose-fasting | "Glucose"**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5
    r5-10v2 [DE plain VFUR wide]  Glucose                              67   -   mg/dl   [70 - 99]

**5× miss | calcium-total | "Calcium"**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57
    r5-10v2 [DE plain VFUR wide]  Calcium                              9,4   mg/dl   [8,6 - 10,3]
    r5-13v2 [DE leaders VURF wide]  Calcium ...........................   3,77   mmol/l   [2,15 - 2,57]   ↑

**5× miss | albumin-serum | "Albumin"**
    r5-1v1 [UK plain VFUR single]  Albumin 39 g/L 35 - 50
    r5-7v2 [DE plain VFUR wide]  Albumin                              36   g/l   35-50
    r5-10v2 [DE plain VFUR wide]  Albumin                              2,5   -   g/dl   [3,5 - 5,0]

**5× miss | hs-crp | "hsCRP"**
    r5-1v1 [UK plain VFUR single]  hsCRP 2.7 mg/L <= 3.0
    r5-7v2 [DE plain VFUR wide]  hsCRP                                2,6   mg/l   bis 3,0
    r5-10v2 [DE plain VFUR wide]  hsCRP                                2,4   mg/l   < 3,0

**5× date missed | DE lines**
    r5-7v2  want 2026-08-23 read null
    r5-9v2  want 2026-03-14 read null
    r5-10v2  want 2026-08-07 read null

**4× miss | creatinine-serum | "Creatinine"**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)
    r5-22v1 [UK plain VURF tab]  Creatinine	43	µmol/L	53 - 115	LOW

**4× miss | egfr | "eGFR"**
    r5-1v1 [UK plain VFUR single]  eGFR 107 mL/min/1.73m2 > 60
    r5-12v1 [UK plain VURF wide]  eGFR                                 107   mL/min/1.73m2   >60
    r5-22v1 [UK plain VURF tab]  eGFR	94	mL/min/1.73m2	>60

**4× miss | sodium-serum | "Sodium"**
    r5-1v1 [UK plain VFUR single]  Sodium 137 mmol/L 135 - 145
    r5-12v1 [UK plain VURF wide]  Sodium                               76   mmol/L   (135 - 145)
    r5-22v1 [UK plain VURF tab]  Sodium	142	mmol/L	135 - 145

**4× miss | phosphorus-serum | "Phosphate"**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)
    r5-22v1 [UK plain VURF tab]  Phosphate	1.65	mmol/L	0.81 - 1.45	HIGH

**4× miss | hemoglobin | "Haemoglobin"**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175
    r5-6v2 [UK unitspace VURF single]  Haemoglobin 248 g / L 120 - 175 *
    r5-12v1 [UK plain VURF wide]  Haemoglobin                          186   g/L   (120 - 175)

**4× miss | hematocrit | "Haematocrit"**
    r5-6v2 [UK unitspace VURF single]  Haematocrit 0.58 L / L 0.36 - 0.50 *
    r5-12v1 [UK plain VURF wide]  Haematocrit                          0.47   L/L   (0.36 - 0.50)
    r5-22v1 [UK plain VURF tab]  Haematocrit	0.44	L/L	0.36 - 0.50

**4× miss | blood-urea-nitrogen | "Harnstoff-N"**
    r5-7v2 [DE plain VFUR wide]  Harnstoff-N                          20   mg/dl   7-25
    r5-9v2 [DE plain VFUR wide]  Harnstoff-N                          21   mg/dl   7 - 25
    r5-10v2 [DE plain VFUR wide]  Harnstoff-N                          18   mg/dl   [7 - 25]

**4× miss | uric-acid | "Harnsäure"**
    r5-7v2 [DE plain VFUR wide]  Harnsäure                            190   µmol/l   149-416
    r5-9v2 [DE plain VFUR wide]  Harnsäure                            399   µmol/l   149 - 416
    r5-10v2 [DE plain VFUR wide]  Harnsäure                            1,4   -   mg/dl   [2,5 - 7,0]

**4× miss | sodium-serum | "Natrium"**
    r5-7v2 [DE plain VFUR wide]  Natrium                              130   ↓   mmol/l   135-145
    r5-9v2 [DE plain VFUR wide]  Natrium                              133   -   mmol/l   135 - 145
    r5-10v2 [DE plain VFUR wide]  Natrium                              149   +   mmol/l   [135 - 145]

**4× miss | potassium-serum | "Kalium"**
    r5-7v2 [DE plain VFUR wide]  Kalium                               4,6   mmol/l   3,5-5,1
    r5-9v2 [DE plain VFUR wide]  Kalium                               2,8   -   mmol/l   3,5 - 5,1
    r5-10v2 [DE plain VFUR wide]  Kalium                               4,2   mmol/l   [3,5 - 5,1]

**4× miss | tsh | "TSH"**
    r5-7v2 [DE plain VFUR wide]  TSH                                  0,730   µU/ml   0,40-4,00
    r5-12v1 [UK plain VURF wide]  TSH                                  1.93   mIU/L   (0.40 - 4.00)
    r5-13v2 [DE leaders VURF wide]  TSH ...............................   1,63   µU/ml   [0,40 - 4,00]

**3× miss | potassium-serum | "Potassium"**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1
    r5-12v1 [UK plain VURF wide]  Potassium                            4.8   mmol/L   (3.5 - 5.1)
    r5-23v1 [UK plain VFUR tab]  Potassium	3.4	L	mmol/L	3.5-5.1

**3× miss | chloride-serum | "Chloride"**
    r5-1v1 [UK plain VFUR single]  Chloride 104 mmol/L 98 - 107
    r5-12v1 [UK plain VURF wide]  Chloride                             101   mmol/L   (98 - 107)
    r5-22v1 [UK plain VURF tab]  Chloride	124	mmol/L	98 - 107	HIGH

**3× miss | wbc | "White cell count"**
    r5-1v1 [UK plain VFUR single]  White cell count 8.5 ×10⁹/L 4.0 - 11.0
    r5-6v2 [UK unitspace VURF single]  White cell count 10.1 x10^9 / L 4.0 - 11.0
    r5-23v1 [UK plain VFUR tab]  White cell count	35.5	H	x10^9/L	4.0-11.0

**3× miss | rbc | "RBC"**
    r5-1v1 [UK plain VFUR single]  RBC 5.35 10*12/L 4.20 - 5.90
    r5-6v2 [UK unitspace VURF single]  RBC 5.69 10*12 / L 4.20 - 5.90
    r5-22v1 [UK plain VURF tab]  RBC	4.88	x10^12/L	4.20 - 5.90

**3× miss | vitamin-d-25-oh | "Vitamin D"**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250
    r5-6v2 [UK unitspace VURF single]  Vitamin D 52 nmol / L 75 - 250 *
    r5-23v1 [UK plain VFUR tab]  Vitamin D	215	nmol/L	75-250

**3× miss | testosterone-total | "Testosterone"**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8
    r5-6v2 [UK unitspace VURF single]  Testosterone 6.4 nmol / L 9.2 - 31.8 *
    r5-23v1 [UK plain VFUR tab]  Testosterone	10.5	nmol/L	9.2-31.8

**3× miss | chloride-serum | "Chlorid"**
    r5-7v2 [DE plain VFUR wide]  Chlorid                              102   mmol/l   98-107
    r5-10v2 [DE plain VFUR wide]  Chlorid                              103   mmol/l   [98 - 107]
    r5-13v2 [DE leaders VURF wide]  Chlorid ...........................   106   mmol/l   [98 - 107]

**3× miss | hemoglobin | "Hämoglobin"**
    r5-7v2 [DE plain VFUR wide]  Hämoglobin                           166   g/l   120-175
    r5-9v2 [DE plain VFUR wide]  Hämoglobin                           170   g/l   120 - 175
    r5-10v2 [DE plain VFUR wide]  Hämoglobin                           14,0   g/dl   [12,0 - 17,5]

**3× miss | platelet-count | "Thrombozyten"**
    r5-7v2 [DE plain VFUR wide]  Thrombozyten                         455   ↑   Tsd/µl   150-400
    r5-9v2 [DE plain VFUR wide]  Thrombozyten                         75   -   Tsd/µl   150 - 400
    r5-10v2 [DE plain VFUR wide]  Thrombozyten                         395   Tsd/µl   [150 - 400]

**3× miss | folate-serum | "Folsäure"**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3
    r5-10v2 [DE plain VFUR wide]  Folsäure                             3,6   ng/ml   [3,0 - 20,0]
    r5-13v2 [DE leaders VURF wide]  Folsäure ..........................   22,4   nmol/l   [6,8 - 45,3]

**3× miss | testosterone-total | "Testosteron"**
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8
    r5-10v2 [DE plain VFUR wide]  Testosteron                          638   ng/dl   [264 - 916]
    r5-13v2 [DE leaders VURF wide]  Testosteron .......................   10,7   nmol/l   [9,2 - 31,8]

**3× miss | wbc | "WBC"**
    r5-8v0 [UK twocol VFUR wide]  WBC                                  6.20   ×10⁹/L   4.00 – 11.00
    r5-12v1 [UK plain VURF wide]  WBC                                  6.5   ×10⁹/L   (4.0 - 11.0)
    r5-22v1 [UK plain VURF tab]  WBC	43.7	×10⁹/L	4.0 - 11.0	HIGH

**3× critical not caught (row missed) | platelet-count**
    r5-8v0 [UK twocol VFUR wide]  PLATELETS                            28.0   LOW   x10^9/L   150.0 – 400.0
    r5-12v1 [UK plain VURF wide]  Platelet count                       1149   x10^9/L   (150 - 400)
    r5-12v2 [DE leaders VFUR single]  THROMBOZYTEN ...................... 1149 + /nl (150 - 400)

**3× flag invented | none VFUR**
    r5-8v2 [DE twocol VFUR wide]  LDL-Cholesterin                      152   mg/dl   bis 100  →  read 152 mg/dL [, 100] H
    r5-8v2 [DE twocol VFUR wide]  Hämatokrit                           31,9   %   36,0-50,0  →  read 31.9 % [36, 50] L
    r5-8v2 [DE twocol VFUR wide]  Thrombozyten                         28   Tsd/µl   150-400  →  read 28 Thousand/uL [150, 400] L

**3× miss | egfr | "eGFR (CKD-EPI)"**
    r5-9v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       63   mL/min/1.73m2   >= 60
    r5-10v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       81   mL/min/1.73m2   > 60
    r5-13v2 [DE leaders VURF wide]  eGFR (CKD-EPI) ....................   101   mL/min/1.73m2   >= 60

**3× critical not caught (row missed) | alt**
    r5-11v2 [UK plain VURF single]  ALANINE AMINOTRANSFERASE 662 U/L 7 – 56
    r5-12v1 [UK plain VURF wide]  Alanine aminotransferase             665   U/L   (7 - 56)
    r5-12v2 [DE leaders VFUR single]  ALT (GPT) ......................... 665 + U/l (7 - 56)

**3× miss | blood-urea-nitrogen | "Blood urea nitrogen"**
    r5-12v1 [UK plain VURF wide]  Blood urea nitrogen                  8   mg/dL   (7 - 25)
    r5-22v1 [UK plain VURF tab]  Blood urea nitrogen	9	mg/dL	7 - 25
    r5-23v1 [UK plain VFUR tab]  Blood urea nitrogen	14	mg/dL	7-25

**3× critical not caught (row missed) | sodium-serum**
    r5-12v1 [UK plain VURF wide]  Sodium                               76   mmol/L   (135 - 145)
    r5-12v2 [DE leaders VFUR single]  NATRIUM ........................... 76 - mmol/l (135 - 145)
    r5-23v1 [UK plain VFUR tab]  Sodium	197	H	mmol/L	135-145

**3× miss | total-protein | "Total protein"**
    r5-12v1 [UK plain VURF wide]  Total protein                        79   g/L   (60 - 83)
    r5-22v1 [UK plain VURF tab]  Total protein	71	g/L	60 - 83
    r5-23v1 [UK plain VFUR tab]  Total protein	71	g/L	60-83

**3× miss | alt | "Alanine aminotransferase"**
    r5-12v1 [UK plain VURF wide]  Alanine aminotransferase             665   U/L   (7 - 56)
    r5-22v1 [UK plain VURF tab]  Alanine aminotransferase	31	U/L	7 - 56
    r5-23v1 [UK plain VFUR tab]  Alanine aminotransferase	18	U/L	7-56

**3× miss | ggt | "GGT"**
    r5-12v1 [UK plain VURF wide]  GGT                                  59   U/L   (8 - 61)
    r5-12v2 [DE leaders VFUR single]  GGT ............................... 59 U/l (8 - 61)
    r5-22v1 [UK plain VURF tab]  GGT	68	U/L	8 - 61	HIGH

**3× miss | total-cholesterol | "Total cholesterol"**
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2
    r5-22v1 [UK plain VURF tab]  Total cholesterol	4.7	mmol/L	<= 5.2
    r5-23v1 [UK plain VFUR tab]  Total cholesterol	4.0	mmol/L	< 5.2

**3× miss | ldl-cholesterol | "LDL cholesterol"**
    r5-12v1 [UK plain VURF wide]  LDL cholesterol                      1.2   mmol/L   < 2.6
    r5-22v1 [UK plain VURF tab]  LDL cholesterol	2.0	mmol/L	<2.6
    r5-23v1 [UK plain VFUR tab]  LDL cholesterol	2.3	mmol/L	<2.6

**3× miss | hdl-cholesterol | "HDL cholesterol"**
    r5-12v1 [UK plain VURF wide]  HDL cholesterol                      1.29   mmol/L   >= 1.03
    r5-22v1 [UK plain VURF tab]  HDL cholesterol	1.11	mmol/L	>= 1.03
    r5-23v1 [UK plain VFUR tab]  HDL cholesterol	1.27	mmol/L	> 1.03

**3× miss | triglycerides | "Triglycerides"**
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69
    r5-22v1 [UK plain VURF tab]  Triglycerides	1.31	mmol/L	<1.69
    r5-23v1 [UK plain VFUR tab]  Triglycerides	1.45	mmol/L	<1.69

**3× miss | free-t4 | "Free T4"**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)
    r5-22v1 [UK plain VURF tab]  Free T4	27.2	pmol/L	10.3 - 23.2	HIGH
    r5-23v1 [UK plain VFUR tab]  Free T4	19.4	pmol/L	10.3-23.2

**3× miss | free-t3 | "Free T3"**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)
    r5-22v1 [UK plain VURF tab]  Free T3	7.1	pmol/L	3.5 - 6.5	HIGH
    r5-23v1 [UK plain VFUR tab]  Free T3	3.7	pmol/L	3.5-6.5

**2× miss | uric-acid | "Uric acid"**
    r5-1v1 [UK plain VFUR single]  Uric acid 190 µmol/L 149 - 416
    r5-22v1 [UK plain VURF tab]  Uric acid	333	µmol/L	149 - 416

**2× miss | platelet-count | "Platelet count"**
    r5-1v1 [UK plain VFUR single]  Platelet count 340 ×10⁹/L 150 - 400
    r5-12v1 [UK plain VURF wide]  Platelet count                       1149   x10^9/L   (150 - 400)

**2× miss | serum-iron | "Iron"**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4

**2× miss | ferritin | "Ferritin"**
    r5-1v1 [UK plain VFUR single]  Ferritin 150 µg/L 30 - 300
    r5-23v1 [UK plain VFUR tab]  Ferritin	138	µg/L	30-300

**2× miss | transferrin-saturation | "Transferrin saturation"**
    r5-1v1 [UK plain VFUR single]  Transferrin saturation 35 % 20 - 50
    r5-23v1 [UK plain VFUR tab]  Transferrin saturation	47	%	20-50

**2× miss | platelet-count | "Platelets"**
    r5-6v2 [UK unitspace VURF single]  Platelets 276 ×10⁹ / L 150 - 400
    r5-23v1 [UK plain VFUR tab]  Platelets	175	10*9/L	150-400

**2× miss | folate-serum | "Serum folate"**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3
    r5-23v1 [UK plain VFUR tab]  Serum folate	19.9	nmol/L	6.8-45.3

**2× miss | glucose-fasting | "Glukose"**
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5
    r5-13v2 [DE leaders VURF wide]  Glukose ...........................   1,7   mmol/l   [3,9 - 5,5]   ↓

**2× miss | creatinine-serum | "Kreatinin"**
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115
    r5-13v2 [DE leaders VURF wide]  Kreatinin .........................   217   µmol/l   [53 - 115]   ↑

**2× miss | calcium-total | "Kalzium"**
    r5-7v2 [DE plain VFUR wide]  Kalzium                              2,32   mmol/l   2,15-2,57
    r5-9v2 [DE plain VFUR wide]  Kalzium                              2,37   mmol/l   2,15 - 2,57

**2× miss | total-protein | "Gesamtprotein"**
    r5-7v2 [DE plain VFUR wide]  Gesamtprotein                        126   ↑   g/l   60-83
    r5-9v2 [DE plain VFUR wide]  Gesamtprotein                        54   -   g/l   60 - 83

**2× miss | wbc | "Leukozyten"**
    r5-7v2 [DE plain VFUR wide]  Leukozyten                           10,8   /nl   4,0-11,0
    r5-10v2 [DE plain VFUR wide]  Leukozyten                           5,9   G/l   [4,0 - 11,0]

**2× miss | rbc | "Erythrozyten"**
    r5-7v2 [DE plain VFUR wide]  Erythrozyten                         4,33   T/l   4,20-5,90
    r5-10v2 [DE plain VFUR wide]  Erythrozyten                         3,65   -   Mio/µl   [4,20 - 5,90]

**2× miss | hematocrit | "Hämatokrit"**
    r5-7v2 [DE plain VFUR wide]  Hämatokrit                           0,49   L/l   0,36-0,50
    r5-9v2 [DE plain VFUR wide]  Hämatokrit                           0,46   L/l   0,36 - 0,50

**2× miss | total-cholesterol | "TOTAL CHOLESTEROL"**
    r5-8v0 [UK twocol VFUR wide]  TOTAL CHOLESTEROL                    3.49   mmol/L   <= 5.20
    r5-11v2 [UK plain VURF single]  TOTAL CHOLESTEROL 6.9 mmol/L <5.2

**2× miss | ldl-cholesterol | "LDL CHOLESTEROL"**
    r5-8v0 [UK twocol VFUR wide]  LDL CHOLESTEROL                      3.93   HIGH   mmol/L   <2.60
    r5-11v2 [UK plain VURF single]  LDL CHOLESTEROL 2.3 mmol/L <= 2.6

**2× miss | hdl-cholesterol | "HDL CHOLESTEROL"**
    r5-8v0 [UK twocol VFUR wide]  HDL CHOLESTEROL                      1.190   mmol/L   >1.030
    r5-11v2 [UK plain VURF single]  HDL CHOLESTEROL 1.29 mmol/L > 1.03

**2× miss | triglycerides | "TRIGLYCERIDES"**
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690
    r5-11v2 [UK plain VURF single]  TRIGLYCERIDES 0.86 mmol/L <1.69

**2× miss | vitamin-d-25-oh | "25-OH VITAMIN D"**
    r5-8v0 [UK twocol VFUR wide]  25-OH VITAMIN D                      102.3   nmol/L   75.0 – 250.0
    r5-11v2 [UK plain VURF single]  25-OH VITAMIN D 55 nmol/L 75 – 250

**2× miss | vitamin-b12 | "VITAMIN B12"**
    r5-8v0 [UK twocol VFUR wide]  VITAMIN B12                          217.7   pmol/L   148.0 – 664.0
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664

**2× miss | testosterone-total | "TESTOSTERONE"**
    r5-8v0 [UK twocol VFUR wide]  TESTOSTERONE                         12.84   nmol/L   9.20 – 31.80
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8

**2× miss | ldl-cholesterol | "LDL-Cholesterin"**
    r5-9v2 [DE plain VFUR wide]  LDL-Cholesterin                      2,1   mmol/l   < 2,6
    r5-10v2 [DE plain VFUR wide]  LDL-Cholesterin                      60   mg/dl   < 100

**2× miss | hdl-cholesterol | "HDL-Cholesterin"**
    r5-9v2 [DE plain VFUR wide]  HDL-Cholesterin                      1,29   mmol/l   > 1,03
    r5-10v2 [DE plain VFUR wide]  HDL-Cholesterin                      49   mg/dl   >40

**2× miss | triglycerides | "Triglyceride"**
    r5-9v2 [DE plain VFUR wide]  Triglyceride                         1,39   mmol/l   bis 1,69
    r5-10v2 [DE plain VFUR wide]  Triglyceride                         169   +   mg/dl   < 150

**2× miss | phosphorus-serum | "Phosphat"**
    r5-10v2 [DE plain VFUR wide]  Phosphat                             3,0   mg/dl   [2,5 - 4,5]
    r5-13v2 [DE leaders VURF wide]  Phosphat ..........................   1,55   mmol/l   [0,81 - 1,45]   ↑

**2× miss | total-bilirubin | "Bilirubin"**
    r5-12v1 [UK plain VURF wide]  Bilirubin                            14   µmol/L   (3 - 21)
    r5-22v1 [UK plain VURF tab]  Bilirubin	7	µmol/L	3 - 21

**2× miss | ast | "AST"**
    r5-12v1 [UK plain VURF wide]  AST                                  21   U/L   (10 - 40)
    r5-23v1 [UK plain VFUR tab]  AST	63	H	U/L	10-40

**2× miss | rbc | "Red cell count"**
    r5-12v1 [UK plain VURF wide]  Red cell count                       3.76   10*12/L   (4.20 - 5.90)
    r5-23v1 [UK plain VFUR tab]  Red cell count	4.41	x10^12/L	4.20-5.90

…and 62 smaller groups.
