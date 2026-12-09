# Lab-report reader stress test

300 generated reports, 4950 rows with a known answer, seed 5. Read in 3273.6 s (10911.9 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 356 | 7.2% | 6.50–7.95% |
| unit | 0 | 0.0% | 0.00–0.08% |
| unconverted | 0 | 0.0% | 0.00–0.08% |
| wrong | 1 | 0.020% | 0.00–0.11% |
| miss | 4593 | 92.8% | 92.03–93.48% |

- **Critical values:** 3 of 60 caught (5.0%, interval 1.71–13.70%); 57 lost because the row was not read, 0 because it was misread. False critical alarms: 0.
- **Rows that are not on the report:** 0 (of 357 rows read).
- **Lab's flag:** ok 334, invented 11, missed 11.
- **Reference range:** ok 351, wrong 2, missed 3.
- **Collection date:** missed 236, ok 43.
- **Wrong values printed in a unit that needs converting:** 0 of 1 (0.0%).
- **Format invariance** (5 printings of each set of results): of 990 markers, read right in every printing 1 (0.1%), right in some printings but not others 184 (18.6%), never right 805. Critical results caught in every printing: 0 of 12; caught in some printings only: 2.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 990 | 0.2% | 0.0% | 0.0% | 0.0% | 99.8% |
| DE | 990 | 5.3% | 0.0% | 0.0% | 0.0% | 94.7% |
| ES | 990 | 8.3% | 0.0% | 0.0% | 0.0% | 91.7% |
| US | 990 | 11.1% | 0.0% | 0.0% | 0.0% | 88.9% |
| RO | 990 | 11.1% | 0.0% | 0.0% | 0.1% | 88.8% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 4061 | 6.7% | 0.0% | 0.0% | 0.0% | 93.3% |
| csv | 434 | 7.6% | 0.0% | 0.0% | 0.0% | 92.4% |
| fhir | 455 | 10.8% | 0.0% | 0.0% | 0.2% | 89.0% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| fhir:text-only | 154 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| csv:semicolon | 252 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| csv:comma | 74 | 2.7% | 0.0% | 0.0% | 0.0% | 97.3% |
| unitspace | 296 | 4.7% | 0.0% | 0.0% | 0.0% | 95.3% |
| plain | 2382 | 5.5% | 0.0% | 0.0% | 0.0% | 94.5% |
| twocol | 441 | 6.8% | 0.0% | 0.0% | 0.0% | 93.2% |
| fhir:loinc+text | 213 | 9.4% | 0.0% | 0.0% | 0.5% | 90.1% |
| leaders | 223 | 9.9% | 0.0% | 0.0% | 0.0% | 90.1% |
| glue | 348 | 10.6% | 0.0% | 0.0% | 0.0% | 89.4% |
| wrap | 253 | 10.7% | 0.0% | 0.0% | 0.0% | 89.3% |
| colon | 118 | 11.9% | 0.0% | 0.0% | 0.0% | 88.1% |
| csv:lowhigh | 108 | 28.7% | 0.0% | 0.0% | 0.0% | 71.3% |
| fhir:loinc-only | 88 | 33.0% | 0.0% | 0.0% | 0.0% | 67.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1246 | 0.2% | 0.0% | 0.0% | 0.0% | 99.8% |
| conventional | 3704 | 9.6% | 0.0% | 0.0% | 0.027% | 90.4% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2609 | 6.9% | 0.0% | 0.0% | 0.038% | 93.1% |
| comma | 2341 | 7.6% | 0.0% | 0.0% | 0.0% | 92.4% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 434 | 1.6% | 0.0% | 0.0% | 0.0% | 98.4% |
| wide | 3312 | 7.2% | 0.0% | 0.0% | 0.030% | 92.7% |
| single | 1204 | 9.1% | 0.0% | 0.0% | 0.0% | 90.9% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| FVUR | 114 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| VFRU | 481 | 6.4% | 0.0% | 0.0% | 0.0% | 93.6% |
| VURF | 1701 | 7.3% | 0.0% | 0.0% | 0.0% | 92.7% |
| VFUR | 2654 | 7.6% | 0.0% | 0.0% | 0.038% | 92.4% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| creatinine-serum | 90 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| uric-acid | 90 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| calcium-total | 90 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| hba1c | 105 | 1.0% | 0.0% | 0.0% | 0.0% | 99.0% |
| sodium-serum | 105 | 1.0% | 0.0% | 0.0% | 0.0% | 99.0% |
| hs-crp | 105 | 1.0% | 0.0% | 0.0% | 0.0% | 99.0% |
| transferrin-saturation | 100 | 1.0% | 0.0% | 0.0% | 0.0% | 99.0% |
| glucose-fasting | 95 | 1.1% | 0.0% | 0.0% | 0.0% | 98.9% |
| potassium-serum | 95 | 1.1% | 0.0% | 0.0% | 0.0% | 98.9% |
| magnesium-serum | 95 | 1.1% | 0.0% | 0.0% | 0.0% | 98.9% |
| chloride-serum | 90 | 1.1% | 0.0% | 0.0% | 0.0% | 98.9% |
| phosphorus-serum | 90 | 1.1% | 0.0% | 0.0% | 0.0% | 98.9% |
| albumin-serum | 90 | 1.1% | 0.0% | 0.0% | 0.0% | 98.9% |
| total-protein | 90 | 1.1% | 0.0% | 0.0% | 0.0% | 98.9% |
| egfr | 85 | 1.2% | 0.0% | 0.0% | 0.0% | 98.8% |
| blood-urea-nitrogen | 80 | 1.3% | 0.0% | 0.0% | 0.0% | 98.8% |
| rbc | 120 | 5.0% | 0.0% | 0.0% | 0.0% | 95.0% |
| wbc | 130 | 5.4% | 0.0% | 0.0% | 0.0% | 94.6% |
| serum-iron | 90 | 5.6% | 0.0% | 0.0% | 1.1% | 93.3% |
| platelet-count | 105 | 5.7% | 0.0% | 0.0% | 0.0% | 94.3% |
| ferritin | 95 | 6.3% | 0.0% | 0.0% | 0.0% | 93.7% |
| mchc | 125 | 6.4% | 0.0% | 0.0% | 0.0% | 93.6% |
| free-t4 | 125 | 6.4% | 0.0% | 0.0% | 0.0% | 93.6% |
| tsh | 140 | 7.9% | 0.0% | 0.0% | 0.0% | 92.1% |
| testosterone-total | 170 | 8.2% | 0.0% | 0.0% | 0.0% | 91.8% |
| hemoglobin | 140 | 8.6% | 0.0% | 0.0% | 0.0% | 91.4% |
| mch | 125 | 8.8% | 0.0% | 0.0% | 0.0% | 91.2% |
| vitamin-b12 | 155 | 9.0% | 0.0% | 0.0% | 0.0% | 91.0% |
| hematocrit | 120 | 9.2% | 0.0% | 0.0% | 0.0% | 90.8% |
| free-t3 | 145 | 9.7% | 0.0% | 0.0% | 0.0% | 90.3% |
| mcv | 135 | 10.4% | 0.0% | 0.0% | 0.0% | 89.6% |
| triglycerides | 95 | 10.5% | 0.0% | 0.0% | 0.0% | 89.5% |
| folate-serum | 160 | 10.6% | 0.0% | 0.0% | 0.0% | 89.4% |
| hdl-cholesterol | 130 | 10.8% | 0.0% | 0.0% | 0.0% | 89.2% |
| vitamin-d-25-oh | 155 | 11.0% | 0.0% | 0.0% | 0.0% | 89.0% |
| ldl-cholesterol | 120 | 12.5% | 0.0% | 0.0% | 0.0% | 87.5% |
| alt | 175 | 12.6% | 0.0% | 0.0% | 0.0% | 87.4% |
| ggt | 150 | 13.3% | 0.0% | 0.0% | 0.0% | 86.7% |
| ast | 135 | 14.1% | 0.0% | 0.0% | 0.0% | 85.9% |
| alp | 160 | 14.4% | 0.0% | 0.0% | 0.0% | 85.6% |
| total-cholesterol | 105 | 15.2% | 0.0% | 0.0% | 0.0% | 84.8% |
| total-bilirubin | 150 | 15.3% | 0.0% | 0.0% | 0.0% | 84.7% |

## What went wrong, most common first

**95× miss | tsh | "TSH"**
    r5-0v0 [US twocol VFRU wide]  TSH                                  0.22 L   0.40-4.00 mIU/L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]
    r5-4v0 [RO twocol VURF wide]  TSH                                  3,33   µUI/mL   [0,40 - 4,00]

