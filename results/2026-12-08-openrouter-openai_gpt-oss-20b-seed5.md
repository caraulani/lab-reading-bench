# Lab-report reader stress test

300 generated reports, 4950 rows with a known answer, seed 5. Read in 919.1 s (3063.6 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 4473 | 90.4% | 89.51–91.15% |
| unit | 4 | 0.081% | 0.03–0.21% |
| unconverted | 2 | 0.040% | 0.01–0.15% |
| wrong | 177 | 3.6% | 3.09–4.13% |
| miss | 294 | 5.9% | 5.31–6.63% |

- **Critical values:** 53 of 60 caught (88.3%, interval 77.82–94.23%); 7 lost because the row was not read, 0 because it was misread. False critical alarms: 2.
- **Rows that are not on the report:** 22 (of 4678 rows read).
- **Lab's flag:** ok 4369, invented 96, missed 14.
- **Reference range:** ok 4456, wrong 22, missed 1.
- **Collection date:** ok 266, missed 11, wrong 2.
- **Wrong values printed in a unit that needs converting:** 172 of 177 (97.2%).
- **Format invariance** (5 printings of each set of results): of 990 markers, read right in every printing 581 (58.7%), right in some printings but not others 409 (41.3%), never right 0. Critical results caught in every printing: 5 of 12; caught in some printings only: 7.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 990 | 80.1% | 0.0% | 0.2% | 13.7% | 6.0% |
| RO | 990 | 87.3% | 0.3% | 0.0% | 0.1% | 12.3% |
| DE | 990 | 92.8% | 0.1% | 0.0% | 3.4% | 3.6% |
| ES | 990 | 95.2% | 0.0% | 0.0% | 0.2% | 4.6% |
| US | 990 | 96.5% | 0.0% | 0.0% | 0.4% | 3.1% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| fhir | 455 | 84.4% | 0.0% | 0.0% | 6.2% | 9.5% |
| lines | 4061 | 90.5% | 0.098% | 0.049% | 3.1% | 6.2% |
| csv | 434 | 94.9% | 0.0% | 0.0% | 5.1% | 0.0% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| fhir:text-only | 154 | 69.5% | 0.0% | 0.0% | 3.2% | 27.3% |
| leaders | 223 | 81.2% | 0.0% | 0.0% | 4.0% | 14.8% |
| unitspace | 296 | 81.8% | 0.0% | 0.0% | 2.4% | 15.9% |
| twocol | 441 | 84.6% | 0.0% | 0.0% | 2.3% | 13.2% |
| glue | 348 | 86.8% | 0.3% | 0.0% | 3.4% | 9.5% |
| fhir:loinc+text | 213 | 88.7% | 0.0% | 0.0% | 10.8% | 0.5% |
| csv:lowhigh | 108 | 88.9% | 0.0% | 0.0% | 11.1% | 0.0% |
| csv:comma | 74 | 90.5% | 0.0% | 0.0% | 9.5% | 0.0% |
| plain | 2382 | 93.0% | 0.1% | 0.084% | 3.5% | 3.3% |
| wrap | 253 | 97.2% | 0.0% | 0.0% | 2.0% | 0.8% |
| csv:semicolon | 252 | 98.8% | 0.0% | 0.0% | 1.2% | 0.0% |
| fhir:loinc-only | 88 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| colon | 118 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1246 | 78.6% | 0.0% | 0.2% | 13.8% | 7.5% |
| conventional | 3704 | 94.3% | 0.1% | 0.0% | 0.1% | 5.4% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2609 | 87.9% | 0.077% | 0.077% | 5.4% | 6.6% |
| comma | 2341 | 93.1% | 0.085% | 0.0% | 1.6% | 5.3% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| single | 1204 | 84.6% | 0.0% | 0.0% | 3.2% | 12.3% |
| wide | 3312 | 91.8% | 0.1% | 0.0% | 3.7% | 4.4% |
| tab | 434 | 95.9% | 0.0% | 0.5% | 3.5% | 0.2% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| FVUR | 114 | 58.8% | 0.0% | 0.0% | 0.9% | 40.4% |
| VFUR | 2654 | 87.9% | 0.2% | 0.075% | 3.5% | 8.4% |
| VURF | 1701 | 93.9% | 0.0% | 0.0% | 4.6% | 1.5% |
| VFRU | 481 | 99.2% | 0.0% | 0.0% | 0.8% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| hba1c | 105 | 68.6% | 0.0% | 0.0% | 23.8% | 7.6% |
| folate-serum | 160 | 73.8% | 0.0% | 0.0% | 20.6% | 5.6% |
| vitamin-b12 | 155 | 78.7% | 0.0% | 0.0% | 16.8% | 4.5% |
| magnesium-serum | 95 | 78.9% | 0.0% | 0.0% | 13.7% | 7.4% |
| serum-iron | 90 | 81.1% | 0.0% | 0.0% | 14.4% | 4.4% |
| free-t3 | 145 | 82.1% | 0.0% | 0.0% | 13.8% | 4.1% |
| mchc | 125 | 82.4% | 0.0% | 0.0% | 0.0% | 17.6% |
| free-t4 | 125 | 82.4% | 0.0% | 0.0% | 12.8% | 4.8% |
| phosphorus-serum | 90 | 86.7% | 0.0% | 1.1% | 5.6% | 6.7% |
| blood-urea-nitrogen | 80 | 87.5% | 0.0% | 0.0% | 0.0% | 12.5% |
| uric-acid | 90 | 87.8% | 0.0% | 0.0% | 4.4% | 7.8% |
| calcium-total | 90 | 88.9% | 0.0% | 1.1% | 2.2% | 7.8% |
| testosterone-total | 170 | 90.0% | 0.0% | 0.0% | 5.3% | 4.7% |
| triglycerides | 95 | 90.5% | 0.0% | 0.0% | 1.1% | 8.4% |
| egfr | 85 | 90.6% | 0.0% | 0.0% | 0.0% | 9.4% |
| total-protein | 90 | 91.1% | 0.0% | 0.0% | 0.0% | 8.9% |
| wbc | 130 | 91.5% | 0.8% | 0.0% | 1.5% | 6.2% |
| rbc | 120 | 91.7% | 1.7% | 0.0% | 0.0% | 6.7% |
| hdl-cholesterol | 130 | 92.3% | 0.0% | 0.0% | 0.8% | 6.9% |
| ldl-cholesterol | 120 | 92.5% | 0.0% | 0.0% | 0.0% | 7.5% |
| glucose-fasting | 95 | 92.6% | 0.0% | 0.0% | 0.0% | 7.4% |
| potassium-serum | 95 | 92.6% | 0.0% | 0.0% | 0.0% | 7.4% |
| sodium-serum | 105 | 93.3% | 0.0% | 0.0% | 0.0% | 6.7% |
| hs-crp | 105 | 93.3% | 0.0% | 0.0% | 0.0% | 6.7% |
| platelet-count | 105 | 93.3% | 0.0% | 0.0% | 0.0% | 6.7% |
| hematocrit | 120 | 93.3% | 0.0% | 0.0% | 0.0% | 6.7% |
| vitamin-d-25-oh | 155 | 93.5% | 0.0% | 0.0% | 1.9% | 4.5% |
| total-bilirubin | 150 | 94.0% | 0.0% | 0.0% | 2.7% | 3.3% |
| total-cholesterol | 105 | 94.3% | 0.0% | 0.0% | 0.0% | 5.7% |
| mch | 125 | 94.4% | 0.0% | 0.0% | 0.0% | 5.6% |
| creatinine-serum | 90 | 94.4% | 0.0% | 0.0% | 0.0% | 5.6% |
| chloride-serum | 90 | 94.4% | 0.0% | 0.0% | 0.0% | 5.6% |
| hemoglobin | 140 | 95.0% | 0.0% | 0.0% | 0.0% | 5.0% |
| albumin-serum | 90 | 95.6% | 0.0% | 0.0% | 0.0% | 4.4% |
| mcv | 135 | 95.6% | 0.0% | 0.0% | 0.0% | 4.4% |
| alp | 160 | 95.6% | 0.0% | 0.0% | 0.0% | 4.4% |
| tsh | 140 | 95.7% | 0.7% | 0.0% | 0.0% | 3.6% |
| alt | 175 | 96.0% | 0.0% | 0.0% | 0.0% | 4.0% |
| ast | 135 | 96.3% | 0.0% | 0.0% | 0.0% | 3.7% |
| ggt | 150 | 96.7% | 0.0% | 0.0% | 0.0% | 3.3% |
| transferrin-saturation | 100 | 97.0% | 0.0% | 0.0% | 0.0% | 3.0% |
| ferritin | 95 | 97.9% | 0.0% | 0.0% | 0.0% | 2.1% |

## What went wrong, most common first

**21× flag invented | HL VURF**
    r5-11v3 [DE fhir:loinc-only VURF wide]  GPT (ALT) 662 U/L  →  read 662 U/L [7, 56] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  GESAMTCHOLESTERIN 268 mg/dL  →  read 268 mg/dL [, 200] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  25-OH-VITAMIN D 22 ng/mL  →  read 22 ng/mL [30, 100] L

**16× flag invented | star VURF**
    r5-5v2 [UK fhir:text-only VURF wide]  GGT 7 U/L  →  read 7 U/L [8, 61] L
    r5-5v2 [UK fhir:text-only VURF wide]  WHITE CELL COUNT 19.0 10*3/uL  →  read 19 Thousand/uL [4, 11] H
    r5-5v2 [UK fhir:text-only VURF wide]  HAEMOGLOBIN 216 g/L  →  read 21.6 g/dL [12, 17.5] H

**15× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**14× flag invented | none VURF**
    r5-43v2 [DE fhir:text-only VURF wide]  HBA1C 3.6 %  →  read 3.6 % [4, 5.6] L
    r5-43v2 [DE fhir:text-only VURF wide]  HARNSTOFF-N 28 mg/dL  →  read 28 mg/dL [7, 25] H
    r5-43v2 [DE fhir:text-only VURF wide]  NATRIUM 133 mmol/L  →  read 133 mmol/L [135, 145] L

**13× wrong | folate-serum | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 10.41 ng/mL [2.04, 13.59]
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3  →  read 3.28 ng/mL [2.72, 18.12]
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 14.22 ng/mL [2.04, 13.59]

**12× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 2.74 % [1.83, 3.47]
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 3.7 % [2, 3.8]
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 4.59 % [2.7, 5.13]

**11× wrong | vitamin-b12 | point plain | unit pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 370.7 pg/mL [98.7, 442.7]
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664  →  read 0.65 pg/mL [0.192, 0.863]
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 31.96 pg/mL [50.32, 225.76]

**11× wrong | free-t3 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)  →  read 0.66 pg/mL [0.4, 0.75]
    r5-22v1 [UK plain VURF tab]  Free T3	7.1	pmol/L	3.5 - 6.5	HIGH  →  read 5.77 pg/mL [2.84, 5.29] H
    r5-23v1 [UK plain VFUR tab]  Free T3	3.7	pmol/L	3.5-6.5  →  read 0.00241 pg/mL [0.00228, 0.00423]

