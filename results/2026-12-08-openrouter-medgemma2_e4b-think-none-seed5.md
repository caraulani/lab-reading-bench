# Lab-report reader stress test

300 generated reports, 4950 rows with a known answer, seed 5. Read in 6957.3 s (23191.1 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 4191 | 84.7% | 83.64–85.64% |
| unit | 10 | 0.2% | 0.11–0.37% |
| unconverted | 328 | 6.6% | 5.97–7.35% |
| wrong | 375 | 7.6% | 6.87–8.35% |
| miss | 46 | 0.9% | 0.70–1.24% |

- **Critical values:** 59 of 60 caught (98.3%, interval 91.14–99.71%); 0 lost because the row was not read, 1 because it was misread. False critical alarms: 51.
- **Rows that are not on the report:** 104 (of 5008 rows read).
- **Lab's flag:** ok 4097, invented 407, missed 24, wrong 1.
- **Reference range:** ok 4434, missed 38, wrong 57.
- **Collection date:** ok 272, wrong 7.
- **Wrong values printed in a unit that needs converting:** 372 of 375 (99.2%).
- **Format invariance** (5 printings of each set of results): of 990 markers, read right in every printing 416 (42.0%), right in some printings but not others 573 (57.9%), never right 1. Critical results caught in every printing: 11 of 12; caught in some printings only: 1.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 990 | 42.7% | 0.3% | 25.1% | 31.1% | 0.8% |
| DE | 990 | 85.8% | 0.1% | 7.0% | 6.8% | 0.4% |
| RO | 990 | 98.1% | 0.2% | 0.0% | 0.0% | 1.7% |
| US | 990 | 98.3% | 0.2% | 1.1% | 0.0% | 0.4% |
| ES | 990 | 98.5% | 0.2% | 0.0% | 0.0% | 1.3% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| fhir | 455 | 80.4% | 0.2% | 7.7% | 10.8% | 0.9% |
| csv | 434 | 81.6% | 0.0% | 2.5% | 15.4% | 0.5% |
| lines | 4061 | 85.5% | 0.2% | 6.9% | 6.4% | 1.0% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| csv:comma | 74 | 60.8% | 0.0% | 0.0% | 39.2% | 0.0% |
| csv:lowhigh | 108 | 63.0% | 0.0% | 10.2% | 26.9% | 0.0% |
| fhir:loinc+text | 213 | 69.0% | 0.5% | 16.4% | 14.1% | 0.0% |
| leaders | 223 | 79.4% | 0.0% | 18.4% | 0.9% | 1.3% |
| glue | 348 | 82.5% | 0.6% | 9.8% | 6.0% | 1.1% |
| plain | 2382 | 83.8% | 0.3% | 7.8% | 7.1% | 1.0% |
| fhir:text-only | 154 | 85.1% | 0.0% | 0.0% | 12.3% | 2.6% |
| twocol | 441 | 88.7% | 0.0% | 4.8% | 5.4% | 1.1% |
| wrap | 253 | 91.3% | 0.0% | 0.0% | 7.9% | 0.8% |
| unitspace | 296 | 93.2% | 0.3% | 0.0% | 5.7% | 0.7% |
| colon | 118 | 94.9% | 0.0% | 0.0% | 4.2% | 0.8% |
| csv:semicolon | 252 | 95.6% | 0.0% | 0.0% | 3.6% | 0.8% |
| fhir:loinc-only | 88 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1246 | 42.8% | 0.2% | 26.3% | 29.9% | 0.8% |
| conventional | 3704 | 98.8% | 0.2% | 0.0% | 0.081% | 1.0% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2609 | 77.2% | 0.3% | 9.9% | 11.9% | 0.8% |
| comma | 2341 | 93.0% | 0.1% | 2.9% | 2.8% | 1.1% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 434 | 82.3% | 0.0% | 9.7% | 6.7% | 1.4% |
| wide | 3312 | 84.4% | 0.2% | 5.9% | 8.7% | 0.8% |
| single | 1204 | 86.4% | 0.2% | 7.5% | 4.8% | 1.1% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 1701 | 81.9% | 0.2% | 7.6% | 9.1% | 1.2% |
| VFUR | 2654 | 83.6% | 0.2% | 7.1% | 8.3% | 0.8% |
| VFRU | 481 | 97.3% | 0.2% | 2.3% | 0.0% | 0.2% |
| FVUR | 114 | 98.2% | 0.0% | 0.0% | 0.0% | 1.8% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| mchc | 125 | 57.6% | 0.0% | 4.8% | 18.4% | 19.2% |
| albumin-serum | 90 | 71.1% | 0.0% | 18.9% | 5.6% | 4.4% |
| free-t3 | 145 | 71.7% | 0.0% | 6.9% | 17.2% | 4.1% |
| serum-iron | 90 | 72.2% | 0.0% | 10.0% | 14.4% | 3.3% |
| glucose-fasting | 95 | 72.6% | 0.0% | 25.3% | 2.1% | 0.0% |
| hemoglobin | 140 | 72.9% | 0.0% | 10.0% | 17.1% | 0.0% |
| creatinine-serum | 90 | 73.3% | 0.0% | 23.3% | 3.3% | 0.0% |
| uric-acid | 90 | 73.3% | 0.0% | 20.0% | 6.7% | 0.0% |
| ldl-cholesterol | 120 | 74.2% | 0.0% | 10.0% | 15.0% | 0.8% |
| hba1c | 105 | 74.3% | 0.0% | 17.1% | 8.6% | 0.0% |
| free-t4 | 125 | 74.4% | 0.0% | 10.4% | 14.4% | 0.8% |
| calcium-total | 90 | 74.4% | 0.0% | 20.0% | 4.4% | 1.1% |
| phosphorus-serum | 90 | 74.4% | 0.0% | 22.2% | 3.3% | 0.0% |
| total-protein | 90 | 74.4% | 0.0% | 20.0% | 5.6% | 0.0% |
| magnesium-serum | 95 | 74.7% | 0.0% | 21.1% | 4.2% | 0.0% |
| hematocrit | 120 | 75.0% | 0.0% | 1.7% | 23.3% | 0.0% |
| total-cholesterol | 105 | 75.2% | 0.0% | 8.6% | 16.2% | 0.0% |
| testosterone-total | 170 | 75.3% | 0.0% | 7.1% | 17.6% | 0.0% |
| hdl-cholesterol | 130 | 75.4% | 0.0% | 10.8% | 13.8% | 0.0% |
| folate-serum | 160 | 75.6% | 0.0% | 6.9% | 17.5% | 0.0% |
| triglycerides | 95 | 75.8% | 0.0% | 10.5% | 13.7% | 0.0% |
| total-bilirubin | 150 | 76.0% | 0.0% | 8.0% | 16.0% | 0.0% |
| vitamin-b12 | 155 | 76.1% | 0.0% | 6.5% | 17.4% | 0.0% |
| vitamin-d-25-oh | 155 | 76.8% | 0.0% | 6.5% | 16.8% | 0.0% |
| rbc | 120 | 92.5% | 7.5% | 0.0% | 0.0% | 0.0% |
| mch | 125 | 96.8% | 0.0% | 0.0% | 0.8% | 2.4% |
| blood-urea-nitrogen | 80 | 97.5% | 0.0% | 0.0% | 1.3% | 1.3% |
| hs-crp | 105 | 99.0% | 0.0% | 0.0% | 0.0% | 1.0% |
| platelet-count | 105 | 99.0% | 1.0% | 0.0% | 0.0% | 0.0% |
| ast | 135 | 99.3% | 0.0% | 0.0% | 0.0% | 0.7% |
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
| wbc | 130 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| mcv | 135 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## What went wrong, most common first

**141× flag invented | none VFUR**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 149 µmol/L [53, 115] H
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 60 nmol/L [75, 250] L

**116× flag invented | none VURF**
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]  →  read 23 U/L [44, 147] L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]  →  read 0.22 mIU/L [0.4, 4] L
    r5-0v4 [RO plain VURF single]  FOSFATAZA ALCALINA 23 U/L 44 – 147  →  read 23 U/L [44, 147] L

