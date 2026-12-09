# Lab-report reader stress test

300 generated reports, 4950 rows with a known answer, seed 5. Read in 4157.6 s (13858.7 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 4622 | 93.4% | 92.65–94.03% |
| unit | 0 | 0.0% | 0.00–0.08% |
| unconverted | 2 | 0.040% | 0.01–0.15% |
| wrong | 285 | 5.8% | 5.14–6.44% |
| miss | 41 | 0.8% | 0.61–1.12% |

- **Critical values:** 60 of 60 caught (100.0%, interval 93.98–100.00%); 0 lost because the row was not read, 0 because it was misread. False critical alarms: 2.
- **Rows that are not on the report:** 2 (of 4911 rows read).
- **Lab's flag:** ok 4249, invented 374, missed 1.
- **Reference range:** ok 4462, wrong 150, missed 12.
- **Collection date:** ok 275, wrong 2, missed 2.
- **Wrong values printed in a unit that needs converting:** 282 of 285 (98.9%).
- **Format invariance** (5 printings of each set of results): of 990 markers, read right in every printing 715 (72.2%), right in some printings but not others 275 (27.8%), never right 0. Critical results caught in every printing: 12 of 12.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 990 | 75.4% | 0.0% | 0.2% | 22.6% | 1.8% |
| DE | 990 | 94.3% | 0.0% | 0.0% | 5.7% | 0.0% |
| RO | 990 | 97.8% | 0.0% | 0.0% | 0.0% | 2.2% |
| US | 990 | 99.5% | 0.0% | 0.0% | 0.5% | 0.0% |
| ES | 990 | 99.9% | 0.0% | 0.0% | 0.0% | 0.1% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| fhir | 455 | 89.5% | 0.0% | 0.0% | 9.9% | 0.7% |
| csv | 434 | 93.1% | 0.0% | 0.0% | 6.0% | 0.9% |
| lines | 4061 | 93.8% | 0.0% | 0.049% | 5.3% | 0.8% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| fhir:loinc+text | 213 | 83.1% | 0.0% | 0.0% | 16.9% | 0.0% |
| csv:comma | 74 | 83.8% | 0.0% | 0.0% | 12.2% | 4.1% |
| csv:lowhigh | 108 | 88.0% | 0.0% | 0.0% | 12.0% | 0.0% |
| leaders | 223 | 89.2% | 0.0% | 0.0% | 10.3% | 0.4% |
| fhir:text-only | 154 | 92.2% | 0.0% | 0.0% | 5.8% | 1.9% |
| plain | 2382 | 92.9% | 0.0% | 0.084% | 6.0% | 1.0% |
| glue | 348 | 93.7% | 0.0% | 0.0% | 5.5% | 0.9% |
| twocol | 441 | 95.0% | 0.0% | 0.0% | 4.5% | 0.5% |
| unitspace | 296 | 96.6% | 0.0% | 0.0% | 2.4% | 1.0% |
| csv:semicolon | 252 | 98.0% | 0.0% | 0.0% | 1.6% | 0.4% |
| wrap | 253 | 98.4% | 0.0% | 0.0% | 1.2% | 0.4% |
| fhir:loinc-only | 88 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| colon | 118 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1246 | 75.5% | 0.0% | 0.2% | 22.9% | 1.4% |
| conventional | 3704 | 99.4% | 0.0% | 0.0% | 0.0% | 0.6% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2609 | 90.0% | 0.0% | 0.077% | 8.8% | 1.1% |
| comma | 2341 | 97.1% | 0.0% | 0.0% | 2.4% | 0.5% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| wide | 3312 | 93.0% | 0.0% | 0.0% | 6.1% | 0.9% |
| tab | 434 | 93.1% | 0.0% | 0.0% | 6.7% | 0.2% |
| single | 1204 | 94.6% | 0.0% | 0.2% | 4.4% | 0.8% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 1701 | 92.1% | 0.0% | 0.0% | 7.1% | 0.9% |
| VFUR | 2654 | 92.9% | 0.0% | 0.075% | 6.0% | 1.0% |
| VFRU | 481 | 99.0% | 0.0% | 0.0% | 1.0% | 0.0% |
| FVUR | 114 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| hba1c | 105 | 74.3% | 0.0% | 0.0% | 25.7% | 0.0% |
| magnesium-serum | 95 | 74.7% | 0.0% | 1.1% | 24.2% | 0.0% |
| folate-serum | 160 | 75.6% | 0.0% | 0.0% | 23.1% | 1.3% |
| vitamin-b12 | 155 | 76.1% | 0.0% | 0.0% | 23.2% | 0.6% |
| free-t4 | 125 | 76.8% | 0.0% | 0.0% | 21.6% | 1.6% |
| free-t3 | 145 | 77.2% | 0.0% | 0.0% | 20.0% | 2.8% |
| mchc | 125 | 80.0% | 0.0% | 0.0% | 1.6% | 18.4% |
| testosterone-total | 170 | 82.9% | 0.0% | 0.0% | 16.5% | 0.6% |
| phosphorus-serum | 90 | 84.4% | 0.0% | 1.1% | 14.4% | 0.0% |
| triglycerides | 95 | 88.4% | 0.0% | 0.0% | 11.6% | 0.0% |
| uric-acid | 90 | 90.0% | 0.0% | 0.0% | 10.0% | 0.0% |
| serum-iron | 90 | 91.1% | 0.0% | 0.0% | 8.9% | 0.0% |
| vitamin-d-25-oh | 155 | 94.2% | 0.0% | 0.0% | 4.5% | 1.3% |
| calcium-total | 90 | 94.4% | 0.0% | 0.0% | 5.6% | 0.0% |
| hdl-cholesterol | 130 | 94.6% | 0.0% | 0.0% | 5.4% | 0.0% |
| total-bilirubin | 150 | 95.3% | 0.0% | 0.0% | 4.7% | 0.0% |
| creatinine-serum | 90 | 95.6% | 0.0% | 0.0% | 4.4% | 0.0% |
| ferritin | 95 | 97.9% | 0.0% | 0.0% | 2.1% | 0.0% |
| rbc | 120 | 98.3% | 0.0% | 0.0% | 0.0% | 1.7% |
| ldl-cholesterol | 120 | 98.3% | 0.0% | 0.0% | 1.7% | 0.0% |
| sodium-serum | 105 | 99.0% | 0.0% | 0.0% | 1.0% | 0.0% |
| mch | 125 | 99.2% | 0.0% | 0.0% | 0.0% | 0.8% |
| wbc | 130 | 99.2% | 0.0% | 0.0% | 0.0% | 0.8% |
| mcv | 135 | 99.3% | 0.0% | 0.0% | 0.0% | 0.7% |
| hemoglobin | 140 | 99.3% | 0.0% | 0.0% | 0.0% | 0.7% |
| alt | 175 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| alp | 160 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ggt | 150 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| transferrin-saturation | 100 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| tsh | 140 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| glucose-fasting | 95 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| egfr | 85 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| potassium-serum | 95 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| chloride-serum | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| albumin-serum | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| hs-crp | 105 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| platelet-count | 105 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ast | 135 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| total-cholesterol | 105 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| hematocrit | 120 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| blood-urea-nitrogen | 80 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| total-protein | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## What went wrong, most common first

**130× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 23.9 ng/mL [29.4, 98] L
    r5-1v2 [DE plain VFUR wide]  Kreatinin                            1,680   mg/dl   0,600 – 1,300  →  read 1.68 mg/dL [0.6, 1.3] H

**107× flag invented | none VURF**
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]  →  read 23 U/L [44, 147] L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]  →  read 0.22 mIU/L [0.4, 4] L
    r5-0v4 [RO plain VURF single]  FOSFATAZA ALCALINA 23 U/L 44 – 147  →  read 23 U/L [44, 147] L

