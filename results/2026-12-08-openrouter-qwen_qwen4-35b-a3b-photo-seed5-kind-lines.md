# Lab-report reader stress test

244 generated reports, 1792 rows with a known answer, seed 5, only kind=lines. Read in 237.5 s (973.5 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 1572 | 87.7% | 86.12–89.16% |
| unit | 0 | 0.0% | 0.00–0.21% |
| unconverted | 0 | 0.0% | 0.00–0.21% |
| wrong | 0 | 0.0% | 0.00–0.21% |
| miss | 220 | 12.3% | 10.84–13.88% |

- **Critical values:** 22 of 31 caught (71.0%, interval 53.41–83.90%); 9 lost because the row was not read, 0 because it was misread. False critical alarms: 0.
- **Rows that are not on the report:** 0 (of 1572 rows read).
- **Lab's flag:** ok 1572.
- **Reference range:** ok 1568, missed 3, wrong 1.
- **Collection date:** ok 89, missed 8.
- **Crashes:** 147.
- **Format invariance** (5 printings of each set of results): of 438 markers, read right in every printing 249 (56.8%), right in some printings but not others 189 (43.2%), never right 0. Critical results caught in every printing: 2 of 8; caught in some printings only: 6.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 312 | 51.0% | 0.0% | 0.0% | 0.0% | 49.0% |
| DE | 380 | 82.4% | 0.0% | 0.0% | 0.0% | 17.6% |
| US | 392 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| RO | 338 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ES | 370 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 1792 | 87.7% | 0.0% | 0.0% | 0.0% | 12.3% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| leaders | 88 | 43.2% | 0.0% | 0.0% | 0.0% | 56.8% |
| plain | 1131 | 85.0% | 0.0% | 0.0% | 0.0% | 15.0% |
| twocol | 191 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| unitspace | 176 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| glue | 117 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| colon | 34 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| wrap | 55 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 438 | 49.8% | 0.0% | 0.0% | 0.0% | 50.2% |
| conventional | 1354 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 818 | 81.3% | 0.0% | 0.0% | 0.0% | 18.7% |
| comma | 974 | 93.1% | 0.0% | 0.0% | 0.0% | 6.9% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 180 | 62.2% | 0.0% | 0.0% | 0.0% | 37.8% |
| single | 479 | 88.1% | 0.0% | 0.0% | 0.0% | 11.9% |
| wide | 1133 | 91.6% | 0.0% | 0.0% | 0.0% | 8.4% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 476 | 83.6% | 0.0% | 0.0% | 0.0% | 16.4% |
| VFUR | 1030 | 86.2% | 0.0% | 0.0% | 0.0% | 13.8% |
| VFRU | 207 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| FVUR | 79 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| creatinine-serum | 31 | 80.6% | 0.0% | 0.0% | 0.0% | 19.4% |
| glucose-fasting | 43 | 81.4% | 0.0% | 0.0% | 0.0% | 18.6% |
| egfr | 43 | 81.4% | 0.0% | 0.0% | 0.0% | 18.6% |
| potassium-serum | 38 | 81.6% | 0.0% | 0.0% | 0.0% | 18.4% |
| phosphorus-serum | 38 | 81.6% | 0.0% | 0.0% | 0.0% | 18.4% |
| calcium-total | 33 | 81.8% | 0.0% | 0.0% | 0.0% | 18.2% |
| chloride-serum | 34 | 82.4% | 0.0% | 0.0% | 0.0% | 17.6% |
| hba1c | 46 | 82.6% | 0.0% | 0.0% | 0.0% | 17.4% |
| sodium-serum | 46 | 82.6% | 0.0% | 0.0% | 0.0% | 17.4% |
| magnesium-serum | 41 | 82.9% | 0.0% | 0.0% | 0.0% | 17.1% |
| hs-crp | 41 | 82.9% | 0.0% | 0.0% | 0.0% | 17.1% |
| uric-acid | 36 | 83.3% | 0.0% | 0.0% | 0.0% | 16.7% |
| blood-urea-nitrogen | 42 | 83.3% | 0.0% | 0.0% | 0.0% | 16.7% |
| total-protein | 38 | 84.2% | 0.0% | 0.0% | 0.0% | 15.8% |
| ldl-cholesterol | 41 | 85.4% | 0.0% | 0.0% | 0.0% | 14.6% |
| triglycerides | 43 | 86.0% | 0.0% | 0.0% | 0.0% | 14.0% |
| free-t4 | 36 | 86.1% | 0.0% | 0.0% | 0.0% | 13.9% |
| wbc | 46 | 87.0% | 0.0% | 0.0% | 0.0% | 13.0% |
| albumin-serum | 31 | 87.1% | 0.0% | 0.0% | 0.0% | 12.9% |
| platelet-count | 47 | 87.2% | 0.0% | 0.0% | 0.0% | 12.8% |
| hdl-cholesterol | 48 | 87.5% | 0.0% | 0.0% | 0.0% | 12.5% |
| mch | 42 | 88.1% | 0.0% | 0.0% | 0.0% | 11.9% |
| rbc | 51 | 88.2% | 0.0% | 0.0% | 0.0% | 11.8% |
| total-cholesterol | 34 | 88.2% | 0.0% | 0.0% | 0.0% | 11.8% |
| serum-iron | 19 | 89.5% | 0.0% | 0.0% | 0.0% | 10.5% |
| mcv | 48 | 89.6% | 0.0% | 0.0% | 0.0% | 10.4% |
| mchc | 48 | 89.6% | 0.0% | 0.0% | 0.0% | 10.4% |
| hemoglobin | 58 | 89.7% | 0.0% | 0.0% | 0.0% | 10.3% |
| tsh | 39 | 89.7% | 0.0% | 0.0% | 0.0% | 10.3% |
| free-t3 | 44 | 90.9% | 0.0% | 0.0% | 0.0% | 9.1% |
| hematocrit | 56 | 91.1% | 0.0% | 0.0% | 0.0% | 8.9% |
| ggt | 48 | 91.7% | 0.0% | 0.0% | 0.0% | 8.3% |
| ferritin | 24 | 91.7% | 0.0% | 0.0% | 0.0% | 8.3% |
| transferrin-saturation | 24 | 91.7% | 0.0% | 0.0% | 0.0% | 8.3% |
| folate-serum | 49 | 91.8% | 0.0% | 0.0% | 0.0% | 8.2% |
| alt | 62 | 91.9% | 0.0% | 0.0% | 0.0% | 8.1% |
| testosterone-total | 50 | 92.0% | 0.0% | 0.0% | 0.0% | 8.0% |
| vitamin-b12 | 53 | 92.5% | 0.0% | 0.0% | 0.0% | 7.5% |
| total-bilirubin | 56 | 92.9% | 0.0% | 0.0% | 0.0% | 7.1% |
| vitamin-d-25-oh | 46 | 93.5% | 0.0% | 0.0% | 0.0% | 6.5% |
| ast | 46 | 93.5% | 0.0% | 0.0% | 0.0% | 6.5% |
| alp | 53 | 94.3% | 0.0% | 0.0% | 0.0% | 5.7% |

## What went wrong, most common first

**147× crash | ENOENT: no such file or directory, open '/Users/jc/Projects/LifeFrom-open/lab-re**
    r5-24v0
    r5-24v1
    r5-24v2

**6× miss | hba1c | "HbA1c"**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38

**6× miss | magnesium-serum | "Magnesium"**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)

