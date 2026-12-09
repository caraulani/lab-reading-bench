# Lab-report reader stress test

244 generated reports, 1792 rows with a known answer, seed 5, only kind=lines. Read in 2401.5 s (9842.2 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 1334 | 74.4% | 72.37–76.41% |
| unit | 15 | 0.8% | 0.51–1.38% |
| unconverted | 168 | 9.4% | 8.11–10.81% |
| wrong | 216 | 12.1% | 10.63–13.64% |
| miss | 59 | 3.3% | 2.56–4.22% |

- **Critical values:** 28 of 31 caught (90.3%, interval 75.10–96.65%); 1 lost because the row was not read, 2 because it was misread. False critical alarms: 36.
- **Rows that are not on the report:** 164 (of 1897 rows read).
- **Lab's flag:** ok 1430, invented 57, missed 30.
- **Reference range:** ok 1430, wrong 83, missed 4.
- **Collection date:** ok 88, wrong 9.
- **Crashes:** 147.
- **Wrong values printed in a unit that needs converting:** 67 of 216 (31.0%).
- **Format invariance** (5 printings of each set of results): of 438 markers, read right in every printing 146 (33.3%), right in some printings but not others 285 (65.1%), never right 7. Critical results caught in every printing: 6 of 8; caught in some printings only: 2.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 312 | 32.1% | 1.0% | 35.3% | 28.2% | 3.5% |
| DE | 380 | 72.4% | 1.3% | 15.3% | 6.8% | 4.2% |
| US | 392 | 83.7% | 0.5% | 0.0% | 13.5% | 2.3% |
| RO | 338 | 87.6% | 0.6% | 0.0% | 8.6% | 3.3% |
| ES | 370 | 90.5% | 0.8% | 0.0% | 5.4% | 3.2% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 1792 | 74.4% | 0.8% | 9.4% | 12.1% | 3.3% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| leaders | 88 | 60.2% | 0.0% | 25.0% | 10.2% | 4.5% |
| plain | 1131 | 72.3% | 0.8% | 10.6% | 13.5% | 2.7% |
| twocol | 191 | 74.9% | 1.0% | 8.9% | 7.9% | 7.3% |
| glue | 117 | 76.1% | 2.6% | 7.7% | 12.0% | 1.7% |
| unitspace | 176 | 82.4% | 0.6% | 0.0% | 13.1% | 4.0% |
| colon | 34 | 94.1% | 0.0% | 0.0% | 5.9% | 0.0% |
| wrap | 55 | 98.2% | 0.0% | 0.0% | 0.0% | 1.8% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 438 | 34.2% | 0.9% | 38.4% | 22.8% | 3.7% |
| conventional | 1354 | 87.4% | 0.8% | 0.0% | 8.6% | 3.2% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 818 | 62.3% | 0.7% | 13.4% | 20.3% | 3.2% |
| comma | 974 | 84.6% | 0.9% | 6.0% | 5.1% | 3.4% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 180 | 65.6% | 0.6% | 13.9% | 17.8% | 2.2% |
| wide | 1133 | 72.0% | 1.0% | 10.2% | 13.0% | 3.8% |
| single | 479 | 83.5% | 0.6% | 5.6% | 7.7% | 2.5% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 476 | 68.5% | 1.1% | 14.9% | 11.1% | 4.4% |
| VFUR | 1030 | 74.3% | 0.9% | 9.4% | 12.6% | 2.8% |
| FVUR | 79 | 82.3% | 0.0% | 0.0% | 12.7% | 5.1% |
| VFRU | 207 | 86.0% | 0.5% | 0.0% | 11.1% | 2.4% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| mchc | 48 | 43.8% | 0.0% | 6.3% | 10.4% | 39.6% |
| free-t4 | 36 | 52.8% | 0.0% | 22.2% | 19.4% | 5.6% |
| free-t3 | 44 | 54.5% | 0.0% | 18.2% | 9.1% | 18.2% |
| ldl-cholesterol | 41 | 58.5% | 0.0% | 19.5% | 17.1% | 4.9% |
| total-protein | 38 | 60.5% | 0.0% | 15.8% | 23.7% | 0.0% |
| calcium-total | 33 | 60.6% | 0.0% | 18.2% | 21.2% | 0.0% |
| magnesium-serum | 41 | 61.0% | 0.0% | 14.6% | 22.0% | 2.4% |
| albumin-serum | 31 | 61.3% | 0.0% | 12.9% | 25.8% | 0.0% |
| serum-iron | 19 | 63.2% | 0.0% | 10.5% | 21.1% | 5.3% |
| phosphorus-serum | 38 | 65.8% | 0.0% | 13.2% | 21.1% | 0.0% |
| total-bilirubin | 56 | 66.1% | 0.0% | 21.4% | 10.7% | 1.8% |
| rbc | 51 | 66.7% | 23.5% | 0.0% | 7.8% | 2.0% |
| hba1c | 46 | 67.4% | 0.0% | 19.6% | 10.9% | 2.2% |
| total-cholesterol | 34 | 67.6% | 0.0% | 14.7% | 17.6% | 0.0% |
| hematocrit | 56 | 67.9% | 0.0% | 8.9% | 23.2% | 0.0% |
| uric-acid | 36 | 69.4% | 0.0% | 16.7% | 5.6% | 8.3% |
| glucose-fasting | 43 | 72.1% | 0.0% | 25.6% | 2.3% | 0.0% |
| hemoglobin | 58 | 72.4% | 0.0% | 17.2% | 10.3% | 0.0% |
| hdl-cholesterol | 48 | 72.9% | 0.0% | 18.8% | 8.3% | 0.0% |
| folate-serum | 49 | 73.5% | 0.0% | 16.3% | 10.2% | 0.0% |
| vitamin-b12 | 53 | 73.6% | 0.0% | 17.0% | 9.4% | 0.0% |
| creatinine-serum | 31 | 74.2% | 0.0% | 19.4% | 6.5% | 0.0% |
| vitamin-d-25-oh | 46 | 76.1% | 0.0% | 13.0% | 10.9% | 0.0% |
| triglycerides | 43 | 76.7% | 0.0% | 16.3% | 7.0% | 0.0% |
| testosterone-total | 50 | 78.0% | 0.0% | 18.0% | 4.0% | 0.0% |
| mch | 42 | 78.6% | 0.0% | 0.0% | 16.7% | 4.8% |
| tsh | 39 | 79.5% | 5.1% | 0.0% | 12.8% | 2.6% |
| ast | 46 | 80.4% | 0.0% | 0.0% | 13.0% | 6.5% |
| blood-urea-nitrogen | 42 | 81.0% | 0.0% | 0.0% | 7.1% | 11.9% |
| alt | 62 | 82.3% | 0.0% | 0.0% | 14.5% | 3.2% |
| hs-crp | 41 | 82.9% | 0.0% | 0.0% | 12.2% | 4.9% |
| mcv | 48 | 83.3% | 0.0% | 0.0% | 14.6% | 2.1% |
| ggt | 48 | 85.4% | 0.0% | 0.0% | 12.5% | 2.1% |
| platelet-count | 47 | 87.2% | 2.1% | 0.0% | 8.5% | 2.1% |
| ferritin | 24 | 87.5% | 0.0% | 0.0% | 12.5% | 0.0% |
| transferrin-saturation | 24 | 87.5% | 0.0% | 0.0% | 12.5% | 0.0% |
| chloride-serum | 34 | 88.2% | 0.0% | 0.0% | 11.8% | 0.0% |
| wbc | 46 | 89.1% | 0.0% | 0.0% | 10.9% | 0.0% |
| alp | 53 | 90.6% | 0.0% | 0.0% | 9.4% | 0.0% |
| egfr | 43 | 90.7% | 0.0% | 0.0% | 4.7% | 4.7% |
| sodium-serum | 46 | 93.5% | 0.0% | 0.0% | 6.5% | 0.0% |
| potassium-serum | 38 | 94.7% | 0.0% | 0.0% | 5.3% | 0.0% |

## What went wrong, most common first

**147× crash | ENOENT: no such file or directory, open '/Users/jc/Projects/LifeFrom-open/lab-re**
    r5-24v0
    r5-24v1
    r5-24v2

**25× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  eGFR 107 mL/min/1.73m2 > 60  →  read 107 mL/min/1.73m2 [, 60] H
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v2 [DE plain VFUR wide]  Kreatinin                            1,680   mg/dl   0,600 – 1,300  →  read 1.68 mg/dL [0.6, 1.3] H

**18× not on the report | mch | read from "mch"**
    r5-2v0 [ES plain]  mch = 32.6 pg
    r5-2v1 [US plain]  mch = 32.6 pg
    r5-2v2 [UK plain]  mch = 326 pg

**13× miss | mchc | "MCHC"**
    r5-2v1 [US plain VFUR wide]  MCHC                                 32.6   g/dL   32.0-36.0
    r5-2v2 [UK plain VFUR single]  MCHC 326 g/L 320-360
    r5-2v3 [DE plain VFUR wide]  MCHC                                 32,6   g/dl   (32,0 - 36,0)

**13× flag missed | plusminus VFUR**
    r5-2v3 [DE plain VFUR wide]  GGT                                  6   -   U/l   (8 - 61)  →  read 6 U/L [8, 61]
    r5-10v2 [DE plain VFUR wide]  Glucose                              67   -   mg/dl   [70 - 99]  →  read 67 mg/dL [70, 99]
    r5-10v2 [DE plain VFUR wide]  Natrium                              149   +   mmol/l   [135 - 145]  →  read 149 mmol/L [135, 145]

**10× not on the report | free-t4 | read from "free-t4"**
    r5-0v4 [RO plain]  free-t4 = 3 pg/mL
    r5-1v3 [ES unitspace]  free-t4 = 754 ng/dL
    r5-10v3 [ES twocol]  free-t4 = 38 ng/dL

**10× false critical | glucose-fasting**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 4.2 mg/dL [3.9, 5.5]
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 4 mmol/l [3.9, 5.5]
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5  →  read 4.5 mmol/L [3.9, 5.5]

**10× not on the report | mcv | read from "mcv"**
    r5-4v0 [RO twocol]  mcv = 35 fL
    r5-4v3 [DE plain]  mcv = 35 fL
    r5-4v4 [ES unitspace]  mcv = 35 fL

**10× not on the report | ggt | read from "ggt"**
    r5-10v3 [ES twocol]  ggt = 49 U/L
    r5-10v4 [RO plain]  ggt = 60 mg/dL
    r5-14v1 [US plain]  ggt = 2.19 U/L

**9× unconverted | hba1c | mmol/mol**
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38  →  read 21 mmol/mol [20, 38]
    r5-9v1 [UK glue VFUR wide]  HbA1c (IFCC)                         27mmol/mol   20 - 38  →  read 27 mmol/mol [20, 38]
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38  →  read 27 mmol/mol [20, 38]

**9× flag invented | none VURF**
    r5-9v4 [RO plain VURF wide]  Sodiu seric                          133   mmol/l   135 – 145  →  read 133 mmol/L [135, 145] L
    r5-9v4 [RO plain VURF wide]  Potasiu                              2,8   mmol/l   3,5 – 5,1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-9v4 [RO plain VURF wide]  Proteine totale serice               5,4   g/dL   6,0 – 8,3  →  read 5.4 g/dL [6, 8.3] L

**9× not on the report | platelet-count | read from "platelet-count"**
    r5-16v0 [US colon]  platelet-count = 41 Thousand/uL
    r5-16v3 [ES plain]  platelet-count = 41 Thousand/uL
    r5-16v4 [RO plain]  platelet-count = 15.6 Thousand/uL

**8× not on the report | total-protein | read from "total-protein"**
    r5-1v1 [UK plain]  total-protein = 39 g/dL
    r5-1v2 [DE plain]  total-protein = 3.9 g/dL
    r5-1v3 [ES unitspace]  total-protein = 3.9 g/dL

**8× not on the report | tsh | read from "tsh"**
    r5-1v3 [ES unitspace]  tsh = 24 mIU/L
    r5-10v3 [ES twocol]  tsh = 38 mIU/L
    r5-16v0 [US colon]  tsh = 41 mIU/L

**8× unconverted | total-bilirubin | µmol/L**
    r5-2v2 [UK plain VFUR single]  Total bilirubin 10 µmol/L 3-21  →  read 10 umol/L [3, 21]
    r5-4v2 [UK twocol VURF wide]  Bilirubin                            17   µmol/L   (3 - 21)  →  read 17 umol/L [3, 21]
    r5-11v2 [UK plain VURF single]  TOTAL BILIRUBIN 7 µmol/L 3 – 21  →  read 7 umol/L [, 21]

**8× range wrong | DE paren | upper only**
    r5-12v2 [DE leaders VFUR single]  CRP HOCHSENSITIV .................. 1,7 mg/l bis 3,0  →  read 1.7 mg/l [1, 3]
    r5-12v2 [DE leaders VFUR single]  CHOLESTERIN GESAMT ................ 4,4 mmol/l bis 5,2  →  read 4.4 mmol/l [1, 5.2]
    r5-12v2 [DE leaders VFUR single]  LDL-CHOLESTERIN ................... 1,2 mmol/l bis 2,6  →  read 1.2 mmol/l [1, 2.6]

**7× false critical | creatinine-serum**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 149 mg/dL [53, 115] H
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115  →  read 55 µmol/l [53, 115]
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 8 mg/dL [7, 25]

**7× not on the report | hematocrit | read from "hematocrit"**
    r5-1v1 [UK plain]  hematocrit = 84.6 %
    r5-1v2 [DE plain]  hematocrit = 84.6 %
    r5-1v3 [ES unitspace]  hematocrit = 84.6 %

**7× not on the report | mchc | read from "mchc"**
    r5-1v1 [UK plain]  mchc = 31.1 g/dL
    r5-1v2 [DE plain]  mchc = 340 g/dL
    r5-1v3 [ES unitspace]  mchc = 31.1 g/dL

**7× unconverted | hdl-cholesterol | mmol/L**
    r5-2v2 [UK plain VFUR single]  HDL cholesterol 1.09 mmol/L > 1.03  →  read 1.09 mmol/L [1.03, ]
    r5-8v0 [UK twocol VFUR wide]  HDL CHOLESTEROL                      1.190   mmol/L   >1.030  →  read 1.19 mmol/L [, 1.03]
    r5-9v1 [UK glue VFUR wide]  HDL cholesterol                      1.29mmol/L   > 1.03  →  read 1.29 mmol/L [1.03, ]

**7× unconverted | glucose-fasting | mmol/L**
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5  →  read 4.5 mmol/L [3.9, 5.5]
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5  →  read 3.7 mmol/L [3.9, 5.5] L
    r5-12v1 [UK plain VURF wide]  Fasting glucose                      5.2   mmol/L   (3.9 - 5.5)  →  read 5.2 mmol/L [3.9, 5.5]

**7× not on the report | total-cholesterol | read from "total-cholesterol"**
    r5-9v3 [ES unitspace]  total-cholesterol = 80 mg/dL
    r5-10v3 [ES twocol]  total-cholesterol = 60 mg/dL
    r5-10v4 [RO plain]  total-cholesterol = 49 mg/dL

**7× range wrong | ES bracket | upper only**
    r5-10v3 [ES twocol FVUR single]  Proteína C reactiva ultrasensible 2,40 mg/L <3,00  →  read 2.4 mg/L [3, ]
    r5-10v3 [ES twocol FVUR single]  Colesterol LDL 60,0 mg/dL Hasta 100,0  →  read 60 mg/dL [100, ]
    r5-10v3 [ES twocol FVUR single]  Triglicéridos * 169,0 mg/dL < 150,0  →  read 169 mg/dL [150, ]

**7× flag missed | HL VFUR**
    r5-11v1 [US plain VFUR single]  VITAMIN D, 25-HYDROXY 22 L ng/mL 30 - 100  →  read 22 ng/mL [30, 100]
    r5-14v1 [US plain VFUR single]  GLUCOSE 67 L mg/dL 70-99  →  read 67 mg/dL [70, 99]
    r5-16v4 [RO plain VFUR single]  Rata de filtrare glomerulară estimată 38,00 L mL/min/1.73m2 >60,00  →  read 38 mL/min/1.73m2 [38, 60]

**7× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  C-REACTIVE PROTEIN, CARDIAC:         3.8   < OR = 3.0 mg/L  →  read 3.8 mg/L [, 3] H
    r5-16v0 [US colon VFRU wide]  HDL CHOLESTEROL:                     66   > OR = 40 mg/dL  →  read 66 mg/dL [, 40] H
    r5-16v0 [US colon VFRU wide]  TRIGLYCERIDES:                       209   <150 mg/dL  →  read 209 mg/dL [, 150] H

**6× not on the report | free-t3 | read from "free-t3"**
    r5-1v3 [ES unitspace]  free-t3 = 15.3 pg/mL
    r5-10v3 [ES twocol]  free-t3 = 38 pg/mL
    r5-16v0 [US colon]  free-t3 = 14.9 pg/mL

**6× unconverted | ldl-cholesterol | mmol/L**
    r5-2v2 [UK plain VFUR single]  LDL cholesterol 2.5 mmol/L <= 2.6  →  read 2.5 mmol/L [, 2.6] L
    r5-8v0 [UK twocol VFUR wide]  LDL CHOLESTEROL                      3.93   HIGH   mmol/L   <2.60  →  read 3.93 mmol/L [, 2.6] H
    r5-9v1 [UK glue VFUR wide]  LDL cholesterol                      2.1mmol/L   <= 2.6  →  read 2.1 mmol/L [, 2.6]

**6× unconverted | vitamin-b12 | pmol/L**
    r5-8v0 [UK twocol VFUR wide]  VITAMIN B12                          217.7   pmol/L   148.0 – 664.0  →  read 217.7 pmol/L [148, 664]
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664  →  read 501 pmol/L [148, 664]
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 94 pmol/L [148, 664]

**6× unconverted | folate-serum | nmol/L**
    r5-8v0 [UK twocol VFUR wide]  SERUM FOLATE                         21.98   nmol/L   6.80 – 45.30  →  read 21.98 nmol/L [6.8, 45.3]
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3  →  read 8.2 nmol/L [6.8, 45.3]
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 47.4 nmol/L [6.8, 45.3] H

**6× unconverted | testosterone-total | nmol/L**
    r5-8v0 [UK twocol VFUR wide]  TESTOSTERONE                         12.84   nmol/L   9.20 – 31.80  →  read 12.84 nmol/L [9.2, 31.8]
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8  →  read 22.1 nmol/L [9.2, 31.8]
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8  →  read 15 nmol/L [9.2, 31.8]

**6× not on the report | albumin-serum | read from "albumin-serum"**
    r5-9v3 [ES unitspace]  albumin-serum = 4 mg/dL
    r5-12v0 [US plain]  albumin-serum = 1.7 g/dL
    r5-12v1 [UK plain]  albumin-serum = 665 U/L

**6× not on the report | chloride-serum | read from "chloride-serum"**
    r5-9v4 [RO plain]  chloride-serum = 9.5 mg/dL
    r5-16v0 [US colon]  chloride-serum = 9.7 mg/dL
    r5-16v3 [ES plain]  chloride-serum = 9.7 mmol/L

**5× wrong | hematocrit | point plain | unit L/L**
    r5-2v2 [UK plain VFUR single]  Haematocrit 0.42 L/L 0.36-0.50  →  read 0.42 % [0.36, 0.5]
    r5-12v1 [UK plain VURF wide]  Haematocrit                          0.47   L/L   (0.36 - 0.50)  →  read 27.5 pg [27, 33]
    r5-21v1 [UK plain VURF wide]  Haematocrit                          0.41   L/L   0.36 - 0.50  →  read 0.41 % [0.36, 0.5]

**5× unconverted | hemoglobin | g/L**
    r5-4v2 [UK twocol VURF wide]  Haemoglobin                          155   g/L   (120 - 175)  →  read 155 g/L [120, 175]
    r5-9v1 [UK glue VFUR wide]  Haemoglobin                          170g/L   120 - 175  →  read 170 g/L [120, 175]
    r5-17v1 [UK plain VURF wide]  HAEMOGLOBIN                          94   g/L   (120 - 175)   *  →  read 94 g/L [120, 175] L

**5× flag invented | words VURF**
    r5-4v2 [UK twocol VURF wide]  TSH                                  3.33   mIU/L   (0.40 - 4.00)  →  read 3.33 mIU/L [0.4, 4] L
    r5-14v2 [UK plain VURF wide]  POTASSIUM                            4.1   mmol/L   3.5-5.1  →  read 4.1 mmol/L [3.5, 5.1] L
    r5-14v2 [UK plain VURF wide]  HSCRP                                2.4   mg/L   <3.0  →  read 2.4 mg/L [3, ] L

**5× unconverted | hemoglobin | g/l**
    r5-5v3 [DE plain VURF wide]  Hämoglobin                           216   g/l   120 - 175   ↑  →  read 216 g/l [120, 175] H
    r5-7v2 [DE plain VFUR wide]  Hämoglobin                           166   g/l   120-175  →  read 166 g/l [120, 175]
    r5-9v2 [DE plain VFUR wide]  Hämoglobin                           170   g/l   120 - 175  →  read 170 g/l [120, 175]

**5× flag missed | arrows VFUR**
    r5-6v0 [RO glue VFUR wide]  Hemoglobina                          24,8   ↑   g/dL   12,0 – 17,5  →  read 24.8 g/dL [12, 17.5]
    r5-10v4 [RO plain VFUR wide]  GLICEMIE                             67.00   ↓   mg/dL   70.00 – 99.00  →  read 67 mg/dL [70, 99]
    r5-10v4 [RO plain VFUR wide]  ACID URIC                            1.400   ↓   mg/dL   2.500 – 7.000  →  read 1.4 mg/dL [2.5, 7]

**5× unconverted | triglycerides | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690  →  read 1.332 mmol/L [, 1.69]
    r5-9v1 [UK glue VFUR wide]  Triglycerides                        1.39mmol/L   <= 1.69  →  read 1.39 mmol/L [, 1.69]
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69  →  read 1.91 mmol/L [0, 1.69] H

**5× unconverted | vitamin-d-25-oh | nmol/L**
    r5-8v0 [UK twocol VFUR wide]  25-OH VITAMIN D                      102.3   nmol/L   75.0 – 250.0  →  read 102.3 nmol/L [75, 250]
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250  →  read 95 nmol/L [75, 250]
    r5-11v2 [UK plain VURF single]  25-OH VITAMIN D 55 nmol/L 75 – 250  →  read 55 nmol/L [75, 250]

**5× range wrong | US tight | lower only**
    r5-9v0 [US plain VFRU single]  EGFR 63 >60 mL/min/1.73m2  →  read 63 mL/min/1.73m2 [63, 60]
    r5-9v0 [US plain VFRU single]  HDL CHOLESTEROL 50 >40 mg/dL  →  read 50 mg/dL [40, 50]
    r5-10v0 [US plain VFRU tab]  eGFR	81	>60 mL/min/1.73m2  →  read 81 mL/min/1.73m2 [60, 100]

**5× flag invented | HL VFUR**
    r5-10v1 [UK plain VFUR wide]  eGFR                                 81   mL/min/1.73m2   > 60  →  read 81 mL/min/1.73m2 [149, 416] L
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 1.27 mmol/L [1.03, 1.69] H
    r5-14v1 [US plain VFUR single]  HS CRP 2.4 mg/L <3.0  →  read 2.4 mg/L [3, ] L

**5× not on the report | ast | read from "ast"**
    r5-10v3 [ES twocol]  ast = 60 U/L
    r5-22v1 [UK plain]  ast = 54 U/L
    r5-22v2 [DE glue]  ast = 79 mg/dL

**5× not on the report | alp | read from "alp"**
    r5-12v0 [US plain]  alp = 171 U/L
    r5-12v1 [UK plain]  alp = 4.4 mmol/L
    r5-12v2 [DE leaders]  alp = 59 U/l

**5× not on the report | hemoglobin | read from "hemoglobin"**
    r5-19v0 [US plain]  hemoglobin = 5.2 %
    r5-19v4 [RO twocol]  hemoglobin = 41 ng/ml
    r5-23v0 [US plain]  hemoglobin = 80.8 fL

**5× not on the report | potassium-serum | read from "potassium-serum"**
    r5-19v2 [DE wrap]  potassium-serum = 3.4 mg/dl
    r5-19v4 [RO twocol]  potassium-serum = 3.4 mg/dl
    r5-22v2 [DE glue]  potassium-serum = 10 mmol/L

**4× unconverted | total-bilirubin | µmol/l**
    r5-0v2 [DE twocol VURF tab]  Bilirubin gesamt	7	µmol/l	[3 - 21]  →  read 7 µmol/l [3, 21]
    r5-5v3 [DE plain VURF wide]  Gesamtbilirubin                      9   µmol/l   3 - 21  →  read 9 umol/l [3, 21]
    r5-12v2 [DE leaders VFUR single]  GESAMTBILIRUBIN ................... 14 µmol/l (3 - 21)  →  read 14 µmol/l [3, 21]

**4× unconverted | free-t3 | pmol/l**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]  →  read 4.6 pmol/l [3.5, 6.5]
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 7.4 pmol/l [3.5, 6.5] H
    r5-7v2 [DE plain VFUR wide]  fT3                                  3,7   pmol/l   3,5-6,5  →  read 3.7 pmol/l [3.5, 6.5]