**37× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [70, 99] L
    r5-16v0 [US colon VFRU wide]  HEMOGLOBIN A1C:                      7.3   4.0-5.6 %  →  read 7.3 % [4, 5.6] H
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [, 60] L

**24× false critical | glucose-fasting**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 4.2 mmol/L [3.9, 5.5]
    r5-7v1 [UK fhir:loinc+text VURF wide]  Fasting glucose 4.0 mmol/L  →  read 4 mg/dL [3.9, 5.5]
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 4 mmol/l [3.9, 5.5]

**21× false critical | creatinine-serum**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 149 µmol/L [53, 115] H
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115  →  read 55 µmol/l [53, 115]
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 38 µmol/L [53, 115]

**20× flag invented | HL VURF**
    r5-11v3 [DE fhir:loinc-only VURF wide]  GPT (ALT) 662 U/L  →  read 662 U/L [7, 56] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  GESAMTCHOLESTERIN 268 mg/dL  →  read 268 mg/dL [, 200] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  25-OH-VITAMIN D 22 ng/mL  →  read 22 ng/mL [30, 100] L

**18× unconverted | glucose-fasting | mmol/L**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5  →  read 4.2 mmol/L [3.9, 5.5]
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5  →  read 4.5 mmol/L [3.9, 5.5]
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5  →  read 3.7 mmol/L [3.9, 5.5] L

**18× unconverted | hba1c | mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 30 mmol/mol [20, 38]
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38  →  read 21 mmol/mol [20, 38]
    r5-9v1 [UK glue VFUR wide]  HbA1c (IFCC)                         27mmol/mol   20 - 38  →  read 27 mmol/mol [20, 38]

**16× unconverted | creatinine-serum | µmol/L**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 149 µmol/L [53, 115] H
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)  →  read 38 µmol/L [53, 115]
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115  →  read 217 µmol/L [53, 115] H