**40× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [70, 99] L
    r5-16v0 [US colon VFRU wide]  HEMOGLOBIN A1C:                      7.3   4.0-5.6 %  →  read 7.3 % [4, 5.6] H
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [, 60] L

**22× range wrong | UK tight | two-sided**
    r5-2v2 [UK plain VFUR single]  Total bilirubin 10 µmol/L 3-21  →  read 0.588 mg/dL [0.18, 1.29]
    r5-14v2 [UK plain VURF wide]  FASTING GLUCOSE                      3.7   mmol/L   3.9-5.5   LOW  →  read 66.6 mg/dL [69.3, 99] L
    r5-14v2 [UK plain VURF wide]  25-OH VITAMIN D                      225   nmol/L   75-250  →  read 89.9 ng/mL [29.5, 98]

**20× flag invented | HL VURF**
    r5-11v3 [DE fhir:loinc-only VURF wide]  GPT (ALT) 662 U/L  →  read 662 U/L [7, 56] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  GESAMTCHOLESTERIN 268 mg/dL  →  read 268 mg/dL [, 200] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  25-OH-VITAMIN D 22 ng/mL  →  read 22 ng/mL [30, 100] L

**18× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**17× range wrong | UK spaced | two-sided**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Iron,24.0,µmol/L,9,30.4,2026-06-06  →  read 134.4 mcg/dL [52.65, 175.76]
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 1.68 mg/dL [0.6, 1.29]
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57  →  read 9.2 mg/dL [8.54, 10.28]

**17× wrong | folate-serum | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 12.1 ng/mL [2.67, 17.86]
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3  →  read 12.1 ng/mL [6.8, 45.3]
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 15.12 ng/mL [2.72, 18.03]

**16× flag invented | star VURF**
    r5-5v2 [UK fhir:text-only VURF wide]  GGT 7 U/L  →  read 7 U/L [8, 61] L
    r5-5v2 [UK fhir:text-only VURF wide]  WHITE CELL COUNT 19.0 10*3/uL  →  read 19 Thousand/uL [4, 11] H
    r5-5v2 [UK fhir:text-only VURF wide]  HAEMOGLOBIN 216 g/L  →  read 21.6 g/dL [12, 17.5] H

