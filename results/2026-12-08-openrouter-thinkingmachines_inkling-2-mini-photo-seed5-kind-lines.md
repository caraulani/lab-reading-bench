# Lab-report reader stress test

244 generated reports, 1792 rows with a known answer, seed 5, only kind=lines. Read in 248.1 s (1016.9 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 1259 | 70.3% | 68.10–72.33% |
| unit | 0 | 0.0% | 0.00–0.21% |
| unconverted | 0 | 0.0% | 0.00–0.21% |
| wrong | 0 | 0.0% | 0.00–0.21% |
| miss | 533 | 29.7% | 27.67–31.90% |

- **Critical values:** 19 of 31 caught (61.3%, interval 43.82–76.27%); 12 lost because the row was not read, 0 because it was misread. False critical alarms: 0.
- **Rows that are not on the report:** 1 (of 1260 rows read).
- **Lab's flag:** ok 1259.
- **Reference range:** ok 1259.
- **Collection date:** ok 72, missed 25.
- **Crashes:** 147.
- **Format invariance** (5 printings of each set of results): of 438 markers, read right in every printing 75 (17.1%), right in some printings but not others 363 (82.9%), never right 0. Critical results caught in every printing: 0 of 8; caught in some printings only: 8.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 312 | 10.6% | 0.0% | 0.0% | 0.0% | 89.4% |
| DE | 380 | 45.5% | 0.0% | 0.0% | 0.0% | 54.5% |
| ES | 370 | 90.8% | 0.0% | 0.0% | 0.0% | 9.2% |
| RO | 338 | 96.2% | 0.0% | 0.0% | 0.0% | 3.8% |
| US | 392 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 1792 | 70.3% | 0.0% | 0.0% | 0.0% | 29.7% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| leaders | 88 | 43.2% | 0.0% | 0.0% | 0.0% | 56.8% |
| glue | 117 | 51.3% | 0.0% | 0.0% | 0.0% | 48.7% |
| plain | 1131 | 66.7% | 0.0% | 0.0% | 0.0% | 33.3% |
| twocol | 191 | 80.6% | 0.0% | 0.0% | 0.0% | 19.4% |
| unitspace | 176 | 93.2% | 0.0% | 0.0% | 0.0% | 6.8% |
| colon | 34 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| wrap | 55 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 438 | 9.6% | 0.0% | 0.0% | 0.0% | 90.4% |
| conventional | 1354 | 89.9% | 0.0% | 0.0% | 0.0% | 10.1% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 818 | 65.8% | 0.0% | 0.0% | 0.0% | 34.2% |
| comma | 974 | 74.0% | 0.0% | 0.0% | 0.0% | 26.0% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 180 | 57.2% | 0.0% | 0.0% | 0.0% | 42.8% |
| wide | 1133 | 69.8% | 0.0% | 0.0% | 0.0% | 30.2% |
| single | 479 | 76.2% | 0.0% | 0.0% | 0.0% | 23.8% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| FVUR | 79 | 57.0% | 0.0% | 0.0% | 0.0% | 43.0% |
| VURF | 476 | 64.1% | 0.0% | 0.0% | 0.0% | 35.9% |
| VFUR | 1030 | 68.2% | 0.0% | 0.0% | 0.0% | 31.8% |
| VFRU | 207 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| calcium-total | 33 | 60.6% | 0.0% | 0.0% | 0.0% | 39.4% |
| glucose-fasting | 43 | 62.8% | 0.0% | 0.0% | 0.0% | 37.2% |
| potassium-serum | 38 | 63.2% | 0.0% | 0.0% | 0.0% | 36.8% |
| uric-acid | 36 | 63.9% | 0.0% | 0.0% | 0.0% | 36.1% |
| blood-urea-nitrogen | 42 | 64.3% | 0.0% | 0.0% | 0.0% | 35.7% |
| creatinine-serum | 31 | 64.5% | 0.0% | 0.0% | 0.0% | 35.5% |
| egfr | 43 | 65.1% | 0.0% | 0.0% | 0.0% | 34.9% |
| hba1c | 46 | 65.2% | 0.0% | 0.0% | 0.0% | 34.8% |
| sodium-serum | 46 | 65.2% | 0.0% | 0.0% | 0.0% | 34.8% |
| wbc | 46 | 65.2% | 0.0% | 0.0% | 0.0% | 34.8% |
| phosphorus-serum | 38 | 65.8% | 0.0% | 0.0% | 0.0% | 34.2% |
| total-protein | 38 | 65.8% | 0.0% | 0.0% | 0.0% | 34.2% |
| magnesium-serum | 41 | 65.9% | 0.0% | 0.0% | 0.0% | 34.1% |
| hs-crp | 41 | 65.9% | 0.0% | 0.0% | 0.0% | 34.1% |
| chloride-serum | 34 | 67.6% | 0.0% | 0.0% | 0.0% | 32.4% |
| albumin-serum | 31 | 67.7% | 0.0% | 0.0% | 0.0% | 32.3% |
| ldl-cholesterol | 41 | 68.3% | 0.0% | 0.0% | 0.0% | 31.7% |
| serum-iron | 19 | 68.4% | 0.0% | 0.0% | 0.0% | 31.6% |
| mchc | 48 | 68.8% | 0.0% | 0.0% | 0.0% | 31.3% |
| folate-serum | 49 | 69.4% | 0.0% | 0.0% | 0.0% | 30.6% |
| free-t4 | 36 | 69.4% | 0.0% | 0.0% | 0.0% | 30.6% |
| triglycerides | 43 | 69.8% | 0.0% | 0.0% | 0.0% | 30.2% |
| vitamin-b12 | 53 | 69.8% | 0.0% | 0.0% | 0.0% | 30.2% |
| testosterone-total | 50 | 70.0% | 0.0% | 0.0% | 0.0% | 30.0% |
| rbc | 51 | 70.6% | 0.0% | 0.0% | 0.0% | 29.4% |
| mch | 42 | 71.4% | 0.0% | 0.0% | 0.0% | 28.6% |
| vitamin-d-25-oh | 46 | 71.7% | 0.0% | 0.0% | 0.0% | 28.3% |
| tsh | 39 | 71.8% | 0.0% | 0.0% | 0.0% | 28.2% |
| platelet-count | 47 | 72.3% | 0.0% | 0.0% | 0.0% | 27.7% |
| hemoglobin | 58 | 72.4% | 0.0% | 0.0% | 0.0% | 27.6% |
| hdl-cholesterol | 48 | 72.9% | 0.0% | 0.0% | 0.0% | 27.1% |
| hematocrit | 56 | 73.2% | 0.0% | 0.0% | 0.0% | 26.8% |
| ferritin | 24 | 75.0% | 0.0% | 0.0% | 0.0% | 25.0% |
| transferrin-saturation | 24 | 75.0% | 0.0% | 0.0% | 0.0% | 25.0% |
| free-t3 | 44 | 75.0% | 0.0% | 0.0% | 0.0% | 25.0% |
| mcv | 48 | 75.0% | 0.0% | 0.0% | 0.0% | 25.0% |
| alt | 62 | 75.8% | 0.0% | 0.0% | 0.0% | 24.2% |
| ggt | 48 | 77.1% | 0.0% | 0.0% | 0.0% | 22.9% |
| alp | 53 | 77.4% | 0.0% | 0.0% | 0.0% | 22.6% |
| total-bilirubin | 56 | 78.6% | 0.0% | 0.0% | 0.0% | 21.4% |
| total-cholesterol | 34 | 79.4% | 0.0% | 0.0% | 0.0% | 20.6% |
| ast | 46 | 80.4% | 0.0% | 0.0% | 0.0% | 19.6% |

## What went wrong, most common first

**147× crash | ENOENT: no such file or directory, open '/Users/jc/Projects/LifeFrom-open/lab-re**
    r5-24v0
    r5-24v1
    r5-24v2

**14× date missed | UK lines**
    r5-1v1  want 2026-02-02 read null
    r5-4v2  want 2026-04-21 read null
    r5-6v2  want 2026-08-01 read null

**12× miss | mchc | "MCHC"**
    r5-4v2 [UK twocol VURF wide]  MCHC                                 350   g/L   (320 - 360)
    r5-5v3 [DE plain VURF wide]  MCHC                                 183   g/l   320 - 360   ↓
    r5-6v2 [UK unitspace VURF single]  MCHC 359 g / L 320 - 360

**11× miss | hba1c | "HbA1c"**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38

**11× miss | magnesium-serum | "Magnesium"**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99
    r5-7v2 [DE plain VFUR wide]  Magnesium                            0,74   mmol/l   0,70-0,99
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99

**11× miss | vitamin-b12 | "Vitamin B12"**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664
    r5-6v2 [UK unitspace VURF single]  Vitamin B12 832 pmol / L 148 - 664 *

**10× miss | mcv | "MCV"**
    r5-1v1 [UK plain VFUR single]  MCV 84.6 fL 80.0 - 100.0
    r5-5v3 [DE plain VURF wide]  MCV                                  145,6   fl   80,0 - 100,0   ↑
    r5-6v2 [UK unitspace VURF single]  MCV 83.4 fL 80.0 - 100.0

**10× miss | mch | "MCH"**
    r5-1v1 [UK plain VFUR single]  MCH 31.1 pg 27.0 - 33.0
    r5-6v2 [UK unitspace VURF single]  MCH 27.2 pg 27.0 - 33.0
    r5-7v2 [DE plain VFUR wide]  MCH                                  35,9   ↑   pg   27,0-33,0

**9× miss | tsh | "TSH"**
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]
    r5-4v2 [UK twocol VURF wide]  TSH                                  3.33   mIU/L   (0.40 - 4.00)
    r5-7v2 [DE plain VFUR wide]  TSH                                  0,730   µU/ml   0,40-4,00

