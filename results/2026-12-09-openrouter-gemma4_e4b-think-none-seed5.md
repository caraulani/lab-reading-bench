# Lab-report reader stress test

300 generated reports, 4950 rows with a known answer, seed 5. Read in 2080.6 s (6935.5 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 4172 | 84.3% | 83.24–85.27% |
| unit | 3 | 0.061% | 0.02–0.18% |
| unconverted | 238 | 4.8% | 4.25–5.44% |
| wrong | 474 | 9.6% | 8.79–10.43% |
| miss | 63 | 1.3% | 1.00–1.62% |

- **Critical values:** 58 of 60 caught (96.7%, interval 88.64–99.08%); 1 lost because the row was not read, 1 because it was misread. False critical alarms: 47.
- **Rows that are not on the report:** 46 (of 4933 rows read).
- **Lab's flag:** ok 3991, invented 409, missed 10, wrong 3.
- **Reference range:** ok 4099, missed 222, wrong 92.
- **Collection date:** ok 270, wrong 8, missed 1.
- **Wrong values printed in a unit that needs converting:** 465 of 474 (98.1%).
- **Format invariance** (5 printings of each set of results): of 990 markers, read right in every printing 397 (40.1%), right in some printings but not others 593 (59.9%), never right 0. Critical results caught in every printing: 11 of 12; caught in some printings only: 1.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 990 | 42.4% | 0.0% | 18.0% | 38.9% | 0.7% |
| DE | 990 | 86.1% | 0.1% | 5.7% | 8.0% | 0.2% |
| RO | 990 | 96.0% | 0.1% | 0.0% | 0.2% | 3.7% |
| ES | 990 | 98.4% | 0.1% | 0.0% | 0.1% | 1.4% |
| US | 990 | 98.6% | 0.0% | 0.4% | 0.7% | 0.3% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| fhir | 455 | 80.7% | 0.0% | 2.4% | 16.5% | 0.4% |
| csv | 434 | 81.3% | 0.0% | 4.1% | 14.3% | 0.2% |
| lines | 4061 | 85.0% | 0.074% | 5.1% | 8.3% | 1.5% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| csv:comma | 74 | 60.8% | 0.0% | 18.9% | 20.3% | 0.0% |
| csv:lowhigh | 108 | 61.1% | 0.0% | 3.7% | 35.2% | 0.0% |
| fhir:loinc+text | 213 | 68.1% | 0.0% | 5.2% | 26.8% | 0.0% |
| leaders | 223 | 80.3% | 0.0% | 17.5% | 1.8% | 0.4% |
| glue | 348 | 82.5% | 0.3% | 2.9% | 12.9% | 1.4% |
| plain | 2382 | 83.1% | 0.084% | 5.7% | 9.5% | 1.6% |
| fhir:text-only | 154 | 87.0% | 0.0% | 0.0% | 11.7% | 1.3% |
| twocol | 441 | 88.4% | 0.0% | 4.3% | 5.9% | 1.4% |
| wrap | 253 | 91.7% | 0.0% | 2.4% | 5.1% | 0.8% |
| unitspace | 296 | 92.9% | 0.0% | 0.0% | 5.4% | 1.7% |
| colon | 118 | 93.2% | 0.0% | 0.0% | 5.1% | 1.7% |
| csv:semicolon | 252 | 96.0% | 0.0% | 0.0% | 3.6% | 0.4% |
| fhir:loinc-only | 88 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1246 | 42.6% | 0.0% | 19.1% | 37.7% | 0.6% |
| conventional | 3704 | 98.3% | 0.081% | 0.0% | 0.1% | 1.5% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2609 | 76.5% | 0.038% | 7.0% | 15.1% | 1.4% |
| comma | 2341 | 93.0% | 0.085% | 2.4% | 3.4% | 1.2% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 434 | 82.3% | 0.0% | 7.1% | 9.7% | 0.9% |
| wide | 3312 | 84.2% | 0.030% | 3.8% | 11.1% | 1.0% |
| single | 1204 | 85.3% | 0.2% | 6.8% | 5.5% | 2.2% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 1701 | 82.0% | 0.059% | 6.0% | 10.9% | 1.1% |
| VFUR | 2654 | 82.8% | 0.075% | 5.0% | 10.6% | 1.5% |
| VFRU | 481 | 97.3% | 0.0% | 0.8% | 1.5% | 0.4% |
| FVUR | 114 | 98.2% | 0.0% | 0.0% | 0.0% | 1.8% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| mchc | 125 | 59.2% | 0.0% | 3.2% | 21.6% | 16.0% |
| hemoglobin | 140 | 71.4% | 0.0% | 4.3% | 22.9% | 1.4% |
| free-t3 | 145 | 72.4% | 0.0% | 4.1% | 20.0% | 3.4% |
| glucose-fasting | 95 | 72.6% | 0.0% | 24.2% | 3.2% | 0.0% |
| hba1c | 105 | 73.3% | 0.0% | 2.9% | 22.9% | 1.0% |
| creatinine-serum | 90 | 73.3% | 0.0% | 17.8% | 8.9% | 0.0% |
| hematocrit | 120 | 73.3% | 0.0% | 0.0% | 25.8% | 0.8% |
| free-t4 | 125 | 74.4% | 0.0% | 7.2% | 17.6% | 0.8% |
| serum-iron | 90 | 74.4% | 0.0% | 5.6% | 17.8% | 2.2% |
| uric-acid | 90 | 74.4% | 0.0% | 13.3% | 12.2% | 0.0% |
| calcium-total | 90 | 74.4% | 0.0% | 16.7% | 8.9% | 0.0% |
| phosphorus-serum | 90 | 74.4% | 0.0% | 17.8% | 7.8% | 0.0% |
| albumin-serum | 90 | 74.4% | 0.0% | 13.3% | 12.2% | 0.0% |
| total-protein | 90 | 74.4% | 0.0% | 13.3% | 12.2% | 0.0% |
| testosterone-total | 170 | 74.7% | 0.0% | 4.1% | 20.6% | 0.6% |
| magnesium-serum | 95 | 74.7% | 0.0% | 16.8% | 8.4% | 0.0% |
| folate-serum | 160 | 75.0% | 0.0% | 4.4% | 20.0% | 0.6% |
| ldl-cholesterol | 120 | 75.0% | 0.0% | 11.7% | 12.5% | 0.8% |
| total-cholesterol | 105 | 75.2% | 0.0% | 12.4% | 12.4% | 0.0% |
| total-bilirubin | 150 | 75.3% | 0.0% | 5.3% | 18.7% | 0.7% |
| hdl-cholesterol | 130 | 75.4% | 0.0% | 11.5% | 13.1% | 0.0% |
| vitamin-b12 | 155 | 75.5% | 0.0% | 4.5% | 19.4% | 0.6% |
| triglycerides | 95 | 75.8% | 0.0% | 8.4% | 15.8% | 0.0% |
| vitamin-d-25-oh | 155 | 76.1% | 0.0% | 2.6% | 20.6% | 0.6% |
| rbc | 120 | 91.7% | 2.5% | 0.0% | 2.5% | 3.3% |
| egfr | 85 | 91.8% | 0.0% | 0.0% | 0.0% | 8.2% |
| mch | 125 | 96.8% | 0.0% | 0.0% | 0.8% | 2.4% |
| mcv | 135 | 97.8% | 0.0% | 0.0% | 0.7% | 1.5% |
| ast | 135 | 97.8% | 0.0% | 0.0% | 0.0% | 2.2% |
| sodium-serum | 105 | 98.1% | 0.0% | 0.0% | 1.9% | 0.0% |
| platelet-count | 105 | 98.1% | 0.0% | 0.0% | 0.0% | 1.9% |
| chloride-serum | 90 | 98.9% | 0.0% | 0.0% | 1.1% | 0.0% |
| hs-crp | 105 | 99.0% | 0.0% | 0.0% | 1.0% | 0.0% |
| wbc | 130 | 99.2% | 0.0% | 0.0% | 0.0% | 0.8% |
| ggt | 150 | 99.3% | 0.0% | 0.0% | 0.0% | 0.7% |
| alp | 160 | 99.4% | 0.0% | 0.0% | 0.0% | 0.6% |
| alt | 175 | 99.4% | 0.0% | 0.0% | 0.0% | 0.6% |
| ferritin | 95 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| transferrin-saturation | 100 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| tsh | 140 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| potassium-serum | 95 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| blood-urea-nitrogen | 80 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## What went wrong, most common first

**143× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v2 [DE plain VFUR wide]  Kalium                               2,80   mmol/l   3,50 – 5,10  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v2 [DE plain VFUR wide]  Vitamin D (25-OH)                    24,0   ng/ml   30,0 – 100,0  →  read 24 ng/mL [30, 100] L

**116× flag invented | none VURF**
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]  →  read 23 U/L [44, 147] L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]  →  read 0.22 mIU/L [0.4, 4] L
    r5-2v4 [RO glue VURF single]  GGT 6.00U/L [8.00 - 61.00]  →  read 6 U/L [8, 61] L