**4× wrong | hemoglobin | point plain | unit g/L**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175  →  read 127 g/dL [120, 175]
    r5-2v2 [UK plain VFUR single]  Haemoglobin 152 g/L 120-175  →  read 152 g/dL [120, 175]
    r5-10v1 [UK plain VFUR wide]  Haemoglobin                          140   g/L   120 – 175  →  read 140 g/dL [120, 175]

**4× unconverted | total-cholesterol | mmol/L**
    r5-2v2 [UK plain VFUR single]  Total cholesterol 4.8 mmol/L < 5.2  →  read 4.8 mmol/L [, 5.2]
    r5-8v0 [UK twocol VFUR wide]  TOTAL CHOLESTEROL                    3.49   mmol/L   <= 5.20  →  read 3.49 mmol/L [, 5.2]
    r5-11v2 [UK plain VURF single]  TOTAL CHOLESTEROL 6.9 mmol/L <5.2  →  read 6.9 mmol/L [, 5.2] H

**4× date wrong | UK lines**
    r5-2v2  want 2026-08-03 read 2026-03-08
    r5-8v0  want 2026-05-11 read 2026-11-05
    r5-10v1  want 2026-08-07 read 2026-07-08

**4× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**4× unconverted | free-t4 | pmol/L**
    r5-4v2 [UK twocol VURF wide]  Free T4                              27.2   pmol/L   (10.3 - 23.2)   HIGH  →  read 27.2 pmol/L [10.3, 23.2] H
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2  →  read 18.4 pmol/L [10.3, 23.2]
    r5-18v2 [UK plain VURF wide]  Free T4                              13.6   pmol/L   10.3 – 23.2  →  read 13.6 pmol/L [10.3, 23.2]