**16× unconverted | magnesium-serum | mmol/L**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99  →  read 0.78 mmol/L [0.7, 0.99]
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99  →  read 0.74 mmol/L [0.7, 0.99]
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 0.86 mmol/L [0.7, 0.99]

**16× unconverted | phosphorus-serum | mmol/L**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 1.16 mmol/L [0.81, 1.45]
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45  →  read 0.97 mmol/L [0.81, 1.45]
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)  →  read 1.71 mmol/L [0.81, 1.45]

**16× not on the report | mch | read from "mch"**
    r5-2v0 [ES plain]  mch = 32.6 pg
    r5-2v1 [US plain]  mch = 32.6 g/dL
    r5-2v2 [UK plain]  mch = 326 pg

**15× not on the report | total-protein | read from "total-protein"**
    r5-1v0 [US csv:comma]  total-protein = 3.9 g/dL
    r5-1v1 [UK plain]  total-protein = 39 g/L
    r5-1v3 [ES unitspace]  total-protein = 3.9 g/dL

**15× flag invented | star VFUR**
    r5-1v4 [RO plain VFUR wide]  ERITROCITE                           5,3500   *10^6/uL   4,2000-5,9000  →  read 5.35 Million/uL [4.2, 5.9] H
    r5-1v4 [RO plain VFUR wide]  TESTOSTERON                          899,00   ng/dL   264,00-916,00  →  read 899 ng/dL [264, 916] H
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Urate 440 µmol/L  →  read 440 µmol/L [149, 416] H

**15× flag invented | star VURF**
    r5-5v2 [UK fhir:text-only VURF wide]  GGT 7 U/L  →  read 7 U/L [8, 61] L
    r5-5v2 [UK fhir:text-only VURF wide]  WHITE CELL COUNT 19.0 10*3/uL  →  read 19 Thousand/uL [4, 11] H
    r5-5v2 [UK fhir:text-only VURF wide]  MCV 145.6 fL  →  read 145.6 fL [80, 100] H

**15× flag invented | HL VFUR**
    r5-9v1 [UK glue VFUR wide]  Haematocrit                          0.46L/L   0.36 - 0.50  →  read 0.46 L/L [0.36, 0.5] L
    r5-15v0 [US csv:lowhigh VFUR wide]  GGT,94,U/L,8,61,2026-08-21  →  read 94 U/L [8, 61] H
    r5-15v0 [US csv:lowhigh VFUR wide]  "Folate (Folic Acid), Serum",2.3,ng/mL,3,20,2026-08-21  →  read 2.3 ng/mL [3, 20] L

**14× unconverted | total-protein | g/L**
    r5-9v1 [UK glue VFUR wide]  Total protein                        54   L   g/L   60 - 83  →  read 54 g/L [60, 83] L
    r5-12v1 [UK plain VURF wide]  Total protein                        79   g/L   (60 - 83)  →  read 79 g/L [60, 83]
    r5-14v2 [UK plain VURF wide]  TOTAL PROTEIN                        64   g/L   60-83  →  read 64 g/L [60, 83]

**13× unconverted | uric-acid | µmol/L**
    r5-1v1 [UK plain VFUR single]  Uric acid 190 µmol/L 149 - 416  →  read 190 µmol/L [149, 416]
    r5-9v1 [UK glue VFUR wide]  Uric acid                            399µmol/L   149 - 416  →  read 399 µmol/L [149, 416]
    r5-13v1 [UK plain VFUR wide]  Urate                                291   µmol/L   149 – 416  →  read 291 µmol/L [149, 416]

**13× unconverted | calcium-total | mmol/L**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57  →  read 2.3 mmol/L [2.15, 2.57]
    r5-9v1 [UK glue VFUR wide]  Calcium                              2.37mmol/L   2.15 - 2.57  →  read 2.37 mmol/L [2.15, 2.57]
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57  →  read 2.35 mmol/L [2.15, 2.57]

**13× wrong | hematocrit | point plain | unit L/L**
    r5-2v2 [UK plain VFUR single]  Haematocrit 0.42 L/L 0.36-0.50  →  read 0.42 % [0.36, 0.5] L
    r5-12v1 [UK plain VURF wide]  Haematocrit                          0.47   L/L   (0.36 - 0.50)  →  read 0.47 % [0.36, 0.5]
    r5-17v1 [UK plain VURF wide]  HAEMATOCRIT                          0.32   L/L   (0.36 - 0.50)   *  →  read 0.32 % [0.36, 0.5] L

**13× unconverted | albumin-serum | g/L**
    r5-13v1 [UK plain VFUR wide]  Albumin                              36   g/L   35 – 50  →  read 36 g/L [35, 50]
    r5-14v2 [UK plain VURF wide]  ALBUMIN                              28   g/L   35-50   LOW  →  read 28 g/L [35, 50] L
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Albumin 72 g/L  →  read 72 g/L [35, 50] H

**12× unconverted | hdl-cholesterol | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  HDL CHOLESTEROL                      1.190   mmol/L   >1.030  →  read 1.19 mmol/L [1.03, ]
    r5-9v1 [UK glue VFUR wide]  HDL cholesterol                      1.29mmol/L   > 1.03  →  read 1.29 mmol/L [1.03, ]
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 1.27 mmol/L [1.03, ]