**36× range missed | RO dash | two-sided**
    r5-0v4 [RO plain VURF single]  BILIRUBINĂ TOTALĂ 0,4 mg/dl 0,2 – 1,2  →  read 0.4 mg/dL
    r5-0v4 [RO plain VURF single]  TGP (ALT) 47 U/L 7 – 56  →  read 47 U/L
    r5-0v4 [RO plain VURF single]  FOSFATAZA ALCALINA 23 U/L 44 – 147  →  read 23 U/L

**36× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [, 70] L
    r5-16v0 [US colon VFRU wide]  HEMOGLOBIN A1C:                      7.3   4.0-5.6 %  →  read 7.3 % [4, 5.6] H
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [, 60] L

**24× false critical | glucose-fasting**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 4.2 mg/dL [3.9, 5.5]
    r5-7v1 [UK fhir:loinc+text VURF wide]  Fasting glucose 4.0 mmol/L  →  read 4 mg/dL [3.9, 5.5]
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 4 mmol/L [3.9, 5.5]

**22× range missed | ES paren | two-sided**
    r5-42v3 [ES leaders VFUR tab]  HbA1c .............................	4,700	%	(4,000 - 5,600)  →  read 4.7 %
    r5-42v3 [ES leaders VFUR tab]  Creatinina ........................	0,7500	mg/dL	(0,6000 - 1,3000)  →  read 0.75 mg/dL
    r5-42v3 [ES leaders VFUR tab]  Sodio .............................	137,00	mmol/L	(135,00 - 145,00)  →  read 137 mmol/L

