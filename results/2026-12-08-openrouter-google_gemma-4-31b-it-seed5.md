# Lab-report reader stress test

300 generated reports, 4950 rows with a known answer, seed 5. Read in 422.9 s (1409.8 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 4589 | 92.7% | 91.95–93.40% |
| unit | 0 | 0.0% | 0.00–0.08% |
| unconverted | 1 | 0.020% | 0.00–0.11% |
| wrong | 345 | 7.0% | 6.29–7.71% |
| miss | 15 | 0.3% | 0.18–0.50% |

- **Critical values:** 60 of 60 caught (100.0%, interval 93.98–100.00%); 0 lost because the row was not read, 0 because it was misread. False critical alarms: 0.
- **Rows that are not on the report:** 0 (of 4935 rows read).
- **Lab's flag:** ok 4202, invented 387, missed 1.
- **Reference range:** ok 4525, wrong 65.
- **Collection date:** ok 273, wrong 6.
- **Wrong values printed in a unit that needs converting:** 345 of 345 (100.0%).
- **Format invariance** (5 printings of each set of results): of 990 markers, read right in every printing 684 (69.1%), right in some printings but not others 306 (30.9%), never right 0. Critical results caught in every printing: 12 of 12.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 990 | 71.1% | 0.0% | 0.0% | 28.1% | 0.8% |
| DE | 990 | 93.3% | 0.0% | 0.1% | 6.3% | 0.3% |
| US | 990 | 99.5% | 0.0% | 0.0% | 0.5% | 0.0% |
| RO | 990 | 99.6% | 0.0% | 0.0% | 0.0% | 0.4% |
| ES | 990 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| csv | 434 | 91.2% | 0.0% | 0.0% | 8.3% | 0.5% |
| fhir | 455 | 91.6% | 0.0% | 0.0% | 8.1% | 0.2% |
| lines | 4061 | 93.0% | 0.0% | 0.025% | 6.7% | 0.3% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| csv:comma | 74 | 79.7% | 0.0% | 0.0% | 20.3% | 0.0% |
| csv:lowhigh | 108 | 83.3% | 0.0% | 0.0% | 14.8% | 1.9% |
| fhir:loinc+text | 213 | 85.9% | 0.0% | 0.0% | 14.1% | 0.0% |
| leaders | 223 | 88.8% | 0.0% | 0.4% | 9.9% | 0.9% |
| glue | 348 | 91.7% | 0.0% | 0.0% | 8.3% | 0.0% |
| plain | 2382 | 92.1% | 0.0% | 0.0% | 7.6% | 0.3% |
| twocol | 441 | 94.8% | 0.0% | 0.0% | 4.8% | 0.5% |
| fhir:text-only | 154 | 94.8% | 0.0% | 0.0% | 4.5% | 0.6% |
| unitspace | 296 | 96.6% | 0.0% | 0.0% | 3.0% | 0.3% |
| wrap | 253 | 96.8% | 0.0% | 0.0% | 3.2% | 0.0% |
| csv:semicolon | 252 | 98.0% | 0.0% | 0.0% | 2.0% | 0.0% |
| colon | 118 | 98.3% | 0.0% | 0.0% | 1.7% | 0.0% |
| fhir:loinc-only | 88 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1246 | 71.3% | 0.0% | 0.080% | 27.7% | 0.9% |
| conventional | 3704 | 99.9% | 0.0% | 0.0% | 0.0% | 0.1% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2609 | 88.7% | 0.0% | 0.0% | 10.8% | 0.4% |
| comma | 2341 | 97.1% | 0.0% | 0.043% | 2.6% | 0.2% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 434 | 91.5% | 0.0% | 0.0% | 8.3% | 0.2% |
| wide | 3312 | 92.4% | 0.0% | 0.0% | 7.3% | 0.3% |
| single | 1204 | 93.9% | 0.0% | 0.083% | 5.6% | 0.4% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 1701 | 91.3% | 0.0% | 0.0% | 8.4% | 0.3% |
| VFUR | 2654 | 92.2% | 0.0% | 0.038% | 7.4% | 0.4% |
| VFRU | 481 | 99.0% | 0.0% | 0.0% | 1.0% | 0.0% |
| FVUR | 114 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| hba1c | 105 | 74.3% | 0.0% | 0.0% | 25.7% | 0.0% |
| free-t4 | 125 | 75.2% | 0.0% | 0.0% | 21.6% | 3.2% |
| free-t3 | 145 | 75.9% | 0.0% | 0.0% | 19.3% | 4.8% |
| vitamin-b12 | 155 | 76.1% | 0.0% | 0.0% | 23.9% | 0.0% |
| serum-iron | 90 | 76.7% | 0.0% | 0.0% | 23.3% | 0.0% |
| folate-serum | 160 | 76.9% | 0.0% | 0.0% | 23.1% | 0.0% |
| creatinine-serum | 90 | 77.8% | 0.0% | 0.0% | 22.2% | 0.0% |
| testosterone-total | 170 | 80.0% | 0.0% | 0.0% | 20.0% | 0.0% |
| triglycerides | 95 | 81.1% | 0.0% | 0.0% | 18.9% | 0.0% |
| vitamin-d-25-oh | 155 | 82.6% | 0.0% | 0.0% | 17.4% | 0.0% |
| total-cholesterol | 105 | 85.7% | 0.0% | 0.0% | 14.3% | 0.0% |
| phosphorus-serum | 90 | 87.8% | 0.0% | 1.1% | 11.1% | 0.0% |
| ldl-cholesterol | 120 | 91.7% | 0.0% | 0.0% | 8.3% | 0.0% |
| hdl-cholesterol | 130 | 92.3% | 0.0% | 0.0% | 7.7% | 0.0% |
| uric-acid | 90 | 93.3% | 0.0% | 0.0% | 6.7% | 0.0% |
| mchc | 125 | 93.6% | 0.0% | 0.0% | 3.2% | 3.2% |
| total-bilirubin | 150 | 94.7% | 0.0% | 0.0% | 5.3% | 0.0% |
| magnesium-serum | 95 | 96.8% | 0.0% | 0.0% | 3.2% | 0.0% |
| calcium-total | 90 | 97.8% | 0.0% | 0.0% | 2.2% | 0.0% |
| glucose-fasting | 95 | 98.9% | 0.0% | 0.0% | 1.1% | 0.0% |
| alt | 175 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| alp | 160 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ggt | 150 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ferritin | 95 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| transferrin-saturation | 100 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| tsh | 140 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| egfr | 85 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| sodium-serum | 105 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| potassium-serum | 95 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| chloride-serum | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| albumin-serum | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| hs-crp | 105 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| wbc | 130 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| rbc | 120 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| hemoglobin | 140 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| mcv | 135 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| mch | 125 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| platelet-count | 105 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ast | 135 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| hematocrit | 120 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| blood-urea-nitrogen | 80 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| total-protein | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## What went wrong, most common first

**136× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-2v0 [ES plain VFUR wide]  GGT                                  6   U/L   (8 - 61)  →  read 6 U/L [8, 61] L
    r5-2v1 [US plain VFUR wide]  GGT                                  6   U/L   8-61  →  read 6 U/L [8, 61] L

**120× flag invented | none VURF**
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]  →  read 23 U/L [44, 147] L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]  →  read 0.22 mIU/L [0.4, 4] L
    r5-0v4 [RO plain VURF single]  FOSFATAZA ALCALINA 23 U/L 44 – 147  →  read 23 U/L [44, 147] L