**9× date missed | DE lines**
    r5-0v2  want 2026-06-06 read null
    r5-5v3  want 2026-02-20 read null
    r5-7v2  want 2026-08-23 read null

**9× miss | calcium-total | "Calcium"**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57
    r5-9v1 [UK glue VFUR wide]  Calcium                              2.37mmol/L   2.15 - 2.57
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57

**8× miss | albumin-serum | "Albumin"**
    r5-1v1 [UK plain VFUR single]  Albumin 39 g/L 35 - 50
    r5-7v2 [DE plain VFUR wide]  Albumin                              36   g/l   35-50
    r5-10v1 [UK plain VFUR wide]  Albumin                              25   L   g/L   35 – 50

**7× miss | ggt | "GGT"**
    r5-0v2 [DE twocol VURF tab]  GGT	25	U/l	[8 - 61]
    r5-4v2 [UK twocol VURF wide]  GGT                                  14   U/L   (8 - 61)
    r5-5v3 [DE plain VURF wide]  GGT                                  7   U/l   8 - 61   ↓

**7× miss | glucose-fasting | "Glucose"**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5

**7× miss | egfr | "eGFR"**
    r5-1v1 [UK plain VFUR single]  eGFR 107 mL/min/1.73m2 > 60
    r5-9v1 [UK glue VFUR wide]  eGFR                                 63mL/min/1.73m2   >= 60
    r5-10v1 [UK plain VFUR wide]  eGFR                                 81   mL/min/1.73m2   > 60