**21× range missed | RO paren | two-sided**
    r5-11v4 [RO csv:semicolon VURF wide]  Bilirubină totală;0,400;mg/dL;(0,200 - 1,200)  →  read 0.4 mg/dL
    r5-53v4 [RO unitspace VFUR tab]  Glicemie	98,00	mg / dl	(70,00 - 99,00)  →  read 98 mg/dL
    r5-53v4 [RO unitspace VFUR tab]  HbA1c	5,500	%	(4,000 - 5,600)  →  read 5.5 %

**20× flag invented | HL VURF**
    r5-11v3 [DE fhir:loinc-only VURF wide]  GPT (ALT) 662 U/L  →  read 662 U/L [7, 56] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  GESAMTCHOLESTERIN 268 mg/dL  →  read 268 mg/dL [, 200] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  25-OH-VITAMIN D 22 ng/mL  →  read 22 ng/mL [30, 100] L

**20× range missed | DE paren | two-sided**
    r5-14v3 [DE plain VURF single]  GLUKOSE 67 mg/dl (70 - 99)  →  read 67 mg/dL
    r5-14v3 [DE plain VURF single]  HBA1C 4,7 % (4,0 - 5,6)  →  read 4.7 %
    r5-14v3 [DE plain VURF single]  HARNSTOFF-N 34 mg/dl (7 - 25)  →  read 34 mg/dL

**17× flag invented | star VURF**
    r5-5v2 [UK fhir:text-only VURF wide]  GGT 7 U/L  →  read 7 U/L [8, 61] L
    r5-5v2 [UK fhir:text-only VURF wide]  WHITE CELL COUNT 19.0 10*3/uL  →  read 19 Thousand/uL [4, 11] H
    r5-5v2 [UK fhir:text-only VURF wide]  MCV 145.6 fL  →  read 145.6 fL [80, 100] H

**17× unconverted | glucose-fasting | mmol/L**
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5  →  read 4.5 mmol/L [3.9, 5.5]
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5  →  read 3.7 mmol/L [, 3.9] L
    r5-12v1 [UK plain VURF wide]  Fasting glucose                      5.2   mmol/L   (3.9 - 5.5)  →  read 5.2 mmol/L [3.9, 5.5]

**17× range missed | DE bracket | two-sided**
    r5-32v3 [DE plain VURF wide]  Gesamtbilirubin                      1,1   mg/dl   [0,2 - 1,2]  →  read 1.1 mg/dL
    r5-32v3 [DE plain VURF wide]  ALT (GPT)                            44   U/l   [7 - 56]  →  read 44 U/L
    r5-32v3 [DE plain VURF wide]  AST (GOT)                            35   U/l   [10 - 40]  →  read 35 U/L

**16× range missed | US tight | two-sided**
    r5-6v1 [US glue VFRU wide]  WHITE BLOOD CELL COUNT               10.1   4.0-11.0 K/uL  →  read 10.1 Thousand/uL
    r5-6v1 [US glue VFRU wide]  RBC                                  5.69   4.20-5.90 Million/uL  →  read 5.69 Million/uL
    r5-17v0 [US plain VFUR wide]  BILIRUBIN, TOTAL                     1.0   mg/dL   0.2-1.2  →  read 1 mg/dL

**16× false critical | creatinine-serum**
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 38 µmol/L [53, 115]
    r5-12v2 [DE leaders VFUR single]  KREATININ ......................... 38 - µmol/l (53 - 115)  →  read 38 µmol/L [53, 115]
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115  →  read 217 µmol/L [53, 115] H

**15× range missed | RO tight | two-sided**
    r5-17v4 [RO wrap VFUR wide]  Bilirubina totala ⏎         1.0   mg/dl   0.2-1.2  →  read 1 mg/dL
    r5-17v4 [RO wrap VFUR wide]  TGP (ALT)                            25   U/L   7-56  →  read 25 U/L
    r5-17v4 [RO wrap VFUR wide]  AST (TGO)                            8   L   U/l   10-40  →  read 8 U/L L

**14× flag invented | star VFUR**
    r5-0v1 [UK csv:lowhigh VFUR wide]  Alkaline phosphatase,23,U/L,44,147,2026-06-06  →  read 23 U/L [44, 147] L
    r5-0v1 [UK csv:lowhigh VFUR wide]  TSH,0.220,mIU/L,0.4,4,2026-06-06  →  read 0.22 mIU/L [0.4, 4] L
    r5-24v3 [ES fhir:text-only VFUR wide]  Leucocitos 37.7 10*3/uL  →  read 37.7 Thousand/uL [4, 11] H

**14× wrong | vitamin-d-25-oh | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 60 ng/mL [75, 250] L
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250  →  read 95 ng/mL [75, 250]
    r5-11v2 [UK plain VURF single]  25-OH VITAMIN D 55 nmol/L 75 – 250  →  read 55 ng/mL [75, 250] L

**14× wrong | folate-serum | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 34.7 ng/mL [6.8, 45.3]
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3  →  read 8.2 ng/mL [6.8, 45.3]
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 47.4 ng/mL [6.8, 45.3] H

**14× wrong | testosterone-total | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 31.2 ng/dL [9.2, 31.8] H
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8  →  read 22.1 ng/dL [9.2, 31.8]
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8  →  read 15 ng/dL [9.2, 31.8]