**16× range wrong | UK dash | two-sided**
    r5-8v0 [UK twocol VFUR wide]  25-OH VITAMIN D                      102.3   nmol/L   75.0 – 250.0  →  read 40.84 ng/mL [29.56, 99.2]
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45  →  read 3.01 mg/dL [2.59, 4.48]
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250  →  read 37.96 ng/mL [29.4, 98]

**15× wrong | vitamin-b12 | point plain | unit pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 205.6 pg/mL [54.8, 247.6]
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664  →  read 188.5 pg/mL [56.7, 251]
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 122.1 pg/mL [191.5, 862.5] L

**14× range wrong | UK bracket | two-sided**
    r5-3v2 [UK csv:comma VURF wide]  Total bilirubin,7,,µmol/L,[3 - 21]  →  read 0.41 mg/dL [0.18, 1.28]
    r5-3v2 [UK csv:comma VURF wide]  25-OH Vitamin D,192,,nmol/L,[75 - 250]  →  read 76.6 ng/mL [29.5, 99.5]
    r5-3v2 [UK csv:comma VURF wide]  Testosterone,35.1,H,nmol/L,[9.2 - 31.8]  →  read 1016.3 ng/dL [267.5, 928.5] H

**14× wrong | free-t3 | point plain | unit pmol/L**
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 35.5 pg/mL [45.5, 104.5] L
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H  →  read 1.33 pg/mL [3.5, 6.5] H
    r5-21v1 [UK plain VURF wide]  Free T3                              4.9   pmol/L   3.5 - 6.5  →  read 4.9 pg/mL [3.5, 6.5]

**14× flag invented | HL VFUR**
    r5-27v1 [US csv:lowhigh VFUR wide]  ALKALINE PHOSPHATASE,205,U/L,44,147,2026-04-13  →  read 205 U/L [44, 147] H
    r5-27v1 [US csv:lowhigh VFUR wide]  GGT,6,U/L,8,61,2026-04-13  →  read 6 U/L [8, 61] L
    r5-27v1 [US csv:lowhigh VFUR wide]  Hemoglobin,5.1,g/dL,12,17.5,2026-04-13  →  read 5.1 g/dL [12, 17.5] L

**13× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 4.8 % [2, 4.1]
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 5.9 % [1.9, 3.6]
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 5.7 % [3.6, 6.8]

**12× wrong | testosterone-total | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 1815.6 ng/dL [561.6, 1951.2]
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8  →  read 643.3 ng/dL [271, 925]
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8  →  read 438.5 ng/dL [268.5, 928.5]

**11× wrong | magnesium-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99  →  read 18.7 mg/dL [16.8, 23.77]
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99  →  read 18.04 mg/dL [17.2, 24.9]
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 0.21 mg/dL [0.17, 0.26]

**10× flag invented | star VFUR**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Alkaline phosphatase,23,U/L,44,147,2026-06-06  →  read 23 U/L [44, 147] L
    r5-0v1 [UK csv:lowhigh VFUR wide]  TSH,0.220,mIU/L,0.4,4,2026-06-06  →  read 0.22 mIU/L [0.4, 4] L
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Total protein 50 g/L  →  read 5 g/dL [6, 8.3] L

**10× range wrong | UK dash | upper only**
    r5-8v0 [UK twocol VFUR wide]  LDL CHOLESTEROL                      3.93   HIGH   mmol/L   <2.60  →  read 152.01 mg/dL [, 98.8] H
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6  →  read 62 mg/dL [, 106]
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69  →  read 168.4 mg/dL [, 146] H

**10× wrong | free-t4 | point plain | unit pmol/L**
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2  →  read 1.46 ng/dL [0.73, 1.65]
    r5-18v2 [UK plain VURF wide]  Free T4                              13.6   pmol/L   10.3 – 23.2  →  read 1.82 ng/dL [1.44, 3.24]
    r5-22v1 [UK plain VURF tab]  Free T4	27.2	pmol/L	10.3 - 23.2	HIGH  →  read 6.54 ng/dL [2.63, 5.52] H

**9× range wrong | UK paren | two-sided**
    r5-4v2 [UK twocol VURF wide]  Bilirubin                            17   µmol/L   (3 - 21)  →  read 1.04 mg/dL [0.18, 1.28]
    r5-4v2 [UK twocol VURF wide]  Free T3                              6.1   pmol/L   (3.5 - 6.5)  →  read 4 pg/mL [0.55, 1.05]
    r5-7v1 [UK fhir:loinc+text VURF wide]  Fasting glucose 4.0 mmol/L  →  read 72 mg/dL [39, 99]