**5× miss | glucose-fasting | "Glucose"**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5

**5× miss | egfr | "eGFR"**
    r5-1v1 [UK plain VFUR single]  eGFR 107 mL/min/1.73m2 > 60
    r5-10v1 [UK plain VFUR wide]  eGFR                                 81   mL/min/1.73m2   > 60
    r5-12v1 [UK plain VURF wide]  eGFR                                 107   mL/min/1.73m2   >60

**5× miss | sodium-serum | "Sodium"**
    r5-1v1 [UK plain VFUR single]  Sodium 137 mmol/L 135 - 145
    r5-10v1 [UK plain VFUR wide]  Sodium                               149   H   mmol/L   135 – 145
    r5-12v1 [UK plain VURF wide]  Sodium                               76   mmol/L   (135 - 145)

**5× miss | calcium-total | "Calcium"**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57
    r5-13v2 [DE leaders VURF wide]  Calcium ...........................   3,77   mmol/l   [2,15 - 2,57]   ↑

**5× miss | phosphorus-serum | "Phosphate"**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)

**5× miss | mcv | "MCV"**
    r5-1v1 [UK plain VFUR single]  MCV 84.6 fL 80.0 - 100.0
    r5-12v1 [UK plain VURF wide]  MCV                                  53.2   fL   (80.0 - 100.0)
    r5-12v2 [DE leaders VFUR single]  MCV ............................... 53,2 - fl (80,0 - 100,0)