**73× miss | ggt | "GGT"**
    r5-0v0 [US twocol VFRU wide]  GGT                                  25   8-61 U/L
    r5-0v2 [DE twocol VURF tab]  GGT	25	U/l	[8 - 61]
    r5-2v0 [ES plain VFUR wide]  GGT                                  6   U/L   (8 - 61)

**64× miss | mcv | "MCV"**
    r5-1v1 [UK plain VFUR single]  MCV 84.6 fL 80.0 - 100.0
    r5-1v2 [DE plain VFUR wide]  MCV                                  84,60   fl   80,00 – 100,00
    r5-2v1 [US plain VFUR wide]  MCV                                  89.5   fL   80.0-100.0

**60× miss | mch | "MCH"**
    r5-1v1 [UK plain VFUR single]  MCH 31.1 pg 27.0 - 33.0
    r5-1v2 [DE plain VFUR wide]  MCH                                  31,10   pg   27,00 – 33,00
    r5-6v1 [US glue VFRU wide]  MCH                                  27.2   27.0-33.0 pg

**60× miss | mchc | "MCHC"**
    r5-2v1 [US plain VFUR wide]  MCHC                                 32.6   g/dL   32.0-36.0
    r5-2v2 [UK plain VFUR single]  MCHC 326 g/L 320-360
    r5-2v3 [DE plain VFUR wide]  MCHC                                 32,6   g/dl   (32,0 - 36,0)