**7× miss | sodium-serum | "Sodium"**
    r5-1v1 [UK plain VFUR single]  Sodium 137 mmol/L 135 - 145
    r5-9v1 [UK glue VFUR wide]  Sodium                               133   L   mmol/L   135 - 145
    r5-10v1 [UK plain VFUR wide]  Sodium                               149   H   mmol/L   135 – 145

**7× miss | hs-crp | "hsCRP"**
    r5-1v1 [UK plain VFUR single]  hsCRP 2.7 mg/L <= 3.0
    r5-7v2 [DE plain VFUR wide]  hsCRP                                2,6   mg/l   bis 3,0
    r5-10v1 [UK plain VFUR wide]  hsCRP                                2.4   mg/L   < 3.0

**7× miss | hemoglobin | "Haemoglobin"**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175
    r5-4v2 [UK twocol VURF wide]  Haemoglobin                          155   g/L   (120 - 175)
    r5-6v2 [UK unitspace VURF single]  Haemoglobin 248 g / L 120 - 175 *

**6× miss | potassium-serum | "Potassium"**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1
    r5-9v1 [UK glue VFUR wide]  Potassium                            2.8   L   mmol/L   3.5 - 5.1
    r5-10v1 [UK plain VFUR wide]  Potassium                            4.2   mmol/L   3.5 – 5.1