**5× miss | mch | "MCH"**
    r5-1v1 [UK plain VFUR single]  MCH 31.1 pg 27.0 - 33.0
    r5-9v2 [DE plain VFUR wide]  MCH                                  44,9   +   pg   27,0 - 33,0
    r5-12v1 [UK plain VURF wide]  MCH                                  27.5   pg   (27.0 - 33.0)

**5× date missed | UK lines**
    r5-1v1  want 2026-02-02 read null
    r5-10v1  want 2026-08-07 read null
    r5-12v1  want 2026-04-21 read null

**5× miss | mchc | "MCHC"**
    r5-10v1 [UK plain VFUR wide]  MCHC                                 291   L   g/L   320 – 360
    r5-12v1 [UK plain VURF wide]  MCHC                                 327   g/L   (320 - 360)
    r5-12v2 [DE leaders VFUR single]  MCHC .............................. 327 g/l (320 - 360)

**4× miss | creatinine-serum | "Creatinine"**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)
    r5-22v1 [UK plain VURF tab]  Creatinine	43	µmol/L	53 - 115	LOW

**4× miss | potassium-serum | "Potassium"**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1
    r5-10v1 [UK plain VFUR wide]  Potassium                            4.2   mmol/L   3.5 – 5.1
    r5-12v1 [UK plain VURF wide]  Potassium                            4.8   mmol/L   (3.5 - 5.1)

**4× miss | chloride-serum | "Chloride"**
    r5-1v1 [UK plain VFUR single]  Chloride 104 mmol/L 98 - 107
    r5-10v1 [UK plain VFUR wide]  Chloride                             103   mmol/L   98 – 107
    r5-12v1 [UK plain VURF wide]  Chloride                             101   mmol/L   (98 - 107)

**4× miss | albumin-serum | "Albumin"**
    r5-1v1 [UK plain VFUR single]  Albumin 39 g/L 35 - 50
    r5-10v1 [UK plain VFUR wide]  Albumin                              25   L   g/L   35 – 50
    r5-13v2 [DE leaders VURF wide]  Albumin ...........................   36   g/l   [35 - 50]

**4× miss | hs-crp | "hsCRP"**
    r5-1v1 [UK plain VFUR single]  hsCRP 2.7 mg/L <= 3.0
    r5-10v1 [UK plain VFUR wide]  hsCRP                                2.4   mg/L   < 3.0
    r5-13v2 [DE leaders VURF wide]  hsCRP .............................   2,3   mg/l   bis 3,0

**4× miss | hemoglobin | "Haemoglobin"**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175
    r5-10v1 [UK plain VFUR wide]  Haemoglobin                          140   g/L   120 – 175
    r5-12v1 [UK plain VURF wide]  Haemoglobin                          186   g/L   (120 - 175)

**4× miss | vitamin-b12 | "Vitamin B12"**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664
    r5-13v2 [DE leaders VURF wide]  Vitamin B12 .......................   399   pmol/l   [148 - 664]

**4× miss | blood-urea-nitrogen | "Blood urea nitrogen"**
    r5-10v1 [UK plain VFUR wide]  Blood urea nitrogen                  18   mg/dL   7 – 25
    r5-12v1 [UK plain VURF wide]  Blood urea nitrogen                  8   mg/dL   (7 - 25)
    r5-22v1 [UK plain VURF tab]  Blood urea nitrogen	9	mg/dL	7 - 25