**47× date missed | DE lines**
    r5-0v2  want 2026-06-06 read null
    r5-1v2  want 2026-02-02 read null
    r5-2v3  want 2026-08-03 read null

**45× date missed | UK lines**
    r5-1v1  want 2026-02-02 read null
    r5-2v2  want 2026-08-03 read null
    r5-4v2  want 2026-04-21 read null

**44× date missed | US lines**
    r5-0v0  want 2026-06-06 read null
    r5-2v1  want 2026-08-03 read null
    r5-3v1  want 2026-03-27 read null

**42× miss | vitamin-b12 | "Vitamin B12"**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664
    r5-1v2 [DE plain VFUR wide]  Vitamin B12                          754,0   pg/ml   200,0 – 900,0
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664

**41× miss | hba1c | "HbA1c"**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38
    r5-1v2 [DE plain VFUR wide]  HbA1c                                4,90   %   4,00 – 5,60
    r5-1v3 [ES unitspace VURF wide]  HbA1c                                4,9   %   4,0 – 5,6

**38× date missed | ES lines**
    r5-1v3  want 2026-02-02 read null
    r5-2v0  want 2026-08-03 read null
    r5-3v3  want 2026-03-27 read null

**36× date missed | RO lines**
    r5-1v4  want 2026-02-02 read null
    r5-2v4  want 2026-08-03 read null
    r5-3v4  want 2026-03-27 read null

**31× miss | vitamin-b12 | "Vitamina B12"**
    r5-1v3 [ES unitspace VURF wide]  Vitamina B12                         754   pg / mL   200 – 900
    r5-3v3 [ES plain VURF single]  Vitamina B12 411 pg/mL 200 - 900
    r5-5v4 [ES twocol VFUR wide]  Vitamina B12                         801,00   pg/mL   [200,00 - 900,00]

**30× miss | magnesium-serum | "Magnesium"**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99
    r5-1v2 [DE plain VFUR wide]  Magnesium                            1,90   mg/dl   1,70 – 2,40
    r5-7v2 [DE plain VFUR wide]  Magnesium                            0,74   mmol/l   0,70-0,99

**29× miss | testosterone-total | "Testosterone"**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8
    r5-6v2 [UK unitspace VURF single]  Testosterone 6.4 nmol / L 9.2 - 31.8 *
    r5-7v0 [US glue VFUR tab]  Testosterone	399ng/dL	264-916

**28× miss | vitamin-b12 | "VITAMIN B12"**
    r5-3v1 [US plain VFRU wide]  VITAMIN B12                          411   200 - 900 pg/mL
    r5-5v1 [US plain VFRU wide]  VITAMIN B12                          801   200 - 900 pg/mL
    r5-6v1 [US glue VFRU wide]  VITAMIN B12                          1128 H   200-900 pg/mL

**27× miss | alt | "GPT (ALT)"**
    r5-0v2 [DE twocol VURF tab]  GPT (ALT)	47	U/l	[7 - 56]
    r5-2v0 [ES plain VFUR wide]  GPT (ALT)                            53   U/L   (7 - 56)
    r5-4v4 [ES unitspace VURF wide]  GPT (ALT)                            4,0   U / L   (7,0 - 56,0)

**27× miss | ferritin | "Ferritin"**
    r5-0v2 [DE twocol VURF tab]  Ferritin	260	µg/l	[30 - 300]
    r5-1v1 [UK plain VFUR single]  Ferritin 150 µg/L 30 - 300
    r5-1v2 [DE plain VFUR wide]  Ferritin                             150,0   ng/ml   30,0 – 300,0