**9× flag invented | arrows VFUR**
    r5-23v4 [RO fhir:text-only VFUR wide]  Creatinina 4.49 mg/dL  →  read 4.49 mg/dL [0.6, 1.3] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Sodiu 197 mmol/L  →  read 197 mmol/L [135, 145] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Potasiu seric 3.4 mmol/L  →  read 3.4 mmol/L [3.5, 5.1] L

**7× range wrong | UK spaced | upper only**
    r5-9v1 [UK glue VFUR wide]  LDL cholesterol                      2.1mmol/L   <= 2.6  →  read 81.2 mg/dL [, 97.2]
    r5-16v1 [UK csv:comma VFUR wide]  LDL CHOLESTEROL,2.1,,mmol/L,< 2.6  →  read 81.2 mg/dL [, 78]
    r5-22v1 [UK plain VURF tab]  Total cholesterol	4.7	mmol/L	<= 5.2  →  read 181.8 mg/dL [, 187.2]

**7× range wrong | UK paren | upper only**
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2  →  read 170.16 mg/dL [, 197.6]
    r5-12v1 [UK plain VURF wide]  LDL cholesterol                      1.2   mmol/L   < 2.6  →  read 46.56 mg/dL [, 102.88]
    r5-39v1 [UK plain VFUR wide]  Total cholesterol                    4.9   mmol/L   < 5.2  →  read 189.6 mg/dL [, 198.6]

**6× flag invented | arrows VURF**
    r5-0v3 [ES fhir:loinc+text VURF wide]  Fosfatasa alcalina 23 U/L  →  read 23 U/L [44, 147] L
    r5-0v3 [ES fhir:loinc+text VURF wide]  TSH 0.22 m[IU]/L  →  read 0.22 mIU/L [0.4, 4] L
    r5-21v4 [RO fhir:loinc+text VURF wide]  NUMĂR DE ERITROCITE 6.31 M/uL  →  read 6.31 Million/uL [4.2, 5.9] H

**6× range wrong | DE spaced | two-sided**
    r5-5v3 [DE plain VURF wide]  Gesamtbilirubin                      9   µmol/l   3 - 21  →  read 0.54 mg/dL [0.18, 1.28]
    r5-5v3 [DE plain VURF wide]  Vitamin D (25-OH)                    210   nmol/l   75 - 250  →  read 84 ng/mL [29.5, 98]
    r5-24v2 [DE twocol VFUR tab]  TESTOSTERON	10,0	nmol/l	9,2 - 31,8  →  read 288.5 ng/dL [265.5, 907.5]

**5× range wrong | UK bracket | upper only**
    r5-3v2 [UK csv:comma VURF wide]  Total cholesterol,2.5,,mmol/L,<= 5.2  →  read 96.5 mg/dL [, 199.6]
    r5-3v2 [UK csv:comma VURF wide]  Triglycerides,1.10,,mmol/L,< 1.69  →  read 97.1 mg/dL [, 63.2]
    r5-30v2 [UK plain VFUR wide]  LDL cholesterol                      2.28   mmol/L   < 2.60  →  read 88.44 mg/dL [, 102.76]

**5× flag invented | star FVUR**
    r5-7v3 [ES fhir:loinc+text FVUR wide]  SODIO 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v3 [ES fhir:loinc+text FVUR wide]  PROTEÍNAS TOTALES 12.6 g/dL  →  read 12.6 g/dL [6, 8.3] H
    r5-7v3 [ES fhir:loinc+text FVUR wide]  HCM 35.9 pg  →  read 35.9 pg [27, 33] H

**5× wrong | phosphorus-serum | point plain | unit mmol/L**
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)  →  read 5.5 mg/dL [2.6, 4.5]
    r5-22v1 [UK plain VURF tab]  Phosphate	1.65	mmol/L	0.81 - 1.45	HIGH  →  read 5.25 mg/dL [2.5, 4.5] H
    r5-23v1 [UK plain VFUR tab]  Phosphate	0.65	L	mmol/L	0.81-1.45  →  read 0.2 mmol/L [0.81, 1.45] L

**5× range wrong | DE paren | two-sided**
    r5-12v2 [DE leaders VFUR single]  KREATININ ......................... 38 - µmol/l (53 - 115)  →  read 0.43 mg/dL [53, 115] L
    r5-12v2 [DE leaders VFUR single]  FREIES T3 ......................... 5,7 pmol/l (3,5 - 6,5)  →  read 3.7 pg/mL [2.3, 4.5]
    r5-44v2 [DE csv:semicolon VFUR wide]  25-OH-Vitamin D;197,18;nmol/l;(75,00 - 250,00)  →  read 78.53 ng/mL [29.5, 99.5]

**4× range wrong | DE bracket | two-sided**
    r5-0v2 [DE twocol VURF tab]  Bilirubin gesamt	7	µmol/l	[3 - 21]  →  read 0.41 mg/dL [0.18, 1.28]
    r5-13v2 [DE leaders VURF wide]  Glukose ...........................   1,7   mmol/l   [3,9 - 5,5]   ↓  →  read 30.6 mg/dL [69.75, 99] L
    r5-13v2 [DE leaders VURF wide]  Harnsäure .........................   291   µmol/l   [149 - 416]  →  read 4.86 mg/dL [2.48, 6.9]