**12× wrong | folate-serum | point plain | unit nmol/L**
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3  →  read 8.2 ng/mL [6.8, 45.3]
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 47.4 ng/mL [6.8, 45.3] H
    r5-15v1 [UK plain VFUR wide]  Serum folate                         5.2   LOW   nmol/L   [6.8 - 45.3]  →  read 5.2 ng/mL [6.8, 45.3] L

**11× wrong | testosterone-total | point plain | unit nmol/L**
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8  →  read 22.1 ng/dL [9.2, 31.8]
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8  →  read 15 ng/dL [9.2, 31.8]
    r5-23v1 [UK plain VFUR tab]  Testosterone	10.5	nmol/L	9.2-31.8  →  read 10.5 ng/dL [9.2, 31.8]

**11× unconverted | total-bilirubin | µmol/L**
    r5-12v1 [UK plain VURF wide]  Bilirubin                            14   µmol/L   (3 - 21)  →  read 14 µmol/L [3, 21]
    r5-14v2 [UK plain VURF wide]  TOTAL BILIRUBIN                      7   µmol/L   3-21  →  read 7 µmol/L [3, 21]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Total bilirubin 32 µmol/L  →  read 32 µmol/L [3, 21] H

**10× unconverted | hemoglobin | g/L**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175  →  read 127 g/L [120, 175]
    r5-9v1 [UK glue VFUR wide]  Haemoglobin                          170g/L   120 - 175  →  read 170 g/L [120, 175]
    r5-12v1 [UK plain VURF wide]  Haemoglobin                          186   g/L   (120 - 175)  →  read 186 g/L [120, 175] H

**10× unconverted | testosterone-total | nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 31.2 nmol/L [9.2, 31.8] H
    r5-13v1 [UK plain VFUR wide]  Testosterone                         10.7   nmol/L   9.2 – 31.8  →  read 10.7 nmol/L [9.2, 31.8]
    r5-14v2 [UK plain VURF wide]  TESTOSTERONE                         10.4   nmol/L   9.2-31.8  →  read 10.4 nmol/L [9.2, 31.8]

**10× range wrong | US tight | two-sided**
    r5-7v0 [US glue VFUR tab]  SODIUM	130	Low	mmol/L	135-145  →  read 130 mmol/L [, 145] L
    r5-10v0 [US plain VFRU tab]  GLUCOSE	67 Low	70-99 mg/dL  →  read 67 mg/dL [, 70] L
    r5-10v0 [US plain VFRU tab]  URIC ACID	1.4 Low	2.5-7.0 mg/dL  →  read 1.4 mg/dL [, 2.5] L

**10× flag invented | star FVUR**
    r5-7v3 [ES fhir:loinc+text FVUR wide]  SODIO 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v3 [ES fhir:loinc+text FVUR wide]  PROTEÍNAS TOTALES 12.6 g/dL  →  read 12.6 g/dL [6, 8.3] H
    r5-7v3 [ES fhir:loinc+text FVUR wide]  HCM 35.9 pg  →  read 35.9 pg [27, 33] H

**10× unconverted | ldl-cholesterol | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  LDL CHOLESTEROL                      3.93   HIGH   mmol/L   <2.60  →  read 3.93 mmol/L [, 2.6] H
    r5-9v1 [UK glue VFUR wide]  LDL cholesterol                      2.1mmol/L   <= 2.6  →  read 2.1 mmol/L [, 2.6]
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6  →  read 1.6 mmol/L [, 2.6]

**10× wrong | mchc | point plain | unit g/L**
    r5-10v1 [UK plain VFUR wide]  MCHC                                 291   L   g/L   320 – 360  →  read 291 g/dL [320, 360] L
    r5-12v1 [UK plain VURF wide]  MCHC                                 327   g/L   (320 - 360)  →  read 327 g/dL [320, 360]
    r5-21v1 [UK plain VURF wide]  MCHC                                 323   g/L   320 - 360  →  read 323 g/dL [320, 360]

**10× wrong | vitamin-d-25-oh | point plain | unit nmol/L**
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250  →  read 95 ng/mL [75, 250]
    r5-11v2 [UK plain VURF single]  25-OH VITAMIN D 55 nmol/L 75 – 250  →  read 55 ng/mL [75, 250] L
    r5-15v1 [UK plain VFUR wide]  Vitamin D                            107   nmol/L   [75 - 250]  →  read 107 ng/mL [75, 250]

**10× wrong | vitamin-b12 | point plain | unit pmol/L**
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664  →  read 501 pg/mL [148, 664]
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 94 pg/mL [148, 664] L
    r5-15v1 [UK plain VFUR wide]  Vitamin B12                          418   pmol/L   [148 - 664]  →  read 418 pg/mL [148, 664]

**10× wrong | free-t3 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)  →  read 5.7 pg/mL [3.5, 6.5]
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H  →  read 9.4 pg/mL [3.5, 6.5] H
    r5-21v1 [UK plain VURF wide]  Free T3                              4.9   pmol/L   3.5 - 6.5  →  read 4.9 pg/mL [3.5, 6.5]