**14× flag invented | HL VFUR**
    r5-15v0 [US csv:lowhigh VFUR wide]  GGT,94,U/L,8,61,2026-08-21  →  read 94 U/L [8, 61] H
    r5-15v0 [US csv:lowhigh VFUR wide]  "Folate (Folic Acid), Serum",2.3,ng/mL,3,20,2026-08-21  →  read 2.3 ng/mL [3, 20] L
    r5-16v4 [RO plain VFUR single]  HDL colesterol 66,00 mg/dl > 40,00  →  read 66 mg/dL [40, ] H

**13× wrong | hemoglobin | point plain | unit g/L**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175  →  read 127 g/dL [120, 175]
    r5-2v2 [UK plain VFUR single]  Haemoglobin 152 g/L 120-175  →  read 152 g/dL [120, 175]
    r5-10v1 [UK plain VFUR wide]  Haemoglobin                          140   g/L   120 – 175  →  read 140 g/dL [120, 175]

**13× wrong | hematocrit | point plain | unit L/L**
    r5-2v2 [UK plain VFUR single]  Haematocrit 0.42 L/L 0.36-0.50  →  read 0.42 % [0.36, 0.5] L
    r5-12v1 [UK plain VURF wide]  Haematocrit                          0.47   L/L   (0.36 - 0.50)  →  read 0.47 % [0.36, 0.5]
    r5-17v1 [UK plain VURF wide]  HAEMATOCRIT                          0.32   L/L   (0.36 - 0.50)   *  →  read 0.32 % [0.36, 0.5] L

**13× unconverted | hdl-cholesterol | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  HDL CHOLESTEROL                      1.190   mmol/L   >1.030  →  read 1.19 mmol/L [1.03, ]
    r5-12v1 [UK plain VURF wide]  HDL cholesterol                      1.29   mmol/L   >= 1.03  →  read 1.29 mmol/L [1.03, ]
    r5-16v1 [UK csv:comma VFUR wide]  HDL CHOLESTEROL,1.71,,mmol/L,>= 1.03  →  read 1.71 mmol/L [1.03, ]

**13× unconverted | magnesium-serum | mmol/L**
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 0.86 mmol/L [0.7, 0.99]
    r5-13v1 [UK plain VFUR wide]  Magnesium                            0.78   mmol/L   0.70 – 0.99  →  read 0.78 mmol/L [0.7, 0.99]
    r5-14v2 [UK plain VURF wide]  MAGNESIUM                            0.86   mmol/L   0.70-0.99  →  read 0.86 mmol/L [0.7, 0.99]

**13× wrong | free-t3 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)  →  read 5.7 pg/mL [3.5, 6.5]
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 2.5 pg/mL [3.5, 6.5] L
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H  →  read 9.4 pg/mL [3.5, 6.5] H

**12× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-10v4 [RO plain VFUR wide]  CHEM                                 29.100   ↓   g/dL   32.000 – 36.000

**12× range missed | ES bracket | two-sided**
    r5-6v4 [ES plain VFUR wide]  LEUCOCITOS                           10,1   x10^3/µL   [4,0 - 11,0]  →  read 10.1 Thousand/uL
    r5-6v4 [ES plain VFUR wide]  ERITROCITOS                          5,69   x10^6/µL   [4,20 - 5,90]  →  read 5.69 Million/uL
    r5-6v4 [ES plain VFUR wide]  HEMOGLOBINA                          24,8   g/dL   [12,0 - 17,5]  →  read 24.8 g/dL H

**12× unconverted | ldl-cholesterol | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  LDL CHOLESTEROL                      3.93   HIGH   mmol/L   <2.60  →  read 3.93 mmol/L [, 2.6] H
    r5-12v1 [UK plain VURF wide]  LDL cholesterol                      1.2   mmol/L   < 2.6  →  read 1.2 mmol/L [, 2.6]
    r5-16v1 [UK csv:comma VFUR wide]  LDL CHOLESTEROL,2.1,,mmol/L,< 2.6  →  read 2.1 mmol/L [, 2.6]

**12× unconverted | creatinine-serum | µmol/L**
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 38 µmol/L [53, 115]
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115  →  read 217 µmol/L [53, 115] H
    r5-16v1 [UK csv:comma VFUR wide]  CREATININE,88,,µmol/L,53 - 115  →  read 88 µmol/L [53, 115]

**12× unconverted | phosphorus-serum | mmol/L**
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)  →  read 1.71 mmol/L [0.81, 1.45] H
    r5-13v1 [UK plain VFUR wide]  Phosphate                            1.55   mmol/L   0.81 – 1.45  →  read 1.55 mmol/L [0.81, 1.45] H
    r5-14v2 [UK plain VURF wide]  PHOSPHATE                            1.32   mmol/L   0.81-1.45  →  read 1.32 mmol/L [0.81, 1.45]

**11× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 30 % [20, 38]
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 37 % [20, 38]
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 34 % [20, 38]

**11× wrong | vitamin-b12 | point plain | unit pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 556 pg/mL [148, 664]
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664  →  read 501 pg/mL [148, 664]
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 94 pg/mL [148, 664] L

**11× wrong | mchc | point plain | unit g/L**
    r5-2v2 [UK plain VFUR single]  MCHC 326 g/L 320-360  →  read 326 g/dL [320, 360]
    r5-10v1 [UK plain VFUR wide]  MCHC                                 291   L   g/L   320 – 360  →  read 291 g/dL [320, 360] L
    r5-12v1 [UK plain VURF wide]  MCHC                                 327   g/L   (320 - 360)  →  read 327 g/dL [320, 360]