**4× unconverted | free-t3 | pmol/L**
    r5-4v2 [UK twocol VURF wide]  Free T3                              6.1   pmol/L   (3.5 - 6.5)  →  read 6.1 pmol/L [3.5, 6.5]
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 2.5 pmol/L [3.5, 6.5] L
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H  →  read 9.4 pmol/L [3.5, 6.5] H

**4× unconverted | free-t4 | pmol/l**
    r5-5v3 [DE plain VURF wide]  fT4                                  16,5   pmol/l   10,3 - 23,2  →  read 16.5 pmol/l [10.3, 23.2]
    r5-7v2 [DE plain VFUR wide]  fT4                                  20,1   pmol/l   10,3-23,2  →  read 20.1 pmol/l [10.3, 23.2]
    r5-12v2 [DE leaders VFUR single]  FT4 ............................... 15,8 pmol/l (10,3 - 23,2)  →  read 15.8 pmol/l [10.3, 23.2]

**4× unconverted | glucose-fasting | mmol/l**
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 4 mmol/l [3.9, 5.5]
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5  →  read 4.5 mmol/l [3.9, 5.5]
    r5-12v2 [DE leaders VFUR single]  GLUCOSE ........................... 5,2 mmol/l (3,9 - 5,5)  →  read 5.2 mmol/l [3.9, 5.5]