**4× flag invented | words VFRU**
    r5-4v1 [US fhir:loinc-only VFRU wide]  ALT (SGPT) 4 U/L  →  read 4 U/L [7, 56] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  WBC 2.4 10*3/uL  →  read 2.4 Thousand/uL [4, 11] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  HEMATOCRIT 23.8 %  →  read 23.8 % [36, 50] L

**4× wrong | vitamin-b12 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 775.6 pg/mL [54.7, 245.6]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 1031.3 pg/mL [148, 664] H
    r5-46v2 [DE plain VURF wide]  Vitamin B12                          110,0   pmol/l   (148,0 - 664,0)  →  read 142.64 pg/mL [148, 664] L

**4× wrong | testosterone-total | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 485.3 ng/dL [271.5, 915.4]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 388.5 ng/dL [240.5, 825.5]
    r5-46v2 [DE plain VURF wide]  Testosteron                          20,58   nmol/l   (9,20 - 31,80)  →  read 651.3 ng/dL [291.4, 1017.4]

**4× flag invented | words VURF**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Sodium 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v1 [UK fhir:loinc+text VURF wide]  Total protein 126 g/L  →  read 12.6 g/dL [6, 8.3] H
    r5-7v1 [UK fhir:loinc+text VURF wide]  MCH 35.9 pg  →  read 35.9 pg [27, 33] H

**4× wrong | vitamin-b12 | point fhir:loinc+text | unit pmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Vitamin B12 777 pmol/L  →  read 2811.5 pg/mL [571.5, 2551.5] H
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Vitamin B12 178 pmol/L  →  read 615.3 pg/mL [511.6, 2238.4]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Vitamin B12 787 pmol/L  →  read 941.2 pg/mL [58.5, 259.5] H

**4× wrong | uric-acid | point plain | unit µmol/L**
    r5-10v1 [UK plain VFUR wide]  Urate                                83   L   µmol/L   149 – 416  →  read 1.32 mg/dL [2.42, 6.75] L
    r5-23v1 [UK plain VFUR tab]  Urate	404	µmol/L	149-416  →  read 4.75 mg/dL
    r5-38v0 [UK plain VFUR wide]  URIC ACID                            636   HIGH   µmol/L   (149 - 416)  →  read 10.2 mg/dL [2.48, 6.88] H

**4× wrong | triglycerides | point plain | unit mmol/L**
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69  →  read 260.1 mg/dL [, 192.5]
    r5-23v1 [UK plain VFUR tab]  Triglycerides	1.45	mmol/L	<1.69  →  read 65.1 mg/dL
    r5-30v2 [UK plain VFUR wide]  Triglycerides                        1.344   mmol/L   <= 1.690  →  read 15.22 mmol/L [, 19.08]

**4× range missed | UK tight | two-sided**
    r5-23v1 [UK plain VFUR tab]  Glucose	4.8	mmol/L	3.9-5.5  →  read 86.4 mg/dL
    r5-23v1 [UK plain VFUR tab]  Creatinine	397	H	µmol/L	53-115  →  read 4.48 mg/dL H
    r5-23v1 [UK plain VFUR tab]  Blood urea nitrogen	14	mg/dL	7-25  →  read 14 mg/dL

**4× flag invented | words VFUR**
    r5-49v1 [UK fhir:loinc+text VFUR wide]  URIC ACID 107 µmol/L  →  read 1.79 mg/dL [2.5, 6.98] L
    r5-49v1 [UK fhir:loinc+text VFUR wide]  POTASSIUM 2.7 mmol/L  →  read 2.7 mmol/L [3.5, 5.1] L
    r5-49v1 [UK fhir:loinc+text VFUR wide]  CHLORIDE 121 mmol/L  →  read 121 mmol/L [98, 107] H

**3× range wrong | UK tight | upper only**
    r5-2v2 [UK plain VFUR single]  Total cholesterol 4.8 mmol/L < 5.2  →  read 185.76 mg/dL [, 269]
    r5-2v2 [UK plain VFUR single]  LDL cholesterol 2.5 mmol/L <= 2.6  →  read 96.7 mg/dL [, 135.2]
    r5-56v2 [UK unitspace VFUR wide]  Total cholesterol                    4.7   mmol / L   <= 5.2  →  read 181.76 mg/dL [, 260]

**3× wrong | hba1c | point fhir:loinc+text | unit mmol/mol**
    r5-7v1 [UK fhir:loinc+text VURF wide]  HbA1c (IFCC) 21 mmol/mol  →  read 0.91 % [0.91, 1.75]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  HbA1c 33 mmol/mol  →  read 5.7 %
    r5-55v1 [UK fhir:loinc+text VURF wide]  HbA1c (IFCC) 26 mmol/mol  →  read 1.27 % [0.95, 1.76]