**10× unconverted | free-t4 | pmol/L**
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2  →  read 18.4 pmol/L [10.3, 23.2]
    r5-26v1 [US csv:lowhigh VFRU wide]  "T4,Free(Direct)",23.0,pmol/L,10.3,23.2,2026-07-02  →  read 23 pmol/L [10.3, 23.2]
    r5-26v2 [UK plain VFUR single]  Free T4 23.0 pmol/L (10.3 - 23.2)  →  read 23 pmol/L [10.3, 23.2]

**9× unconverted | vitamin-d-25-oh | nmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 60 nmol/L [75, 250] L
    r5-14v2 [UK plain VURF wide]  25-OH VITAMIN D                      225   nmol/L   75-250  →  read 225 nmol/L [75, 250]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Vitamin D 102 nmol/L  →  read 102 nmol/L [75, 250]

**9× unconverted | folate-serum | nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 34.7 nmol/L [6.8, 45.3]
    r5-13v1 [UK plain VFUR wide]  Folate                               22.4   nmol/L   6.8 – 45.3  →  read 22.4 nmol/L [6.8, 45.3]
    r5-14v2 [UK plain VURF wide]  FOLATE                               10.9   nmol/L   6.8-45.3  →  read 10.9 nmol/L [6.8, 45.3]

**9× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**9× not on the report | mcv | read from "mcv"**
    r5-7v0 [US glue]  mcv = 35.9 fL
    r5-7v1 [UK fhir:loinc+text]  mcv = 35.9 fL
    r5-7v2 [DE plain]  mcv = 35.9 fL

**9× flag missed | plusminus VFUR**
    r5-9v2 [DE plain VFUR wide]  Natrium                              133   -   mmol/l   135 - 145  →  read 133 mmol/l [, 145]
    r5-9v2 [DE plain VFUR wide]  Kalium                               2,8   -   mmol/l   3,5 - 5,1  →  read 2.8 mmol/l [3.5, 5.1]
    r5-9v2 [DE plain VFUR wide]  Gesamtprotein                        54   -   g/l   60 - 83  →  read 54 g/l [60, 83]

**9× flag missed | HL VFUR**
    r5-12v3 [ES plain VFUR tab]  Creatinina	0,43	L	mg/dL	[0,60 - 1,30]  →  read 0.43 mg/dL [0.6, 1.3]
    r5-12v3 [ES plain VFUR tab]  Sodio	76	L	mmol/L	[135 - 145]  →  read 76 mmol/L [135, 145]
    r5-20v3 [ES wrap VFUR single]  T3 LIBRE 2,1 L pg/mL 2,3 – 4,2  →  read 2.1 pg/mL [2.3, 4.2]

**9× flag invented | arrows VFUR**
    r5-23v4 [RO fhir:text-only VFUR wide]  Creatinina 4.49 mg/dL  →  read 4.49 mg/dL [0.6, 1.3] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Sodiu 197 mmol/L  →  read 197 mmol/L [135, 145] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Potasiu seric 3.4 mmol/L  →  read 3.4 mmol/L [3.5, 5.1] L

**8× unconverted | serum-iron | µmol/L**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4  →  read 19 µmol/L [9, 30.4]
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4  →  read 16.5 µmol/L [9, 30.4]
    r5-26v1 [US csv:lowhigh VFRU wide]  Iron,10.2,µmol/L,9,30.4,2026-07-02  →  read 10.2 µmol/L [9, 30.4]

**8× unconverted | vitamin-b12 | pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 556 pmol/L [148, 664]
    r5-13v1 [UK plain VFUR wide]  Vitamin B12                          399   pmol/L   148 – 664  →  read 399 pmol/L [148, 664]
    r5-14v2 [UK plain VURF wide]  VITAMIN B12                          185   pmol/L   148-664  →  read 185 pmol/L [148, 664]

**8× wrong | total-bilirubin | point plain | unit µmol/L**
    r5-2v2 [UK plain VFUR single]  Total bilirubin 10 µmol/L 3-21  →  read 10 mg/dL [3, 21]
    r5-11v2 [UK plain VURF single]  TOTAL BILIRUBIN 7 µmol/L 3 – 21  →  read 7 mg/dL [3, 21]
    r5-15v1 [UK plain VFUR wide]  Total bilirubin                      12   µmol/L   [3 - 21]  →  read 12 mg/dL [3, 21]

**8× wrong | hemoglobin | point plain | unit g/L**
    r5-2v2 [UK plain VFUR single]  Haemoglobin 152 g/L 120-175  →  read 152 g/dL [120, 175]
    r5-10v1 [UK plain VFUR wide]  Haemoglobin                          140   g/L   120 – 175  →  read 140 g/dL [120, 175]
    r5-17v1 [UK plain VURF wide]  HAEMOGLOBIN                          94   g/L   (120 - 175)   *  →  read 94 g/dL [120, 175] L