**11× unconverted | total-cholesterol | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  TOTAL CHOLESTEROL                    3.49   mmol/L   <= 5.20  →  read 3.49 mmol/L [, 5.2]
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2  →  read 4.4 mmol/L [, 5.2]
    r5-22v1 [UK plain VURF tab]  Total cholesterol	4.7	mmol/L	<= 5.2  →  read 4.7 mmol/L [, 5.2]

**11× unconverted | calcium-total | mmol/L**
    r5-9v1 [UK glue VFUR wide]  Calcium                              2.37mmol/L   2.15 - 2.57  →  read 2.37 mmol/L [2.15, 2.57]
    r5-13v1 [UK plain VFUR wide]  Calcium                              3.77   mmol/L   2.15 – 2.57  →  read 3.77 mmol/L [2.15, 2.57] H
    r5-16v1 [UK csv:comma VFUR wide]  CALCIUM,2.42,,mmol/L,2.15 - 2.57  →  read 2.42 mmol/L [2.15, 2.57]

**10× wrong | total-bilirubin | point plain | unit µmol/L**
    r5-2v2 [UK plain VFUR single]  Total bilirubin 10 µmol/L 3-21  →  read 10 mg/dL [3, 21]
    r5-11v2 [UK plain VURF single]  TOTAL BILIRUBIN 7 µmol/L 3 – 21  →  read 7 mg/dL [3, 21]
    r5-14v2 [UK plain VURF wide]  TOTAL BILIRUBIN                      7   µmol/L   3-21  →  read 7 mg/dL [3, 21]

**10× unconverted | total-protein | g/L**
    r5-12v1 [UK plain VURF wide]  Total protein                        79   g/L   (60 - 83)  →  read 79 g/L [60, 83]
    r5-16v1 [UK csv:comma VFUR wide]  TOTAL PROTEIN,78,,g/L,60 - 83  →  read 78 g/L [60, 83]
    r5-22v1 [UK plain VURF tab]  Total protein	71	g/L	60 - 83  →  read 71 g/L [60, 83]

**10× range wrong | US spaced | two-sided**
    r5-13v0 [US plain VFUR wide]  GLUCOSE                              30   mg/dL   70 - 99  →  read 30 mg/dL [, 99] L
    r5-18v1 [US plain VFRU single]  ALT (SGPT) 5 Low 7 - 56 U/L  →  read 5 U/L [, 56] L
    r5-34v0 [US glue VFUR single]  GLUCOSE 66 L mg/dL 70 - 99  →  read 66 mg/dL [, 70] L

**10× flag invented | arrows VFUR**
    r5-23v4 [RO fhir:text-only VFUR wide]  Creatinina 4.49 mg/dL  →  read 4.49 mg/dL [0.6, 1.3] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Sodiu 197 mmol/L  →  read 197 mmol/L [135, 145] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Potasiu seric 3.4 mmol/L  →  read 3.4 mmol/L [3.5, 5.1] L

**9× not on the report | hematocrit | read from "hematocrit"**
    r5-1v3 [ES unitspace]  hematocrit = 84.6 %
    r5-1v4 [RO plain]  hematocrit = 84.6 %
    r5-10v3 [ES twocol]  hematocrit = 29.1 %

**9× not on the report | mch | read from "mch"**
    r5-2v0 [ES plain]  mch = 32.6 g/dL
    r5-2v4 [RO glue]  mch = 32.6 pg
    r5-5v4 [ES twocol]  mch = 18.3 g/dL

**9× unconverted | uric-acid | µmol/L**
    r5-13v1 [UK plain VFUR wide]  Urate                                291   µmol/L   149 – 416  →  read 291 µmol/L [149, 416]
    r5-16v1 [UK csv:comma VFUR wide]  URIC ACID,291,,µmol/L,149 - 416  →  read 291 µmol/L [149, 416]
    r5-22v1 [UK plain VURF tab]  Uric acid	333	µmol/L	149 - 416  →  read 333 µmol/L [149, 416]

**9× unconverted | albumin-serum | g/L**
    r5-13v1 [UK plain VFUR wide]  Albumin                              36   g/L   35 – 50  →  read 36 g/L [35, 50]
    r5-16v1 [UK csv:comma VFUR wide]  ALBUMIN,36,,g/L,35 - 50  →  read 36 g/L [35, 50]
    r5-23v1 [UK plain VFUR tab]  Albumin	48	g/L	35-50  →  read 48 g/L [35, 50]

**8× range wrong | RO dash | two-sided**
    r5-6v0 [RO glue VFUR wide]  Număr de leucocite                   10,1   10^3/µL   4,0 – 11,0  →  read 10.1 Thousand/uL [, 11]
    r5-10v4 [RO plain VFUR wide]  GLICEMIE                             67.00   ↓   mg/dL   70.00 – 99.00  →  read 67 mg/dL [, 70] L
    r5-10v4 [RO plain VFUR wide]  ACID URIC                            1.400   ↓   mg/dL   2.500 – 7.000  →  read 1.4 mg/dL [, 2.5] L

**8× flag invented | star FVUR**
    r5-7v3 [ES fhir:loinc+text FVUR wide]  SODIO 130 mmol/L  →  read 130 mmol/L [, 145] L
    r5-7v3 [ES fhir:loinc+text FVUR wide]  PROTEÍNAS TOTALES 12.6 g/dL  →  read 12.6 g/dL [6, 8.3] H
    r5-7v3 [ES fhir:loinc+text FVUR wide]  HCM 35.9 pg  →  read 35.9 pg [27, 33] H

