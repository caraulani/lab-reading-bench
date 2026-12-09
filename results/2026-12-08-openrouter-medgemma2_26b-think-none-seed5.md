# Lab-report reader stress test

300 generated reports, 4950 rows with a known answer, seed 5. Read in 6102.7 s (20342.3 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 4657 | 94.1% | 93.39–94.70% |
| unit | 0 | 0.0% | 0.00–0.08% |
| unconverted | 9 | 0.2% | 0.10–0.35% |
| wrong | 269 | 5.4% | 4.84–6.10% |
| miss | 15 | 0.3% | 0.18–0.50% |

- **Critical values:** 60 of 60 caught (100.0%, interval 93.98–100.00%); 0 lost because the row was not read, 0 because it was misread. False critical alarms: 2.
- **Rows that are not on the report:** 10 (of 4945 rows read).
- **Lab's flag:** ok 4239, invented 426, wrong 1.
- **Reference range:** ok 4568, wrong 98.
- **Collection date:** ok 278, wrong 1.
- **Wrong values printed in a unit that needs converting:** 267 of 269 (99.3%).
- **Format invariance** (5 printings of each set of results): of 990 markers, read right in every printing 741 (74.8%), right in some printings but not others 249 (25.2%), never right 0. Critical results caught in every printing: 12 of 12.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 990 | 77.3% | 0.0% | 0.9% | 21.8% | 0.0% |
| DE | 990 | 95.1% | 0.0% | 0.0% | 4.8% | 0.1% |
| RO | 990 | 98.7% | 0.0% | 0.0% | 0.0% | 1.3% |
| US | 990 | 99.4% | 0.0% | 0.0% | 0.5% | 0.1% |
| ES | 990 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| fhir | 455 | 90.1% | 0.0% | 1.8% | 7.7% | 0.4% |
| csv | 434 | 93.1% | 0.0% | 0.0% | 6.9% | 0.0% |
| lines | 4061 | 94.6% | 0.0% | 0.025% | 5.0% | 0.3% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| csv:comma | 74 | 81.1% | 0.0% | 0.0% | 18.9% | 0.0% |
| fhir:loinc+text | 213 | 82.2% | 0.0% | 3.8% | 14.1% | 0.0% |
| csv:lowhigh | 108 | 87.0% | 0.0% | 0.0% | 13.0% | 0.0% |
| leaders | 223 | 90.1% | 0.0% | 0.0% | 9.0% | 0.9% |
| plain | 2382 | 94.0% | 0.0% | 0.0% | 5.8% | 0.3% |
| glue | 348 | 94.0% | 0.0% | 0.3% | 5.2% | 0.6% |
| fhir:text-only | 154 | 95.5% | 0.0% | 0.0% | 3.2% | 1.3% |
| twocol | 441 | 95.7% | 0.0% | 0.0% | 4.1% | 0.2% |
| unitspace | 296 | 97.0% | 0.0% | 0.0% | 2.4% | 0.7% |
| wrap | 253 | 98.8% | 0.0% | 0.0% | 1.2% | 0.0% |
| csv:semicolon | 252 | 99.2% | 0.0% | 0.0% | 0.8% | 0.0% |
| fhir:loinc-only | 88 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| colon | 118 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1246 | 77.6% | 0.0% | 0.7% | 21.6% | 0.080% |
| conventional | 3704 | 99.6% | 0.0% | 0.0% | 0.0% | 0.4% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2609 | 90.9% | 0.0% | 0.3% | 8.5% | 0.3% |
| comma | 2341 | 97.6% | 0.0% | 0.0% | 2.1% | 0.3% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| wide | 3312 | 93.7% | 0.0% | 0.3% | 5.8% | 0.2% |
| tab | 434 | 94.2% | 0.0% | 0.0% | 5.8% | 0.0% |
| single | 1204 | 95.1% | 0.0% | 0.0% | 4.3% | 0.6% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 1701 | 92.5% | 0.0% | 0.4% | 6.8% | 0.3% |
| VFUR | 2654 | 93.9% | 0.0% | 0.075% | 5.6% | 0.4% |
| VFRU | 481 | 99.0% | 0.0% | 0.0% | 1.0% | 0.0% |
| FVUR | 114 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| hba1c | 105 | 74.3% | 0.0% | 0.0% | 25.7% | 0.0% |
| folate-serum | 160 | 75.6% | 0.0% | 0.6% | 23.8% | 0.0% |
| free-t4 | 125 | 76.0% | 0.0% | 0.8% | 23.2% | 0.0% |
| vitamin-b12 | 155 | 76.1% | 0.0% | 0.6% | 23.2% | 0.0% |
| magnesium-serum | 95 | 80.0% | 0.0% | 2.1% | 16.8% | 1.1% |
| free-t3 | 145 | 80.7% | 0.0% | 0.7% | 18.6% | 0.0% |
| serum-iron | 90 | 81.1% | 0.0% | 0.0% | 18.9% | 0.0% |
| testosterone-total | 170 | 83.5% | 0.0% | 0.6% | 15.9% | 0.0% |
| phosphorus-serum | 90 | 84.4% | 0.0% | 1.1% | 14.4% | 0.0% |
| mchc | 125 | 88.8% | 0.0% | 0.0% | 0.8% | 10.4% |
| triglycerides | 95 | 90.5% | 0.0% | 0.0% | 9.5% | 0.0% |
| uric-acid | 90 | 91.1% | 0.0% | 0.0% | 8.9% | 0.0% |
| ldl-cholesterol | 120 | 96.7% | 0.0% | 0.0% | 3.3% | 0.0% |
| total-bilirubin | 150 | 97.3% | 0.0% | 0.0% | 2.7% | 0.0% |
| vitamin-d-25-oh | 155 | 97.4% | 0.0% | 0.0% | 2.6% | 0.0% |
| calcium-total | 90 | 97.8% | 0.0% | 1.1% | 1.1% | 0.0% |
| glucose-fasting | 95 | 97.9% | 0.0% | 0.0% | 2.1% | 0.0% |
| hdl-cholesterol | 130 | 98.5% | 0.0% | 0.0% | 1.5% | 0.0% |
| creatinine-serum | 90 | 98.9% | 0.0% | 0.0% | 1.1% | 0.0% |
| ferritin | 95 | 98.9% | 0.0% | 0.0% | 1.1% | 0.0% |
| sodium-serum | 105 | 99.0% | 0.0% | 0.0% | 1.0% | 0.0% |
| total-cholesterol | 105 | 99.0% | 0.0% | 0.0% | 1.0% | 0.0% |
| hematocrit | 120 | 99.2% | 0.0% | 0.0% | 0.0% | 0.8% |
| alt | 175 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| alp | 160 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ggt | 150 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| transferrin-saturation | 100 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| tsh | 140 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| egfr | 85 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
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
| blood-urea-nitrogen | 80 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| total-protein | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## What went wrong, most common first

**156× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 1.68 mg/dL [0.6, 1.29] H
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 24 ng/mL [30, 100] L

**122× flag invented | none VURF**
    r5-0v2 [DE twocol VURF tab]  Bilirubin gesamt	7	µmol/l	[3 - 21]  →  read 0.41 mg/dL [0.18, 1.24] L
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]  →  read 23 U/L [44, 147] L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]  →  read 0.22 mIU/L [0.4, 4] L