**10× not on the report | total-protein | read from "total-protein"**
    r5-2v4 [RO glue]  total-protein = 32.6 g/dL
    r5-4v0 [RO twocol]  total-protein = 35 g/dL
    r5-5v0 [RO leaders]  total-protein = 18.3 g/dL

**10× flag invented | star VFUR**
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Urate 440 µmol/L  →  read 7.4 mg/dL [2.51, 7] H
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Total protein 50 g/L  →  read 5 g/dL [6, 8.3] L
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Albumin 72 g/L  →  read 7.2 g/dL [3.5, 5] H

**9× flag missed | plusminus VFUR**
    r5-2v3 [DE plain VFUR wide]  GGT                                  6   -   U/l   (8 - 61)  →  read 6 U/L [8, 61]
    r5-9v2 [DE plain VFUR wide]  Natrium                              133   -   mmol/l   135 - 145  →  read 133 mmol/L [135, 145]
    r5-9v2 [DE plain VFUR wide]  Kalium                               2,8   -   mmol/l   3,5 - 5,1  →  read 2.8 mmol/L [3.5, 5.1]

**6× flag invented | arrows VURF**
    r5-0v3 [ES fhir:loinc+text VURF wide]  Fosfatasa alcalina 23 U/L  →  read 23 U/L [44, 147] L
    r5-0v3 [ES fhir:loinc+text VURF wide]  TSH 0.22 m[IU]/L  →  read 0.22 mIU/L [0.4, 4] L
    r5-21v4 [RO fhir:loinc+text VURF wide]  NUMĂR DE ERITROCITE 6.31 M/uL  →  read 6.31 Million/uL [4.2, 5.9] H