**8× range wrong | US tight | two-sided**
    r5-10v0 [US plain VFRU tab]  GLUCOSE	67 Low	70-99 mg/dL  →  read 67 mg/dL [, 70] L
    r5-14v1 [US plain VFUR single]  GLUCOSE 67 L mg/dL 70-99  →  read 67 mg/dL [, 99] L
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [, 70] L

**8× flag invented | words VFUR**
    r5-25v1 [US csv:lowhigh VFUR wide]  WHITE BLOOD CELL COUNT,3.4,K/uL,4,11,2026-10-19  →  read 3.4 Thousand/uL [4, 11] L
    r5-25v1 [US csv:lowhigh VFUR wide]  MCH,39.3,pg,27,33,2026-10-19  →  read 39.3 pg [27, 33] H
    r5-25v1 [US csv:lowhigh VFUR wide]  "T4,Free(Direct)",1.99,ng/dL,0.8,1.8,2026-10-19  →  read 1.99 ng/dL [0.8, 1.8] H

**7× wrong | serum-iron | point plain | unit µmol/L**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4  →  read 19 mcg/dL [9, 30.4]
    r5-18v2 [UK plain VURF wide]  Iron                                 14.1   µmol/L   9.0 – 30.4  →  read 14.1 mcg/dL [9, 30.4]
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4  →  read 16.5 mcg/dL [9, 30.4]

**7× range wrong | RO bracket | two-sided**
    r5-4v0 [RO twocol VURF wide]  Bilirubină totală                    1,0   mg/dL   [0,2 - 1,2]  →  read 1 mg/dL [, 1.2]
    r5-14v0 [RO leaders VURF wide]  Glucoză serică ....................   67   mg/dL   [70 - 99]   ↓  →  read 67 mg/dL [, 70] L
    r5-25v4 [RO colon VFUR wide]  NUMĂR DE LEUCOCITE:                  3.4   ↓   *10^3/uL   [4.0 - 11.0]  →  read 3.4 Thousand/uL [, 11] L

**7× unconverted | triglycerides | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690  →  read 1.332 mmol/L [, 1.69]
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69  →  read 2.29 mmol/L [, 1.69] H
    r5-16v1 [UK csv:comma VFUR wide]  TRIGLYCERIDES,2.36,*,mmol/L,<1.69  →  read 2.36 mmol/L [, 1.69] H

**7× unconverted | total-bilirubin | µmol/L**
    r5-12v1 [UK plain VURF wide]  Bilirubin                            14   µmol/L   (3 - 21)  →  read 14 µmol/L [3, 21]
    r5-22v1 [UK plain VURF tab]  Bilirubin	7	µmol/L	3 - 21  →  read 7 µmol/L [3, 21]
    r5-23v1 [UK plain VFUR tab]  Total bilirubin	12	µmol/L	3-21  →  read 12 µmol/L [3, 21]

**7× wrong | free-t4 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)  →  read 15.8 ng/dL [10.3, 23.2]
    r5-18v2 [UK plain VURF wide]  Free T4                              13.6   pmol/L   10.3 – 23.2  →  read 13.6 ng/dL [10.3, 23.2]
    r5-23v1 [UK plain VFUR tab]  Free T4	19.4	pmol/L	10.3-23.2  →  read 19.4 ng/dL [10.3, 23.2]

**7× flag invented | plusminus VURF**
    r5-39v2 [DE wrap VURF single]  HDL-Cholesterin ⏎         48 mg/dl > 40  →  read 48 mg/dL [40, ] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  MCHC 46.7 g/dL  →  read 46.7 g/dL [32, 36] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  THROMBOZYTEN 557 K/uL  →  read 557 Thousand/uL [150, 400] H

**7× range missed | UK bracket | two-sided**
    r5-46v1 [UK plain VURF single]  WBC 10.5 10*9/L [4.0 - 11.0]  →  read 10.5 Thousand/uL
    r5-46v1 [UK plain VURF single]  Red cell count 5.76 ×10¹²/L [4.20 - 5.90]  →  read 5.76 Million/uL
    r5-46v1 [UK plain VURF single]  MCV 111.5 fL [80.0 - 100.0]  →  read 111.5 fL H

**6× flag invented | arrows VURF**
    r5-0v3 [ES fhir:loinc+text VURF wide]  Fosfatasa alcalina 23 U/L  →  read 23 U/L [44, 147] L
    r5-0v3 [ES fhir:loinc+text VURF wide]  TSH 0.22 m[IU]/L  →  read 0.22 mIU/L [0.4, 4] L
    r5-21v4 [RO fhir:loinc+text VURF wide]  NUMĂR DE ERITROCITE 6.31 M/uL  →  read 6.31 Million/uL [4.2, 5.9] H

**6× range missed | RO bracket | two-sided**
    r5-3v4 [RO plain VFUR wide]  BILIRUBINA TOTALA                    0,4   mg/dL   [0,2 - 1,2]  →  read 0.4 mg/dL
    r5-3v4 [RO plain VFUR wide]  ALT (TGP)                            43   U/l   [7 - 56]  →  read 43 U/L
    r5-3v4 [RO plain VFUR wide]  AST (TGO)                            26   U/L   [10 - 40]  →  read 26 U/L

