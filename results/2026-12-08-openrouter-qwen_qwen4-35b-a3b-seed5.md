# Lab-report reader stress test

300 generated reports, 4950 rows with a known answer, seed 5. Read in 528.3 s (1760.9 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 4900 | 99.0% | 98.67–99.23% |
| unit | 1 | 0.020% | 0.00–0.11% |
| unconverted | 0 | 0.0% | 0.00–0.08% |
| wrong | 48 | 1.0% | 0.73–1.28% |
| miss | 1 | 0.020% | 0.00–0.11% |

- **Critical values:** 60 of 60 caught (100.0%, interval 93.98–100.00%); 0 lost because the row was not read, 0 because it was misread. False critical alarms: 0.
- **Rows that are not on the report:** 0 (of 4949 rows read).
- **Lab's flag:** ok 4739, invented 162.
- **Reference range:** ok 4874, wrong 11, missed 16.
- **Collection date:** ok 279.
- **Wrong values printed in a unit that needs converting:** 47 of 48 (97.9%).
- **Format invariance** (5 printings of each set of results): of 990 markers, read right in every printing 940 (94.9%), right in some printings but not others 50 (5.1%), never right 0. Critical results caught in every printing: 12 of 12.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 990 | 96.3% | 0.0% | 0.0% | 3.7% | 0.0% |
| DE | 990 | 98.8% | 0.1% | 0.0% | 1.1% | 0.0% |
| RO | 990 | 99.9% | 0.0% | 0.0% | 0.0% | 0.1% |
| US | 990 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ES | 990 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 4061 | 98.9% | 0.025% | 0.0% | 1.0% | 0.025% |
| csv | 434 | 99.1% | 0.0% | 0.0% | 0.9% | 0.0% |
| fhir | 455 | 99.6% | 0.0% | 0.0% | 0.4% | 0.0% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| csv:comma | 74 | 97.3% | 0.0% | 0.0% | 2.7% | 0.0% |
| unitspace | 296 | 98.6% | 0.0% | 0.0% | 1.4% | 0.0% |
| leaders | 223 | 98.7% | 0.0% | 0.0% | 1.3% | 0.0% |
| plain | 2382 | 98.8% | 0.042% | 0.0% | 1.1% | 0.0% |
| twocol | 441 | 98.9% | 0.0% | 0.0% | 0.9% | 0.2% |
| fhir:loinc+text | 213 | 99.1% | 0.0% | 0.0% | 0.9% | 0.0% |
| csv:lowhigh | 108 | 99.1% | 0.0% | 0.0% | 0.9% | 0.0% |
| glue | 348 | 99.1% | 0.0% | 0.0% | 0.9% | 0.0% |
| csv:semicolon | 252 | 99.6% | 0.0% | 0.0% | 0.4% | 0.0% |
| wrap | 253 | 99.6% | 0.0% | 0.0% | 0.4% | 0.0% |
| fhir:loinc-only | 88 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| fhir:text-only | 154 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| colon | 118 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1246 | 96.1% | 0.0% | 0.0% | 3.9% | 0.0% |
| conventional | 3704 | 99.9% | 0.027% | 0.0% | 0.0% | 0.027% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2609 | 98.6% | 0.0% | 0.0% | 1.4% | 0.0% |
| comma | 2341 | 99.4% | 0.043% | 0.0% | 0.5% | 0.043% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 434 | 98.8% | 0.0% | 0.0% | 1.2% | 0.0% |
| wide | 3312 | 99.0% | 0.030% | 0.0% | 1.0% | 0.030% |
| single | 1204 | 99.1% | 0.0% | 0.0% | 0.9% | 0.0% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VFUR | 2654 | 98.8% | 0.038% | 0.0% | 1.1% | 0.0% |
| VURF | 1701 | 98.9% | 0.0% | 0.0% | 1.1% | 0.059% |
| VFRU | 481 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| FVUR | 114 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| folate-serum | 160 | 86.9% | 0.0% | 0.0% | 13.1% | 0.0% |
| hba1c | 105 | 91.4% | 0.0% | 0.0% | 8.6% | 0.0% |
| triglycerides | 95 | 92.6% | 0.0% | 0.0% | 7.4% | 0.0% |
| vitamin-d-25-oh | 155 | 98.1% | 0.0% | 0.0% | 1.9% | 0.0% |
| free-t3 | 145 | 98.6% | 0.0% | 0.0% | 1.4% | 0.0% |
| testosterone-total | 170 | 98.8% | 0.0% | 0.0% | 1.2% | 0.0% |
| calcium-total | 90 | 98.9% | 0.0% | 0.0% | 1.1% | 0.0% |
| ferritin | 95 | 98.9% | 0.0% | 0.0% | 1.1% | 0.0% |
| mchc | 125 | 99.2% | 0.0% | 0.0% | 0.0% | 0.8% |
| free-t4 | 125 | 99.2% | 0.0% | 0.0% | 0.8% | 0.0% |
| hemoglobin | 140 | 99.3% | 0.0% | 0.0% | 0.7% | 0.0% |
| vitamin-b12 | 155 | 99.4% | 0.6% | 0.0% | 0.0% | 0.0% |
| total-bilirubin | 150 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| alt | 175 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| alp | 160 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ggt | 150 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| serum-iron | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| transferrin-saturation | 100 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| tsh | 140 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| glucose-fasting | 95 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| creatinine-serum | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| egfr | 85 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| uric-acid | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| sodium-serum | 105 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| potassium-serum | 95 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| chloride-serum | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| magnesium-serum | 95 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| phosphorus-serum | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| albumin-serum | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| hs-crp | 105 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| wbc | 130 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| rbc | 120 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| mcv | 135 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| mch | 125 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| platelet-count | 105 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ast | 135 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| total-cholesterol | 105 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| ldl-cholesterol | 120 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| hdl-cholesterol | 130 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| hematocrit | 120 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| blood-urea-nitrogen | 80 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| total-protein | 90 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## What went wrong, most common first

**36× flag invented | none VURF**
    r5-0v4 [RO plain VURF single]  FOSFATAZA ALCALINA 23 U/L 44 – 147  →  read 23 U/L [44, 147] L
    r5-0v4 [RO plain VURF single]  TSH 0,22 µUI/mL 0,40 – 4,00  →  read 0.22 mIU/L [0.4, 4] L
    r5-11v2 [UK plain VURF single]  ALANINE AMINOTRANSFERASE 662 U/L 7 – 56  →  read 662 U/L [7, 56] H

**26× flag invented | none VFUR**
    r5-5v0 [RO leaders VFUR wide]  GGT ...............................   7,0   U/L   8,0 - 61,0  →  read 7 U/L [8, 61] L
    r5-5v0 [RO leaders VFUR wide]  NUMĂR DE LEUCOCITE ................   19,00   10^3/µL   4,00 - 11,00  →  read 19 Thousand/uL [4, 11] H
    r5-5v0 [RO leaders VFUR wide]  HEMOGLOBINĂ .......................   21,60   g/dl   12,00 - 17,50  →  read 21.6 g/dL [12, 17.5] H

**21× flag invented | HL VURF**
    r5-11v3 [DE fhir:loinc-only VURF wide]  GPT (ALT) 662 U/L  →  read 662 U/L [7, 56] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  GESAMTCHOLESTERIN 268 mg/dL  →  read 268 mg/dL [, 200] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  25-OH-VITAMIN D 22 ng/mL  →  read 22 ng/mL [30, 100] L

**17× flag invented | star VURF**
    r5-5v2 [UK fhir:text-only VURF wide]  GGT 7 U/L  →  read 7 U/L [8, 61] L
    r5-5v2 [UK fhir:text-only VURF wide]  WHITE CELL COUNT 19.0 10*3/uL  →  read 19 Thousand/uL [4, 11] H
    r5-5v2 [UK fhir:text-only VURF wide]  HAEMOGLOBIN 216 g/L  →  read 21.6 g/dL [12, 17.5] H

**11× flag invented | star VFUR**
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Urate 440 µmol/L  →  read 7.4 mg/dL [2.51, 6.99] H
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Magnesium 1.40 mmol/L  →  read 3.4 mg/dL [1.7, 2.41] H
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Total protein 50 g/L  →  read 5 g/dL [6, 8.3] L

**10× wrong | folate-serum | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 78.6 ng/mL [15.4, 102.7]
    r5-13v1 [UK plain VFUR wide]  Folate                               22.4   nmol/L   6.8 – 45.3  →  read 10.2 ng/mL [3.09, 20.57]
    r5-14v2 [UK plain VURF wide]  FOLATE                               10.9   nmol/L   6.8-45.3  →  read 4.95 ng/mL [3.09, 20.57]

**9× flag invented | arrows VFUR**
    r5-23v4 [RO fhir:text-only VFUR wide]  Creatinina 4.49 mg/dL  →  read 4.49 mg/dL [0.6, 1.3] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Sodiu 197 mmol/L  →  read 197 mmol/L [135, 145] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Potasiu seric 3.4 mmol/L  →  read 3.4 mmol/L [3.5, 5.1] L

**7× flag invented | HL VFUR**
    r5-15v0 [US csv:lowhigh VFUR wide]  GGT,94,U/L,8,61,2026-08-21  →  read 94 U/L [8, 61] H
    r5-15v0 [US csv:lowhigh VFUR wide]  "Folate (Folic Acid), Serum",2.3,ng/mL,3,20,2026-08-21  →  read 2.3 ng/mL [3, 20] L
    r5-31v2 [UK fhir:loinc+text VFUR wide]  MCV 152.3 fL  →  read 152.3 fL [80, 100] H

**6× flag invented | arrows VURF**
    r5-0v3 [ES fhir:loinc+text VURF wide]  Fosfatasa alcalina 23 U/L  →  read 23 U/L [44, 147] L
    r5-0v3 [ES fhir:loinc+text VURF wide]  TSH 0.22 m[IU]/L  →  read 0.22 mIU/L [0.4, 4] L
    r5-21v4 [RO fhir:loinc+text VURF wide]  NUMĂR DE ERITROCITE 6.31 M/uL  →  read 6.31 Million/uL [4.2, 5.9] H

**5× flag invented | words VURF**
    r5-7v1 [UK fhir:loinc+text VURF wide]  Sodium 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v1 [UK fhir:loinc+text VURF wide]  Total protein 126 g/L  →  read 12.6 g/dL [6, 8.3] H
    r5-7v1 [UK fhir:loinc+text VURF wide]  MCH 35.9 pg  →  read 35.9 pg [27, 33] H

**5× flag invented | star FVUR**
    r5-7v3 [ES fhir:loinc+text FVUR wide]  SODIO 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v3 [ES fhir:loinc+text FVUR wide]  PROTEÍNAS TOTALES 12.6 g/dL  →  read 12.6 g/dL [6, 8.3] H
    r5-7v3 [ES fhir:loinc+text FVUR wide]  HCM 35.9 pg  →  read 35.9 pg [27, 33] H

**5× wrong | hba1c | point plain | unit mmol/mol**
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 5.4 % [4.3, 5.5]
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 3.3 % [2, 3.7]
    r5-23v1 [UK plain VFUR tab]  HbA1c (IFCC)	34	mmol/mol	20-38  →  read 3.56 % [2.12, 3.96]

**5× flag invented | words VFUR**
    r5-49v1 [UK fhir:loinc+text VFUR wide]  CREATININE 268 µmol/L  →  read 3.03 mg/dL [0.6, 1.3] H
    r5-49v1 [UK fhir:loinc+text VFUR wide]  URIC ACID 107 µmol/L  →  read 1.8 mg/dL [2.5, 7] L
    r5-49v1 [UK fhir:loinc+text VFUR wide]  POTASSIUM 2.7 mmol/L  →  read 2.7 mmol/L [3.5, 5.1] L

**4× flag invented | words VFRU**
    r5-4v1 [US fhir:loinc-only VFRU wide]  ALT (SGPT) 4 U/L  →  read 4 U/L [7, 56] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  WBC 2.4 10*3/uL  →  read 2.4 Thousand/uL [4, 11] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  HEMATOCRIT 23.8 %  →  read 23.8 % [36, 50] L

**4× flag invented | none VFRU**
    r5-35v1 [US glue VFRU tab]  ALT	4	7-56 U/L  →  read 4 U/L [7, 56] L
    r5-35v1 [US glue VFRU tab]  AST (SGOT)	54	10-40 U/L  →  read 54 U/L [10, 40] H
    r5-35v1 [US glue VFRU tab]  ALKALINE PHOSPHATASE	161	44-147 U/L  →  read 161 U/L [44, 147] H

**3× wrong | folate-serum | comma plain | unit nmol/l**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3  →  read 13.4 ng/mL [3.09, 20.57]
    r5-46v2 [DE plain VURF wide]  Folsäure                             14,73   nmol/l   (6,80 - 45,30)  →  read 6.69 ng/mL [3.09, 20.6]
    r5-59v0 [DE plain VFUR single]  Folsäure 17,0 nmol/l [6,8 - 45,3]  →  read 7.7 ng/mL [3.1, 20.5]

**3× range missed | US spaced | lower only**
    r5-12v0 [US plain VFRU wide]  EGFR                                 107   >60 mL/min/1.73m2  →  read 107 mL/min/1.73m2
    r5-23v0 [US plain VFUR wide]  eGFR                                 86   mL/min/1.73m2   > OR = 60  →  read 86 mL/min/1.73m2
    r5-38v1 [US plain VFRU wide]  eGFR                                 113   > OR = 60 mL/min/1.73m2  →  read 113 mL/min/1.73m2

**3× wrong | triglycerides | point plain | unit mmol/L**
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69  →  read 88.6 mg/dL [, 65.4]
    r5-22v1 [UK plain VURF tab]  Triglycerides	1.31	mmol/L	<1.69  →  read 50.7 mg/dL [, 65.4]
    r5-38v0 [UK plain VFUR wide]  TRIGLYCERIDES                        1.47   mmol/L   <1.69  →  read 56.8 mg/dL [, 65.4]

**3× flag invented | HL VFRU**
    r5-26v1 [US csv:lowhigh VFRU wide]  PHOSPHATE (AS PHOSPHORUS),0.52,mmol/L,0.81,1.45,2026-07-02  →  read 1.61 mg/dL [2.51, 4.49] L
    r5-26v1 [US csv:lowhigh VFRU wide]  Albumin,53,g/L,35,50,2026-07-02  →  read 5.3 g/dL [3.5, 5] H
    r5-26v1 [US csv:lowhigh VFRU wide]  Hemoglobin,88,g/L,120,175,2026-07-02  →  read 8.8 g/dL [12, 17.5] L

**3× flag invented | plusminus VURF**
    r5-45v0 [DE fhir:loinc-only VURF wide]  MCHC 46.7 g/dL  →  read 46.7 g/dL [32, 36] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  THROMBOZYTEN 557 K/uL  →  read 557 Thousand/uL [150, 400] H
    r5-45v0 [DE fhir:loinc-only VURF wide]  VITAMIN D (25-OH) 19 ng/mL  →  read 19 ng/mL [30, 100] L

**2× wrong | folate-serum | point csv:comma | unit nmol/L**
    r5-3v2 [UK csv:comma VURF wide]  Serum folate,21.3,,nmol/L,[6.8 - 45.3]  →  read 9.5 ng/mL [3, 20.3]
    r5-16v1 [UK csv:comma VFUR wide]  FOLATE,33.8,,nmol/L,6.8 - 45.3  →  read 15.3 ng/mL [3.1, 20.6]

**2× range wrong | DE paren | upper only**
    r5-12v2 [DE leaders VFUR single]  TRIGLYCERIDE ...................... 2,29 + mmol/l < 1,69  →  read 202.9 mg/dL [, 65.4] H
    r5-49v2 [DE glue VURF single]  hsCRP 4,1mg/l < 3,0 *  →  read 4.1 mg/L [3, ] H

**2× range missed | UK tight | lower only**
    r5-14v2 [UK plain VURF wide]  EGFR                                 64   mL/min/1.73m2   >= 60  →  read 64 mL/min/1.73m2
    r5-23v1 [UK plain VFUR tab]  eGFR	86	mL/min/1.73m2	>60  →  read 86 mL/min/1.73m2

**2× range wrong | US tight | lower only**
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [, 60]
    r5-30v1 [US wrap VFUR single]  HDL CHOLESTEROL ⏎         33 Low mg/dL > OR = 40  →  read 33 mg/dL [, 40] L

**2× wrong | folate-serum | comma twocol | unit nmol/l**
    r5-24v2 [DE twocol VFUR tab]  FOLSÄURE	39,9	nmol/l	6,8 - 45,3  →  read 18.2 ng/mL [3.1, 20.7]
    r5-55v2 [DE twocol VURF single]  Folsäure 10,20 nmol/l 6,80 - 45,30  →  read 4.6 ng/mL [3, 20.3]

**2× range missed | US tight | lower only**
    r5-28v1 [US plain VFRU wide]  EGFR                                 64   >60 mL/min/1.73m2  →  read 64 mL/min/1.73m2
    r5-55v0 [US plain VFUR single]  EGFR 70 mL/min/1.73m2 >60  →  read 70 mL/min/1.73m2

**1× range wrong | DE dash | lower only**
    r5-1v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       107,0   mL/min/1.73m2   > 60,0  →  read 107 mL/min/1.73m2 [, 60]

**1× range missed | RO tight | lower only**
    r5-1v4 [RO plain VFUR wide]  RATA DE FILTRARE GLOMERULARĂ ESTIMATĂ   107,00   mL/min/1.73m2   >= 60,00  →  read 107 mL/min/1.73m2

**1× miss | mchc | "CHEM"**
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]