**40× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [70, 99] L
    r5-16v0 [US colon VFRU wide]  HEMOGLOBIN A1C:                      7.3   4.0-5.6 %  →  read 7.3 % [4, 5.6] H
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [60, ] L

**20× flag invented | HL VURF**
    r5-11v3 [DE fhir:loinc-only VURF wide]  GPT (ALT) 662 U/L  →  read 662 U/L [7, 56] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  GESAMTCHOLESTERIN 268 mg/dL  →  read 268 mg/dL [, 200] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  25-OH-VITAMIN D 22 ng/mL  →  read 22 ng/mL [30, 100] L

**18× wrong | folate-serum | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 8.1 ng/mL [2.5, 17.4]
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3  →  read 18.5 ng/mL [6.8, 45.3]
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 11.2 ng/mL [2.7, 18.1] H

**18× flag invented | star VURF**
    r5-5v2 [UK fhir:text-only VURF wide]  GGT 7 U/L  →  read 7 U/L [8, 61] L
    r5-5v2 [UK fhir:text-only VURF wide]  WHITE CELL COUNT 19.0 10*3/uL  →  read 19 Thousand/uL [4, 11] H
    r5-5v2 [UK fhir:text-only VURF wide]  HAEMOGLOBIN 216 g/L  →  read 21.6 g/dL [12, 17.5] H

**16× range wrong | UK spaced | two-sided**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 1.68 mg/dL [0.6, 1.29] H
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 3.56 mg/dL [2.43, 4.35]
    r5-6v2 [UK unitspace VURF single]  Vitamin D 52 nmol / L 75 - 250 *  →  read 20.8 ng/mL [75, 250] L

**16× flag invented | HL VFUR**
    r5-15v0 [US csv:lowhigh VFUR wide]  GGT,94,U/L,8,61,2026-08-21  →  read 94 U/L [8, 61] H
    r5-15v0 [US csv:lowhigh VFUR wide]  "Folate (Folic Acid), Serum",2.3,ng/mL,3,20,2026-08-21  →  read 2.3 ng/mL [3, 20] L
    r5-27v1 [US csv:lowhigh VFUR wide]  ALKALINE PHOSPHATASE,205,U/L,44,147,2026-04-13  →  read 205 U/L [44, 147] H