**28× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [70, 99] L
    r5-16v0 [US colon VFRU wide]  HEMOGLOBIN A1C:                      7.3   4.0-5.6 %  →  read 7.3 % [4, 5.6] H
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [60, ] L

**21× flag invented | HL VURF**
    r5-11v3 [DE fhir:loinc-only VURF wide]  GPT (ALT) 662 U/L  →  read 662 U/L [7, 56] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  GESAMTCHOLESTERIN 268 mg/dL  →  read 268 mg/dL [, 200] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  25-OH-VITAMIN D 22 ng/mL  →  read 22 ng/mL [30, 100] L

**18× range wrong | UK spaced | two-sided**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 3.6 mg/dL [2.4, 4.5]
    r5-16v1 [UK csv:comma VFUR wide]  URIC ACID,291,,µmol/L,149 - 416  →  read 4.86 mg/dL [2.48, 6.94]
    r5-16v1 [UK csv:comma VFUR wide]  PHOSPHATE,1.26,,mmol/L,0.81 - 1.45  →  read 3.86 mg/dL [2.23, 4.4]

**18× wrong | testosterone-total | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 312 ng/dL [92, 318]
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8  →  read 698 ng/dL [316, 1051]
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8  →  read 515 ng/dL [313, 1073]

**17× wrong | folate-serum | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 34.7 ng/mL [6.8, 45.3]
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3  →  read 13.8 ng/mL [11.7, 75.8]
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 17.4 ng/mL [3.8, 16.5] H

**16× flag invented | star VURF**
    r5-5v2 [UK fhir:text-only VURF wide]  GGT 7 U/L  →  read 7 U/L [8, 61] L
    r5-5v2 [UK fhir:text-only VURF wide]  WHITE CELL COUNT 19.0 10*3/uL  →  read 19 Thousand/uL [4, 11] H
    r5-5v2 [UK fhir:text-only VURF wide]  HAEMOGLOBIN 216 g/L  →  read 21.6 g/dL [12, 17.5] H

**15× wrong | vitamin-b12 | point plain | unit pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 556 pg/mL [148, 664]
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664  →  read 341 pg/mL [208, 436]
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 158 pg/mL [238, 985] L