**6× miss | phosphorus-serum | "Phosphate"**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)

**6× miss | hematocrit | "Haematocrit"**
    r5-4v2 [UK twocol VURF wide]  Haematocrit                          0.24   L/L   (0.36 - 0.50)   LOW
    r5-6v2 [UK unitspace VURF single]  Haematocrit 0.58 L / L 0.36 - 0.50 *
    r5-9v1 [UK glue VFUR wide]  Haematocrit                          0.46L/L   0.36 - 0.50

**6× miss | free-t4 | "Free T4"**
    r5-4v2 [UK twocol VURF wide]  Free T4                              27.2   pmol/L   (10.3 - 23.2)   HIGH
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2

**6× miss | hemoglobin | "Hämoglobin"**
    r5-5v3 [DE plain VURF wide]  Hämoglobin                           216   g/l   120 - 175   ↑
    r5-7v2 [DE plain VFUR wide]  Hämoglobin                           166   g/l   120-175
    r5-9v2 [DE plain VFUR wide]  Hämoglobin                           170   g/l   120 - 175

**6× miss | testosterone-total | "Testosteron"**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8
    r5-6v0 [RO glue VFUR wide]  Testosteron                          183   ↓   ng/dl   264 – 916
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8

**6× miss | blood-urea-nitrogen | "Harnstoff-N"**
    r5-7v2 [DE plain VFUR wide]  Harnstoff-N                          20   mg/dl   7-25
    r5-9v2 [DE plain VFUR wide]  Harnstoff-N                          21   mg/dl   7 - 25
    r5-10v2 [DE plain VFUR wide]  Harnstoff-N                          18   mg/dl   [7 - 25]

**6× miss | uric-acid | "Harnsäure"**
    r5-7v2 [DE plain VFUR wide]  Harnsäure                            190   µmol/l   149-416
    r5-9v2 [DE plain VFUR wide]  Harnsäure                            399   µmol/l   149 - 416
    r5-10v2 [DE plain VFUR wide]  Harnsäure                            1,4   -   mg/dl   [2,5 - 7,0]

**6× miss | sodium-serum | "Natrium"**
    r5-7v2 [DE plain VFUR wide]  Natrium                              130   ↓   mmol/l   135-145
    r5-9v2 [DE plain VFUR wide]  Natrium                              133   -   mmol/l   135 - 145
    r5-10v2 [DE plain VFUR wide]  Natrium                              149   +   mmol/l   [135 - 145]

**6× miss | blood-urea-nitrogen | "Blood urea nitrogen"**
    r5-9v1 [UK glue VFUR wide]  Blood urea nitrogen                  21mg/dL   7 - 25
    r5-10v1 [UK plain VFUR wide]  Blood urea nitrogen                  18   mg/dL   7 – 25
    r5-12v1 [UK plain VURF wide]  Blood urea nitrogen                  8   mg/dL   (7 - 25)

**5× miss | alt | "GPT (ALT)"**
    r5-0v2 [DE twocol VURF tab]  GPT (ALT)	47	U/l	[7 - 56]
    r5-5v3 [DE plain VURF wide]  GPT (ALT)                            16   U/l   7 - 56
    r5-10v2 [DE plain VFUR wide]  GPT (ALT)                            27   U/l   [7 - 56]

**5× miss | ferritin | "Ferritin"**
    r5-0v2 [DE twocol VURF tab]  Ferritin	260	µg/l	[30 - 300]
    r5-1v1 [UK plain VFUR single]  Ferritin 150 µg/L 30 - 300
    r5-16v2 [DE plain VFUR wide]  Ferritin                             218   ng/ml   (30 - 300)

**5× miss | creatinine-serum | "Creatinine"**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115

**5× miss | chloride-serum | "Chloride"**
    r5-1v1 [UK plain VFUR single]  Chloride 104 mmol/L 98 - 107
    r5-10v1 [UK plain VFUR wide]  Chloride                             103   mmol/L   98 – 107
    r5-12v1 [UK plain VURF wide]  Chloride                             101   mmol/L   (98 - 107)