**6× wrong | magnesium-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99  →  read 1.25 mg/dL [1.12, 1.58]
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 1.78 mg/dL [1.45, 2.05]
    r5-13v1 [UK plain VFUR wide]  Magnesium                            0.78   mmol/L   0.70 – 0.99  →  read 1.31 mg/dL [1.18, 1.66]

**6× wrong | free-t4 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)  →  read 0.19 ng/dL [0.13, 0.29]
    r5-22v1 [UK plain VURF tab]  Free T4	27.2	pmol/L	10.3 - 23.2	HIGH  →  read 2.21 ng/dL [0.84, 1.89] H
    r5-33v1 [UK plain VURF single]  Free T4 13.4 pmol/L [10.3 - 23.2]  →  read 1.089 ng/dL [0.838, 1.887]

**6× flag invented | none VFUR**
    r5-28v0 [ES fhir:loinc-only VFUR wide]  Nitrógeno ureico (BUN) 34 mg/dL  →  read 34 mg/dL [7, 25] H
    r5-28v0 [ES fhir:loinc-only VFUR wide]  Cloro 157 mmol/L  →  read 157 mmol/L [98, 107] H
    r5-28v0 [ES fhir:loinc-only VFUR wide]  Fósforo 5.7 mg/dL  →  read 5.7 mg/dL [2.5, 4.5] H

**4× wrong | phosphorus-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 3.48 mg/dL [2.43, 4.35]
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45  →  read 9.3 mg/dL [7.8, 13.9]
    r5-23v1 [UK plain VFUR tab]  Phosphate	0.65	L	mmol/L	0.81-1.45  →  read 6.17 mg/dL [7.69, 13.77] L