**14× wrong | vitamin-d-25-oh | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 15 ng/mL [20, 62.5] L
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250  →  read 23.8 ng/mL [18.6, 62.1]
    r5-14v2 [UK plain VURF wide]  25-OH VITAMIN D                      225   nmol/L   75-250  →  read 56.25 ng/mL [18.75, 62.5]

**14× flag invented | HL VFUR**
    r5-15v0 [US csv:lowhigh VFUR wide]  GGT,94,U/L,8,61,2026-08-21  →  read 94 U/L [8, 61] H
    r5-15v0 [US csv:lowhigh VFUR wide]  "Folate (Folic Acid), Serum",2.3,ng/mL,3,20,2026-08-21  →  read 2.3 ng/mL [3, 20] L
    r5-27v1 [US csv:lowhigh VFUR wide]  ALKALINE PHOSPHATASE,205,U/L,44,147,2026-04-13  →  read 205 U/L [44, 147] H

**13× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 4.8 % [3.2, 6.2]
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 5.2 % [2.9, 6]
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 4.8 % [2.8, 5.3]

**13× wrong | free-t3 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)  →  read 2.9 pg/mL [1.8, 3.7]
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 0.8 pg/mL [1.1, 2.2] L
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H  →  read 9.4 pg/mL [3.5, 6.5] H

**12× wrong | free-t4 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)  →  read 1.1 ng/dL [0.72, 1.8]
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2  →  read 1.15 ng/dL [0.64, 1.31]
    r5-18v2 [UK plain VURF wide]  Free T4                              13.6   pmol/L   10.3 – 23.2  →  read 1.36 ng/dL [1.03, 2.32]

**11× flag invented | star VFUR**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Alkaline phosphatase,23,U/L,44,147,2026-06-06  →  read 23 U/L [44, 147] L
    r5-0v1 [UK csv:lowhigh VFUR wide]  TSH,0.220,mIU/L,0.4,4,2026-06-06  →  read 0.22 mIU/L [0.4, 4] L
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Urate 440 µmol/L  →  read 7.4 mg/dL [3.6, 6.9] H

**10× wrong | creatinine-serum | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 1.49 mg/dL [0.53, 1.15] H
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 0.42 mg/dL [0.59, 1.28] L
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115  →  read 2.41 mg/dL [0.59, 1.28] H

**9× flag invented | arrows VFUR**
    r5-23v4 [RO fhir:text-only VFUR wide]  Creatinina 4.49 mg/dL  →  read 4.49 mg/dL [0.6, 1.3] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Sodiu 197 mmol/L  →  read 197 mmol/L [135, 145] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Potasiu seric 3.4 mmol/L  →  read 3.4 mmol/L [3.5, 5.1] L

**8× wrong | serum-iron | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4  →  read 108.6 mcg/dL [51.3, 172.4]
    r5-18v2 [UK plain VURF wide]  Iron                                 14.1   µmol/L   9.0 – 30.4  →  read 80.2 mcg/dL [51.1, 172.5]
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4  →  read 116.5 mcg/dL [56.7, 187.2]

**7× range wrong | UK dash | two-sided**
    r5-8v0 [UK twocol VFUR wide]  TESTOSTERONE                         12.84   nmol/L   9.20 – 31.80  →  read 368.5 ng/dL [266.1, 904.8]
    r5-13v1 [UK plain VFUR wide]  Fasting glucose                      1.7   mmol/L   3.9 – 5.5  →  read 31 mg/dL [69, 99] L
    r5-13v1 [UK plain VFUR wide]  Calcium                              3.77   mmol/L   2.15 – 2.57  →  read 15.1 mg/dL [8.6, 12.9] H

**7× wrong | phosphorus-serum | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45  →  read 3.1 mg/dL [2.5, 4.4]
    r5-13v1 [UK plain VFUR wide]  Phosphate                            1.55   mmol/L   0.81 – 1.45  →  read 4.9 mg/dL [2.1, 3.6] H
    r5-22v1 [UK plain VURF tab]  Phosphate	1.65	mmol/L	0.81 - 1.45	HIGH  →  read 4.1 mg/dL [2, 3.5] H

**7× wrong | triglycerides | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69  →  read 175 mg/dL [, 149] H
    r5-11v2 [UK plain VURF single]  TRIGLYCERIDES 0.86 mmol/L <1.69  →  read 75 mg/dL [, 169]
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69  →  read 208 mg/dL [, 152] H

**7× range wrong | UK tight | two-sided**
    r5-14v2 [UK plain VURF wide]  PHOSPHATE                            1.32   mmol/L   0.81-1.45  →  read 4.1 mg/dL [2.5, 5.6]
    r5-23v1 [UK plain VFUR tab]  Urate	404	µmol/L	149-416  →  read 6.8 mg/dL [2.68, 7.4]
    r5-23v1 [UK plain VFUR tab]  Calcium	2.22	mmol/L	2.15-2.57  →  read 8.88 mg/dL [8.6, 10.2]