**6× range wrong | ES paren | two-sided**
    r5-4v4 [ES unitspace VURF wide]  BILIRRUBINA TOTAL                    1,00   mg / dL   (0,20 - 1,20)  →  read 1 mg/dL [, 1.2]
    r5-39v3 [ES csv:semicolon VFUR wide]  GPT (ALT);54,00;U/L;(7,00 - 56,00)  →  read 54 U/L [, 56]
    r5-39v3 [ES csv:semicolon VFUR wide]  FOSFATASA ALCALINA;68,00;U/L;(44,00 - 147,00)  →  read 68 U/L [, 147]

**6× wrong | hematocrit | comma plain | unit L/l**
    r5-5v3 [DE plain VURF wide]  Hämatokrit                           0,50   L/l   0,36 - 0,50  →  read 0.5 % [0.36, 0.5]
    r5-7v2 [DE plain VFUR wide]  Hämatokrit                           0,49   L/l   0,36-0,50  →  read 0.49 % [0.36, 0.5]
    r5-9v2 [DE plain VFUR wide]  Hämatokrit                           0,46   L/l   0,36 - 0,50  →  read 0.46 % [0.36, 0.5]

**6× range missed | UK spaced | two-sided**
    r5-6v2 [UK unitspace VURF single]  White cell count 10.1 x10^9 / L 4.0 - 11.0  →  read 10.1 Thousand/uL
    r5-6v2 [UK unitspace VURF single]  RBC 5.69 10*12 / L 4.20 - 5.90  →  read 5.69 Million/uL
    r5-50v0 [UK fhir:loinc+text VURF wide]  ALT 46 U/L  →  read 46 U/L

**6× unconverted | glucose-fasting | mmol/l**
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 4 mmol/L [3.9, 5.5]
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5  →  read 4.5 mmol/L [3.9, 5.5]
    r5-12v2 [DE leaders VFUR single]  GLUCOSE ........................... 5,2 mmol/l (3,9 - 5,5)  →  read 5.2 mmol/L [3.9, 5.5]

**6× unconverted | free-t4 | pmol/L**
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2  →  read 18.4 pmol/L [10.3, 23.2]
    r5-26v2 [UK plain VFUR single]  Free T4 23.0 pmol/L (10.3 - 23.2)  →  read 23 pmol/L [10.3, 23.2]
    r5-33v1 [UK plain VURF single]  Free T4 13.4 pmol/L [10.3 - 23.2]  →  read 13.4 pmol/L [10.3, 23.2]

**6× range missed | UK tight | two-sided**
    r5-24v0 [UK plain VURF wide]  White cell count                     37.7   ×10⁹/L   4.0-11.0   H  →  read 37.7 Thousand/uL H
    r5-24v0 [UK plain VURF wide]  RBC                                  5.58   10*12/L   4.20-5.90  →  read 5.58 Million/uL
    r5-24v0 [UK plain VURF wide]  MCV                                  93.3   fL   80.0-100.0  →  read 93.3 fL

**5× miss | mchc | "CHCM"**
    r5-2v0 [ES plain VFUR wide]  CHCM                                 32,6   g/dL   (32,0 - 36,0)
    r5-5v4 [ES twocol VFUR wide]  CHCM                                 18,300   L   g/dL   [32,000 - 36,000]
    r5-10v3 [ES twocol FVUR single]  CHCM * 29,10 g/dL [32,00 - 36,00]

**5× date wrong | US lines**
    r5-2v1  want 2026-08-03 read 2026-03-08
    r5-36v1  want 2026-06-11 read 2026-11-06
    r5-40v1  want 2026-07-11 read 2026-11-07

**5× not on the report | chem | read from "chem"**
    r5-2v4 [RO glue]  chem = 246 Thousand/uL
    r5-22v4 [RO unitspace]  chem = 49.2 g/dL
    r5-24v4 [RO fhir:text-only]  chem = 34.6 g/dL

**5× wrong | hemoglobin | comma plain | unit g/l**
    r5-5v3 [DE plain VURF wide]  Hämoglobin                           216   g/l   120 - 175   ↑  →  read 216 g/dL [120, 175] H
    r5-7v2 [DE plain VFUR wide]  Hämoglobin                           166   g/l   120-175  →  read 166 g/dL [120, 175]
    r5-9v2 [DE plain VFUR wide]  Hämoglobin                           170   g/l   120 - 175  →  read 170 g/dL [120, 175]

**5× range wrong | DE bracket | two-sided**
    r5-10v2 [DE plain VFUR wide]  Glucose                              67   -   mg/dl   [70 - 99]  →  read 67 mg/dL [, 99]
    r5-50v2 [DE plain VFUR wide]  GPT (ALT)                            46   U/l   [7 - 56]  →  read 46 U/L [, 56]
    r5-56v3 [DE csv:semicolon VURF wide]  GESAMTBILIRUBIN;0,8;mg/dl;[0,2 - 1,2]  →  read 0.8 mg/dL [, 1.2]

**5× unconverted | vitamin-b12 | pmol/L**
    r5-13v1 [UK plain VFUR wide]  Vitamin B12                          399   pmol/L   148 – 664  →  read 399 pmol/L [148, 664]
    r5-37v2 [UK plain VFUR wide]  VITAMIN B12                          506   pmol/L   148 - 664  →  read 506 pmol/L [148, 664]
    r5-38v0 [UK plain VFUR wide]  VITAMIN B12                          560   pmol/L   (148 - 664)  →  read 560 pmol/L [148, 664]