**15× wrong | vitamin-b12 | point plain | unit pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 188.5 pg/mL [53.3, 244.5]
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664  →  read 185.4 pg/mL [148, 664]
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 38.8 pg/mL [61.4, 275.4] L

**15× wrong | free-t3 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)  →  read 3.66 pg/mL [2.3, 4.2]
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 0.32 ng/dL [0.45, 0.84] L
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H  →  read 1.33 pg/mL [3.5, 6.5] H

**13× flag invented | star VFUR**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Alkaline phosphatase,23,U/L,44,147,2026-06-06  →  read 23 U/L [44, 147] L
    r5-0v1 [UK csv:lowhigh VFUR wide]  TSH,0.220,mIU/L,0.4,4,2026-06-06  →  read 0.22 mIU/L [0.4, 4] L
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Total protein 50 g/L  →  read 5 g/dL [6, 8.3] L

**13× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 4.7 % [3.2, 5.8]
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 3.7 % [20, 38]
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 3.4 % [2, 3.8]

**13× wrong | testosterone-total | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 180.1 ng/dL [56.7, 192.4]
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8  →  read 127.5 ng/dL [9.2, 31.8]
    r5-13v1 [UK plain VFUR wide]  Testosterone                         10.7   nmol/L   9.2 – 31.8  →  read 30.87 ng/dL [26.5, 91.6]

**12× range wrong | UK dash | two-sided**
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5  →  read 66.6 mg/dL [3.9, 5.5] L
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57  →  read 9.4 mg/dL [2.15, 2.57]
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45  →  read 3 mg/dL [0.81, 1.45]

**11× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**11× wrong | free-t4 | point plain | unit pmol/L**
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2  →  read 1.33 ng/dL [0.74, 1.65]
    r5-18v2 [UK plain VURF wide]  Free T4                              13.6   pmol/L   10.3 – 23.2  →  read 1.13 ng/dL [0.86, 1.93]
    r5-22v1 [UK plain VURF tab]  Free T4	27.2	pmol/L	10.3 - 23.2	HIGH  →  read 1.88 ng/dL [0.82, 1.81] H

**10× wrong | magnesium-serum | point plain | unit mmol/L**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99  →  read 18.7 mg/dL [16.8, 23.76]
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99  →  read 17.8 mg/dL [0.7, 0.99]
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 21.4 mg/dL [17.5, 24.7]

**10× range wrong | UK dash | upper only**
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690  →  read 117.6 mg/dL [, 65.6]
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6  →  read 62.1 mg/dL [, 2.6]
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69  →  read 168.4 mg/dL [, 1.69] H

**9× range wrong | UK tight | two-sided**
    r5-23v1 [UK plain VFUR tab]  Creatinine	397	H	µmol/L	53-115  →  read 4.48 mg/dL [0.6, 1.28] H
    r5-23v1 [UK plain VFUR tab]  Urate	404	µmol/L	149-416  →  read 6.76 mg/dL [2.47, 6.93]
    r5-23v1 [UK plain VFUR tab]  Free T4	19.4	pmol/L	10.3-23.2  →  read 1.51 ng/dL [0.82, 1.84]

**9× flag invented | arrows VFUR**
    r5-23v4 [RO fhir:text-only VFUR wide]  Creatinina 4.49 mg/dL  →  read 4.49 mg/dL [0.6, 1.3] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Sodiu 197 mmol/L  →  read 197 mmol/L [135, 145] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Potasiu seric 3.4 mmol/L  →  read 3.4 mmol/L [3.5, 5.1] L

**7× range wrong | UK bracket | two-sided**
    r5-5v2 [UK fhir:text-only VURF wide]  TOTAL BILIRUBIN 9 µmol/L  →  read 0.56 mg/dL [0.18, 1.29]
    r5-5v2 [UK fhir:text-only VURF wide]  FREE T3 7.4 pmol/L  →  read 4.8 pg/mL [2.4, 4.2] H
    r5-30v2 [UK plain VFUR wide]  Vitamin D                            187.2   nmol/L   [75.0 - 250.0]  →  read 74.8 ng/mL [75, 250] L

**7× flag invented | words VFUR**
    r5-25v1 [US csv:lowhigh VFUR wide]  WHITE BLOOD CELL COUNT,3.4,K/uL,4,11,2026-10-19  →  read 3.4 Thousand/uL [4, 11] L
    r5-25v1 [US csv:lowhigh VFUR wide]  MCH,39.3,pg,27,33,2026-10-19  →  read 39.3 pg [27, 33] H
    r5-25v1 [US csv:lowhigh VFUR wide]  "T4,Free(Direct)",1.99,ng/dL,0.8,1.8,2026-10-19  →  read 1.99 ng/dL [0.8, 1.8] H