**4× miss | total-protein | "Total protein"**
    r5-10v1 [UK plain VFUR wide]  Total protein                        71   g/L   60 – 83
    r5-12v1 [UK plain VURF wide]  Total protein                        79   g/L   (60 - 83)
    r5-22v1 [UK plain VURF tab]  Total protein	71	g/L	60 - 83

**4× miss | ldl-cholesterol | "LDL cholesterol"**
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6
    r5-12v1 [UK plain VURF wide]  LDL cholesterol                      1.2   mmol/L   < 2.6
    r5-22v1 [UK plain VURF tab]  LDL cholesterol	2.0	mmol/L	<2.6

**4× miss | hdl-cholesterol | "HDL cholesterol"**
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03
    r5-12v1 [UK plain VURF wide]  HDL cholesterol                      1.29   mmol/L   >= 1.03
    r5-22v1 [UK plain VURF tab]  HDL cholesterol	1.11	mmol/L	>= 1.03

**4× miss | triglycerides | "Triglycerides"**
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69
    r5-22v1 [UK plain VURF tab]  Triglycerides	1.31	mmol/L	<1.69

**3× miss | wbc | "White cell count"**
    r5-1v1 [UK plain VFUR single]  White cell count 8.5 ×10⁹/L 4.0 - 11.0
    r5-10v1 [UK plain VFUR wide]  White cell count                     5.9   10*9/L   4.0 – 11.0
    r5-23v1 [UK plain VFUR tab]  White cell count	35.5	H	x10^9/L	4.0-11.0

**3× miss | vitamin-d-25-oh | "Vitamin D"**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250
    r5-23v1 [UK plain VFUR tab]  Vitamin D	215	nmol/L	75-250

**3× miss | testosterone-total | "Testosterone"**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8
    r5-23v1 [UK plain VFUR tab]  Testosterone	10.5	nmol/L	9.2-31.8

**3× date missed | DE lines**
    r5-9v2  want 2026-03-14 read null
    r5-12v2  want 2026-04-21 read null
    r5-13v2  want 2026-11-18 read null

**3× miss | rbc | "Red cell count"**
    r5-10v1 [UK plain VFUR wide]  Red cell count                       3.65   L   x10^12/L   4.20 – 5.90
    r5-12v1 [UK plain VURF wide]  Red cell count                       3.76   10*12/L   (4.20 - 5.90)
    r5-23v1 [UK plain VFUR tab]  Red cell count	4.41	x10^12/L	4.20-5.90

**3× critical not caught (row missed) | sodium-serum**
    r5-12v1 [UK plain VURF wide]  Sodium                               76   mmol/L   (135 - 145)
    r5-12v2 [DE leaders VFUR single]  NATRIUM ........................... 76 - mmol/l (135 - 145)
    r5-23v1 [UK plain VFUR tab]  Sodium	197	H	mmol/L	135-145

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

**3× miss | hematocrit | "Haematocrit"**
    r5-12v1 [UK plain VURF wide]  Haematocrit                          0.47   L/L   (0.36 - 0.50)
    r5-22v1 [UK plain VURF tab]  Haematocrit	0.44	L/L	0.36 - 0.50
    r5-23v1 [UK plain VFUR tab]  Haematocrit	0.34	L	L/L	0.36-0.50

**3× miss | tsh | "TSH"**
    r5-12v1 [UK plain VURF wide]  TSH                                  1.93   mIU/L   (0.40 - 4.00)
    r5-13v2 [DE leaders VURF wide]  TSH ...............................   1,63   µU/ml   [0,40 - 4,00]
    r5-23v1 [UK plain VFUR tab]  TSH	4.54	H	mIU/L	0.40-4.00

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

**2× miss | rbc | "RBC"**
    r5-1v1 [UK plain VFUR single]  RBC 5.35 10*12/L 4.20 - 5.90
    r5-22v1 [UK plain VURF tab]  RBC	4.88	x10^12/L	4.20 - 5.90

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