**1× wrong | free-t3 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 0.48 pg/mL [0.23, 0.42] H

**1× wrong | hemoglobin | point unitspace | unit g/L**
    r5-6v2 [UK unitspace VURF single]  Haemoglobin 248 g / L 120 - 175 *  →  read 14.8 g/dL [12, 17.5]

**1× wrong | folate-serum | point unitspace | unit nmol/L**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3  →  read 18.4 ng/mL [3, 20.3]

**1× wrong | hba1c | point fhir:loinc+text | unit mmol/mol**
    r5-7v1 [UK fhir:loinc+text VURF wide]  HbA1c (IFCC) 21 mmol/mol  →  read 2.36 % [2.32, 2.95]

**1× wrong | calcium-total | comma plain | unit mmol/l**
    r5-7v2 [DE plain VFUR wide]  Kalzium                              2,32   mmol/l   2,15-2,57  →  read 9.2 mg/dL [8.54, 10.21]

**1× wrong | triglycerides | point twocol | unit mmol/L**
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690  →  read 51.51 mg/dL [, 65.35]

**1× range missed | ES dash | lower only**
    r5-9v3 [ES unitspace FVUR single]  FILTRADO GLOMERULAR ESTIMADO (CKD-EPI) 63 mL / min/1.73m2 > 60  →  read 63 mL/min/1.73m2