**27× miss | albumin-serum | "Albumin"**
    r5-1v1 [UK plain VFUR single]  Albumin 39 g/L 35 - 50
    r5-1v2 [DE plain VFUR wide]  Albumin                              3,90   g/dl   3,50 – 5,00
    r5-7v0 [US glue VFUR tab]  Albumin	3.6g/dL	3.5-5.0

**26× miss | testosterone-total | "Testosteron"**
    r5-1v2 [DE plain VFUR wide]  Testosteron                          899,0   ng/dl   264,0 – 916,0
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8
    r5-6v0 [RO glue VFUR wide]  Testosteron                          183   ↓   ng/dl   264 – 916

**26× miss | alt | "ALT"**
    r5-2v1 [US plain VFUR wide]  ALT                                  53   U/L   7-56
    r5-4v2 [UK twocol VURF wide]  ALT                                  4   U/L   (7 - 56)   LOW
    r5-10v0 [US plain VFRU tab]  ALT	27	7-56 U/L

**25× miss | alt | "ALT (GPT)"**
    r5-2v3 [DE plain VFUR wide]  ALT (GPT)                            53   U/l   (7 - 56)
    r5-3v3 [ES plain VURF single]  ALT (GPT) 43 U/L 7 - 56
    r5-4v3 [DE plain VURF wide]  ALT (GPT)                            4,00   U/l   (7,00 - 56,00)   -

**24× miss | ast | "AST"**
    r5-2v1 [US plain VFUR wide]  AST                                  38   U/L   10-40
    r5-2v2 [UK plain VFUR single]  AST 38 U/L 10-40
    r5-4v2 [UK twocol VURF wide]  AST                                  14   U/L   (10 - 40)

**23× miss | alp | "ALKALINE PHOSPHATASE"**
    r5-0v0 [US twocol VFRU wide]  ALKALINE PHOSPHATASE                 23 L   44-147 U/L
    r5-3v1 [US plain VFRU wide]  ALKALINE PHOSPHATASE                 68   44 - 147 U/L
    r5-5v1 [US plain VFRU wide]  ALKALINE PHOSPHATASE                 97   44 - 147 U/L

**23× miss | egfr | "eGFR"**
    r5-1v1 [UK plain VFUR single]  eGFR 107 mL/min/1.73m2 > 60
    r5-9v1 [UK glue VFUR wide]  eGFR                                 63mL/min/1.73m2   >= 60
    r5-9v4 [RO plain VURF wide]  eGFR                                 63   mL/min/1.73m2   >60

**23× miss | hemoglobin | "Hemoglobina"**
    r5-1v3 [ES unitspace VURF wide]  Hemoglobina                          12,7   g / dL   12,0 – 17,5
    r5-2v0 [ES plain VFUR wide]  Hemoglobina                          15,2   g/dL   (12,0 - 17,5)
    r5-2v4 [RO glue VURF single]  Hemoglobina 15.200g/dl [12.000 - 17.500]

**22× miss | calcium-total | "Calcium"**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57
    r5-7v0 [US glue VFUR tab]  Calcium	9.3mg/dL	8.6-10.3
    r5-9v1 [UK glue VFUR wide]  Calcium                              2.37mmol/L   2.15 - 2.57

**21× miss | free-t3 | "Free T3"**
    r5-0v0 [US twocol VFRU wide]  Free T3                              3.0   2.3-4.2 pg/mL
    r5-4v2 [UK twocol VURF wide]  Free T3                              6.1   pmol/L   (3.5 - 6.5)
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)

**21× miss | hemoglobin | "Hämoglobin"**
    r5-1v2 [DE plain VFUR wide]  Hämoglobin                           12,70   g/dl   12,00 – 17,50
    r5-2v3 [DE plain VFUR wide]  Hämoglobin                           15,2   g/dl   (12,0 - 17,5)
    r5-4v3 [DE plain VURF wide]  Hämoglobin                           15,500   g/dl   (12,000 - 17,500)

**21× miss | testosterone-total | "Testosterona total"**
    r5-1v3 [ES unitspace VURF wide]  Testosterona total                   899   ng / dL   264 – 916
    r5-3v3 [ES plain VURF single]  Testosterona total 1011 ng/dL 264 - 916 H
    r5-5v4 [ES twocol VFUR wide]  Testosterona total                   497,00   ng/dL   [264,00 - 916,00]