**4× range wrong | UK dash | lower only**
    r5-8v0 [UK twocol VFUR wide]  HDL CHOLESTEROL                      1.190   mmol/L   >1.030  →  read 1.19 mmol/L [, 1.03]
    r5-10v1 [UK plain VFUR wide]  eGFR                                 81   mL/min/1.73m2   > 60  →  read 81 mL/min/1.73m2 [149, 416] L
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 1.27 mmol/L [1.03, 1.69] H

**4× range wrong | UK dash | two-sided**
    r5-8v0 [UK twocol VFUR wide]  RED CELL COUNT                       4.210   x10^12/L   4.200 – 5.900  →  read 4.21 Million/uL [, 5.9]
    r5-8v0 [UK twocol VFUR wide]  PLATELETS                            28.0   LOW   x10^9/L   150.0 – 400.0  →  read 28 Thousand/uL [, 400] L
    r5-11v2 [UK plain VURF single]  TOTAL BILIRUBIN 7 µmol/L 3 – 21  →  read 7 umol/L [, 21]

**4× range wrong | US spaced | lower only**
    r5-8v1 [US plain VFUR wide]  HDL CHOLESTEROL                      46   mg/dL   >40  →  read 46 mg/dL [, 40]
    r5-13v0 [US plain VFUR wide]  EGFR                                 101   mL/min/1.73m2   >60  →  read 101 mL/min/1.73m2 [2.5, 7] H
    r5-22v0 [US plain VFUR single]  EGFR 94 mL/min/1.73m2 >60  →  read 94 mL/min/1.73m2 [, 60] H