**7× flag invented | words VFUR**
    r5-25v1 [US csv:lowhigh VFUR wide]  WHITE BLOOD CELL COUNT,3.4,K/uL,4,11,2026-10-19  →  read 3.4 Thousand/uL [4, 11] L
    r5-25v1 [US csv:lowhigh VFUR wide]  MCH,39.3,pg,27,33,2026-10-19  →  read 39.3 pg [27, 33] H
    r5-25v1 [US csv:lowhigh VFUR wide]  "T4,Free(Direct)",1.99,ng/dL,0.8,1.8,2026-10-19  →  read 1.99 ng/dL [0.8, 1.8] H

**6× flag invented | arrows VURF**
    r5-0v3 [ES fhir:loinc+text VURF wide]  Fosfatasa alcalina 23 U/L  →  read 23 U/L [44, 147] L
    r5-0v3 [ES fhir:loinc+text VURF wide]  TSH 0.22 m[IU]/L  →  read 0.22 mIU/L [0.4, 4] L
    r5-21v4 [RO fhir:loinc+text VURF wide]  NUMĂR DE ERITROCITE 6.31 M/uL  →  read 6.31 Million/uL [4.2, 5.9] H

**6× date wrong | UK lines**
    r5-2v2  want 2026-08-03 read 2026-03-08
    r5-6v2  want 2026-08-01 read 2026-01-08
    r5-10v1  want 2026-08-07 read 2026-07-08

**5× wrong | total-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  Total cholesterol 4.8 mmol/L < 5.2  →  read 182.6 mg/dL [, 201.2]
    r5-11v2 [UK plain VURF single]  TOTAL CHOLESTEROL 6.9 mmol/L <5.2  →  read 177 mg/dL [, 201]
    r5-38v0 [UK plain VFUR wide]  TOTAL CHOLESTEROL                    3.4   mmol/L   <5.2  →  read 85.3 mg/dL [, 132.4]

**5× wrong | ldl-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  LDL cholesterol 2.5 mmol/L <= 2.6  →  read 98.6 mg/dL [, 102.5]
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6  →  read 46 mg/dL [, 103]
    r5-30v2 [UK plain VFUR wide]  LDL cholesterol                      2.28   mmol/L   < 2.60  →  read 141.3 mg/dL [, 233.7]

**5× range wrong | UK paren | two-sided**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Creatinine 55 µmol/L  →  read 0.62 mg/dL [0.59, 1.28]
    r5-7v1 [UK fhir:loinc+text VURF wide]  Uric acid 190 µmol/L  →  read 3.2 mg/dL [2.5, 7.2]
    r5-7v1 [UK fhir:loinc+text VURF wide]  Magnesium 0.74 mmol/L  →  read 1.8 mg/dL [1.7, 2.5]

**5× flag invented | star FVUR**
    r5-7v3 [ES fhir:loinc+text FVUR wide]  SODIO 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v3 [ES fhir:loinc+text FVUR wide]  PROTEÍNAS TOTALES 12.6 g/dL  →  read 12.6 g/dL [6, 8.3] H
    r5-7v3 [ES fhir:loinc+text FVUR wide]  HCM 35.9 pg  →  read 35.9 pg [27, 33] H

**5× wrong | hdl-cholesterol | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 34 mg/dL [26, ]
    r5-12v1 [UK plain VURF wide]  HDL cholesterol                      1.29   mmol/L   >= 1.03  →  read 49 mg/dL [39, ]
    r5-22v1 [UK plain VURF tab]  HDL cholesterol	1.11	mmol/L	>= 1.03  →  read 42 mg/dL [39, ]

**5× miss | free-t3 | "Free T3"**
    r5-30v2 [UK plain VFUR wide]  Free T3                              4.15   pmol/L   [3.50 - 6.50]
    r5-32v2 [UK twocol VFUR tab]  Free T3	5.7	pmol/L	3.5 - 6.5
    r5-33v1 [UK plain VURF single]  Free T3 4.8 pmol/L [3.5 - 6.5]

**4× range wrong | DE bracket | two-sided**
    r5-0v2 [DE twocol VURF tab]  Bilirubin gesamt	7	µmol/l	[3 - 21]  →  read 0.41 mg/dL [0.17, 5.85]
    r5-13v2 [DE leaders VURF wide]  Glukose ...........................   1,7   mmol/l   [3,9 - 5,5]   ↓  →  read 31 mg/dL [70, 126] L
    r5-13v2 [DE leaders VURF wide]  Phosphat ..........................   1,55   mmol/l   [0,81 - 1,45]   ↑  →  read 4.81 mg/dL [2.48, 3.6] H

**4× flag invented | words VFRU**
    r5-4v1 [US fhir:loinc-only VFRU wide]  ALT (SGPT) 4 U/L  →  read 4 U/L [7, 56] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  WBC 2.4 10*3/uL  →  read 2.4 Thousand/uL [4, 11] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  HEMATOCRIT 23.8 %  →  read 23.8 % [36, 50] L