**21× miss | ast | "AST (GOT)"**
    r5-2v0 [ES plain VFUR wide]  AST (GOT)                            38   U/L   (10 - 40)
    r5-3v3 [ES plain VURF single]  AST (GOT) 26 U/L 10 - 40
    r5-4v3 [DE plain VURF wide]  AST (GOT)                            14,00   U/l   (10,00 - 40,00)

**20× miss | total-bilirubin | "BILIRUBIN, TOTAL"**
    r5-0v0 [US twocol VFRU wide]  BILIRUBIN, TOTAL                     0.4   0.2-1.2 mg/dL
    r5-2v1 [US plain VFUR wide]  BILIRUBIN, TOTAL                     0.6   mg/dL   0.2-1.2
    r5-3v1 [US plain VFRU wide]  BILIRUBIN, TOTAL                     0.4   0.2 - 1.2 mg/dL

**20× miss | mcv | "VCM"**
    r5-1v3 [ES unitspace VURF wide]  VCM                                  84,6   fL   80,0 – 100,0
    r5-2v0 [ES plain VFUR wide]  VCM                                  89,5   fL   (80,0 - 100,0)
    r5-5v4 [ES twocol VFUR wide]  VCM                                  145,600   H   fL   [80,000 - 100,000]

**20× miss | ldl-cholesterol | "Colesterol LDL"**
    r5-2v0 [ES plain VFUR wide]  Colesterol LDL                       98   mg/dL   <100
    r5-8v3 [ES plain VFUR single]  Colesterol LDL 152 * mg/dL < 100
    r5-9v4 [RO plain VURF wide]  Colesterol LDL                       80   mg/dL   <= 100

**20× miss | hdl-cholesterol | "Colesterol HDL"**
    r5-2v0 [ES plain VFUR wide]  Colesterol HDL                       42   mg/dL   > 40
    r5-3v3 [ES plain VURF single]  Colesterol HDL 61 mg/dL >= 40
    r5-8v3 [ES plain VFUR single]  Colesterol HDL 46 mg/dL >= 40

**20× miss | mchc | "CHCM"**
    r5-2v0 [ES plain VFUR wide]  CHCM                                 32,6   g/dL   (32,0 - 36,0)
    r5-4v4 [ES unitspace VURF wide]  CHCM                                 35,00   g / dL   (32,00 - 36,00)
    r5-5v4 [ES twocol VFUR wide]  CHCM                                 18,300   L   g/dL   [32,000 - 36,000]

**19× miss | ferritin | "FERRITIN"**
    r5-0v0 [US twocol VFRU wide]  FERRITIN                             260   30-300 ng/mL
    r5-2v1 [US plain VFUR wide]  FERRITIN                             165   ng/mL   30-300
    r5-16v0 [US colon VFRU wide]  FERRITIN:                            218   30-300 ng/mL

**19× miss | glucose-fasting | "Glucose"**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5
    r5-7v0 [US glue VFUR tab]  Glucose	72mg/dL	70-99
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5

**19× miss | hemoglobin | "Haemoglobin"**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175
    r5-2v2 [UK plain VFUR single]  Haemoglobin 152 g/L 120-175
    r5-4v2 [UK twocol VURF wide]  Haemoglobin                          155   g/L   (120 - 175)

**19× miss | folate-serum | "Ácido fólico"**
    r5-1v3 [ES unitspace VURF wide]  Ácido fólico                         15,3   ng / mL   3,0 – 20,0
    r5-3v3 [ES plain VURF single]  Ácido fólico 9,4 ng/mL 3,0 - 20,0
    r5-8v3 [ES plain VFUR single]  Ácido fólico 9,7 ng/mL 3,0-20,0

**19× miss | total-cholesterol | "Colesterol total"**
    r5-2v0 [ES plain VFUR wide]  Colesterol total                     184   mg/dL   < 200
    r5-2v4 [RO glue VURF single]  Colesterol total 184.00mg/dL < 200.00
    r5-3v3 [ES plain VURF single]  Colesterol total 98 mg/dL Hasta 200

**19× miss | hematocrit | "HEMATOCRIT"**
    r5-2v1 [US plain VFUR wide]  HEMATOCRIT                           41.7   %   36.0-50.0
    r5-5v0 [RO leaders VFUR wide]  HEMATOCRIT ........................   49,80   %   36,00 - 50,00
    r5-5v1 [US plain VFRU wide]  HEMATOCRIT                           49.8   36.0 - 50.0 %