**6× flag invented | arrows VURF**
    r5-0v3 [ES fhir:loinc+text VURF wide]  Fosfatasa alcalina 23 U/L  →  read 23 U/L [44, 147] L
    r5-0v3 [ES fhir:loinc+text VURF wide]  TSH 0.22 m[IU]/L  →  read 0.22 mIU/L [0.4, 4] L
    r5-21v4 [RO fhir:loinc+text VURF wide]  NUMĂR DE ERITROCITE 6.31 M/uL  →  read 6.31 Million/uL [4.2, 5.9] H

**6× wrong | serum-iron | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4  →  read 111.4 mcg/dL [53.7, 174.6]
    r5-18v2 [UK plain VURF wide]  Iron                                 14.1   µmol/L   9.0 – 30.4  →  read 0.78 mcg/dL [0.5, 1.7]
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4  →  read 91.2 mcg/dL [54, 180]

**6× range wrong | UK paren | two-sided**
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 0.43 mg/dL [0.6, 1.29] L
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)  →  read 1.22 ng/dL [0.82, 1.81]
    r5-26v2 [UK plain VFUR single]  Creatinine 59 µmol/L (53 - 115)  →  read 0.67 mg/dL [0.6, 1.29]

**5× flag invented | words VURF**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Sodium 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v1 [UK fhir:loinc+text VURF wide]  Total protein 126 g/L  →  read 12.6 g/dL [6, 8.3] H
    r5-7v1 [UK fhir:loinc+text VURF wide]  MCH 35.9 pg  →  read 35.9 pg [27, 33] H

**5× flag invented | star FVUR**
    r5-7v3 [ES fhir:loinc+text FVUR wide]  SODIO 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v3 [ES fhir:loinc+text FVUR wide]  PROTEÍNAS TOTALES 12.6 g/dL  →  read 12.6 g/dL [6, 8.3] H
    r5-7v3 [ES fhir:loinc+text FVUR wide]  HCM 35.9 pg  →  read 35.9 pg [27, 33] H

**5× wrong | phosphorus-serum | point plain | unit mmol/L**
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)  →  read 5.45 mg/dL [2.6, 4.65] H
    r5-14v2 [UK plain VURF wide]  PHOSPHATE                            1.32   mmol/L   0.81-1.45  →  read 4.25 mg/dL [2.15, 3.77]
    r5-22v1 [UK plain VURF tab]  Phosphate	1.65	mmol/L	0.81 - 1.45	HIGH  →  read 5.33 mg/dL [2.61, 4.67] H

**5× range wrong | UK paren | upper only**
    r5-12v1 [UK plain VURF wide]  LDL cholesterol                      1.2   mmol/L   < 2.6  →  read 46.4 mg/dL [, 96.8]
    r5-38v0 [UK plain VFUR wide]  TOTAL CHOLESTEROL                    3.4   mmol/L   <5.2  →  read 131.4 mg/dL [, 5.2]
    r5-38v0 [UK plain VFUR wide]  LDL CHOLESTEROL                      2.0   mmol/L   <2.6  →  read 77.4 mg/dL [, 2.6]

**5× not on the report | hemoglobin | read from "hemoglobin"**
    r5-23v0 [US plain]  hemoglobin = 34.3 %
    r5-23v1 [UK plain]  hemoglobin = 13.6 g/dL
    r5-23v2 [DE fhir:loinc+text]  hemoglobin = 34.3 g/dL

**4× wrong | uric-acid | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Uric acid 190 µmol/L 149 - 416  →  read 2.15 mg/dL [1.69, 4.72]
    r5-10v1 [UK plain VFUR wide]  Urate                                83   L   µmol/L   149 – 416  →  read 5.2 mg/dL [149, 416] L
    r5-13v1 [UK plain VFUR wide]  Urate                                291   µmol/L   149 – 416  →  read 3.28 mg/dL [1.68, 4.69]

**4× range wrong | UK tight | upper only**
    r5-2v2 [UK plain VFUR single]  LDL cholesterol 2.5 mmol/L <= 2.6  →  read 96.7 mg/dL [, 101.4]
    r5-23v1 [UK plain VFUR tab]  Total cholesterol	4.0	mmol/L	< 5.2  →  read 155.2 mg/dL [, 187.2]
    r5-53v1 [UK plain VURF single]  CHOLESTEROL 5.1 mmol/L <5.2  →  read 197.4 mg/dL [, 197.6]

**4× not on the report | total-protein | read from "total-protein"**
    r5-4v0 [RO twocol]  total-protein = 35 g/dL
    r5-40v4 [RO glue]  total-protein = 32.2 g/dL
    r5-55v2 [DE twocol]  total-protein = 4.5 g/dL