**4× unconverted | uric-acid | µmol/L**
    r5-9v1 [UK glue VFUR wide]  Uric acid                            399µmol/L   149 - 416  →  read 399 umol/L [149, 416]
    r5-13v1 [UK plain VFUR wide]  Urate                                291   µmol/L   149 – 416  →  read 291 µmol/L [149, 416]
    r5-22v1 [UK plain VURF tab]  Uric acid	333	µmol/L	149 - 416  →  read 333 µmol/L [149, 416]

**4× unconverted | calcium-total | mmol/L**
    r5-9v1 [UK glue VFUR wide]  Calcium                              2.37mmol/L   2.15 - 2.57  →  read 2.37 mmol/L [2.15, 2.57]
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57  →  read 2.35 mmol/L [2.15, 2.57]
    r5-13v1 [UK plain VFUR wide]  Calcium                              3.77   mmol/L   2.15 – 2.57  →  read 3.77 mmol/L [2.15, 2.57]

**4× unconverted | total-protein | g/L**
    r5-9v1 [UK glue VFUR wide]  Total protein                        54   L   g/L   60 - 83  →  read 54 g/L [60, 83] L
    r5-10v1 [UK plain VFUR wide]  Total protein                        71   g/L   60 – 83  →  read 71 g/L [60, 83]
    r5-14v2 [UK plain VURF wide]  TOTAL PROTEIN                        64   g/L   60-83  →  read 64 g/L [60, 83]