**4× flag invented | words VFRU**
    r5-4v1 [US fhir:loinc-only VFRU wide]  ALT (SGPT) 4 U/L  →  read 4 U/L [7, 56] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  WBC 2.4 10*3/uL  →  read 2.4 Thousand/uL [4, 11] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  HEMATOCRIT 23.8 %  →  read 23.8 % [36, 50] L

**4× date missed | UK lines**
    r5-4v2  want 2026-04-21 read null
    r5-8v0  want 2026-05-11 read null
    r5-37v2  want 2026-07-17 read null

**4× flag invented | words VURF**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Sodium 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v1 [UK fhir:loinc+text VURF wide]  Total protein 126 g/L  →  read 12.6 g/dL [6, 8.3] H
    r5-7v1 [UK fhir:loinc+text VURF wide]  MCH 35.9 pg  →  read 35.9 pg [27, 33] H

**4× wrong | vitamin-b12 | point fhir:loinc+text | unit pmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Vitamin B12 777 pmol/L  →  read 188.9 pg/mL [35.9, 161.1] H
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Vitamin B12 178 pmol/L  →  read 132.3 pg/mL [110, 493.5]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Vitamin B12 787 pmol/L  →  read 584.5 pg/mL [110, 493] H

**4× flag invented | star FVUR**
    r5-7v3 [ES fhir:loinc+text FVUR wide]  SODIO 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v3 [ES fhir:loinc+text FVUR wide]  PROTEÍNAS TOTALES 12.6 g/dL  →  read 12.6 g/dL [6, 8.3] H
    r5-7v3 [ES fhir:loinc+text FVUR wide]  PLAQUETAS 455 10*3/uL  →  read 455 10*3/uL [150, 400] H

**4× miss | blood-urea-nitrogen | "Harnstoff-N"**
    r5-9v2 [DE plain VFUR wide]  Harnstoff-N                          21   mg/dl   7 - 25
    r5-10v2 [DE plain VFUR wide]  Harnstoff-N                          18   mg/dl   [7 - 25]
    r5-13v2 [DE leaders VURF wide]  Harnstoff-N .......................   5   mg/dl   [7 - 25]   ↓

**4× not on the report | blood-urea-n | read from "blood-urea-n"**
    r5-9v2 [DE plain]  blood-urea-n = 21 mg/dL
    r5-10v2 [DE plain]  blood-urea-n = 18 mg/dL
    r5-13v2 [DE leaders]  blood-urea-n = 5 mg/dL

**4× range wrong | ES bracket | two-sided**
    r5-14v4 [ES unitspace VFUR wide]  Ácido fólico                         4,800   ng / mL   [3,000 - 20,000]  →  read 4.8 ng/mL [3, 20000]
    r5-36v3 [ES twocol VURF tab]  TSH	0,320	µUI/mL	[0,400 - 4,000]	↓  →  read 0.32 mIU/L [0.4, 4000] L
    r5-37v0 [ES plain VURF single]  Ácido fólico 2,400 ng/mL [3,000 - 20,000] L  →  read 2.4 ng/mL [3, 20000] L

**4× flag invented | HL VFUR**
    r5-31v2 [UK fhir:loinc+text VFUR wide]  MCV 152.3 fL  →  read 152.3 fL [80, 100] H
    r5-31v2 [UK fhir:loinc+text VFUR wide]  MCH 39.0 pg  →  read 39 pg [27, 33] H
    r5-31v2 [UK fhir:loinc+text VFUR wide]  MCHC 460 g/L  →  read 46 g/dL [32, 36] H

**4× flag invented | words VFUR**
    r5-49v1 [UK fhir:loinc+text VFUR wide]  CREATININE 268 µmol/L  →  read 3.03 mg/dL [0.6, 1.3] H
    r5-49v1 [UK fhir:loinc+text VFUR wide]  POTASSIUM 2.7 mmol/L  →  read 2.7 mmol/L [3.5, 5.1] L
    r5-49v1 [UK fhir:loinc+text VFUR wide]  CHLORIDE 121 mmol/L  →  read 121 mmol/L [98, 107] H

**3× range wrong | RO tight | two-sided**
    r5-1v4 [RO plain VFUR wide]  NUMĂR DE LEUCOCITE                   8,500   10^3/µL   4,000-11,000  →  read 8.5 Thousand/uL [4, 11000]
    r5-1v4 [RO plain VFUR wide]  ACID FOLIC                           15,300   ng/ml   3,000-20,000  →  read 15.3 ng/mL [3, 20000]
    r5-57v4 [RO plain VFUR wide]  ACID FOLIC                           10,800   ng/mL   3,000-20,000  →  read 10.8 ng/mL [3000, 20000]