**5× miss | wbc | "White cell count"**
    r5-1v1 [UK plain VFUR single]  White cell count 8.5 ×10⁹/L 4.0 - 11.0
    r5-4v2 [UK twocol VURF wide]  White cell count                     2.4   ×10⁹/L   (4.0 - 11.0)   LOW
    r5-6v2 [UK unitspace VURF single]  White cell count 10.1 x10^9 / L 4.0 - 11.0

**5× miss | vitamin-d-25-oh | "Vitamin D"**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250
    r5-6v2 [UK unitspace VURF single]  Vitamin D 52 nmol / L 75 - 250 *
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250

**5× miss | testosterone-total | "Testosterone"**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8
    r5-6v2 [UK unitspace VURF single]  Testosterone 6.4 nmol / L 9.2 - 31.8 *
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8

**5× miss | free-t3 | "Free T3"**
    r5-4v2 [UK twocol VURF wide]  Free T3                              6.1   pmol/L   (3.5 - 6.5)
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H

**5× miss | wbc | "Leukozyten"**
    r5-5v3 [DE plain VURF wide]  Leukozyten                           19,0   G/l   4,0 - 11,0   ↑
    r5-7v2 [DE plain VFUR wide]  Leukozyten                           10,8   /nl   4,0-11,0
    r5-10v2 [DE plain VFUR wide]  Leukozyten                           5,9   G/l   [4,0 - 11,0]

**5× miss | hematocrit | "Hämatokrit"**
    r5-5v3 [DE plain VURF wide]  Hämatokrit                           0,50   L/l   0,36 - 0,50
    r5-7v2 [DE plain VFUR wide]  Hämatokrit                           0,49   L/l   0,36-0,50
    r5-9v2 [DE plain VFUR wide]  Hämatokrit                           0,46   L/l   0,36 - 0,50

**5× miss | potassium-serum | "Kalium"**
    r5-7v2 [DE plain VFUR wide]  Kalium                               4,6   mmol/l   3,5-5,1
    r5-9v2 [DE plain VFUR wide]  Kalium                               2,8   -   mmol/l   3,5 - 5,1
    r5-10v2 [DE plain VFUR wide]  Kalium                               4,2   mmol/l   [3,5 - 5,1]

**5× miss | total-protein | "Total protein"**
    r5-9v1 [UK glue VFUR wide]  Total protein                        54   L   g/L   60 - 83
    r5-10v1 [UK plain VFUR wide]  Total protein                        71   g/L   60 – 83
    r5-12v1 [UK plain VURF wide]  Total protein                        79   g/L   (60 - 83)

**5× miss | ldl-cholesterol | "LDL cholesterol"**
    r5-9v1 [UK glue VFUR wide]  LDL cholesterol                      2.1mmol/L   <= 2.6
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6
    r5-12v1 [UK plain VURF wide]  LDL cholesterol                      1.2   mmol/L   < 2.6

**5× miss | hdl-cholesterol | "HDL cholesterol"**
    r5-9v1 [UK glue VFUR wide]  HDL cholesterol                      1.29mmol/L   > 1.03
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03
    r5-12v1 [UK plain VURF wide]  HDL cholesterol                      1.29   mmol/L   >= 1.03

**5× miss | triglycerides | "Triglycerides"**
    r5-9v1 [UK glue VFUR wide]  Triglycerides                        1.39mmol/L   <= 1.69
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69

**5× miss | egfr | "eGFR (CKD-EPI)"**
    r5-9v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       63   mL/min/1.73m2   >= 60
    r5-10v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       81   mL/min/1.73m2   > 60
    r5-13v2 [DE leaders VURF wide]  eGFR (CKD-EPI) ....................   101   mL/min/1.73m2   >= 60

**4× miss | alp | "Alkalische Phosphatase"**
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]
    r5-5v3 [DE plain VURF wide]  Alkalische Phosphatase               97   U/l   44 - 147
    r5-10v2 [DE plain VFUR wide]  Alkalische Phosphatase               143   U/l   [44 - 147]

**4× miss | ast | "AST"**
    r5-4v2 [UK twocol VURF wide]  AST                                  14   U/L   (10 - 40)
    r5-12v1 [UK plain VURF wide]  AST                                  21   U/L   (10 - 40)
    r5-14v2 [UK plain VURF wide]  AST                                  45   U/L   10-40   HIGH