**8× unconverted | total-cholesterol | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  TOTAL CHOLESTEROL                    3.49   mmol/L   <= 5.20  →  read 3.49 mmol/L [, 5.2]
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2  →  read 4.4 mmol/L [, 5.2]
    r5-19v1 [UK fhir:loinc+text VFUR wide]  Cholesterol 5.1 mmol/L  →  read 5.1 mmol/L [, 5.2]

**8× unconverted | triglycerides | mmol/L**
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690  →  read 1.332 mmol/L [, 1.69]
    r5-9v1 [UK glue VFUR wide]  Triglycerides                        1.39mmol/L   <= 1.69  →  read 1.39 mmol/L [, 1.69]
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69  →  read 1.91 mmol/L [, 1.69] H

**8× not on the report | total-cholesterol | read from "total-cholesterol"**
    r5-10v3 [ES twocol]  total-cholesterol = 60 mg/dL
    r5-16v2 [DE plain]  total-cholesterol = 82 mg/dl
    r5-16v3 [ES plain]  total-cholesterol = 82 mg/dL

**8× unconverted | free-t3 | pmol/L**
    r5-14v2 [UK plain VURF wide]  FREE T3                              2.5   pmol/L   3.5-6.5   LOW  →  read 2.5 pmol/L [3.5, 6.5] L
    r5-28v2 [UK glue VFUR wide]  Free T3                              2.9   LOW   pmol/L   3.5-6.5  →  read 2.9 pmol/L [3.5, 6.5] L
    r5-33v1 [UK plain VURF single]  Free T3 4.8 pmol/L [3.5 - 6.5]  →  read 4.8 pmol/L [3.5, 6.5]

**8× flag invented | words VFUR**
    r5-25v1 [US csv:lowhigh VFUR wide]  WHITE BLOOD CELL COUNT,3.4,K/uL,4,11,2026-10-19  →  read 3.4 Thousand/uL [4, 11] L
    r5-25v1 [US csv:lowhigh VFUR wide]  MCH,39.3,pg,27,33,2026-10-19  →  read 39.3 pg [27, 33] H
    r5-25v1 [US csv:lowhigh VFUR wide]  "T4,Free(Direct)",1.99,ng/dL,0.8,1.8,2026-10-19  →  read 1.99 ng/dL [0.8, 1.8] H

**7× miss | mchc | "CHCM"**
    r5-2v0 [ES plain VFUR wide]  CHCM                                 32,6   g/dL   (32,0 - 36,0)
    r5-4v4 [ES unitspace VURF wide]  CHCM                                 35,00   g / dL   (32,00 - 36,00)
    r5-5v4 [ES twocol VFUR wide]  CHCM                                 18,300   L   g/dL   [32,000 - 36,000]

**7× date wrong | UK lines**
    r5-8v0  want 2026-05-11 read 2026-11-05
    r5-23v1  want 2026-02-10 read 2026-10-02
    r5-29v1  want 2026-12-05 read 2026-05-12

**6× flag invented | arrows VURF**
    r5-0v3 [ES fhir:loinc+text VURF wide]  Fosfatasa alcalina 23 U/L  →  read 23 U/L [44, 147] L
    r5-0v3 [ES fhir:loinc+text VURF wide]  TSH 0.22 m[IU]/L  →  read 0.22 mIU/L [0.4, 4] L
    r5-21v4 [RO fhir:loinc+text VURF wide]  NUMĂR DE ERITROCITE 6.31 M/uL  →  read 6.31 Thousand/uL [4.2, 5.9] H

**6× not on the report | mchc | read from "mchc"**
    r5-1v2 [DE plain]  mchc = 32 g/dL
    r5-1v3 [ES unitspace]  mchc = 31.1 g/dL
    r5-1v4 [RO plain]  mchc = 31.1 g/dL

**6× unconverted | glucose-fasting | mmol/l**
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 4 mmol/l [3.9, 5.5]
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5  →  read 4.5 mmol/l [3.9, 5.5]
    r5-12v2 [DE leaders VFUR single]  GLUCOSE ........................... 5,2 mmol/l (3,9 - 5,5)  →  read 5.2 mmol/l [3.9, 5.5]

**6× range wrong | DE bracket | two-sided**
    r5-10v2 [DE plain VFUR wide]  Glucose                              67   -   mg/dl   [70 - 99]  →  read 67 mg/dl [, 99]
    r5-33v2 [DE csv:semicolon VURF wide]  TSH;2,25;µU/ml;[0,40 - 4,00]  →  read 2.25 mIU/L [0, 4]
    r5-50v2 [DE plain VFUR wide]  AP                                   153   H   U/l   [44 - 147]  →  read 153 U/l [44, ] H

**5× not on the report | hematocrit | read from "hematocrit"**
    r5-1v2 [DE plain]  hematocrit = 45 %
    r5-1v3 [ES unitspace]  hematocrit = 84.6 %
    r5-1v4 [RO plain]  hematocrit = 84.6 %