**19× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**19× miss | hdl-cholesterol | "HDL CHOLESTEROL"**
    r5-3v1 [US plain VFRU wide]  HDL CHOLESTEROL                      61   >40 mg/dL
    r5-8v0 [UK twocol VFUR wide]  HDL CHOLESTEROL                      1.190   mmol/L   >1.030
    r5-8v1 [US plain VFUR wide]  HDL CHOLESTEROL                      46   mg/dL   >40

**19× miss | free-t4 | "Free T4"**
    r5-4v2 [UK twocol VURF wide]  Free T4                              27.2   pmol/L   (10.3 - 23.2)   HIGH
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2

**18× miss | sodium-serum | "Sodium"**
    r5-1v1 [UK plain VFUR single]  Sodium 137 mmol/L 135 - 145
    r5-9v1 [UK glue VFUR wide]  Sodium                               133   L   mmol/L   135 - 145
    r5-10v0 [US plain VFRU tab]  Sodium	149 High	135-145 mmol/L

**18× miss | chloride-serum | "Chloride"**
    r5-1v1 [UK plain VFUR single]  Chloride 104 mmol/L 98 - 107
    r5-7v0 [US glue VFUR tab]  Chloride	102mmol/L	98-107
    r5-10v1 [UK plain VFUR wide]  Chloride                             103   mmol/L   98 – 107

**18× miss | wbc | "Leukozyten"**
    r5-1v2 [DE plain VFUR wide]  Leukozyten                           8,50   G/l   4,00 – 11,00
    r5-4v3 [DE plain VURF wide]  Leukozyten                           2,400   Tsd/µl   (4,000 - 11,000)   -
    r5-5v3 [DE plain VURF wide]  Leukozyten                           19,0   G/l   4,0 - 11,0   ↑

**18× miss | folate-serum | "Folsäure"**
    r5-1v2 [DE plain VFUR wide]  Folsäure                             15,30   ng/ml   3,00 – 20,00
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3
    r5-8v2 [DE twocol VFUR wide]  Folsäure                             9,7   ng/ml   3,0-20,0

**18× miss | ast | "GOT (AST)"**
    r5-2v3 [DE plain VFUR wide]  GOT (AST)                            38   U/l   (10 - 40)
    r5-4v4 [ES unitspace VURF wide]  GOT (AST)                            14,0   U / L   (10,0 - 40,0)
    r5-12v2 [DE leaders VFUR single]  GOT (AST) ......................... 21 U/l (10 - 40)

**18× miss | triglycerides | "TRIGLYCERIDES"**
    r5-3v1 [US plain VFRU wide]  TRIGLYCERIDES                        97   0-150 mg/dL
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690
    r5-8v1 [US plain VFUR wide]  TRIGLYCERIDES                        118   mg/dL   < OR = 150

**18× miss | magnesium-serum | "MAGNESIUM"**
    r5-7v0 [US glue VFUR tab]  MAGNESIUM	1.8mg/dL	1.7-2.4
    r5-12v0 [US plain VFRU wide]  MAGNESIUM                            2.1   1.7 - 2.4 mg/dL
    r5-12v2 [DE leaders VFUR single]  MAGNESIUM ......................... 0,86 mmol/l (0,70 - 0,99)

**17× miss | serum-iron | "Iron"**
    r5-0v0 [US twocol VFRU wide]  Iron                                 134   50-170 mcg/dL
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4
    r5-18v2 [UK plain VURF wide]  Iron                                 14.1   µmol/L   9.0 – 30.4

**17× miss | creatinine-serum | "Creatinine"**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115
    r5-7v0 [US glue VFUR tab]  Creatinine	0.62mg/dL	0.60-1.30
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)

**17× miss | mch | "HCM"**
    r5-1v3 [ES unitspace VURF wide]  HCM                                  31,1   pg   27,0 – 33,0
    r5-6v4 [ES plain VFUR wide]  HCM                                  27,2   pg   [27,0 - 33,0]
    r5-8v3 [ES plain VFUR single]  HCM 32,3 pg 27,0-33,0

**17× miss | alp | "Fosfatasa alcalina"**
    r5-2v0 [ES plain VFUR wide]  Fosfatasa alcalina                   133   U/L   (44 - 147)
    r5-3v3 [ES plain VURF single]  Fosfatasa alcalina 68 U/L 44 - 147
    r5-5v4 [ES twocol VFUR wide]  Fosfatasa alcalina                   97,00   U/L   [44,00 - 147,00]

**17× miss | hematocrit | "Haematocrit"**
    r5-2v2 [UK plain VFUR single]  Haematocrit 0.42 L/L 0.36-0.50
    r5-4v2 [UK twocol VURF wide]  Haematocrit                          0.24   L/L   (0.36 - 0.50)   LOW
    r5-6v2 [UK unitspace VURF single]  Haematocrit 0.58 L / L 0.36 - 0.50 *