**4× miss | alp | "Alkaline phosphatase"**
    r5-4v2 [UK twocol VURF wide]  Alkaline phosphatase                 136   U/L   (44 - 147)
    r5-10v1 [UK plain VFUR wide]  Alkaline phosphatase                 143   U/L   44 – 147
    r5-15v1 [UK plain VFUR wide]  Alkaline phosphatase                 77   U/L   [44 - 147]

**4× miss | rbc | "Red cell count"**
    r5-4v2 [UK twocol VURF wide]  Red cell count                       4.33   x10^12/L   (4.20 - 5.90)
    r5-10v1 [UK plain VFUR wide]  Red cell count                       3.65   L   x10^12/L   4.20 – 5.90
    r5-12v1 [UK plain VURF wide]  Red cell count                       3.76   10*12/L   (4.20 - 5.90)

**4× miss | platelet-count | "Thrombozyten"**
    r5-5v3 [DE plain VURF wide]  Thrombozyten                         394   Tsd/µl   150 - 400
    r5-7v2 [DE plain VFUR wide]  Thrombozyten                         455   ↑   Tsd/µl   150-400
    r5-9v2 [DE plain VFUR wide]  Thrombozyten                         75   -   Tsd/µl   150 - 400

**4× miss | platelet-count | "Platelets"**
    r5-6v2 [UK unitspace VURF single]  Platelets 276 ×10⁹ / L 150 - 400
    r5-9v1 [UK glue VFUR wide]  Platelets                            75   L   ×10⁹/L   150 - 400
    r5-10v1 [UK plain VFUR wide]  Platelets                            395   10*9/L   150 – 400

**4× miss | glucose-fasting | "Glukose"**
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5
    r5-13v2 [DE leaders VURF wide]  Glukose ...........................   1,7   mmol/l   [3,9 - 5,5]   ↓
    r5-16v2 [DE plain VFUR wide]  Glukose                              57   L   mg/dl   (70 - 99)

**4× miss | creatinine-serum | "Kreatinin"**
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115
    r5-13v2 [DE leaders VURF wide]  Kreatinin .........................   217   µmol/l   [53 - 115]   ↑
    r5-16v2 [DE plain VFUR wide]  Kreatinin                            0,99   mg/dl   (0,60 - 1,30)

**4× miss | chloride-serum | "Chlorid"**
    r5-7v2 [DE plain VFUR wide]  Chlorid                              102   mmol/l   98-107
    r5-10v2 [DE plain VFUR wide]  Chlorid                              103   mmol/l   [98 - 107]
    r5-13v2 [DE leaders VURF wide]  Chlorid ...........................   106   mmol/l   [98 - 107]

**4× miss | rbc | "Erythrozyten"**
    r5-7v2 [DE plain VFUR wide]  Erythrozyten                         4,33   T/l   4,20-5,90
    r5-10v2 [DE plain VFUR wide]  Erythrozyten                         3,65   -   Mio/µl   [4,20 - 5,90]
    r5-16v2 [DE plain VFUR wide]  Erythrozyten                         6,94   H   /pl   (4,20 - 5,90)

**4× miss | folate-serum | "Folsäure"**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3
    r5-10v2 [DE plain VFUR wide]  Folsäure                             3,6   ng/ml   [3,0 - 20,0]
    r5-13v2 [DE leaders VURF wide]  Folsäure ..........................   22,4   nmol/l   [6,8 - 45,3]

**4× miss | ldl-cholesterol | "LDL-Cholesterin"**
    r5-9v2 [DE plain VFUR wide]  LDL-Cholesterin                      2,1   mmol/l   < 2,6
    r5-10v2 [DE plain VFUR wide]  LDL-Cholesterin                      60   mg/dl   < 100
    r5-16v2 [DE plain VFUR wide]  LDL-Cholesterin                      82   mg/dl   < 100

**4× miss | hdl-cholesterol | "HDL-Cholesterin"**
    r5-9v2 [DE plain VFUR wide]  HDL-Cholesterin                      1,29   mmol/l   > 1,03
    r5-10v2 [DE plain VFUR wide]  HDL-Cholesterin                      49   mg/dl   >40
    r5-16v2 [DE plain VFUR wide]  HDL-Cholesterin                      66   mg/dl   >= 40