**1× wrong | testosterone-total | point plain | unit nmol/L**
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8  →  read 63.7 ng/dL [26.5, 91.6]

**1× range missed | ES bracket | lower only**
    r5-10v3 [ES twocol FVUR single]  Filtrado glomerular estimado (CKD-EPI) 81,0 mL/min/1.73m2 >60,0  →  read 81 mL/min/1.73m2

**1× wrong | free-t3 | comma leaders | unit pmol/l**
    r5-12v2 [DE leaders VFUR single]  FREIES T3 ......................... 5,7 pmol/l (3,5 - 6,5)  →  read 0.37 pg/mL [0.23, 0.42]

**1× range missed | UK dash | lower only**
    r5-13v1 [UK plain VFUR wide]  eGFR                                 101   mL/min/1.73m2   >60  →  read 101 mL/min/1.73m2

**1× wrong | hba1c | comma leaders | unit mmol/mol**
    r5-13v2 [DE leaders VURF wide]  HbA1c .............................   16   mmol/mol   [20 - 38]   ↓  →  read 8.45 % [10.3, 18.7] L

**1× range wrong | RO paren | upper only**
    r5-13v4 [RO csv:semicolon VURF wide]  Proteina C reactivă înalt sensibilă (hs-CRP);2.3;mg/L;<= 3.0  →  read 2.3 mg/L [3, ]