**5× flag missed | plusminus VURF**
    r5-4v3 [DE plain VURF wide]  ALT (GPT)                            4,00   U/l   (7,00 - 56,00)   -  →  read 4 U/L [7, 56]
    r5-4v3 [DE plain VURF wide]  Leukozyten                           2,400   Tsd/µl   (4,000 - 11,000)   -  →  read 2.4 Thousand/uL [4, 11]
    r5-4v3 [DE plain VURF wide]  Hämatokrit                           23,800   %   (36,000 - 50,000)   -  →  read 23.8 % [36, 50]

**5× not on the report | phosphorus-serum | read from "phosphorus-serum"**
    r5-7v1 [UK fhir:loinc+text]  phosphorus-serum = 126 mg/dL
    r5-34v1 [UK plain]  phosphorus-serum = 66 g/L
    r5-53v0 [US leaders]  phosphorus-serum = 0 mg/dL

**5× unconverted | creatinine-serum | µmol/l**
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115  →  read 55 µmol/l [53, 115]
    r5-12v2 [DE leaders VFUR single]  KREATININ ......................... 38 - µmol/l (53 - 115)  →  read 38 µmol/l [53, 115]
    r5-13v2 [DE leaders VURF wide]  Kreatinin .........................   217   µmol/l   [53 - 115]   ↑  →  read 217 µmol/l [53, 115] H

**5× unconverted | uric-acid | µmol/l**
    r5-7v2 [DE plain VFUR wide]  Harnsäure                            190   µmol/l   149-416  →  read 190 µmol/l [149, 416]
    r5-9v2 [DE plain VFUR wide]  Harnsäure                            399   µmol/l   149 - 416  →  read 399 µmol/l [149, 416]
    r5-13v2 [DE leaders VURF wide]  Harnsäure .........................   291   µmol/l   [149 - 416]  →  read 291 µmol/l [149, 416]

**5× unconverted | calcium-total | mmol/l**
    r5-7v2 [DE plain VFUR wide]  Kalzium                              2,32   mmol/l   2,15-2,57  →  read 2.32 mmol/l [2.15, 2.57]
    r5-9v2 [DE plain VFUR wide]  Kalzium                              2,37   mmol/l   2,15 - 2,57  →  read 2.37 mmol/l [2.15, 2.57]
    r5-13v2 [DE leaders VURF wide]  Calcium ...........................   3,77   mmol/l   [2,15 - 2,57]   ↑  →  read 3.77 mmol/l [2.15, 2.57] H

**5× wrong | free-t4 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)  →  read 15.8 ng/dL [10.3, 23.2]
    r5-18v2 [UK plain VURF wide]  Free T4                              13.6   pmol/L   10.3 – 23.2  →  read 13.6 ng/dL [10.3, 23.2]
    r5-23v1 [UK plain VFUR tab]  Free T4	19.4	pmol/L	10.3-23.2  →  read 19.4 ng/dL [10.3, 23.2]

**5× not on the report | free-t4 | read from "free-t4"**
    r5-14v0 [RO leaders]  free-t4 = 1.6 pg/mL
    r5-14v1 [US plain]  free-t4 = 1.6 pg/mL
    r5-30v1 [US wrap]  free-t4 = 2.7 ng/dL

**4× miss | mchc | "MCHC"**
    r5-2v1 [US plain VFUR wide]  MCHC                                 32.6   g/dL   32.0-36.0
    r5-2v2 [UK plain VFUR single]  MCHC 326 g/L 320-360
    r5-22v1 [UK plain VURF tab]  MCHC	492	g/L	320 - 360	HIGH

**4× wrong | total-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  Total cholesterol 4.8 mmol/L < 5.2  →  read 4.8 mg/dL [, 5.2]
    r5-11v2 [UK plain VURF single]  TOTAL CHOLESTEROL 6.9 mmol/L <5.2  →  read 6.9 mg/dL [, 5.2] H
    r5-38v0 [UK plain VFUR wide]  TOTAL CHOLESTEROL                    3.4   mmol/L   <5.2  →  read 3.4 mg/dL [, 5.2]

**4× wrong | ldl-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  LDL cholesterol 2.5 mmol/L <= 2.6  →  read 2.5 mg/dL [, 2.6]
    r5-11v2 [UK plain VURF single]  LDL CHOLESTEROL 2.3 mmol/L <= 2.6  →  read 2.3 mg/dL [, 2.6]
    r5-38v0 [UK plain VFUR wide]  LDL CHOLESTEROL                      2.0   mmol/L   <2.6  →  read 2 mg/dL [, 2.6]

**4× wrong | hdl-cholesterol | point plain | unit mmol/L**
    r5-2v2 [UK plain VFUR single]  HDL cholesterol 1.09 mmol/L > 1.03  →  read 1.09 mg/dL [1.03, ]
    r5-11v2 [UK plain VURF single]  HDL CHOLESTEROL 1.29 mmol/L > 1.03  →  read 1.29 mg/dL [1.03, ]
    r5-38v0 [UK plain VFUR wide]  HDL CHOLESTEROL                      1.71   mmol/L   > 1.03  →  read 1.71 mg/dL [1.03, ]