**4× wrong | vitamin-b12 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 591 pg/mL [148, 664]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 777 pg/mL [148, 664] H
    r5-46v2 [DE plain VURF wide]  Vitamin B12                          110,0   pmol/l   (148,0 - 664,0)  →  read 110 pg/mL [148, 664] L

**4× flag invented | words VURF**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Sodium 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v1 [UK fhir:loinc+text VURF wide]  Total protein 126 g/L  →  read 12.6 g/dL [6, 8.3] H
    r5-7v1 [UK fhir:loinc+text VURF wide]  MCH 35.9 pg  →  read 35.9 pg [27, 33] H

**4× wrong | vitamin-b12 | point fhir:loinc+text | unit pmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Vitamin B12 777 pmol/L  →  read 1345 pg/mL [365, 1115] H
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Vitamin B12 178 pmol/L  →  read 435 pg/mL [350, 1750]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Vitamin B12 787 pmol/L  →  read 1338 pg/mL [251, 1123] H

**4× range wrong | UK spaced | upper only**
    r5-9v1 [UK glue VFUR wide]  LDL cholesterol                      2.1mmol/L   <= 2.6  →  read 81.2 mg/dL [, 103.6]
    r5-22v1 [UK plain VURF tab]  LDL cholesterol	2.0	mmol/L	<2.6  →  read 77 mg/dL [, 102]
    r5-57v1 [UK wrap VFUR wide]  Cholesterol                          2.4   mmol/L   <= 5.2  →  read 92.8 mg/dL [, 202.6]

**3× miss | mchc | "CHEM"**
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-10v4 [RO plain VFUR wide]  CHEM                                 29.100   ↓   g/dL   32.000 – 36.000
    r5-22v4 [RO unitspace VFUR wide]  CHEM                                 49.2   H   g / dl   32.0 - 36.0

**3× range wrong | UK bracket | two-sided**
    r5-5v2 [UK fhir:text-only VURF wide]  TESTOSTERONE 17.2 nmol/L  →  read 495 ng/dL [264, 906]
    r5-43v1 [UK plain VFUR wide]  Calcium                              2.54   mmol/L   [2.15 - 2.57]  →  read 10.2 mg/dL [8.6, 10.4]
    r5-43v1 [UK plain VFUR wide]  Magnesium                            0.53   mmol/L   [0.70 - 0.99]  →  read 1.3 mg/dL [1.7, 2.3] L

**3× wrong | free-t3 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 4.1 pg/mL [2, 3.5] H
    r5-7v2 [DE plain VFUR wide]  fT3                                  3,7   pmol/l   3,5-6,5  →  read 3.7 pg/mL [3.5, 6.5]
    r5-46v2 [DE plain VURF wide]  Freies T3                            7,99   pmol/l   (3,50 - 6,50)  →  read 3.3 pg/mL [1.5, 2.8] H

**3× wrong | vitamin-d-25-oh | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin D (25-OH)                    210   nmol/l   75 - 250  →  read 52.5 ng/mL [18.75, 62.5]
    r5-46v2 [DE plain VURF wide]  Vitamin D (25-OH)                    114,8   nmol/l   (75,0 - 250,0)  →  read 29 ng/mL [18.7, 62.5]
    r5-59v0 [DE plain VFUR single]  Vitamin D (25-OH) 240 nmol/l [75 - 250]  →  read 9.6 ng/mL [3, 10]

**3× wrong | testosterone-total | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 1720 ng/dL [920, 3180]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 138 ng/dL [92, 318]
    r5-46v2 [DE plain VURF wide]  Testosteron                          20,58   nmol/l   (9,20 - 31,80)  →  read 723 ng/dL [328, 1130]

**3× wrong | hba1c | point fhir:loinc+text | unit mmol/mol**
    r5-7v1 [UK fhir:loinc+text VURF wide]  HbA1c (IFCC) 21 mmol/mol  →  read 5.4 % [5.1, 9.1]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  HbA1c 33 mmol/mol  →  read 4.9 % [3.5, 5.4]
    r5-55v1 [UK fhir:loinc+text VURF wide]  HbA1c (IFCC) 26 mmol/mol  →  read 6 % [4.5, 8]

**3× wrong | free-t4 | point fhir:loinc+text | unit pmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Free T4 20.1 pmol/L  →  read 2.6 ng/dL [1.3, 3.2]
    r5-50v0 [UK fhir:loinc+text VURF wide]  Free T4 11.6 pmol/L  →  read 1.16 ng/dL [1.03, 2.32]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Free T4 15.7 pmol/L  →  read 1.2 ng/dL [0.82, 1.76]