**3× wrong | magnesium-serum | point fhir:loinc+text | unit mmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Magnesium 0.74 mmol/L  →  read 0.18 mg/dL [0.17, 0.24]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Magnesium 1.40 mmol/L  →  read 0.35 mg/dL [0.2, 0.29] H
    r5-55v1 [UK fhir:loinc+text VURF wide]  Magnesium 0.74 mmol/L  →  read 0.18 mg/dL [0.17, 0.24]

**3× wrong | free-t4 | point fhir:loinc+text | unit pmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Free T4 20.1 pmol/L  →  read 1.26 ng/dL [0.64, 1.45]
    r5-50v0 [UK fhir:loinc+text VURF wide]  Free T4 11.6 pmol/L  →  read 1.72 ng/dL [1.45, 3.35]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Free T4 15.7 pmol/L  →  read 1.25 ng/dL [0.82, 1.86]

**3× wrong | free-t3 | point fhir:loinc+text | unit pmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Free T3 3.7 pmol/L  →  read 3.7 pg/mL [3.5, 6.5]
    r5-50v0 [UK fhir:loinc+text VURF wide]  Free T3 5.1 pmol/L  →  read 5.1 pg/mL [3.5, 6.5]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Free T3 4.8 pmol/L  →  read 3.05 pg/mL [2.2, 4.5]

**3× wrong | folate-serum | point fhir:loinc+text | unit nmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Folate 29.5 nmol/L  →  read 4.73 ng/mL [1.09, 7.26]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Folate 29.0 nmol/L  →  read 11.5 ng/mL [2.7, 17.8]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Serum folate 10.2 nmol/L  →  read 2.6 ng/mL [1.78, 11.7]

**3× wrong | testosterone-total | point fhir:loinc+text | unit nmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Testosterone 13.8 nmol/L  →  read 401.3 ng/dL [278.5, 935.5]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Testosterone 29.5 nmol/L  →  read 861.3 ng/dL [273.2, 925.4]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Testosterone 19.3 nmol/L  →  read 1113.3 ng/dL [538.2, 1851.3]

**3× range wrong | DE tight | two-sided**
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115  →  read 0.62 mg/dL [0.6, 1.29]
    r5-7v2 [DE plain VFUR wide]  Harnsäure                            190   µmol/l   149-416  →  read 3.2 mg/dL [2.6, 7.1]
    r5-7v2 [DE plain VFUR wide]  fT3                                  3,7   pmol/l   3,5-6,5  →  read 2.42 pg/mL [2.7, 6.5]

**3× wrong | folate-serum | comma plain | unit nmol/l**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3  →  read 15.1 ng/mL [3.5, 22.5]
    r5-46v2 [DE plain VURF wide]  Folsäure                             14,73   nmol/l   (6,80 - 45,30)  →  read 4.34 ng/mL [2.72, 17.72]
    r5-59v0 [DE plain VFUR single]  Folsäure 17,0 nmol/l [6,8 - 45,3]  →  read 2.56 ng/mL [1.05, 6.98]

**3× miss | mchc | "CHEM" | fhir:text-only**
    r5-8v4 [RO fhir:text-only VURF wide]  CHEM 34.2 g/dL
    r5-23v4 [RO fhir:text-only VFUR wide]  CHEM 35.7 g/dL
    r5-24v4 [RO fhir:text-only VURF wide]  CHEM 34.6 g/dL

**3× wrong | hdl-cholesterol | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 41.4 mg/dL [39.9, ]
    r5-11v2 [UK plain VURF single]  HDL CHOLESTEROL 1.29 mmol/L > 1.03  →  read 48.2 mg/dL [38.6, ]
    r5-23v1 [UK plain VFUR tab]  HDL cholesterol	1.27	mmol/L	> 1.03  →  read 41.4 mg/dL

**3× wrong | phosphorus-serum | point fhir:loinc+text | unit mmol/L**
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Phosphate 1.36 mmol/L  →  read 0.438 mg/dL [0.25, 0.44]
    r5-49v1 [UK fhir:loinc+text VFUR wide]  PHOSPHATE 1.32 mmol/L  →  read 0.41 mg/dL [0.25, 0.45]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Phosphate 0.65 mmol/L  →  read 0.2 mg/dL [0.25, 0.45] L

**3× range missed | UK tight | upper only**
    r5-23v1 [UK plain VFUR tab]  hsCRP	4.6	H	mg/L	<= 3.0  →  read 4.6 mg/L H
    r5-23v1 [UK plain VFUR tab]  Total cholesterol	4.0	mmol/L	< 5.2  →  read 155.2 mg/dL
    r5-53v1 [UK plain VURF single]  CHOLESTEROL 5.1 mmol/L <5.2  →  read 197.5 mg/dL