**2× miss | folate-serum | "Folate"**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3

**2× miss | blood-urea-nitrogen | "Harnstoff-N"**
    r5-9v2 [DE plain VFUR wide]  Harnstoff-N                          21   mg/dl   7 - 25
    r5-13v2 [DE leaders VURF wide]  Harnstoff-N .......................   5   mg/dl   [7 - 25]   ↓

**2× miss | egfr | "eGFR (CKD-EPI)"**
    r5-9v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       63   mL/min/1.73m2   >= 60
    r5-13v2 [DE leaders VURF wide]  eGFR (CKD-EPI) ....................   101   mL/min/1.73m2   >= 60

**2× miss | uric-acid | "Harnsäure"**
    r5-9v2 [DE plain VFUR wide]  Harnsäure                            399   µmol/l   149 - 416
    r5-13v2 [DE leaders VURF wide]  Harnsäure .........................   291   µmol/l   [149 - 416]

**2× miss | sodium-serum | "Natrium"**
    r5-9v2 [DE plain VFUR wide]  Natrium                              133   -   mmol/l   135 - 145
    r5-13v2 [DE leaders VURF wide]  Natrium ...........................   140   mmol/l   [135 - 145]

**2× miss | potassium-serum | "Kalium"**
    r5-9v2 [DE plain VFUR wide]  Kalium                               2,8   -   mmol/l   3,5 - 5,1
    r5-13v2 [DE leaders VURF wide]  Kalium ............................   4,7   mmol/l   [3,5 - 5,1]

**2× miss | uric-acid | "Urate"**
    r5-10v1 [UK plain VFUR wide]  Urate                                83   L   µmol/L   149 – 416
    r5-23v1 [UK plain VFUR tab]  Urate	404	µmol/L	149-416

**2× miss | alp | "Alkaline phosphatase"**
    r5-10v1 [UK plain VFUR wide]  Alkaline phosphatase                 143   U/L   44 – 147
    r5-22v1 [UK plain VURF tab]  Alkaline phosphatase	54	U/L	44 - 147

**2× miss | platelet-count | "Platelets"**
    r5-10v1 [UK plain VFUR wide]  Platelets                            395   10*9/L   150 – 400
    r5-23v1 [UK plain VFUR tab]  Platelets	175	10*9/L	150-400

**2× miss | total-bilirubin | "Bilirubin"**
    r5-12v1 [UK plain VURF wide]  Bilirubin                            14   µmol/L   (3 - 21)
    r5-22v1 [UK plain VURF tab]  Bilirubin	7	µmol/L	3 - 21

**2× critical not caught (row missed) | alt**
    r5-12v1 [UK plain VURF wide]  Alanine aminotransferase             665   U/L   (7 - 56)
    r5-12v2 [DE leaders VFUR single]  ALT (GPT) ......................... 665 + U/l (7 - 56)

**2× miss | ast | "AST"**
    r5-12v1 [UK plain VURF wide]  AST                                  21   U/L   (10 - 40)
    r5-23v1 [UK plain VFUR tab]  AST	63	H	U/L	10-40

**2× miss | wbc | "WBC"**
    r5-12v1 [UK plain VURF wide]  WBC                                  6.5   ×10⁹/L   (4.0 - 11.0)
    r5-22v1 [UK plain VURF tab]  WBC	43.7	×10⁹/L	4.0 - 11.0	HIGH

**2× critical not caught (row missed) | platelet-count**
    r5-12v1 [UK plain VURF wide]  Platelet count                       1149   x10^9/L   (150 - 400)
    r5-12v2 [DE leaders VFUR single]  THROMBOZYTEN ...................... 1149 + /nl (150 - 400)

**1× range missed | ES dash | lower only**
    r5-1v3 [ES unitspace VURF wide]  Filtrado glomerular estimado (CKD-EPI)   107   mL / min/1.73m2   >60  →  read 107 mL/min/1.73m2