**1× unit | "pg/ml" read as "ng/mL"**
    r5-16v2 [DE plain VFUR wide]  Vitamin B12                          748   pg/ml   (200 - 900)  →  read 748 ng/mL [200, 900]

**1× range wrong | ES bracket | lower only**
    r5-16v3 [ES plain FVUR single]  Filtrado glomerular estimado (CKD-EPI) * 38,00 mL/min/1.73m2 > 60,00  →  read 38 mL/min/1.73m2 [, 60] L

**1× wrong | vitamin-d-25-oh | point fhir:loinc+text | unit nmol/L**
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Vitamin D 102 nmol/L  →  read 4.09 ng/mL [3.01, 10.02]

**1× range missed | ES spaced | lower only**
    r5-22v3 [ES twocol VURF single]  Filtrado glomerular estimado (CKD-EPI) 94 mL/min/1.73m2 >60  →  read 94 mL/min/1.73m2

**1× range wrong | UK tight | upper only**
    r5-23v1 [UK plain VFUR tab]  Triglycerides	1.45	mmol/L	<1.69  →  read 128.5 mg/dL [, 65.4]

**1× wrong | free-t4 | point plain | unit pmol/L**
    r5-23v1 [UK plain VFUR tab]  Free T4	19.4	pmol/L	10.3-23.2  →  read 1.52 ng/dL [0.81, 1.82]