**3× wrong | folate-serum | point fhir:loinc+text | unit nmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Folate 29.5 nmol/L  →  read 20.1 ng/mL [12, 31.2]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Folate 29.0 nmol/L  →  read 12.1 ng/mL [3.8, 19.4]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Serum folate 10.2 nmol/L  →  read 4.3 ng/mL [2.8, 17.3]

**3× wrong | testosterone-total | point fhir:loinc+text | unit nmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Testosterone 13.8 nmol/L  →  read 417 ng/dL [275, 912]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Testosterone 29.5 nmol/L  →  read 835 ng/dL [260, 900]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Testosterone 19.3 nmol/L  →  read 565 ng/dL [271, 911]

**3× range wrong | UK tight | upper only**
    r5-23v1 [UK plain VFUR tab]  Total cholesterol	4.0	mmol/L	< 5.2  →  read 155.6 mg/dL [, 205.6]
    r5-23v1 [UK plain VFUR tab]  LDL cholesterol	2.3	mmol/L	<2.6  →  read 89.4 mg/dL [, 103.4]
    r5-56v2 [UK unitspace VFUR wide]  Total cholesterol                    4.7   mmol / L   <= 5.2  →  read 182 mg/dL [, 204]

**3× flag invented | HL VFRU**
    r5-26v1 [US csv:lowhigh VFRU wide]  PHOSPHATE (AS PHOSPHORUS),0.52,mmol/L,0.81,1.45,2026-07-02  →  read 1.6 mg/dL [2.5, 4.5] L
    r5-26v1 [US csv:lowhigh VFRU wide]  Albumin,53,g/L,35,50,2026-07-02  →  read 5.3 g/dL [3.5, 5] H
    r5-26v1 [US csv:lowhigh VFRU wide]  Hemoglobin,88,g/L,120,175,2026-07-02  →  read 8.8 g/dL [12, 17.5] L

**3× wrong | serum-iron | point glue | unit µmol/L**
    r5-28v2 [UK glue VFUR wide]  Iron                                 17.5µmol/L   9.0-30.4  →  read 312 mcg/dL [160, 550]
    r5-29v1 [UK glue VURF wide]  IRON                                 11.3µmol/L   9.0 – 30.4  →  read 64.3 mcg/dL [51.1, 172.3]
    r5-35v2 [UK glue VFUR wide]  Iron                                 14.3µmol/L   [9.0 - 30.4]  →  read 81.1 mcg/dL [51.1, 171.3]

**3× wrong | free-t4 | point glue | unit pmol/L**
    r5-28v2 [UK glue VFUR wide]  Free T4                              30.5   HIGH   pmol/L   10.3-23.2  →  read 30.5 ng/dL [10.3, 23.2] H
    r5-29v1 [UK glue VURF wide]  FREE T4                              18.5pmol/L   10.3 – 23.2  →  read 1.22 ng/dL [0.68, 1.56]
    r5-35v2 [UK glue VFUR wide]  Free T4                              18.8pmol/L   [10.3 - 23.2]  →  read 1.17 ng/dL [0.64, 1.45]

**3× wrong | free-t3 | point glue | unit pmol/L**
    r5-28v2 [UK glue VFUR wide]  Free T3                              2.9   LOW   pmol/L   3.5-6.5  →  read 2.9 pg/mL [3.5, 6.5] L
    r5-29v1 [UK glue VURF wide]  FREE T3                              5.1pmol/L   3.5 – 6.5  →  read 2.63 pg/mL [1.81, 3.37]
    r5-35v2 [UK glue VFUR wide]  Free T3                              2.5   L   pmol/L   [3.5 - 6.5]  →  read 2.5 pg/mL [3.5, 6.5] L

**3× flag invented | plusminus VURF**
    r5-45v0 [DE fhir:loinc-only VURF wide]  MCHC 46.7 g/dL  →  read 46.7 g/dL [32, 36] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  THROMBOZYTEN 557 K/uL  →  read 557 Thousand/uL [150, 400] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  VITAMIN D (25-OH) 19 ng/mL  →  read 19 ng/mL [30, 100] L

**2× wrong | serum-iron | point csv:lowhigh | unit µmol/L**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Iron,24.0,µmol/L,9,30.4,2026-06-06  →  read 136.4 mcg/dL [51.1, 172.2]
    r5-26v1 [US csv:lowhigh VFRU wide]  Iron,10.2,µmol/L,9,30.4,2026-07-02  →  read 58.5 mcg/dL [50.2, 171.5]

**2× wrong | serum-iron | comma twocol | unit µmol/l**
    r5-0v2 [DE twocol VURF tab]  Eisen	24,0	µmol/l	[9,0 - 30,4]  →  read 423.2 mcg/dL [158.4, 544.6]
    r5-24v2 [DE twocol VFUR tab]  EISEN	4,8	*	µmol/l	9,0 - 30,4  →  read 27.5 mcg/dL [51.2, 172.5] L