**4× miss | triglycerides | "Triglyceride"**
    r5-9v2 [DE plain VFUR wide]  Triglyceride                         1,39   mmol/l   bis 1,69
    r5-10v2 [DE plain VFUR wide]  Triglyceride                         169   +   mg/dl   < 150
    r5-16v2 [DE plain VFUR wide]  Triglyceride                         209   H   mg/dl   bis 150

**4× miss | phosphorus-serum | "Phosphat"**
    r5-10v2 [DE plain VFUR wide]  Phosphat                             3,0   mg/dl   [2,5 - 4,5]
    r5-13v2 [DE leaders VURF wide]  Phosphat ..........................   1,55   mmol/l   [0,81 - 1,45]   ↑
    r5-16v2 [DE plain VFUR wide]  Phosphat                             3,9   mg/dl   (2,5 - 4,5)

**4× miss | alt | "Alanine aminotransferase"**
    r5-12v1 [UK plain VURF wide]  Alanine aminotransferase             665   U/L   (7 - 56)
    r5-18v2 [UK plain VURF wide]  Alanine aminotransferase             5   U/L   7 – 56   L
    r5-22v1 [UK plain VURF tab]  Alanine aminotransferase	31	U/L	7 - 56

**3× miss | free-t3 | "Freies T3"**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑
    r5-22v2 [DE glue VFUR wide]  Freies T3                            4,6   *   pg/ml   [2,3 - 4,2]

**3× miss | uric-acid | "Uric acid"**
    r5-1v1 [UK plain VFUR single]  Uric acid 190 µmol/L 149 - 416
    r5-9v1 [UK glue VFUR wide]  Uric acid                            399µmol/L   149 - 416
    r5-22v1 [UK plain VURF tab]  Uric acid	333	µmol/L	149 - 416

**3× miss | rbc | "RBC"**
    r5-1v1 [UK plain VFUR single]  RBC 5.35 10*12/L 4.20 - 5.90
    r5-6v2 [UK unitspace VURF single]  RBC 5.69 10*12 / L 4.20 - 5.90
    r5-22v1 [UK plain VURF tab]  RBC	4.88	x10^12/L	4.20 - 5.90

**3× miss | serum-iron | "Iron"**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4
    r5-18v2 [UK plain VURF wide]  Iron                                 14.1   µmol/L   9.0 – 30.4
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4

**3× miss | transferrin-saturation | "Transferrin saturation"**
    r5-1v1 [UK plain VFUR single]  Transferrin saturation 35 % 20 - 50
    r5-18v2 [UK plain VURF wide]  Transferrin saturation               31   %   20 – 50
    r5-23v1 [UK plain VFUR tab]  Transferrin saturation	47	%	20-50

**3× miss | folate-serum | "Folate"**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3
    r5-13v1 [UK plain VFUR wide]  Folate                               22.4   nmol/L   6.8 – 45.3

**3× miss | total-bilirubin | "Bilirubin"**
    r5-4v2 [UK twocol VURF wide]  Bilirubin                            17   µmol/L   (3 - 21)
    r5-12v1 [UK plain VURF wide]  Bilirubin                            14   µmol/L   (3 - 21)
    r5-22v1 [UK plain VURF tab]  Bilirubin	7	µmol/L	3 - 21

**3× miss | free-t4 | "fT4"**
    r5-5v3 [DE plain VURF wide]  fT4                                  16,5   pmol/l   10,3 - 23,2
    r5-7v2 [DE plain VFUR wide]  fT4                                  20,1   pmol/l   10,3-23,2
    r5-22v2 [DE glue VFUR wide]  fT4                                  2,11   *   ng/dl   [0,80 - 1,80]

**3× miss | folate-serum | "Serum folate"**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3
    r5-15v1 [UK plain VFUR wide]  Serum folate                         5.2   LOW   nmol/L   [6.8 - 45.3]
    r5-23v1 [UK plain VFUR tab]  Serum folate	19.9	nmol/L	6.8-45.3