**4× flag invented | words VFRU**
    r5-4v1 [US fhir:loinc-only VFRU wide]  ALT (SGPT) 4 U/L  →  read 4 U/L [7, 56] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  WBC 2.4 10*3/uL  →  read 2.4 Thousand/uL [4, 11] L
    r5-4v1 [US fhir:loinc-only VFRU wide]  HEMATOCRIT 23.8 %  →  read 23.8 % [36, 50] L

**4× wrong | total-bilirubin | comma plain | unit µmol/l**
    r5-5v3 [DE plain VURF wide]  Gesamtbilirubin                      9   µmol/l   3 - 21  →  read 9 mg/dL [3, 21]
    r5-17v2 [DE plain VFUR wide]  Gesamtbilirubin                      17,1   µmol/l   [3,0 - 21,0]  →  read 17.1 mg/dL [3, 21]
    r5-41v3 [DE plain VURF wide]  GESAMTBILIRUBIN                      10   µmol/l   3-21  →  read 10 mg/dL [3, 21]

**4× wrong | hemoglobin | comma plain | unit g/l**
    r5-5v3 [DE plain VURF wide]  Hämoglobin                           216   g/l   120 - 175   ↑  →  read 216 g/dL [120, 175] H
    r5-17v2 [DE plain VFUR wide]  Hämoglobin                           94,0   g/l   [120,0 - 175,0]  →  read 94 g/dL [120, 175] L
    r5-40v0 [DE plain VURF tab]  Hämoglobin	153	g/l	120 – 175  →  read 153 g/dL [120, 175]

**4× wrong | hematocrit | comma plain | unit L/l**
    r5-5v3 [DE plain VURF wide]  Hämatokrit                           0,50   L/l   0,36 - 0,50  →  read 0.5 % [0.36, 0.5]
    r5-7v2 [DE plain VFUR wide]  Hämatokrit                           0,49   L/l   0,36-0,50  →  read 0.49 % [0.36, 0.5]
    r5-17v2 [DE plain VFUR wide]  Hämatokrit                           0,315   L/l   [0,360 - 0,500]  →  read 0.315 % [0.36, 0.5] L

**4× wrong | vitamin-b12 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 591 pg/mL [148, 664]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 777 pg/mL [148, 664] H
    r5-46v2 [DE plain VURF wide]  Vitamin B12                          110,0   pmol/l   (148,0 - 664,0)  →  read 110 pg/mL [148, 664] L

**4× wrong | testosterone-total | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 17.2 ng/dL [9.2, 31.8]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 13.8 ng/dL [9.2, 31.8]
    r5-46v2 [DE plain VURF wide]  Testosteron                          20,58   nmol/l   (9,20 - 31,80)  →  read 20.58 ng/dL [9.2, 31.8]

**4× unconverted | magnesium-serum | mmol/l**
    r5-7v2 [DE plain VFUR wide]  Magnesium                            0,74   mmol/l   0,70-0,99  →  read 0.74 mmol/l [0.7, 0.99]
    r5-12v2 [DE leaders VFUR single]  MAGNESIUM ......................... 0,86 mmol/l (0,70 - 0,99)  →  read 0.86 mmol/l [0.7, 0.99]
    r5-13v2 [DE leaders VURF wide]  Magnesium .........................   0,78   mmol/l   [0,70 - 0,99]  →  read 0.78 mmol/l [0.7, 0.99]

**4× unconverted | total-protein | g/l**
    r5-7v2 [DE plain VFUR wide]  Gesamtprotein                        126   ↑   g/l   60-83  →  read 126 g/l [60, 83] H
    r5-9v2 [DE plain VFUR wide]  Gesamtprotein                        54   -   g/l   60 - 83  →  read 54 g/l [60, 83]
    r5-12v2 [DE leaders VFUR single]  GESAMTEIWEISS ..................... 79 g/l (60 - 83)  →  read 79 g/l [60, 83]

**4× unconverted | albumin-serum | g/l**
    r5-7v2 [DE plain VFUR wide]  Albumin                              36   g/l   35-50  →  read 36 g/l [35, 50]
    r5-13v2 [DE leaders VURF wide]  Albumin ...........................   36   g/l   [35 - 50]  →  read 36 g/l [35, 50]
    r5-49v2 [DE glue VURF single]  Albumin 38g/l (35 - 50)  →  read 38 g/l [35, 50]

**4× unconverted | hemoglobin | g/l**
    r5-7v2 [DE plain VFUR wide]  Hämoglobin                           166   g/l   120-175  →  read 166 g/l [120, 175]
    r5-9v2 [DE plain VFUR wide]  Hämoglobin                           170   g/l   120 - 175  →  read 170 g/l [120, 175]
    r5-12v2 [DE leaders VFUR single]  HÄMOGLOBIN ........................ 186 + g/l (120 - 175)  →  read 186 g/l [120, 175] H

**4× wrong | hba1c | point plain | unit mmol/mol**
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 37 % [20, 38]
    r5-26v2 [UK plain VFUR single]  HbA1c 23 mmol/mol (20 - 38)  →  read 23 % [20, 38]
    r5-38v0 [UK plain VFUR wide]  HBA1C                                16   LOW   mmol/mol   (20 - 38)  →  read 16 % [, 38] L

…and 293 smaller groups.