**2× wrong | free-t3 | comma twocol | unit pmol/l**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]  →  read 2.5 pg/mL [1.8, 3.5]
    r5-55v2 [DE twocol VURF single]  Freies T3 4,76 pmol/l 3,50 - 6,50  →  read 4.76 pg/mL [3.5, 6.5]

**2× range wrong | UK tight | lower only**
    r5-2v2 [UK plain VFUR single]  HDL cholesterol 1.09 mmol/L > 1.03  →  read 42.1 mg/dL [37.5, ]
    r5-53v1 [UK plain VURF single]  HDL CHOLESTEROL 1.76 mmol/L > 1.03  →  read 68 mg/dL [37, ]

**2× wrong | triglycerides | point csv:comma | unit mmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Triglycerides,1.10,,mmol/L,< 1.69  →  read 105.8 mg/dL [, 163.2]
    r5-16v1 [UK csv:comma VFUR wide]  TRIGLYCERIDES,2.36,*,mmol/L,<1.69  →  read 231 mg/dL [, 169] H

**2× wrong | vitamin-d-25-oh | point csv:comma | unit nmol/L**
    r5-3v2 [UK csv:comma VURF wide]  25-OH Vitamin D,192,,nmol/L,[75 - 250]  →  read 48 ng/mL [18.75, 62.5]
    r5-16v1 [UK csv:comma VFUR wide]  VITAMIN D,102,,nmol/L,75 - 250  →  read 25.7 ng/mL [18.8, 62.5]

**2× wrong | vitamin-b12 | point csv:comma | unit pmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Vitamin B12,303,,pmol/L,[148 - 664]  →  read 303 pg/mL [148, 664]
    r5-16v1 [UK csv:comma VFUR wide]  VITAMIN B12,552,,pmol/L,148 - 664  →  read 413 pg/mL [211, 502]

**2× wrong | folate-serum | point csv:comma | unit nmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Serum folate,21.3,,nmol/L,[6.8 - 45.3]  →  read 21.3 ng/mL [6.8, 45.3]
    r5-16v1 [UK csv:comma VFUR wide]  FOLATE,33.8,,nmol/L,6.8 - 45.3  →  read 14.4 ng/mL [3.6, 19.2]

**2× wrong | testosterone-total | point csv:comma | unit nmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Testosterone,35.1,H,nmol/L,[9.2 - 31.8]  →  read 1000 ng/dL [262.5, 906.4] H
    r5-16v1 [UK csv:comma VFUR wide]  TESTOSTERONE,6.5,*,nmol/L,9.2 - 31.8  →  read 650 ng/dL [920, 3180] L

**2× wrong | vitamin-b12 | point fhir:text-only | unit pmol/L**
    r5-5v2 [UK fhir:text-only VURF wide]  VITAMIN B12 591 pmol/L  →  read 367 pg/mL [100, 445]
    r5-59v2 [UK fhir:text-only VURF wide]  Vitamin B12 481 pmol/L  →  read 367 pg/mL [111, 501]

**2× wrong | total-bilirubin | comma plain | unit µmol/l**
    r5-5v3 [DE plain VURF wide]  Gesamtbilirubin                      9   µmol/l   3 - 21  →  read 1.54 mg/dL [0.51, 3.57]
    r5-41v3 [DE plain VURF wide]  GESAMTBILIRUBIN                      10   µmol/l   3-21  →  read 1.7 mg/dL [0.17, 3.5]

**2× wrong | vitamin-b12 | point unitspace | unit pmol/L**
    r5-6v2 [UK unitspace VURF single]  Vitamin B12 832 pmol / L 148 - 664 *  →  read 832 pg/mL [148, 664] H
    r5-56v2 [UK unitspace VFUR wide]  Vitamin B12                          359   pmol / L   148-664  →  read 359 pg/mL [148, 664]

**2× wrong | folate-serum | point unitspace | unit nmol/L**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3  →  read 17.1 ng/mL [2.8, 19.1]
    r5-56v2 [UK unitspace VFUR wide]  Folate                               11.3   nmol / L   6.8-45.3  →  read 11.3 ng/mL [6.8, 45.3]

**2× wrong | testosterone-total | point unitspace | unit nmol/L**
    r5-6v2 [UK unitspace VURF single]  Testosterone 6.4 nmol / L 9.2 - 31.8 *  →  read 223 ng/dL [327, 1126] L
    r5-56v2 [UK unitspace VFUR wide]  Testosterone                         44.3   HIGH   nmol / L   9.2-31.8  →  read 443 ng/dL [92, 318] H

**2× wrong | free-t3 | point fhir:loinc+text | unit pmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Free T3 3.7 pmol/L  →  read 3.7 pg/mL [3.5, 6.5]
    r5-50v0 [UK fhir:loinc+text VURF wide]  Free T3 5.1 pmol/L  →  read 5.1 pg/mL [3.5, 6.5]