**4× flag invented | words VFRU**
    r5-4v1 [US fhir:loinc-only VFRU wide]  ALT (SGPT) 4 U/L  →  read 4 U/L [7, 56] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  WBC 2.4 10*3/uL  →  read 2.4 Thousand/uL [4, 11] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  HEMATOCRIT 23.8 %  →  read 23.8 % [36, 50] L

**4× wrong | vitamin-b12 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 246.2 pg/mL [61.6, 276.8]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 241.1 pg/mL [41.1, 184.4] H
    r5-46v2 [DE plain VURF wide]  Vitamin B12                          110,0   pmol/l   (148,0 - 664,0)  →  read 143.33 pg/mL [194.4, 876] L

**4× range wrong | UK spaced | upper only**
    r5-9v1 [UK glue VFUR wide]  LDL cholesterol                      2.1mmol/L   <= 2.6  →  read 81.2 mg/dL [, 103.6]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Cholesterol 5.1 mmol/L  →  read 197.6 mg/dL [, 197.6]
    r5-22v1 [UK plain VURF tab]  Total cholesterol	4.7	mmol/L	<= 5.2  →  read 181.4 mg/dL [, 275]

**4× range wrong | DE paren | two-sided**
    r5-12v2 [DE leaders VFUR single]  KREATININ ......................... 38 - µmol/l (53 - 115)  →  read 0.43 mg/dL [0.6, 1.29] L
    r5-12v2 [DE leaders VFUR single]  GESAMTBILIRUBIN ................... 14 µmol/l (3 - 21)  →  read 0.82 mg/dL [3, 21]
    r5-49v2 [DE glue VURF single]  Kreatinin 268µmol/l (53 - 115) *  →  read 3.04 mg/dL [0.6, 1.29] H

**4× range wrong | DE bracket | two-sided**
    r5-13v2 [DE leaders VURF wide]  Kreatinin .........................   217   µmol/l   [53 - 115]   ↑  →  read 2.46 mg/dL [0.6, 1.29] H
    r5-13v2 [DE leaders VURF wide]  Harnsäure .........................   291   µmol/l   [149 - 416]  →  read 4.87 mg/dL [2.48, 6.93]
    r5-13v2 [DE leaders VURF wide]  Phosphat ..........................   1,55   mmol/l   [0,81 - 1,45]   ↑  →  read 4.82 mg/dL [2.6, 4.65] H

**3× wrong | testosterone-total | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 101.1 ng/dL [53.1, 184.6]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 1.15 ng/dL [0.73, 2.5]
    r5-46v2 [DE plain VURF wide]  Testosteron                          20,58   nmol/l   (9,20 - 31,80)  →  read 118.8 ng/dL [53.1, 183.6]

**3× wrong | hba1c | point fhir:loinc+text | unit mmol/mol**
    r5-7v1 [UK fhir:loinc+text VURF wide]  HbA1c (IFCC) 21 mmol/mol  →  read 2.1 % [2, 3.8]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  HbA1c 33 mmol/mol  →  read 3.3 % [2, 3.8]
    r5-55v1 [UK fhir:loinc+text VURF wide]  HbA1c (IFCC) 26 mmol/mol  →  read 2.6 % [2, 3.8]

**3× wrong | uric-acid | point fhir:loinc+text | unit µmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Uric acid 190 µmol/L  →  read 3.1 mg/dL [2.5, 7]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Urate 440 µmol/L  →  read 3.1 mg/dL [1.49, 4.16] H
    r5-55v1 [UK fhir:loinc+text VURF wide]  Uric acid 238 µmol/L  →  read 3.8 mg/dL [2.5, 7]

**3× wrong | folate-serum | comma plain | unit nmol/l**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3  →  read 14.75 ng/mL [3.4, 22.65]
    r5-46v2 [DE plain VURF wide]  Folsäure                             14,73   nmol/l   (6,80 - 45,30)  →  read 4.64 ng/mL [2.17, 14.46]
    r5-59v0 [DE plain VFUR single]  Folsäure 17,0 nmol/l [6,8 - 45,3]  →  read 4.1 ng/mL [1.68, 11.2]

**3× range wrong | UK dash | lower only**
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 49.4 mg/dL [1.03, ]
    r5-11v2 [UK plain VURF single]  HDL CHOLESTEROL 1.29 mmol/L > 1.03  →  read 49.9 mg/dL [38.8, ]
    r5-47v2 [UK wrap VFUR single]  HDL cholesterol ⏎         1.37 mmol/L >1.03  →  read 53 mg/dL [53.5, ] L

**3× wrong | triglycerides | point plain | unit mmol/L**
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69  →  read 64.5 mg/dL [, 152.3] H
    r5-23v1 [UK plain VFUR tab]  Triglycerides	1.45	mmol/L	<1.69  →  read 53.4 mg/dL [, 61.1]
    r5-38v0 [UK plain VFUR wide]  TRIGLYCERIDES                        1.47   mmol/L   <1.69  →  read 56.6 mg/dL [, 1.69]