**1× range missed | RO tight | lower only**
    r5-1v4 [RO plain VFUR wide]  RATA DE FILTRARE GLOMERULARĂ ESTIMATĂ   107,00   mL/min/1.73m2   >= 60,00  →  read 107 mL/min/1.73m2

**1× miss | calcium-total | "Kalzium"**
    r5-9v2 [DE plain VFUR wide]  Kalzium                              2,37   mmol/l   2,15 - 2,57

**1× miss | total-protein | "Gesamtprotein"**
    r5-9v2 [DE plain VFUR wide]  Gesamtprotein                        54   -   g/l   60 - 83

**1× miss | hs-crp | "CRP hochsensitiv"**
    r5-9v2 [DE plain VFUR wide]  CRP hochsensitiv                     4,0   +   mg/l   < 3,0

**1× miss | ldl-cholesterol | "LDL-Cholesterin"**
    r5-9v2 [DE plain VFUR wide]  LDL-Cholesterin                      2,1   mmol/l   < 2,6

**1× miss | hdl-cholesterol | "HDL-Cholesterin"**
    r5-9v2 [DE plain VFUR wide]  HDL-Cholesterin                      1,29   mmol/l   > 1,03

**1× miss | triglycerides | "Triglyceride"**
    r5-9v2 [DE plain VFUR wide]  Triglyceride                         1,39   mmol/l   bis 1,69

**1× miss | hemoglobin | "Hämoglobin"**
    r5-9v2 [DE plain VFUR wide]  Hämoglobin                           170   g/l   120 - 175

**1× miss | hematocrit | "Hämatokrit"**
    r5-9v2 [DE plain VFUR wide]  Hämatokrit                           0,46   L/l   0,36 - 0,50

**1× miss | platelet-count | "Thrombozyten"**
    r5-9v2 [DE plain VFUR wide]  Thrombozyten                         75   -   Tsd/µl   150 - 400

**1× range missed | RO dash | lower only**
    r5-9v4 [RO plain VURF wide]  eGFR                                 63   mL/min/1.73m2   >60  →  read 63 mL/min/1.73m2

**1× miss | alt | "ALT"**
    r5-10v1 [UK plain VFUR wide]  ALT                                  27   U/L   7 – 56

**1× miss | glucose-fasting | "Fasting glucose"**
    r5-12v1 [UK plain VURF wide]  Fasting glucose                      5.2   mmol/L   (3.9 - 5.5)

**1× miss | hs-crp | "CRP (high sensitivity)"**
    r5-12v1 [UK plain VURF wide]  CRP (high sensitivity)               1.7   mg/L   <3.0

**1× miss | glucose-fasting | "GLUCOSE"**
    r5-12v2 [DE leaders VFUR single]  GLUCOSE ........................... 5,2 mmol/l (3,9 - 5,5)

**1× miss | hba1c | "HBA1C"**
    r5-12v2 [DE leaders VFUR single]  HBA1C ............................. 34 mmol/mol (20 - 38)

**1× miss | creatinine-serum | "KREATININ"**
    r5-12v2 [DE leaders VFUR single]  KREATININ ......................... 38 - µmol/l (53 - 115)

**1× miss | blood-urea-nitrogen | "HARNSTOFF-N"**
    r5-12v2 [DE leaders VFUR single]  HARNSTOFF-N ....................... 8 mg/dl (7 - 25)

**1× miss | egfr | "EGFR (CKD-EPI)"**
    r5-12v2 [DE leaders VFUR single]  EGFR (CKD-EPI) .................... 107 mL/min/1.73m2 >60

**1× miss | sodium-serum | "NATRIUM"**
    r5-12v2 [DE leaders VFUR single]  NATRIUM ........................... 76 - mmol/l (135 - 145)

**1× miss | potassium-serum | "KALIUM"**
    r5-12v2 [DE leaders VFUR single]  KALIUM ............................ 4,8 mmol/l (3,5 - 5,1)

**1× miss | chloride-serum | "CHLORID"**
    r5-12v2 [DE leaders VFUR single]  CHLORID ........................... 101 mmol/l (98 - 107)

…and 34 smaller groups.