**3× miss | ggt | "GGT"**
    r5-4v2 [UK twocol VURF wide]  GGT                                  14   U/L   (8 - 61)
    r5-12v2 [DE leaders VFUR single]  GGT ............................... 59 U/l (8 - 61)
    r5-34v0 [US glue VFUR single]  GGT 28U/L 8 - 61

**3× miss | mchc | "MCHC"**
    r5-4v2 [UK twocol VURF wide]  MCHC                                 350   g/L   (320 - 360)
    r5-8v0 [UK twocol VFUR wide]  MCHC                                 342.0   g/L   320.0 – 360.0
    r5-12v2 [DE leaders VFUR single]  MCHC .............................. 327 g/l (320 - 360)

**3× miss | tsh | "TSH"**
    r5-4v2 [UK twocol VURF wide]  TSH                                  3.33   mIU/L   (0.40 - 4.00)
    r5-34v0 [US glue VFUR single]  TSH 1.190mIU/L 0.40 - 4.00
    r5-37v2 [UK plain VFUR wide]  TSH                                  0.22   L   mIU/L   0.40 - 4.00

**3× wrong | free-t3 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 0.091 pg/mL [0.043, 0.08] H
    r5-7v2 [DE plain VFUR wide]  fT3                                  3,7   pmol/l   3,5-6,5  →  read 1.066 pg/mL [1.008, 1.874]
    r5-46v2 [DE plain VURF wide]  Freies T3                            7,99   pmol/l   (3,50 - 6,50)  →  read 102.8 pg/mL [45, 83.7]

**3× wrong | hba1c | point fhir:loinc+text | unit mmol/mol**
    r5-7v1 [UK fhir:loinc+text VURF wide]  HbA1c (IFCC) 21 mmol/mol  →  read 1.92 % [1.83, 3.48]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  HbA1c 33 mmol/mol  →  read 3.02 % [1.83, 3.48]
    r5-55v1 [UK fhir:loinc+text VURF wide]  HbA1c (IFCC) 26 mmol/mol  →  read 2.38 % [1.83, 3.48]

**3× wrong | uric-acid | point fhir:loinc+text | unit µmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Uric acid 190 µmol/L  →  read 3.39 mg/dL [2.66, 7.43]
    r5-49v1 [UK fhir:loinc+text VFUR wide]  URIC ACID 107 µmol/L  →  read 1.71 mg/dL [2.38, 6.66] L
    r5-55v1 [UK fhir:loinc+text VURF wide]  Uric acid 238 µmol/L  →  read 4.25 mg/dL [2.66, 7.43]

**3× wrong | magnesium-serum | point fhir:loinc+text | unit mmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Magnesium 0.74 mmol/L  →  read 1.19 mg/dL [1.12, 1.59]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Magnesium 1.40 mmol/L  →  read 2.43 mg/dL [1.22, 1.72] H
    r5-55v1 [UK fhir:loinc+text VURF wide]  Magnesium 0.74 mmol/L  →  read 1.29 mg/dL [1.22, 1.72]

**3× wrong | folate-serum | point fhir:loinc+text | unit nmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Folate 29.5 nmol/L  →  read 11.8 ng/mL [2.72, 18.12]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Folate 29.0 nmol/L  →  read 6.59 ng/mL [1.55, 10.3]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Serum folate 10.2 nmol/L  →  read 4.08 ng/mL [2.72, 18.12]

**3× wrong | folate-serum | comma plain | unit nmol/l**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3  →  read 11.8 ng/mL [2.72, 18.12]
    r5-46v2 [DE plain VURF wide]  Folsäure                             14,73   nmol/l   (6,80 - 45,30)  →  read 5.892 ng/mL [2.72, 18.12]
    r5-59v0 [DE plain VFUR single]  Folsäure 17,0 nmol/l [6,8 - 45,3]  →  read 6.8 ng/mL [2.72, 18.12]

**3× miss | ldl-cholesterol | "LDL CHOLESTEROL"**
    r5-8v0 [UK twocol VFUR wide]  LDL CHOLESTEROL                      3.93   HIGH   mmol/L   <2.60
    r5-37v2 [UK plain VFUR wide]  LDL CHOLESTEROL                      3.6   H   mmol/L   <= 2.6
    r5-38v0 [UK plain VFUR wide]  LDL CHOLESTEROL                      2.0   mmol/L   <2.6

**3× miss | hdl-cholesterol | "HDL CHOLESTEROL"**
    r5-8v0 [UK twocol VFUR wide]  HDL CHOLESTEROL                      1.190   mmol/L   >1.030
    r5-37v2 [UK plain VFUR wide]  HDL CHOLESTEROL                      1.89   mmol/L   >= 1.03
    r5-38v0 [UK plain VFUR wide]  HDL CHOLESTEROL                      1.71   mmol/L   > 1.03