**3× wrong | vitamin-b12 | point fhir:loinc+text | unit pmol/L**
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Vitamin B12 178 pmol/L  →  read 124.4 pg/mL [100, 444]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Vitamin B12 787 pmol/L  →  read 327.5 pg/mL [61.5, 276.5] H
    r5-55v1 [UK fhir:loinc+text VURF wide]  Vitamin B12 362 pmol/L  →  read 141.4 pg/mL [57.2, 256.4]

**3× wrong | testosterone-total | point fhir:loinc+text | unit nmol/L**
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Testosterone 29.5 nmol/L  →  read 171.4 ng/dL [56.4, 197.6]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Testosterone 21.5 nmol/L  →  read 124.1 ng/dL [53.1, 183.5]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Testosterone 19.3 nmol/L  →  read 11.6 ng/dL [5.7, 19.7]

**3× wrong | free-t4 | point csv:lowhigh | unit pmol/L**
    r5-20v2 [UK csv:lowhigh VFUR wide]  Free T4,22.0,pmol/L,10.3,23.2,2026-09-21  →  read 1.41 ng/dL [0.8, 1.8]
    r5-26v1 [US csv:lowhigh VFRU wide]  "T4,Free(Direct)",23.0,pmol/L,10.3,23.2,2026-07-02  →  read 1.6 ng/dL [1.03, 1.8]
    r5-48v2 [UK csv:lowhigh VFUR wide]  Free T4,7.5,pmol/L,10.3,23.2,2026-07-08  →  read 0.54 ng/dL [0.8, 1.8] L

**3× wrong | free-t4 | point glue | unit pmol/L**
    r5-28v2 [UK glue VFUR wide]  Free T4                              30.5   HIGH   pmol/L   10.3-23.2  →  read 2.1 ng/dL [0.7, 1.6] H
    r5-29v1 [UK glue VURF wide]  FREE T4                              18.5pmol/L   10.3 – 23.2  →  read 1.31 ng/dL [0.73, 1.64]
    r5-35v2 [UK glue VFUR wide]  Free T4                              18.8pmol/L   [10.3 - 23.2]  →  read 1.34 ng/dL [0.73, 1.64]

**3× flag invented | plusminus VURF**
    r5-45v0 [DE fhir:loinc-only VURF wide]  MCHC 46.7 g/dL  →  read 46.7 g/dL [32, 36] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  THROMBOZYTEN 557 K/uL  →  read 557 Thousand/uL [150, 400] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  VITAMIN D (25-OH) 19 ng/mL  →  read 19 ng/mL [30, 100] L

**2× wrong | serum-iron | point csv:lowhigh | unit µmol/L**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Iron,24.0,µmol/L,9,30.4,2026-06-06  →  read 146.4 mcg/dL [55.8, 187.6]
    r5-26v1 [US csv:lowhigh VFRU wide]  Iron,10.2,µmol/L,9,30.4,2026-07-02  →  read 5.7 mcg/dL [9, 30.4] L

**2× wrong | free-t3 | point csv:lowhigh | unit pmol/L**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Free T3,4.6,pmol/L,3.5,6.5,2026-06-06  →  read 0.29 ng/dL [2.2, 4.2] H
    r5-20v2 [UK csv:lowhigh VFUR wide]  Free T3,3.2,pmol/L,3.5,6.5,2026-09-21  →  read 0.21 pg/mL [0.23, 0.42] L

**2× wrong | serum-iron | comma twocol | unit µmol/l**
    r5-0v2 [DE twocol VURF tab]  Eisen	24,0	µmol/l	[9,0 - 30,4]  →  read 148.8 mcg/dL [55.8, 188.4]
    r5-24v2 [DE twocol VFUR tab]  EISEN	4,8	*	µmol/l	9,0 - 30,4  →  read 2.97 mcg/dL [5.57, 18.7] L

**2× wrong | free-t3 | comma twocol | unit pmol/l**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]  →  read 0.29 pg/mL [21.5, 39.5]
    r5-55v2 [DE twocol VURF single]  Freies T3 4,76 pmol/l 3,50 - 6,50  →  read 0.31 ng/dL [0.27, 0.51]

**2× wrong | triglycerides | point csv:comma | unit mmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Triglycerides,1.10,,mmol/L,< 1.69  →  read 37.1 mg/dL [, 65.5]
    r5-16v1 [UK csv:comma VFUR wide]  TRIGLYCERIDES,2.36,*,mmol/L,<1.69  →  read 132.6 mg/dL [, 151.5] H