**17× miss | hematocrit | "Hämatokrit"**
    r5-2v3 [DE plain VFUR wide]  Hämatokrit                           41,7   %   (36,0 - 50,0)
    r5-4v3 [DE plain VURF wide]  Hämatokrit                           23,800   %   (36,000 - 50,000)   -
    r5-5v3 [DE plain VURF wide]  Hämatokrit                           0,50   L/l   0,36 - 0,50

**17× miss | hematocrit | "Hematocrit"**
    r5-2v4 [RO glue VURF single]  Hematocrit 41.700% [36.000 - 50.000]
    r5-4v0 [RO twocol VURF wide]  Hematocrit                           23,8   %   [36,0 - 50,0]   L
    r5-6v0 [RO glue VFUR wide]  Hematocrit                           58,3   ↑   %   36,0 – 50,0

**17× miss | free-t4 | "FT4"**
    r5-5v0 [RO leaders VFUR wide]  FT4 ...............................   1,280   ng/dL   0,800 - 1,800
    r5-7v4 [RO plain VFUR wide]  FT4                                  1,56   ng/dL   0,80 – 1,80
    r5-12v2 [DE leaders VFUR single]  FT4 ............................... 15,8 pmol/l (10,3 - 23,2)

**17× miss | albumin-serum | "ALBUMIN"**
    r5-10v0 [US plain VFRU tab]  ALBUMIN	2.5 Low	3.5-5.0 g/dL
    r5-13v0 [US plain VFUR wide]  ALBUMIN                              3.6   g/dL   3.5 - 5.0
    r5-14v1 [US plain VFUR single]  ALBUMIN 2.8 L g/dL 3.5-5.0

**16× miss | potassium-serum | "Potassium"**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1
    r5-7v0 [US glue VFUR tab]  Potassium	4.6mmol/L	3.5-5.1
    r5-9v1 [UK glue VFUR wide]  Potassium                            2.8   L   mmol/L   3.5 - 5.1

**16× miss | hs-crp | "hsCRP"**
    r5-1v1 [UK plain VFUR single]  hsCRP 2.7 mg/L <= 3.0
    r5-7v2 [DE plain VFUR wide]  hsCRP                                2,6   mg/l   bis 3,0
    r5-10v1 [UK plain VFUR wide]  hsCRP                                2.4   mg/L   < 3.0

**16× miss | rbc | "RBC"**
    r5-1v1 [UK plain VFUR single]  RBC 5.35 10*12/L 4.20 - 5.90
    r5-6v1 [US glue VFRU wide]  RBC                                  5.69   4.20-5.90 Million/uL
    r5-6v2 [UK unitspace VURF single]  RBC 5.69 10*12 / L 4.20 - 5.90

**16× miss | rbc | "Erythrozyten"**
    r5-1v2 [DE plain VFUR wide]  Erythrozyten                         5,350   T/l   4,200 – 5,900
    r5-2v3 [DE plain VFUR wide]  Erythrozyten                         5,25   T/l   (4,20 - 5,90)
    r5-4v3 [DE plain VURF wide]  Erythrozyten                         4,3300   T/l   (4,2000 - 5,9000)

**16× miss | vitamin-d-25-oh | "Vitamina D (25-OH)"**
    r5-3v3 [ES plain VURF single]  Vitamina D (25-OH) 77 ng/mL 30 - 100
    r5-5v4 [ES twocol VFUR wide]  Vitamina D (25-OH)                   84,00   ng/mL   [30,00 - 100,00]
    r5-10v3 [ES twocol FVUR single]  Vitamina D (25-OH) 38,0 ng/mL [30,0 - 100,0]

**16× miss | free-t3 | "T3 libre"**
    r5-5v4 [ES twocol VFUR wide]  T3 libre                             4,800   H   pg/mL   [2,300 - 4,200]
    r5-12v3 [ES plain VFUR tab]  T3 libre	3,7	pg/mL	[2,3 - 4,2]
    r5-14v4 [ES unitspace VFUR wide]  T3 libre                             1,600   ↓   pg / mL   [2,300 - 4,200]

**16× miss | sodium-serum | "SODIUM"**
    r5-7v0 [US glue VFUR tab]  SODIUM	130	Low	mmol/L	135-145
    r5-9v0 [US plain VFRU single]  SODIUM 133 L 135-145 mEq/L
    r5-12v0 [US plain VFRU wide]  SODIUM                               76 Low   135 - 145 mmol/L