**4× unconverted | magnesium-serum | mmol/L**
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99  →  read 0.74 mmol/L [0.7, 0.99]
    r5-13v1 [UK plain VFUR wide]  Magnesium                            0.78   mmol/L   0.70 – 0.99  →  read 0.78 mmol/L [0.7, 0.99]
    r5-14v2 [UK plain VURF wide]  MAGNESIUM                            0.86   mmol/L   0.70-0.99  →  read 0.86 mmol/L [0.7, 0.99]

**4× unconverted | phosphorus-serum | mmol/L**
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45  →  read 0.97 mmol/L [0.81, 1.45]
    r5-13v1 [UK plain VFUR wide]  Phosphate                            1.55   mmol/L   0.81 – 1.45  →  read 1.55 mmol/L [0.81, 1.45]
    r5-14v2 [UK plain VURF wide]  PHOSPHATE                            1.32   mmol/L   0.81-1.45  →  read 1.32 mmol/L [0.81, 1.45]

**4× not on the report | creatinine-serum | read from "creatinine-serum"**
    r5-10v1 [UK plain]  creatinine-serum = 81 µmol/L
    r5-10v2 [DE plain]  creatinine-serum = 1.4 mg/dL
    r5-10v4 [RO plain]  creatinine-serum = 18 mg/dl