**3× miss | mcv | "MCV"**
    r5-8v0 [UK twocol VFUR wide]  MCV                                  80.20   fL   80.00 – 100.00
    r5-12v2 [DE leaders VFUR single]  MCV ............................... 53,2 - fl (80,0 - 100,0)
    r5-34v0 [US glue VFUR single]  MCV 90.3fL 80.0 - 100.0

**3× miss | mch | "MCH"**
    r5-8v0 [UK twocol VFUR wide]  MCH                                  32.30   pg   27.00 – 33.00
    r5-12v2 [DE leaders VFUR single]  MCH ............................... 27,5 pg (27,0 - 33,0)
    r5-34v0 [US glue VFUR single]  MCH 29.8pg 27.0 - 33.0

**3× miss | vitamin-b12 | "VITAMIN B12"**
    r5-8v0 [UK twocol VFUR wide]  VITAMIN B12                          217.7   pmol/L   148.0 – 664.0
    r5-37v2 [UK plain VFUR wide]  VITAMIN B12                          506   pmol/L   148 - 664
    r5-38v0 [UK plain VFUR wide]  VITAMIN B12                          560   pmol/L   (148 - 664)

**3× miss | testosterone-total | "TESTOSTERONE"**
    r5-8v0 [UK twocol VFUR wide]  TESTOSTERONE                         12.84   nmol/L   9.20 – 31.80
    r5-37v2 [UK plain VFUR wide]  TESTOSTERONE                         47.4   H   nmol/L   9.2 - 31.8
    r5-38v0 [UK plain VFUR wide]  TESTOSTERONE                         29.4   nmol/L   (9.2 - 31.8)

**3× miss | mchc | "CHEM" | fhir:text-only**
    r5-8v4 [RO fhir:text-only VURF wide]  CHEM 34.2 g/dL
    r5-23v4 [RO fhir:text-only VFUR wide]  CHEM 35.7 g/dL
    r5-24v4 [RO fhir:text-only VURF wide]  CHEM 34.6 g/dL

**3× not on the report | albumin-serum | read from "albumin-serum"**
    r5-8v4 [RO fhir:text-only]  albumin-serum = 34.2 g/dL
    r5-27v0 [RO plain]  albumin-serum = 45.1 g/dL
    r5-50v4 [RO unitspace]  albumin-serum = 33.2 g/dL

**3× flag missed | HL VFUR**
    r5-10v1 [UK plain VFUR wide]  Urate                                83   L   µmol/L   149 – 416  →  read 1.4 mg/dL [2.5, 7]
    r5-12v3 [ES plain VFUR tab]  Creatinina	0,43	L	mg/dL	[0,60 - 1,30]  →  read 0.43 mg/dL [0.6, 1.3]
    r5-12v3 [ES plain VFUR tab]  Sodio	76	L	mmol/L	[135 - 145]  →  read 76 mmol/L [135, 145]

**3× miss | magnesium-serum | "MAGNESIUM"**
    r5-12v2 [DE leaders VFUR single]  MAGNESIUM ......................... 0,86 mmol/l (0,70 - 0,99)
    r5-34v0 [US glue VFUR single]  MAGNESIUM 3.4 H mg/dL 1.7 - 2.4
    r5-38v0 [UK plain VFUR wide]  MAGNESIUM                            1.07   HIGH   mmol/L   (0.70 - 0.99)

**3× miss | hematocrit | "Hematocrit"**
    r5-16v4 [RO plain VFUR single]  Hematocrit 42,800 % 36,000 – 50,000
    r5-22v4 [RO unitspace VFUR wide]  Hematocrit                           43.9   %   36.0 - 50.0
    r5-34v0 [US glue VFUR single]  Hematocrit 42.4% 36.0 - 50.0

**3× range wrong | UK bracket | two-sided**
    r5-35v2 [UK glue VFUR wide]  Vitamin D                            185nmol/L   [75 - 250]  →  read 74 ng/mL [75, 250]
    r5-35v2 [UK glue VFUR wide]  Vitamin B12                          514pmol/L   [148 - 664]  →  read 696 pg/mL [148, 664]
    r5-43v1 [UK plain VFUR wide]  Vitamin D                            170   nmol/L   [75 - 250]  →  read 68 ng/mL [75, 250]

**3× flag invented | plusminus VURF**
    r5-45v0 [DE fhir:loinc-only VURF wide]  MCHC 46.7 g/dL  →  read 46.7 g/dL [32, 36] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  THROMBOZYTEN 557 K/uL  →  read 557 K/uL [150, 400] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  VITAMIN D (25-OH) 19 ng/mL  →  read 19 ng/mL [30, 100] L