**3× miss | calcium-total | "Kalzium"**
    r5-7v2 [DE plain VFUR wide]  Kalzium                              2,32   mmol/l   2,15-2,57
    r5-9v2 [DE plain VFUR wide]  Kalzium                              2,37   mmol/l   2,15 - 2,57
    r5-16v2 [DE plain VFUR wide]  Kalzium                              9,7   mg/dl   (8,6 - 10,3)

**3× miss | total-protein | "Gesamtprotein"**
    r5-7v2 [DE plain VFUR wide]  Gesamtprotein                        126   ↑   g/l   60-83
    r5-9v2 [DE plain VFUR wide]  Gesamtprotein                        54   -   g/l   60 - 83
    r5-22v2 [DE glue VFUR wide]  Gesamtprotein                        7,1g/dl   [6,0 - 8,3]

**3× miss | wbc | "WBC"**
    r5-8v0 [UK twocol VFUR wide]  WBC                                  6.20   ×10⁹/L   4.00 – 11.00
    r5-12v1 [UK plain VURF wide]  WBC                                  6.5   ×10⁹/L   (4.0 - 11.0)
    r5-22v1 [UK plain VURF tab]  WBC	43.7	×10⁹/L	4.0 - 11.0	HIGH

**3× critical not caught (row missed) | platelet-count**
    r5-8v0 [UK twocol VFUR wide]  PLATELETS                            28.0   LOW   x10^9/L   150.0 – 400.0
    r5-12v1 [UK plain VURF wide]  Platelet count                       1149   x10^9/L   (150 - 400)
    r5-12v2 [DE leaders VFUR single]  THROMBOZYTEN ...................... 1149 + /nl (150 - 400)

**3× miss | vitamin-d-25-oh | "25-OH VITAMIN D"**
    r5-8v0 [UK twocol VFUR wide]  25-OH VITAMIN D                      102.3   nmol/L   75.0 – 250.0
    r5-11v2 [UK plain VURF single]  25-OH VITAMIN D 55 nmol/L 75 – 250
    r5-14v2 [UK plain VURF wide]  25-OH VITAMIN D                      225   nmol/L   75-250

**3× miss | vitamin-b12 | "VITAMIN B12"**
    r5-8v0 [UK twocol VFUR wide]  VITAMIN B12                          217.7   pmol/L   148.0 – 664.0
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664
    r5-14v2 [UK plain VURF wide]  VITAMIN B12                          185   pmol/L   148-664

**3× miss | testosterone-total | "TESTOSTERONE"**
    r5-8v0 [UK twocol VFUR wide]  TESTOSTERONE                         12.84   nmol/L   9.20 – 31.80
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8
    r5-14v2 [UK plain VURF wide]  TESTOSTERONE                         10.4   nmol/L   9.2-31.8

**3× miss | uric-acid | "Urate"**
    r5-10v1 [UK plain VFUR wide]  Urate                                83   L   µmol/L   149 – 416
    r5-13v1 [UK plain VFUR wide]  Urate                                291   µmol/L   149 – 416
    r5-23v1 [UK plain VFUR tab]  Urate	404	µmol/L	149-416

**3× critical not caught (row missed) | alt**
    r5-11v2 [UK plain VURF single]  ALANINE AMINOTRANSFERASE 662 U/L 7 – 56
    r5-12v1 [UK plain VURF wide]  Alanine aminotransferase             665   U/L   (7 - 56)
    r5-12v2 [DE leaders VFUR single]  ALT (GPT) ......................... 665 + U/l (7 - 56)

**3× critical not caught (row missed) | sodium-serum**
    r5-12v1 [UK plain VURF wide]  Sodium                               76   mmol/L   (135 - 145)
    r5-12v2 [DE leaders VFUR single]  NATRIUM ........................... 76 - mmol/l (135 - 145)
    r5-23v1 [UK plain VFUR tab]  Sodium	197	H	mmol/L	135-145

**3× miss | total-cholesterol | "Total cholesterol"**
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2
    r5-22v1 [UK plain VURF tab]  Total cholesterol	4.7	mmol/L	<= 5.2
    r5-23v1 [UK plain VFUR tab]  Total cholesterol	4.0	mmol/L	< 5.2

…and 120 smaller groups.