**2× wrong | vitamin-b12 | point csv:comma | unit pmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Vitamin B12,303,,pmol/L,[148 - 664]  →  read 126.1 pg/mL [61.5, 276.7]
    r5-16v1 [UK csv:comma VFUR wide]  VITAMIN B12,552,,pmol/L,148 - 664  →  read 188.4 pg/mL [57.3, 255.6]

**2× wrong | folate-serum | point csv:comma | unit nmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Serum folate,21.3,,nmol/L,[6.8 - 45.3]  →  read 5.14 ng/mL [2.72, 18.12]
    r5-16v1 [UK csv:comma VFUR wide]  FOLATE,33.8,,nmol/L,6.8 - 45.3  →  read 8.2 ng/mL [2.6, 17.7]

**2× wrong | testosterone-total | point csv:comma | unit nmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Testosterone,35.1,H,nmol/L,[9.2 - 31.8]  →  read 101.3 ng/dL [36.8, 127.2] H
    r5-16v1 [UK csv:comma VFUR wide]  TESTOSTERONE,6.5,*,nmol/L,9.2 - 31.8  →  read 37.8 ng/dL [55.2, 190.8] L

**2× wrong | free-t3 | point twocol | unit pmol/L**
    r5-4v2 [UK twocol VURF wide]  Free T3                              6.1   pmol/L   (3.5 - 6.5)  →  read 0.39 pg/mL [0.22, 0.42]
    r5-32v2 [UK twocol VFUR tab]  Free T3	5.7	pmol/L	3.5 - 6.5  →  read 0.77 ng/dL [0.45, 0.84]

**2× wrong | vitamin-b12 | point fhir:text-only | unit pmol/L**
    r5-5v2 [UK fhir:text-only VURF wide]  VITAMIN B12 591 pmol/L  →  read 151.2 pg/mL [38.4, 172.4]
    r5-59v2 [UK fhir:text-only VURF wide]  Vitamin B12 481 pmol/L  →  read 197.4 pg/mL [59.2, 265.6]

**2× wrong | total-bilirubin | comma plain | unit µmol/l**
    r5-5v3 [DE plain VURF wide]  Gesamtbilirubin                      9   µmol/l   3 - 21  →  read 5.5 mg/dL [1.8, 12.5]
    r5-17v2 [DE plain VFUR wide]  Gesamtbilirubin                      17,1   µmol/l   [3,0 - 21,0]  →  read 1.06 mg/dL [0.18, 1.29] L

**2× wrong | free-t4 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  fT4                                  16,5   pmol/l   10,3 - 23,2  →  read 1.12 ng/dL [0.71, 1.61]
    r5-7v2 [DE plain VFUR wide]  fT4                                  20,1   pmol/l   10,3-23,2  →  read 1.61 ng/dL [0.82, 1.85]

**2× wrong | free-t3 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 0.48 pg/mL [2.3, 4.2] H
    r5-46v2 [DE plain VURF wide]  Freies T3                            7,99   pmol/l   (3,50 - 6,50)  →  read 7.99 pg/mL [3.5, 6.5] H

**2× wrong | vitamin-b12 | point unitspace | unit pmol/L**
    r5-6v2 [UK unitspace VURF single]  Vitamin B12 832 pmol / L 148 - 664 *  →  read 345.5 pg/mL [148, 664] H
    r5-56v2 [UK unitspace VFUR wide]  Vitamin B12                          359   pmol / L   148-664  →  read 149.4 pg/mL [61.5, 276.4]

**2× wrong | folate-serum | point unitspace | unit nmol/L**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3  →  read 10.25 ng/mL [6.8, 45.3]
    r5-56v2 [UK unitspace VFUR wide]  Folate                               11.3   nmol / L   6.8-45.3  →  read 2.77 ng/mL [1.7, 11.3]

**2× wrong | glucose-fasting | point fhir:loinc+text | unit mmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Fasting glucose 4.0 mmol/L  →  read 40 mg/dL [39, 55]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Fasting glucose 5.2 mmol/L  →  read 108 mg/dL [70.2, 99]

**2× unconverted | magnesium-serum | mmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Magnesium 0.74 mmol/L  →  read 0.74 mmol/L [0.7, 0.99]
    r5-28v2 [UK glue VFUR wide]  Magnesium                            0.86mmol/L   0.70-0.99  →  read 0.86 mmol/L [0.7, 0.99]

**2× wrong | hba1c | comma plain | unit mmol/mol**
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38  →  read 21 % [20, 38]
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38  →  read 6.2 % [4.7, 8.9]

**2× range wrong | DE tight | two-sided**
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115  →  read 0.62 mg/dL [0.6, 1.29]
    r5-7v2 [DE plain VFUR wide]  fT3                                  3,7   pmol/l   3,5-6,5  →  read 2.41 pg/mL [2.2, 4.2]