**16× miss | glucose-fasting | "GLUCOSE"**
    r5-9v0 [US plain VFRU single]  GLUCOSE 81 70-99 mg/dL
    r5-10v0 [US plain VFRU tab]  GLUCOSE	67 Low	70-99 mg/dL
    r5-12v0 [US plain VFRU wide]  GLUCOSE                              93   70 - 99 mg/dL

**16× miss | egfr | "EGFR"**
    r5-9v0 [US plain VFRU single]  EGFR 63 >60 mL/min/1.73m2
    r5-10v4 [RO plain VFUR wide]  EGFR                                 81.00   mL/min/1.73m2   > 60.00
    r5-12v0 [US plain VFRU wide]  EGFR                                 107   >60 mL/min/1.73m2

**16× miss | calcium-total | "CALCIUM"**
    r5-9v0 [US plain VFRU single]  CALCIUM 9.5 8.6-10.3 mg/dL
    r5-13v0 [US plain VFUR wide]  CALCIUM                              15.1   mg/dL   8.6 - 10.3
    r5-16v0 [US colon VFRU wide]  CALCIUM:                             9.7   8.6-10.3 mg/dL

**15× miss | transferrin-saturation | "Transferrin saturation"**
    r5-1v1 [UK plain VFUR single]  Transferrin saturation 35 % 20 - 50
    r5-2v2 [UK plain VFUR single]  Transferrin saturation 24 % 20-50
    r5-18v2 [UK plain VURF wide]  Transferrin saturation               31   %   20 – 50

**15× miss | uric-acid | "Harnsäure"**
    r5-1v2 [DE plain VFUR wide]  Harnsäure                            3,20   mg/dl   2,50 – 7,00
    r5-7v2 [DE plain VFUR wide]  Harnsäure                            190   µmol/l   149-416
    r5-9v2 [DE plain VFUR wide]  Harnsäure                            399   µmol/l   149 - 416

**15× miss | sodium-serum | "Natrium"**
    r5-1v2 [DE plain VFUR wide]  Natrium                              137,0   mmol/l   135,0 – 145,0
    r5-7v2 [DE plain VFUR wide]  Natrium                              130   ↓   mmol/l   135-145
    r5-9v2 [DE plain VFUR wide]  Natrium                              133   -   mmol/l   135 - 145

**15× miss | ggt | "Gamma GT"**
    r5-2v2 [UK plain VFUR single]  Gamma GT 6 LOW U/L 8-61
    r5-5v4 [ES twocol VFUR wide]  Gamma GT                             7,00   L   U/L   [8,00 - 61,00]
    r5-18v2 [UK plain VURF wide]  Gamma GT                             42   U/L   8 – 61

**15× miss | ldl-cholesterol | "LDL cholesterol"**
    r5-2v2 [UK plain VFUR single]  LDL cholesterol 2.5 mmol/L <= 2.6
    r5-9v1 [UK glue VFUR wide]  LDL cholesterol                      2.1mmol/L   <= 2.6
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6

**15× miss | hdl-cholesterol | "HDL-Cholesterin"**
    r5-2v3 [DE plain VFUR wide]  HDL-Cholesterin                      42   mg/dl   >= 40
    r5-8v2 [DE twocol VFUR wide]  HDL-Cholesterin                      46   mg/dl   >= 40
    r5-9v2 [DE plain VFUR wide]  HDL-Cholesterin                      1,29   mmol/l   > 1,03

**15× miss | testosterone-total | "TESTOSTERONE"**
    r5-5v1 [US plain VFRU wide]  TESTOSTERONE                         497   264 - 916 ng/dL
    r5-8v0 [UK twocol VFUR wide]  TESTOSTERONE                         12.84   nmol/L   9.20 – 31.80
    r5-8v1 [US plain VFUR wide]  TESTOSTERONE                         370   ng/dL   264 - 916

**15× miss | potassium-serum | "POTASSIUM"**
    r5-9v0 [US plain VFRU single]  POTASSIUM 2.8 L 3.5-5.1 mEq/L
    r5-10v0 [US plain VFRU tab]  POTASSIUM	4.2	3.5-5.1 mmol/L
    r5-12v0 [US plain VFRU wide]  POTASSIUM                            4.8   3.5 - 5.1 mmol/L

**14× miss | free-t3 | "Freies T3"**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑
    r5-18v3 [DE unitspace VFUR single]  Freies T3 6,1 * pg / ml 2,3 - 4,2

…and 922 smaller groups.