**3× wrong | free-t4 | point glue | unit pmol/L**
    r5-28v2 [UK glue VFUR wide]  Free T4                              30.5   HIGH   pmol/L   10.3-23.2  →  read 2.42 ng/dL [0.82, 1.82] H
    r5-29v1 [UK glue VURF wide]  FREE T4                              18.5pmol/L   10.3 – 23.2  →  read 1.32 ng/dL [0.72, 1.65]
    r5-35v2 [UK glue VFUR wide]  Free T4                              18.8pmol/L   [10.3 - 23.2]  →  read 1.38 ng/dL [0.72, 1.62]

**3× range wrong | DE dash | upper only**
    r5-40v0 [DE plain VURF tab]  LDL-Cholesterin	1,7	mmol/l	bis 2,6  →  read 65.8 mg/dL [, 98.6]
    r5-47v3 [DE glue VFUR tab]  CHOLESTERIN GESAMT	6,206mmol/l	bis 5,200  →  read 240 mg/dL [, 187.2] H
    r5-47v3 [DE glue VFUR tab]  LDL-CHOLESTERIN	4,008mmol/l	< 2,600  →  read 155 mg/dL [, 98.8] H

**3× flag invented | plusminus VURF**
    r5-45v0 [DE fhir:loinc-only VURF wide]  MCHC 46.7 g/dL  →  read 46.7 g/dL [32, 36] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  THROMBOZYTEN 557 K/uL  →  read 557 Thousand/uL [150, 400] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  VITAMIN D (25-OH) 19 ng/mL  →  read 19 ng/mL [30, 100] L

**2× wrong | free-t3 | point csv:lowhigh | unit pmol/L**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Free T3,4.6,pmol/L,3.5,6.5,2026-06-06  →  read 0.3 ng/dL [0.227, 0.423]
    r5-20v2 [UK csv:lowhigh VFUR wide]  Free T3,3.2,pmol/L,3.5,6.5,2026-09-21  →  read 0.48 ng/dL [0.54, 1.04]

**2× wrong | serum-iron | comma twocol | unit µmol/l**
    r5-0v2 [DE twocol VURF tab]  Eisen	24,0	µmol/l	[9,0 - 30,4]  →  read 135.6 mcg/dL [52.62, 177.76]
    r5-24v2 [DE twocol VFUR tab]  EISEN	4,8	*	µmol/l	9,0 - 30,4  →  read 2.7 mg/dL [5.16, 17.16] L

**2× wrong | free-t3 | comma twocol | unit pmol/l**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]  →  read 0.29 ng/dL [0.22, 0.42]
    r5-55v2 [DE twocol VURF single]  Freies T3 4,76 pmol/l 3,50 - 6,50  →  read 6.15 pg/mL [3.5, 6.5]

**2× wrong | serum-iron | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4  →  read 109.4 mcg/dL [54.3, 178.2]
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4  →  read 91.4 mcg/dL [56.1, 182.4]

**2× range wrong | UK tight | lower only**
    r5-2v2 [UK plain VFUR single]  HDL cholesterol 1.09 mmol/L > 1.03  →  read 42.15 mg/dL [53.55, ]
    r5-56v2 [UK unitspace VFUR wide]  HDL cholesterol                      0.65   LOW   mmol / L   > 1.03  →  read 25.06 mg/dL [, 103] L

**2× wrong | vitamin-b12 | point fhir:text-only | unit pmol/L**
    r5-5v2 [UK fhir:text-only VURF wide]  VITAMIN B12 591 pmol/L  →  read 2451.2 pg/mL [608.48, 2656]
    r5-59v2 [UK fhir:text-only VURF wide]  Vitamin B12 481 pmol/L  →  read 641.36 pg/mL [198.68, 887.2]

**2× wrong | testosterone-total | point fhir:text-only | unit nmol/L**
    r5-5v2 [UK fhir:text-only VURF wide]  TESTOSTERONE 17.2 nmol/L  →  read 543.4 ng/dL [289.44, 1027.44]
    r5-59v2 [UK fhir:text-only VURF wide]  Testosterone 15.1 nmol/L  →  read 441.12 ng/dL [268.4, 927.16]

**2× wrong | free-t4 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  fT4                                  16,5   pmol/l   10,3 - 23,2  →  read 0.34 ng/dL [0.21, 0.48]
    r5-7v2 [DE plain VFUR wide]  fT4                                  20,1   pmol/l   10,3-23,2  →  read 1.58 ng/dL [0.82, 1.83]

**2× wrong | free-t3 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 10.7 pg/mL [3.5, 6.5] H
    r5-46v2 [DE plain VURF wide]  Freies T3                            7,99   pmol/l   (3,50 - 6,50)  →  read 1.39 pg/mL [3.5, 6.5] L

**2× wrong | vitamin-b12 | point unitspace | unit pmol/L**
    r5-6v2 [UK unitspace VURF single]  Vitamin B12 832 pmol / L 148 - 664 *  →  read 1081.12 pg/mL [148, 664] H
    r5-56v2 [UK unitspace VFUR wide]  Vitamin B12                          359   pmol / L   148-664  →  read 46.13 pg/mL [18.95, 85.52]