**1× range missed | RO dash | lower only**
    r5-26v0 [RO twocol VURF single]  eGFR 66 mL/min/1.73m2 >60  →  read 66 mL/min/1.73m2

**1× range missed | DE dash | lower only**
    r5-26v3 [DE plain VURF single]  eGFR (CKD-EPI) 66 mL/min/1.73m2 >= 60  →  read 66 mL/min/1.73m2

**1× wrong | hba1c | point glue | unit mmol/mol**
    r5-28v2 [UK glue VFUR wide]  HbA1c                                23mmol/mol   20-38  →  read 1.91 % [1.63, 3.28]

**1× wrong | folate-serum | point glue | unit nmol/L**
    r5-28v2 [UK glue VFUR wide]  Folate                               36.9nmol/L   6.8-45.3  →  read 16.8 ng/mL [3.1, 20.6]

**1× wrong | triglycerides | point glue | unit mmol/L**
    r5-29v1 [UK glue VURF wide]  TRIGLYCERIDES                        0.82mmol/L   <= 1.69  →  read 31.7 mg/dL [, 65.4]

**1× range wrong | US spaced | lower only**
    r5-34v0 [US glue VFUR single]  eGFR 48 L mL/min/1.73m2 >60  →  read 48 mL/min/1.73m2 [, 60] L