**5× unconverted | folate-serum | nmol/L**
    r5-13v1 [UK plain VFUR wide]  Folate                               22.4   nmol/L   6.8 – 45.3  →  read 22.4 nmol/L [6.8, 45.3]
    r5-37v2 [UK plain VFUR wide]  FOLATE                               5.4   L   nmol/L   6.8 - 45.3  →  read 5.4 nmol/L [6.8, 45.3] L
    r5-38v0 [UK plain VFUR wide]  FOLATE                               8.2   nmol/L   (6.8 - 45.3)  →  read 8.2 nmol/L [6.8, 45.3]

**5× unconverted | testosterone-total | nmol/L**
    r5-13v1 [UK plain VFUR wide]  Testosterone                         10.7   nmol/L   9.2 – 31.8  →  read 10.7 nmol/L [9.2, 31.8]
    r5-37v2 [UK plain VFUR wide]  TESTOSTERONE                         47.4   H   nmol/L   9.2 - 31.8  →  read 47.4 nmol/L [9.2, 31.8] H
    r5-38v0 [UK plain VFUR wide]  TESTOSTERONE                         29.4   nmol/L   (9.2 - 31.8)  →  read 29.4 nmol/L [9.2, 31.8]

**4× wrong | albumin-serum | point plain | unit g/L**
    r5-1v1 [UK plain VFUR single]  Albumin 39 g/L 35 - 50  →  read 39 g/dL [35, 50]
    r5-10v1 [UK plain VFUR wide]  Albumin                              25   L   g/L   35 – 50  →  read 25 g/dL [35, 50] L
    r5-14v2 [UK plain VURF wide]  ALBUMIN                              28   g/L   35-50   LOW  →  read 28 g/dL [35, 50] L

**4× wrong | hdl-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  HDL cholesterol 1.09 mmol/L > 1.03  →  read 1.09 mg/dL [1.03, ]
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 1.27 mg/dL [1.03, ]
    r5-11v2 [UK plain VURF single]  HDL CHOLESTEROL 1.29 mmol/L > 1.03  →  read 1.29 mg/dL [1.03, ] H

**4× flag invented | words VFRU**
    r5-4v1 [US fhir:loinc-only VFRU wide]  ALT (SGPT) 4 U/L  →  read 4 U/L [7, 56] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  WBC 2.4 10*3/uL  →  read 2.4 Thousand/uL [4, 11] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  HEMATOCRIT 23.8 %  →  read 23.8 % [36, 50] L

**4× flag missed | plusminus VURF**
    r5-4v3 [DE plain VURF wide]  ALT (GPT)                            4,00   U/l   (7,00 - 56,00)   -  →  read 4 U/L [7, 56]
    r5-4v3 [DE plain VURF wide]  Leukozyten                           2,400   Tsd/µl   (4,000 - 11,000)   -  →  read 2.4 Thousand/uL [4, 11]
    r5-4v3 [DE plain VURF wide]  Hämatokrit                           23,800   %   (36,000 - 50,000)   -  →  read 23.8 % [36, 50]

**4× wrong | total-bilirubin | comma plain | unit µmol/l**
    r5-5v3 [DE plain VURF wide]  Gesamtbilirubin                      9   µmol/l   3 - 21  →  read 9 mg/dL [3, 21]
    r5-17v2 [DE plain VFUR wide]  Gesamtbilirubin                      17,1   µmol/l   [3,0 - 21,0]  →  read 17.1 mg/dL [3, 21]
    r5-41v3 [DE plain VURF wide]  GESAMTBILIRUBIN                      10   µmol/l   3-21  →  read 10 mg/dL [3, 21]

**4× wrong | vitamin-b12 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 591 pg/mL [148, 664]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 777 pg/mL [148, 664] H
    r5-46v2 [DE plain VURF wide]  Vitamin B12                          110,0   pmol/l   (148,0 - 664,0)  →  read 110 pg/mL [148, 664] L

**4× wrong | testosterone-total | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 17.2 ng/dL [9.2, 31.8]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 13.8 ng/dL [9.2, 31.8]
    r5-46v2 [DE plain VURF wide]  Testosteron                          20,58   nmol/l   (9,20 - 31,80)  →  read 20.58 ng/dL [9.2, 31.8]

**4× wrong | hemoglobin | point fhir:loinc+text | unit g/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Haemoglobin 166 g/L  →  read 166 g/dL [120, 175]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Haemoglobin 129 g/L  →  read 129 g/dL [120, 175]
    r5-50v0 [UK fhir:loinc+text VURF wide]  Haemoglobin 142 g/L  →  read 142 g/dL [120, 175]

**4× wrong | vitamin-b12 | point fhir:loinc+text | unit pmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Vitamin B12 777 pmol/L  →  read 777 pg/mL [148, 664] H
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Vitamin B12 178 pmol/L  →  read 3.7 ng/mL [2.5, 5]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Vitamin B12 787 pmol/L  →  read 787 pg/mL [148, 664] H

**4× wrong | testosterone-total | point fhir:loinc+text | unit nmol/L**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Testosterone 13.8 nmol/L  →  read 13.8 ng/dL [9.2, 31.8]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Testosterone 29.5 nmol/L  →  read 1 ng/dL [0.7, 1.3]
    r5-31v2 [UK fhir:loinc+text VFUR wide]  Testosterone 21.5 nmol/L  →  read 21.5 ng/dL [9.2, 31.8]

…and 331 smaller groups.