**2× wrong | serum-iron | point csv:lowhigh | unit µmol/L**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Iron,24.0,µmol/L,9,30.4,2026-06-06  →  read 1332 mcg/dL [499.5, 1687.2]
    r5-26v1 [US csv:lowhigh VFRU wide]  Iron,10.2,µmol/L,9,30.4,2026-07-02  →  read 0.6 mg/dL [0.53, 1.78]

**2× wrong | free-t3 | point csv:lowhigh | unit pmol/L**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Free T3,4.6,pmol/L,3.5,6.5,2026-06-06  →  read 0.05658 pg/mL [0.04305, 0.07995]
    r5-20v2 [UK csv:lowhigh VFUR wide]  Free T3,3.2,pmol/L,3.5,6.5,2026-09-21  →  read 0.0035 pg/mL [0.0039, 0.0072]

**2× wrong | testosterone-total | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 873.6 ng/dL [257.6, 892.4]
    r5-13v1 [UK plain VFUR wide]  Testosterone                         10.7   nmol/L   9.2 – 31.8  →  read 3.08 ng/dL [2.65, 9.16]

**2× wrong | vitamin-b12 | point csv:comma | unit pmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Vitamin B12,303,,pmol/L,[148 - 664]  →  read 202.81 pg/mL [99.16, 444.88]
    r5-16v1 [UK csv:comma VFUR wide]  VITAMIN B12,552,,pmol/L,148 - 664  →  read 187.7 pg/mL [50.3, 225.8]

**2× wrong | folate-serum | point csv:comma | unit nmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Serum folate,21.3,,nmol/L,[6.8 - 45.3]  →  read 8.52 ng/mL [2.72, 18.12]
    r5-16v1 [UK csv:comma VFUR wide]  FOLATE,33.8,,nmol/L,6.8 - 45.3  →  read 13.5 ng/mL [2.7, 18.1]

**2× miss | alt | "ALT"**
    r5-4v2 [UK twocol VURF wide]  ALT                                  4   U/L   (7 - 56)   LOW
    r5-34v0 [US glue VFUR single]  ALT 96 H U/L 7 - 56

**2× miss | ast | "AST"**
    r5-4v2 [UK twocol VURF wide]  AST                                  14   U/L   (10 - 40)
    r5-34v0 [US glue VFUR single]  AST 5 L U/L 10 - 40

**2× wrong | free-t4 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  fT4                                  16,5   pmol/l   10,3 - 23,2  →  read 0.19 ng/dL [0.119, 0.267]
    r5-7v2 [DE plain VFUR wide]  fT4                                  20,1   pmol/l   10,3-23,2  →  read 1.634 ng/dL [0.838, 1.887]

**2× wrong | vitamin-b12 | point unitspace | unit pmol/L**
    r5-6v2 [UK unitspace VURF single]  Vitamin B12 832 pmol / L 148 - 664 *  →  read 200.35 pg/mL [35.63, 159.9]
    r5-56v2 [UK unitspace VFUR wide]  Vitamin B12                          359   pmol / L   148-664  →  read 240.5 pg/mL [148, 664]

**2× wrong | folate-serum | point unitspace | unit nmol/L**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3  →  read 15.74 ng/mL [2.61, 17.4]
    r5-56v2 [UK unitspace VFUR wide]  Folate                               11.3   nmol / L   6.8-45.3  →  read 4.52 ng/mL [6.8, 45.3]

**2× wrong | free-t4 | point fhir:loinc+text | unit pmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Free T4 20.1 pmol/L  →  read 0.58 ng/dL [0.3, 0.67]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Free T4 15.7 pmol/L  →  read 0.18 ng/dL [0.12, 0.27]

**2× wrong | hba1c | comma plain | unit mmol/mol**
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38  →  read 2.1 % [2, 3.8]
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38  →  read 4.85 % [4.15, 5.95]

**2× wrong | vitamin-b12 | comma plain | unit pmol/l**
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 579.1 pg/mL [110.4, 495.5] H
    r5-59v0 [DE plain VFUR single]  Vitamin B12 481 pmol/l [148 - 664]  →  read 556 pg/mL [171, 767]

**2× miss | total-cholesterol | "TOTAL CHOLESTEROL"**
    r5-8v0 [UK twocol VFUR wide]  TOTAL CHOLESTEROL                    3.49   mmol/L   <= 5.20
    r5-38v0 [UK plain VFUR wide]  TOTAL CHOLESTEROL                    3.4   mmol/L   <5.2

**2× miss | triglycerides | "TRIGLYCERIDES"**
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690
    r5-38v0 [UK plain VFUR wide]  TRIGLYCERIDES                        1.47   mmol/L   <1.69

**2× critical not caught (row missed) | platelet-count**
    r5-8v0 [UK twocol VFUR wide]  PLATELETS                            28.0   LOW   x10^9/L   150.0 – 400.0
    r5-12v2 [DE leaders VFUR single]  THROMBOZYTEN ...................... 1149 + /nl (150 - 400)