**2× wrong | hba1c | comma plain | unit mmol/mol**
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38  →  read 5 % [4.8, 8.5]
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38  →  read 5.7 % [4, 6.5]

**2× wrong | folate-serum | comma plain | unit nmol/l**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3  →  read 29.5 ng/mL [6.8, 45.3]
    r5-46v2 [DE plain VURF wide]  Folsäure                             14,73   nmol/l   (6,80 - 45,30)  →  read 5.2 ng/mL [2.4, 16.2]

**2× wrong | hba1c | point glue | unit mmol/mol**
    r5-9v1 [UK glue VFUR wide]  HbA1c (IFCC)                         27mmol/mol   20 - 38  →  read 5.4 % [4, 6]
    r5-28v2 [UK glue VFUR wide]  HbA1c                                23mmol/mol   20-38  →  read 5.4 % [4.8, 7]

**2× wrong | triglycerides | point glue | unit mmol/L**
    r5-9v1 [UK glue VFUR wide]  Triglycerides                        1.39mmol/L   <= 1.69  →  read 134.7 mg/dL [, 163.6]
    r5-29v1 [UK glue VURF wide]  TRIGLYCERIDES                        0.82mmol/L   <= 1.69  →  read 74.7 mg/dL [, 153.2]

**2× wrong | ldl-cholesterol | comma plain | unit mmol/l**
    r5-9v2 [DE plain VFUR wide]  LDL-Cholesterin                      2,1   mmol/l   < 2,6  →  read 82 mg/dL [, 103]
    r5-40v0 [DE plain VURF tab]  LDL-Cholesterin	1,7	mmol/l	bis 2,6  →  read 65.1 mg/dL [, 101.1]

**2× wrong | uric-acid | point plain | unit µmol/L**
    r5-10v1 [UK plain VFUR wide]  Urate                                83   L   µmol/L   149 – 416  →  read 4.4 mg/dL [8.4, 23.4] L
    r5-38v0 [UK plain VFUR wide]  URIC ACID                            636   HIGH   µmol/L   (149 - 416)  →  read 6.36 mg/dL [1.49, 4.16] H

**2× wrong | mchc | point plain | unit g/L**
    r5-10v1 [UK plain VFUR wide]  MCHC                                 291   L   g/L   320 – 360  →  read 2.91 g/dL [3.2, 3.6] L
    r5-22v1 [UK plain VURF tab]  MCHC	492	g/L	320 - 360	HIGH  →  read 4.92 g/dL [3.2, 3.6] H

**2× wrong | hba1c | comma leaders | unit mmol/mol**
    r5-12v2 [DE leaders VFUR single]  HBA1C ............................. 34 mmol/mol (20 - 38)  →  read 4.8 % [3.2, 5.3]
    r5-13v2 [DE leaders VURF wide]  HbA1c .............................   16   mmol/mol   [20 - 38]   ↓  →  read 3.2 % [4, 6] L

**2× wrong | creatinine-serum | comma leaders | unit µmol/l**
    r5-12v2 [DE leaders VFUR single]  KREATININ ......................... 38 - µmol/l (53 - 115)  →  read 0.42 mg/dL [0.59, 1.28] L
    r5-13v2 [DE leaders VURF wide]  Kreatinin .........................   217   µmol/l   [53 - 115]   ↑  →  read 2.41 mg/dL [0.59, 1.28] H

**2× range wrong | DE paren | lower only**
    r5-12v2 [DE leaders VFUR single]  HDL-CHOLESTERIN ................... 1,29 mmol/l >= 1,03  →  read 49.5 mg/dL [41.1, ]
    r5-16v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       38   L   mL/min/1.73m2   > 60  →  read 38 mL/min/1.73m2 [, 60] L

**2× wrong | hdl-cholesterol | point fhir:loinc+text | unit mmol/L**
    r5-19v1 [UK fhir:loinc+text VFUR wide]  HDL cholesterol 1.68 mmol/L  →  read 64 mg/dL [39, ]
    r5-50v0 [UK fhir:loinc+text VURF wide]  HDL cholesterol 1.11 mmol/L  →  read 42.4 mg/dL [39.5, ]

**2× wrong | vitamin-d-25-oh | point fhir:loinc+text | unit nmol/L**
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Vitamin D 102 nmol/L  →  read 25 ng/mL [18.8, 62.5]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  25-OH Vitamin D 115 nmol/L  →  read 28.7 ng/mL [18.75, 62.5]

**2× wrong | free-t4 | point csv:lowhigh | unit pmol/L**
    r5-20v2 [UK csv:lowhigh VFUR wide]  Free T4,22.0,pmol/L,10.3,23.2,2026-09-21  →  read 3.1 ng/dL [1.5, 3.3]
    r5-26v1 [US csv:lowhigh VFRU wide]  "T4,Free(Direct)",23.0,pmol/L,10.3,23.2,2026-07-02  →  read 1.44 ng/dL [0.64, 1.45]

…and 113 smaller groups.