**1× wrong | vitamin-d-25-oh | point plain | unit nmol/L**
    r5-34v1 [UK plain VURF wide]  Vitamin D                            40   nmol/L   75 – 250   LOW  →  read 1.6 ng/mL [3.01, 10.02] L

**1× range wrong | ES tight | lower only**
    r5-34v3 [ES twocol VFUR wide]  Filtrado glomerular estimado (CKD-EPI)   48   ↓   mL/min/1.73m2   >60  →  read 48 mL/min/1.73m2 [, 60] L

**1× wrong | folate-serum | point leaders | unit nmol/L**
    r5-42v1 [UK leaders VURF single]  Serum folate ...................... 14.5 nmol/L 6.8 - 45.3  →  read 6.45 ng/mL [3.03, 20.16]

**1× range missed | RO paren | lower only**
    r5-43v4 [RO plain VURF wide]  eGFR                                 73,00   mL/min/1.73m2   > 60,00  →  read 73 mL/min/1.73m2

**1× wrong | folate-serum | comma csv:semicolon | unit nmol/l**
    r5-44v2 [DE csv:semicolon VFUR wide]  Folsäure;43,507;nmol/l;(6,800 - 45,300)  →  read 18.75 ng/mL [2.93, 19.52]

**1× wrong | ferritin | point plain | unit µg/L**
    r5-46v1 [UK plain VURF single]  Ferritin 289 µg/L [30 - 300]  →  read 28.9 ng/mL [3, 30]

**1× range wrong | DE tight | lower only**
    r5-48v0 [DE plain VFUR wide]  EGFR (CKD-EPI)                       112   mL/min/1.73m2   > 60  →  read 112 mL/min/1.73m2 [, 60]

**1× wrong | hba1c | point csv:lowhigh | unit mmol/mol**
    r5-48v2 [UK csv:lowhigh VFUR wide]  HbA1c,37,mmol/mol,20,38,2026-07-08  →  read 3.58 % [2.03, 3.67]

**1× range missed | RO spaced | lower only**
    r5-48v4 [RO plain VURF wide]  eGFR                                 112   mL/min/1.73m2   > 60  →  read 112 mL/min/1.73m2

**1× wrong | vitamin-d-25-oh | comma twocol | unit nmol/l**
    r5-55v2 [DE twocol VURF single]  25-OH-Vitamin D 54,9 nmol/l 75,0 - 250,0 L  →  read 2.2 ng/mL [3, 10] L

**1× wrong | triglycerides | point unitspace | unit mmol/L**
    r5-56v2 [UK unitspace VFUR wide]  Triglycerides                        1.26   mmol / L   < 1.69  →  read 48.7 mg/dL [, 65.4]

**1× wrong | testosterone-total | point unitspace | unit nmol/L**
    r5-56v2 [UK unitspace VFUR wide]  Testosterone                         44.3   HIGH   nmol / L   9.2-31.8  →  read 127.7 ng/dL [26.5, 91.6] H

**1× wrong | triglycerides | point wrap | unit mmol/L**
    r5-57v1 [UK wrap VFUR wide]  Triglycerides ⏎         1.41   mmol/L   <1.69  →  read 54.5 mg/dL [, 65.4]