**4× wrong | alt | point plain | unit U/L**
    r5-12v0 [US plain VFRU wide]  ALT (SGPT)                           665 High   7 - 56 U/L  →  read 21 U/L [10, 40]
    r5-12v1 [UK plain VURF wide]  Alanine aminotransferase             665   U/L   (7 - 56)  →  read 21 U/L [10, 40]
    r5-23v0 [US plain VFUR wide]  ALT                                  18   U/L   7 - 56  →  read 63 U/L [10, 40] H

**4× wrong | ast | point plain | unit U/L**
    r5-12v0 [US plain VFRU wide]  AST                                  21   10 - 40 U/L  →  read 59 U/L [8, 61]
    r5-12v1 [UK plain VURF wide]  AST                                  21   U/L   (10 - 40)  →  read 59 U/L [8, 61]
    r5-23v0 [US plain VFUR wide]  AST                                  63   H   U/L   10 - 40  →  read 145 U/L [44, 147]

**4× wrong | ggt | point plain | unit U/L**
    r5-12v0 [US plain VFRU wide]  GGT                                  59   8 - 61 U/L  →  read 46 U/L [0, 100]
    r5-12v1 [UK plain VURF wide]  GGT                                  59   U/L   (8 - 61)  →  read 1.2 mmol/L [2.6, ]
    r5-23v0 [US plain VFUR wide]  GGT                                  42   U/L   8 - 61  →  read 154 mg/dL [0, 200]

**4× wrong | mcv | point plain | unit fL**
    r5-12v0 [US plain VFRU wide]  MCV                                  53.2 Low   80.0 - 100.0 fL  →  read 27.5 fL [27, 33]
    r5-12v1 [UK plain VURF wide]  MCV                                  53.2   fL   (80.0 - 100.0)  →  read 327 g/L [320, 360]
    r5-23v0 [US plain VFUR wide]  MCV                                  80.8   fL   80.0 - 100.0  →  read 35.7 g/dL [32, 36]

**4× wrong | mch | point plain | unit pg**
    r5-12v0 [US plain VFRU wide]  MCH                                  27.5   27.0 - 33.0 pg  →  read 32.7 pg [32, 36]
    r5-12v1 [UK plain VURF wide]  MCH                                  27.5   pg   (27.0 - 33.0)  →  read 1149 x10^9/L [150, 400]
    r5-23v0 [US plain VFUR wide]  MCH                                  30.8   pg   27.0 - 33.0  →  read 175 K/uL [150, 400]