**2× wrong | hba1c | point glue | unit mmol/mol**
    r5-9v1 [UK glue VFUR wide]  HbA1c (IFCC)                         27mmol/mol   20 - 38  →  read 2.47 % [1.83, 3.48]
    r5-28v2 [UK glue VFUR wide]  HbA1c                                23mmol/mol   20-38  →  read 0.23 % [0.2, 0.38]

**2× date missed | ES lines**
    r5-9v3  want 2026-03-14 read null
    r5-10v3  want 2026-08-07 read null

**2× miss | hba1c | "HbA1c"**
    r5-10v3 [ES twocol FVUR single]  HbA1c 5,50 % [4,00 - 5,60]
    r5-16v4 [RO plain VFUR single]  HbA1c 7,300 H % 4,000 – 5,600

**2× miss | alt | "ALT (GPT)"**
    r5-10v3 [ES twocol FVUR single]  ALT (GPT) 27,0 U/L [7,0 - 56,0]
    r5-12v2 [DE leaders VFUR single]  ALT (GPT) ......................... 665 + U/l (7 - 56)

**2× miss | hemoglobin | "Hemoglobina"**
    r5-10v3 [ES twocol FVUR single]  Hemoglobina 14,00 g/dL [12,00 - 17,50]
    r5-22v4 [RO unitspace VFUR wide]  Hemoglobina                          16.8   g / dl   12.0 - 17.5

**2× miss | vitamin-b12 | "Vitamina B12"**
    r5-10v3 [ES twocol FVUR single]  Vitamina B12 679,0 pg/mL [200,0 - 900,0]
    r5-16v4 [RO plain VFUR single]  Vitamina B12 748,00 pg/mL 200,00 – 900,00

**2× range wrong | RO paren | two-sided**
    r5-11v4 [RO csv:semicolon VURF wide]  Acid folic;20,900;ng/mL;(3,000 - 20,000)  →  read 20.9 ng/mL [3000, 20000]
    r5-43v4 [RO plain VURF wide]  Acid folic                           15,500   ng/mL   (3,000 - 20,000)  →  read 15.5 ng/mL [3, 20000]

**2× miss | glucose-fasting | "GLUCOSE"**
    r5-12v2 [DE leaders VFUR single]  GLUCOSE ........................... 5,2 mmol/l (3,9 - 5,5)
    r5-34v0 [US glue VFUR single]  GLUCOSE 66 L mg/dL 70 - 99

**2× miss | hba1c | "HBA1C"**
    r5-12v2 [DE leaders VFUR single]  HBA1C ............................. 34 mmol/mol (20 - 38)
    r5-38v0 [UK plain VFUR wide]  HBA1C                                16   LOW   mmol/mol   (20 - 38)

**2× critical not caught (row missed) | sodium-serum**
    r5-12v2 [DE leaders VFUR single]  NATRIUM ........................... 76 - mmol/l (135 - 145)
    r5-23v4 [RO fhir:text-only VFUR wide]  Sodiu 197 mmol/L

**2× miss | free-t4 | "FT4"**
    r5-12v2 [DE leaders VFUR single]  FT4 ............................... 15,8 pmol/l (10,3 - 23,2)
    r5-22v4 [RO unitspace VFUR wide]  FT4                                  2.11   H   ng / dL   0.80 - 1.80

**2× wrong | serum-iron | point csv:comma | unit µmol/L**
    r5-16v1 [UK csv:comma VFUR wide]  IRON,7.3,*,µmol/L,9.0 - 30.4  →  read 0.04 mg/dL [0.05, 0.17]
    r5-54v2 [UK csv:comma VFUR wide]  Iron,10.0,,µmol/L,[9.0 - 30.4]  →  read 0.0055845 mg/dL [0.0502605, 0.1698828]

**2× false critical | wbc**
    r5-16v3 [ES plain FVUR single]  Leucocitos * 15,600 10^3/µL [4,000 - 11,000]  →  read 15600 Thousand/uL [4, 11]
    r5-39v3 [ES csv:semicolon VFUR wide]  LEUCOCITOS;4,800;10^3/µL;(4,000 - 11,000)  →  read 4800 Thousand/uL [4000, 11000]

**2× miss | glucose-fasting | "Glicemie"**
    r5-16v4 [RO plain VFUR single]  Glicemie 57,00 L mg/dL 70,00 – 99,00
    r5-22v4 [RO unitspace VFUR wide]  Glicemie                             84   mg / dL   70 - 99

**2× miss | blood-urea-nitrogen | "Azot ureic (BUN)"**
    r5-16v4 [RO plain VFUR single]  Azot ureic (BUN) 9,00 mg/dl 7,00 – 25,00
    r5-22v4 [RO unitspace VFUR wide]  Azot ureic (BUN)                     9   mg / dl   7 - 25

…and 290 smaller groups.