**2× wrong | folate-serum | point unitspace | unit nmol/L**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3  →  read 11.72 ng/mL [6.8, 45.3]
    r5-56v2 [UK unitspace VFUR wide]  Folate                               11.3   nmol / L   6.8-45.3  →  read 2.73 ng/mL [1.68, 11.07]

**2× wrong | creatinine-serum | point fhir:loinc+text | unit µmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Creatinine 55 µmol/L  →  read 0.488 mg/dL [0.47, 1.01]
    r5-49v1 [UK fhir:loinc+text VFUR wide]  CREATININE 268 µmol/L  →  read 23.68 mg/dL [4.7, 10.18] H

**2× wrong | hba1c | comma plain | unit mmol/mol**
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38  →  read 2.9 % [1.8, 3.5]
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38  →  read 4.5 % [1.9, 3.6]

**2× wrong | hba1c | point glue | unit mmol/mol**
    r5-9v1 [UK glue VFUR wide]  HbA1c (IFCC)                         27mmol/mol   20 - 38  →  read 4.7 % [3.6, 6.8]
    r5-28v2 [UK glue VFUR wide]  HbA1c                                23mmol/mol   20-38  →  read 4.1 % [3.6, 6.9]

**2× wrong | uric-acid | point glue | unit µmol/L**
    r5-9v1 [UK glue VFUR wide]  Uric acid                            399µmol/L   149 - 416  →  read 6.6 mg/dL [2.4, 6.9]
    r5-28v2 [UK glue VFUR wide]  Uric acid                            363µmol/L   149-416  →  read 5.77 mg/dL [2.48, 6.92]

**2× range wrong | DE spaced | upper only**
    r5-9v2 [DE plain VFUR wide]  LDL-Cholesterin                      2,1   mmol/l   < 2,6  →  read 81.2 mg/dL [, 98.8]
    r5-20v0 [DE csv:semicolon VURF wide]  LDL-Cholesterin;1,6;mmol/l;< 2,6  →  read 62 mg/dL [, 102.4]

**2× wrong | mchc | point plain | unit g/L**
    r5-10v1 [UK plain VFUR wide]  MCHC                                 291   L   g/L   320 – 360  →  read 32.9 g/dL [32, 36] L
    r5-22v1 [UK plain VURF tab]  MCHC	492	g/L	320 - 360	HIGH  →  read 75.4 g/dL [32, 36] H

**2× miss | free-t4 | "Free T4"**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)
    r5-25v0 [UK plain VFUR wide]  Free T4                              25.6   H   pmol/L   [10.3 - 23.2]

**2× miss | free-t3 | "Free T3"**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)
    r5-25v0 [UK plain VFUR wide]  Free T3                              4.9   pmol/L   [3.5 - 6.5]

**2× wrong | hba1c | comma leaders | unit mmol/mol**
    r5-12v2 [DE leaders VFUR single]  HBA1C ............................. 34 mmol/mol (20 - 38)  →  read 3.4 % [1.9, 3.6]
    r5-13v2 [DE leaders VURF wide]  HbA1c .............................   16   mmol/mol   [20 - 38]   ↓  →  read 2.8 % [3.56, 6.84] L

**2× wrong | magnesium-serum | comma leaders | unit mmol/l**
    r5-12v2 [DE leaders VFUR single]  MAGNESIUM ......................... 0,86 mmol/l (0,70 - 0,99)  →  read 21.5 mg/dL [16.8, 23.7]
    r5-13v2 [DE leaders VURF wide]  Magnesium .........................   0,78   mmol/l   [0,70 - 0,99]  →  read 18.84 mg/dL [17.28, 24.27]

**2× wrong | phosphorus-serum | comma leaders | unit mmol/l**
    r5-12v2 [DE leaders VFUR single]  PHOSPHAT .......................... 1,71 + mmol/l (0,81 - 1,45)  →  read 5.46 mg/dL [0.81, 1.45] H
    r5-13v2 [DE leaders VURF wide]  Phosphat ..........................   1,55   mmol/l   [0,81 - 1,45]   ↑  →  read 48.15 mg/dL [24.91, 44.8] H

**2× range wrong | DE paren | upper only**
    r5-12v2 [DE leaders VFUR single]  CHOLESTERIN GESAMT ................ 4,4 mmol/l bis 5,2  →  read 170.4 mg/dL [, 186.4]
    r5-12v2 [DE leaders VFUR single]  LDL-CHOLESTERIN ................... 1,2 mmol/l bis 2,6  →  read 46.4 mg/dL [, 96.6]

**2× wrong | calcium-total | point plain | unit mmol/L**
    r5-13v1 [UK plain VFUR wide]  Calcium                              3.77   mmol/L   2.15 – 2.57  →  read 149.8 mg/dL [86.3, 102.8]
    r5-34v1 [UK plain VURF wide]  Calcium                              3.94   mmol/L   2.15 – 2.57   HIGH  →  read 9.85 mg/dL [5.38, 6.43] H

…and 127 smaller groups.