**4× range wrong | ES bracket | lower only**
    r5-12v3 [ES plain VFUR tab]  Filtrado glomerular estimado (CKD-EPI)	107	mL/min/1.73m2	>60  →  read 107 mL/min/1.73m2 [, 60]
    r5-13v3 [ES plain VURF wide]  Filtrado glomerular estimado (CKD-EPI)   101   mL/min/1.73m2   >60  →  read 101 mL/min/1.73m2 [2.5, 7]
    r5-16v3 [ES plain FVUR single]  Filtrado glomerular estimado (CKD-EPI) * 38,00 mL/min/1.73m2 > 60,00  →  read 38 mL/min/1.73m2 [, 60]

**3× range wrong | UK spaced | lower only**
    r5-1v1 [UK plain VFUR single]  eGFR 107 mL/min/1.73m2 > 60  →  read 107 mL/min/1.73m2 [, 60] H
    r5-9v1 [UK glue VFUR wide]  eGFR                                 63mL/min/1.73m2   >= 60  →  read 63 mL/min/1.73m2 [, 60]
    r5-22v1 [UK plain VURF tab]  HDL cholesterol	1.11	mmol/L	>= 1.03  →  read 1.11 mmol/L [, 1.03]

**3× wrong | magnesium-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99  →  read 0.78 mg/dL [0.7, 0.99]
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 79 g/L [60, 83]
    r5-23v1 [UK plain VFUR tab]  Magnesium	0.91	mmol/L	0.70-0.99  →  read 0.65 mmol/L [0.81, 1.45] L

**3× wrong | phosphorus-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 1.16 mg/dL [0.81, 1.45]
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)  →  read 1.7 mg/L [3, ]
    r5-23v1 [UK plain VFUR tab]  Phosphate	0.65	L	mmol/L	0.81-1.45  →  read 71 g/L [60, 83]

**3× flag missed | plusminus VURF**
    r5-4v3 [DE plain VURF wide]  ALT (GPT)                            4,00   U/l   (7,00 - 56,00)   -  →  read 4 U/L [7, 56]
    r5-4v3 [DE plain VURF wide]  Leukozyten                           2,400   Tsd/µl   (4,000 - 11,000)   -  →  read 2.4 Thousand/uL [4, 11]
    r5-4v3 [DE plain VURF wide]  Hämatokrit                           23,800   %   (36,000 - 50,000)   -  →  read 23.8 % [36, 50]

**3× unconverted | hematocrit | L/l**
    r5-5v3 [DE plain VURF wide]  Hämatokrit                           0,50   L/l   0,36 - 0,50  →  read 0.5 L/l [0.36, 0.5]
    r5-9v2 [DE plain VFUR wide]  Hämatokrit                           0,46   L/l   0,36 - 0,50  →  read 0.46 L/l [0.36, 0.5]
    r5-17v2 [DE plain VFUR wide]  Hämatokrit                           0,315   L/l   [0,360 - 0,500]  →  read 0.315 L/l [0.36, 0.5] L

**3× unconverted | vitamin-b12 | pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 591 pmol/l [148, 664]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 777 pmol/l [148, 664] H
    r5-13v2 [DE leaders VURF wide]  Vitamin B12 .......................   399   pmol/l   [148 - 664]  →  read 399 pmol/l [148, 664]

**3× unconverted | testosterone-total | nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 17.2 nmol/l [9.2, 31.8]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 13.8 nmol/l [9.2, 31.8]
    r5-13v2 [DE leaders VURF wide]  Testosteron .......................   10,7   nmol/l   [9,2 - 31,8]  →  read 10.7 nmol/l [9.2, 31.8]

**3× miss | free-t3 | "T3 libre"**
    r5-5v4 [ES twocol VFUR wide]  T3 libre                             4,800   H   pg/mL   [2,300 - 4,200]
    r5-14v4 [ES unitspace VFUR wide]  T3 libre                             1,600   ↓   pg / mL   [2,300 - 4,200]
    r5-22v3 [ES twocol VURF single]  T3 libre 4,6 pg/mL 2,3 - 4,2 H

**3× not on the report | phosphorus-serum | read from "phosphorus-serum"**
    r5-7v0 [US glue]  phosphorus-serum = 12.6 g/dL
    r5-7v2 [DE plain]  phosphorus-serum = 126 g/l
    r5-7v4 [RO plain]  phosphorus-serum = 12.6 g/dL

**3× unconverted | creatinine-serum | µmol/l**
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115  →  read 55 µmol/l [53, 115]
    r5-12v2 [DE leaders VFUR single]  KREATININ ......................... 38 - µmol/l (53 - 115)  →  read 38 µmol/l [53, 115]
    r5-13v2 [DE leaders VURF wide]  Kreatinin .........................   217   µmol/l   [53 - 115]   ↑  →  read 217 µmol/l [53, 115] H

…and 264 smaller groups.