**2× wrong | hba1c | point glue | unit mmol/mol**
    r5-9v1 [UK glue VFUR wide]  HbA1c (IFCC)                         27mmol/mol   20 - 38  →  read 6.2 % [4.7, 8.9]
    r5-28v2 [UK glue VFUR wide]  HbA1c                                23mmol/mol   20-38  →  read 2.3 % [2, 3.8]

**2× range wrong | UK spaced | lower only**
    r5-9v1 [UK glue VFUR wide]  HDL cholesterol                      1.29mmol/L   > 1.03  →  read 50 mg/dL [40.4, ]
    r5-16v1 [UK csv:comma VFUR wide]  HDL CHOLESTEROL,1.71,,mmol/L,>= 1.03  →  read 66.4 mg/dL [52.7, ]

**2× wrong | hba1c | comma leaders | unit mmol/mol**
    r5-12v2 [DE leaders VFUR single]  HBA1C ............................. 34 mmol/mol (20 - 38)  →  read 3.4 % [2, 3.8]
    r5-13v2 [DE leaders VURF wide]  HbA1c .............................   16   mmol/mol   [20 - 38]   ↓  →  read 1.6 % [2, 3.8] L

**2× range wrong | DE paren | upper only**
    r5-12v2 [DE leaders VFUR single]  CHOLESTERIN GESAMT ................ 4,4 mmol/l bis 5,2  →  read 170.4 mg/dL [, 93.6]
    r5-12v2 [DE leaders VFUR single]  LDL-CHOLESTERIN ................... 1,2 mmol/l bis 2,6  →  read 46.4 mg/dL [, 144]

**2× wrong | free-t4 | comma leaders | unit pmol/l**
    r5-12v2 [DE leaders VFUR single]  FT4 ............................... 15,8 pmol/l (10,3 - 23,2)  →  read 2.54 ng/dL [10.3, 23.2]
    r5-13v2 [DE leaders VURF wide]  Freies T4 .........................   18,4   pmol/l   [10,3 - 23,2]  →  read 1.31 ng/dL [0.72, 1.62]

**2× wrong | serum-iron | point csv:comma | unit µmol/L**
    r5-16v1 [UK csv:comma VFUR wide]  IRON,7.3,*,µmol/L,9.0 - 30.4  →  read 4.35 mcg/dL [5.6, 18.3] L
    r5-54v2 [UK csv:comma VFUR wide]  Iron,10.0,,µmol/L,[9.0 - 30.4]  →  read 5.6 mcg/dL [5, 17]

**2× wrong | magnesium-serum | point fhir:loinc+text | unit mmol/L**
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Magnesium 1.40 mmol/L  →  read 3.5 mg/dL [1.8, 2.46] H
    r5-55v1 [UK fhir:loinc+text VURF wide]  Magnesium 0.74 mmol/L  →  read 18.4 mg/dL [17.7, 24.8]

**2× wrong | folate-serum | point fhir:loinc+text | unit nmol/L**
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Folate 29.0 nmol/L  →  read 18.4 ng/mL [4.6, 31.4]
    r5-55v1 [UK fhir:loinc+text VURF wide]  Serum folate 10.2 nmol/L  →  read 2.6 ng/mL [1.7, 11.3]

**2× wrong | ldl-cholesterol | point plain | unit mmol/L**
    r5-22v1 [UK plain VURF tab]  LDL cholesterol	2.0	mmol/L	<2.6  →  read 103.7 mg/dL [, 137]
    r5-23v1 [UK plain VFUR tab]  LDL cholesterol	2.3	mmol/L	<2.6  →  read 87.4 mg/dL [, 97.2]

**2× miss | mchc | "CHEM" | fhir:text-only**
    r5-23v4 [RO fhir:text-only VFUR wide]  CHEM 35.7 g/dL
    r5-24v4 [RO fhir:text-only VURF wide]  CHEM 34.6 g/dL

**2× wrong | folate-serum | comma twocol | unit nmol/l**
    r5-24v2 [DE twocol VFUR tab]  FOLSÄURE	39,9	nmol/l	6,8 - 45,3  →  read 13.2 ng/mL [2.26, 15]
    r5-55v2 [DE twocol VURF single]  Folsäure 10,20 nmol/l 6,80 - 45,30  →  read 2.64 ng/mL [1.7, 11.3]

**2× wrong | testosterone-total | comma twocol | unit nmol/l**
    r5-24v2 [DE twocol VFUR tab]  TESTOSTERON	10,0	nmol/l	9,2 - 31,8  →  read 57.7 ng/dL [53.1, 183.5]
    r5-55v2 [DE twocol VURF single]  Testosteron 19,29 nmol/l 9,20 - 31,80  →  read 1.11 ng/dL [0.57, 1.94]

…and 89 smaller groups.
