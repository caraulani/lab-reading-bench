# Lab-report reader stress test

300 generated reports, 4950 rows with a known answer, seed 5. Read in 974.5 s (3248.2 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 105 | 2.1% | 1.76–2.56% |
| unit | 0 | 0.0% | 0.00–0.08% |
| unconverted | 0 | 0.0% | 0.00–0.08% |
| wrong | 5 | 0.1% | 0.04–0.24% |
| miss | 4840 | 97.8% | 97.33–98.15% |

- **Critical values:** 0 of 60 caught (0.0%, interval 0.00–6.02%); 60 lost because the row was not read, 0 because it was misread. False critical alarms: 0.
- **Rows that are not on the report:** 2 (of 112 rows read).
- **Lab's flag:** ok 99, missed 6.
- **Reference range:** ok 103, wrong 2.
- **Collection date:** missed 260, ok 19.
- **Wrong values printed in a unit that needs converting:** 3 of 5 (60.0%).
- **Format invariance** (5 printings of each set of results): of 990 markers, read right in every printing 0 (0.0%), right in some printings but not others 56 (5.7%), never right 934. Critical results caught in every printing: 0 of 12.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 990 | 0.5% | 0.0% | 0.0% | 0.3% | 99.2% |
| DE | 990 | 1.5% | 0.0% | 0.0% | 0.0% | 98.5% |
| US | 990 | 1.9% | 0.0% | 0.0% | 0.0% | 98.1% |
| ES | 990 | 2.9% | 0.0% | 0.0% | 0.2% | 96.9% |
| RO | 990 | 3.7% | 0.0% | 0.0% | 0.0% | 96.3% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| fhir | 455 | 0.4% | 0.0% | 0.0% | 0.0% | 99.6% |
| lines | 4061 | 2.2% | 0.0% | 0.0% | 0.1% | 97.7% |
| csv | 434 | 3.0% | 0.0% | 0.0% | 0.0% | 97.0% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| csv:lowhigh | 108 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| csv:comma | 74 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| fhir:loinc-only | 88 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| fhir:text-only | 154 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| unitspace | 296 | 0.7% | 0.0% | 0.0% | 0.0% | 99.3% |
| fhir:loinc+text | 213 | 0.9% | 0.0% | 0.0% | 0.0% | 99.1% |
| twocol | 441 | 1.4% | 0.0% | 0.0% | 0.0% | 98.6% |
| plain | 2382 | 1.6% | 0.0% | 0.0% | 0.2% | 98.2% |
| leaders | 223 | 2.7% | 0.0% | 0.0% | 0.0% | 97.3% |
| glue | 348 | 4.9% | 0.0% | 0.0% | 0.0% | 95.1% |
| colon | 118 | 5.1% | 0.0% | 0.0% | 0.0% | 94.9% |
| csv:semicolon | 252 | 5.2% | 0.0% | 0.0% | 0.0% | 94.8% |
| wrap | 253 | 5.9% | 0.0% | 0.0% | 0.0% | 94.1% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1246 | 0.4% | 0.0% | 0.0% | 0.2% | 99.4% |
| conventional | 3704 | 2.7% | 0.0% | 0.0% | 0.054% | 97.2% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2609 | 1.7% | 0.0% | 0.0% | 0.1% | 98.2% |
| comma | 2341 | 2.6% | 0.0% | 0.0% | 0.085% | 97.3% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 434 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| wide | 3312 | 1.8% | 0.0% | 0.0% | 0.091% | 98.1% |
| single | 1204 | 3.7% | 0.0% | 0.0% | 0.2% | 96.1% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| FVUR | 114 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| VURF | 1701 | 2.1% | 0.0% | 0.0% | 0.1% | 97.8% |
| VFUR | 2654 | 2.2% | 0.0% | 0.0% | 0.1% | 97.7% |
| VFRU | 481 | 2.3% | 0.0% | 0.0% | 0.0% | 97.7% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| glucose-fasting | 95 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| hba1c | 105 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| creatinine-serum | 90 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| egfr | 85 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| uric-acid | 90 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| sodium-serum | 105 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| potassium-serum | 95 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| chloride-serum | 90 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| calcium-total | 90 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| magnesium-serum | 95 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| phosphorus-serum | 90 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| albumin-serum | 90 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| hs-crp | 105 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| mch | 125 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| platelet-count | 105 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| mchc | 125 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| blood-urea-nitrogen | 80 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| total-protein | 90 | 0.0% | 0.0% | 0.0% | 0.0% | 100.0% |
| mcv | 135 | 0.7% | 0.0% | 0.0% | 0.0% | 99.3% |
| rbc | 120 | 0.8% | 0.0% | 0.0% | 0.0% | 99.2% |
| transferrin-saturation | 100 | 1.0% | 0.0% | 0.0% | 0.0% | 99.0% |
| triglycerides | 95 | 1.1% | 0.0% | 0.0% | 0.0% | 98.9% |
| wbc | 130 | 1.5% | 0.0% | 0.0% | 0.0% | 98.5% |
| hematocrit | 120 | 1.7% | 0.0% | 0.0% | 0.0% | 98.3% |
| testosterone-total | 170 | 1.8% | 0.0% | 0.0% | 0.6% | 97.6% |
| vitamin-b12 | 155 | 1.9% | 0.0% | 0.0% | 0.0% | 98.1% |
| hemoglobin | 140 | 2.1% | 0.0% | 0.0% | 0.0% | 97.9% |
| tsh | 140 | 2.9% | 0.0% | 0.0% | 0.7% | 96.4% |
| free-t4 | 125 | 3.2% | 0.0% | 0.0% | 0.8% | 96.0% |
| free-t3 | 145 | 3.4% | 0.0% | 0.0% | 0.0% | 96.6% |
| folate-serum | 160 | 3.8% | 0.0% | 0.0% | 0.6% | 95.6% |
| hdl-cholesterol | 130 | 3.8% | 0.0% | 0.0% | 0.0% | 96.2% |
| vitamin-d-25-oh | 155 | 3.9% | 0.0% | 0.0% | 0.6% | 95.5% |
| alt | 175 | 4.0% | 0.0% | 0.0% | 0.0% | 96.0% |
| ldl-cholesterol | 120 | 4.2% | 0.0% | 0.0% | 0.0% | 95.8% |
| serum-iron | 90 | 4.4% | 0.0% | 0.0% | 0.0% | 95.6% |
| total-bilirubin | 150 | 4.7% | 0.0% | 0.0% | 0.0% | 95.3% |
| ggt | 150 | 4.7% | 0.0% | 0.0% | 0.0% | 95.3% |
| total-cholesterol | 105 | 4.8% | 0.0% | 0.0% | 0.0% | 95.2% |
| alp | 160 | 5.0% | 0.0% | 0.0% | 0.0% | 95.0% |
| ferritin | 95 | 5.3% | 0.0% | 0.0% | 0.0% | 94.7% |
| ast | 135 | 7.4% | 0.0% | 0.0% | 0.0% | 92.6% |

## What went wrong, most common first

**100× miss | tsh | "TSH"**
    r5-0v0 [US twocol VFRU wide]  TSH                                  0.22 L   0.40-4.00 mIU/L
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]
    r5-0v4 [RO plain VURF single]  TSH 0,22 µUI/mL 0,40 – 4,00

**79× miss | ggt | "GGT"**
    r5-0v0 [US twocol VFRU wide]  GGT                                  25   8-61 U/L
    r5-0v2 [DE twocol VURF tab]  GGT	25	U/l	[8 - 61]
    r5-2v0 [ES plain VFUR wide]  GGT                                  6   U/L   (8 - 61)

**68× miss | mcv | "MCV"**
    r5-1v1 [UK plain VFUR single]  MCV 84.6 fL 80.0 - 100.0
    r5-1v2 [DE plain VFUR wide]  MCV                                  84,60   fl   80,00 – 100,00
    r5-2v1 [US plain VFUR wide]  MCV                                  89.5   fL   80.0-100.0

**63× miss | mch | "MCH"**
    r5-1v1 [UK plain VFUR single]  MCH 31.1 pg 27.0 - 33.0
    r5-1v2 [DE plain VFUR wide]  MCH                                  31,10   pg   27,00 – 33,00
    r5-6v1 [US glue VFRU wide]  MCH                                  27.2   27.0-33.0 pg

**62× miss | mchc | "MCHC"**
    r5-2v1 [US plain VFUR wide]  MCHC                                 32.6   g/dL   32.0-36.0
    r5-2v2 [UK plain VFUR single]  MCHC 326 g/L 320-360
    r5-2v3 [DE plain VFUR wide]  MCHC                                 32,6   g/dl   (32,0 - 36,0)

**50× date missed | DE lines**
    r5-0v2  want 2026-06-06 read null
    r5-1v2  want 2026-02-02 read null
    r5-2v3  want 2026-08-03 read null

**49× date missed | US lines**
    r5-0v0  want 2026-06-06 read null
    r5-2v1  want 2026-08-03 read null
    r5-3v1  want 2026-03-27 read null

**45× date missed | ES lines**
    r5-1v3  want 2026-02-02 read null
    r5-2v0  want 2026-08-03 read null
    r5-3v3  want 2026-03-27 read null

**43× miss | vitamin-b12 | "Vitamin B12"**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664
    r5-1v2 [DE plain VFUR wide]  Vitamin B12                          754,0   pg/ml   200,0 – 900,0
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664

**43× date missed | UK lines**
    r5-1v1  want 2026-02-02 read null
    r5-2v2  want 2026-08-03 read null
    r5-4v2  want 2026-04-21 read null

**41× miss | hba1c | "HbA1c"**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38
    r5-1v2 [DE plain VFUR wide]  HbA1c                                4,90   %   4,00 – 5,60
    r5-1v3 [ES unitspace VURF wide]  HbA1c                                4,9   %   4,0 – 5,6

**39× date missed | RO lines**
    r5-0v4  want 2026-06-06 read null
    r5-1v4  want 2026-02-02 read null
    r5-2v4  want 2026-08-03 read null

**34× miss | vitamin-b12 | "Vitamina B12"**
    r5-1v3 [ES unitspace VURF wide]  Vitamina B12                         754   pg / mL   200 – 900
    r5-3v3 [ES plain VURF single]  Vitamina B12 411 pg/mL 200 - 900
    r5-5v4 [ES twocol VFUR wide]  Vitamina B12                         801,00   pg/mL   [200,00 - 900,00]

**32× miss | vitamin-b12 | "VITAMIN B12"**
    r5-3v0 [DE plain VURF wide]  VITAMIN B12                          411,00   pg/ml   200,00-900,00
    r5-3v1 [US plain VFRU wide]  VITAMIN B12                          411   200 - 900 pg/mL
    r5-5v1 [US plain VFRU wide]  VITAMIN B12                          801   200 - 900 pg/mL

**30× miss | magnesium-serum | "Magnesium"**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99
    r5-1v2 [DE plain VFUR wide]  Magnesium                            1,90   mg/dl   1,70 – 2,40
    r5-7v2 [DE plain VFUR wide]  Magnesium                            0,74   mmol/l   0,70-0,99

**29× miss | alt | "GPT (ALT)"**
    r5-0v2 [DE twocol VURF tab]  GPT (ALT)	47	U/l	[7 - 56]
    r5-2v0 [ES plain VFUR wide]  GPT (ALT)                            53   U/L   (7 - 56)
    r5-3v0 [DE plain VURF wide]  GPT (ALT)                            43,00   U/l   7,00-56,00

**29× miss | testosterone-total | "Testosterone"**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8
    r5-6v2 [UK unitspace VURF single]  Testosterone 6.4 nmol / L 9.2 - 31.8 *
    r5-7v0 [US glue VFUR tab]  Testosterone	399ng/dL	264-916

**29× miss | alt | "ALT"**
    r5-2v1 [US plain VFUR wide]  ALT                                  53   U/L   7-56
    r5-4v2 [UK twocol VURF wide]  ALT                                  4   U/L   (7 - 56)   LOW
    r5-10v0 [US plain VFRU tab]  ALT	27	7-56 U/L

**28× miss | alt | "ALT (GPT)"**
    r5-2v3 [DE plain VFUR wide]  ALT (GPT)                            53   U/l   (7 - 56)
    r5-3v3 [ES plain VURF single]  ALT (GPT) 43 U/L 7 - 56
    r5-4v3 [DE plain VURF wide]  ALT (GPT)                            4,00   U/l   (7,00 - 56,00)   -

**27× miss | ferritin | "Ferritin"**
    r5-0v2 [DE twocol VURF tab]  Ferritin	260	µg/l	[30 - 300]
    r5-1v1 [UK plain VFUR single]  Ferritin 150 µg/L 30 - 300
    r5-1v2 [DE plain VFUR wide]  Ferritin                             150,0   ng/ml   30,0 – 300,0

**27× miss | albumin-serum | "Albumin"**
    r5-1v1 [UK plain VFUR single]  Albumin 39 g/L 35 - 50
    r5-1v2 [DE plain VFUR wide]  Albumin                              3,90   g/dl   3,50 – 5,00
    r5-7v0 [US glue VFUR tab]  Albumin	3.6g/dL	3.5-5.0

**27× miss | testosterone-total | "Testosteron"**
    r5-1v2 [DE plain VFUR wide]  Testosteron                          899,0   ng/dl   264,0 – 916,0
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8
    r5-6v0 [RO glue VFUR wide]  Testosteron                          183   ↓   ng/dl   264 – 916

**26× miss | alp | "ALKALINE PHOSPHATASE"**
    r5-0v0 [US twocol VFRU wide]  ALKALINE PHOSPHATASE                 23 L   44-147 U/L
    r5-3v1 [US plain VFRU wide]  ALKALINE PHOSPHATASE                 68   44 - 147 U/L
    r5-5v1 [US plain VFRU wide]  ALKALINE PHOSPHATASE                 97   44 - 147 U/L

**26× miss | hemoglobin | "Hemoglobina"**
    r5-1v3 [ES unitspace VURF wide]  Hemoglobina                          12,7   g / dL   12,0 – 17,5
    r5-2v0 [ES plain VFUR wide]  Hemoglobina                          15,2   g/dL   (12,0 - 17,5)
    r5-2v4 [RO glue VURF single]  Hemoglobina 15.200g/dl [12.000 - 17.500]

**24× miss | total-bilirubin | "BILIRUBIN, TOTAL"**
    r5-0v0 [US twocol VFRU wide]  BILIRUBIN, TOTAL                     0.4   0.2-1.2 mg/dL
    r5-2v1 [US plain VFUR wide]  BILIRUBIN, TOTAL                     0.6   mg/dL   0.2-1.2
    r5-3v1 [US plain VFRU wide]  BILIRUBIN, TOTAL                     0.4   0.2 - 1.2 mg/dL

**24× miss | egfr | "eGFR"**
    r5-1v1 [UK plain VFUR single]  eGFR 107 mL/min/1.73m2 > 60
    r5-9v1 [UK glue VFUR wide]  eGFR                                 63mL/min/1.73m2   >= 60
    r5-9v4 [RO plain VURF wide]  eGFR                                 63   mL/min/1.73m2   >60

**24× miss | mcv | "VCM"**
    r5-1v3 [ES unitspace VURF wide]  VCM                                  84,6   fL   80,0 – 100,0
    r5-2v0 [ES plain VFUR wide]  VCM                                  89,5   fL   (80,0 - 100,0)
    r5-5v4 [ES twocol VFUR wide]  VCM                                  145,600   H   fL   [80,000 - 100,000]

**24× miss | ast | "AST (GOT)"**
    r5-2v0 [ES plain VFUR wide]  AST (GOT)                            38   U/L   (10 - 40)
    r5-3v0 [DE plain VURF wide]  AST (GOT)                            26,00   U/l   10,00-40,00
    r5-3v3 [ES plain VURF single]  AST (GOT) 26 U/L 10 - 40

**23× miss | total-cholesterol | "Colesterol total"**
    r5-2v0 [ES plain VFUR wide]  Colesterol total                     184   mg/dL   < 200
    r5-2v4 [RO glue VURF single]  Colesterol total 184.00mg/dL < 200.00
    r5-3v3 [ES plain VURF single]  Colesterol total 98 mg/dL Hasta 200

**23× miss | ldl-cholesterol | "Colesterol LDL"**
    r5-2v0 [ES plain VFUR wide]  Colesterol LDL                       98   mg/dL   <100
    r5-8v3 [ES plain VFUR single]  Colesterol LDL 152 * mg/dL < 100
    r5-9v4 [RO plain VURF wide]  Colesterol LDL                       80   mg/dL   <= 100

**23× miss | ast | "AST"**
    r5-2v1 [US plain VFUR wide]  AST                                  38   U/L   10-40
    r5-2v2 [UK plain VFUR single]  AST 38 U/L 10-40
    r5-4v2 [UK twocol VURF wide]  AST                                  14   U/L   (10 - 40)

**22× miss | calcium-total | "Calcium"**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57
    r5-7v0 [US glue VFUR tab]  Calcium	9.3mg/dL	8.6-10.3
    r5-9v1 [UK glue VFUR wide]  Calcium                              2.37mmol/L   2.15 - 2.57

**22× miss | hemoglobin | "Hämoglobin"**
    r5-1v2 [DE plain VFUR wide]  Hämoglobin                           12,70   g/dl   12,00 – 17,50
    r5-2v3 [DE plain VFUR wide]  Hämoglobin                           15,2   g/dl   (12,0 - 17,5)
    r5-4v3 [DE plain VURF wide]  Hämoglobin                           15,500   g/dl   (12,000 - 17,500)

**22× miss | testosterone-total | "Testosterona total"**
    r5-1v3 [ES unitspace VURF wide]  Testosterona total                   899   ng / dL   264 – 916
    r5-3v3 [ES plain VURF single]  Testosterona total 1011 ng/dL 264 - 916 H
    r5-5v4 [ES twocol VFUR wide]  Testosterona total                   497,00   ng/dL   [264,00 - 916,00]

**22× miss | hdl-cholesterol | "Colesterol HDL"**
    r5-2v0 [ES plain VFUR wide]  Colesterol HDL                       42   mg/dL   > 40
    r5-3v3 [ES plain VURF single]  Colesterol HDL 61 mg/dL >= 40
    r5-8v3 [ES plain VFUR single]  Colesterol HDL 46 mg/dL >= 40

**22× miss | mchc | "CHCM"**
    r5-2v0 [ES plain VFUR wide]  CHCM                                 32,6   g/dL   (32,0 - 36,0)
    r5-4v4 [ES unitspace VURF wide]  CHCM                                 35,00   g / dL   (32,00 - 36,00)
    r5-5v4 [ES twocol VFUR wide]  CHCM                                 18,300   L   g/dL   [32,000 - 36,000]

**21× miss | free-t3 | "Free T3"**
    r5-0v0 [US twocol VFRU wide]  Free T3                              3.0   2.3-4.2 pg/mL
    r5-4v2 [UK twocol VURF wide]  Free T3                              6.1   pmol/L   (3.5 - 6.5)
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)

**21× miss | hdl-cholesterol | "HDL CHOLESTEROL"**
    r5-3v1 [US plain VFRU wide]  HDL CHOLESTEROL                      61   >40 mg/dL
    r5-8v0 [UK twocol VFUR wide]  HDL CHOLESTEROL                      1.190   mmol/L   >1.030
    r5-8v1 [US plain VFUR wide]  HDL CHOLESTEROL                      46   mg/dL   >40

**20× miss | mch | "HCM"**
    r5-1v3 [ES unitspace VURF wide]  HCM                                  31,1   pg   27,0 – 33,0
    r5-6v4 [ES plain VFUR wide]  HCM                                  27,2   pg   [27,0 - 33,0]
    r5-8v3 [ES plain VFUR single]  HCM 32,3 pg 27,0-33,0

**20× miss | folate-serum | "Ácido fólico"**
    r5-1v3 [ES unitspace VURF wide]  Ácido fólico                         15,3   ng / mL   3,0 – 20,0
    r5-3v3 [ES plain VURF single]  Ácido fólico 9,4 ng/mL 3,0 - 20,0
    r5-8v3 [ES plain VFUR single]  Ácido fólico 9,7 ng/mL 3,0-20,0

**20× miss | alp | "Fosfatasa alcalina"**
    r5-2v0 [ES plain VFUR wide]  Fosfatasa alcalina                   133   U/L   (44 - 147)
    r5-3v3 [ES plain VURF single]  Fosfatasa alcalina 68 U/L 44 - 147
    r5-5v4 [ES twocol VFUR wide]  Fosfatasa alcalina                   97,00   U/L   [44,00 - 147,00]

**20× miss | hematocrit | "HEMATOCRIT"**
    r5-2v1 [US plain VFUR wide]  HEMATOCRIT                           41.7   %   36.0-50.0
    r5-5v0 [RO leaders VFUR wide]  HEMATOCRIT ........................   49,80   %   36,00 - 50,00
    r5-5v1 [US plain VFRU wide]  HEMATOCRIT                           49.8   36.0 - 50.0 %

**20× miss | triglycerides | "TRIGLYCERIDES"**
    r5-3v1 [US plain VFRU wide]  TRIGLYCERIDES                        97   0-150 mg/dL
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690
    r5-8v1 [US plain VFUR wide]  TRIGLYCERIDES                        118   mg/dL   < OR = 150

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

**19× miss | folate-serum | "Folsäure"**
    r5-1v2 [DE plain VFUR wide]  Folsäure                             15,30   ng/ml   3,00 – 20,00
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3
    r5-8v2 [DE twocol VFUR wide]  Folsäure                             9,7   ng/ml   3,0-20,0

**19× miss | ast | "GOT (AST)"**
    r5-2v3 [DE plain VFUR wide]  GOT (AST)                            38   U/l   (10 - 40)
    r5-4v4 [ES unitspace VURF wide]  GOT (AST)                            14,0   U / L   (10,0 - 40,0)
    r5-12v2 [DE leaders VFUR single]  GOT (AST) ......................... 21 U/l (10 - 40)

**19× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**19× miss | free-t4 | "Free T4"**
    r5-4v2 [UK twocol VURF wide]  Free T4                              27.2   pmol/L   (10.3 - 23.2)   HIGH
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2

**19× miss | free-t4 | "FT4"**
    r5-5v0 [RO leaders VFUR wide]  FT4 ...............................   1,280   ng/dL   0,800 - 1,800
    r5-7v4 [RO plain VFUR wide]  FT4                                  1,56   ng/dL   0,80 – 1,80
    r5-12v2 [DE leaders VFUR single]  FT4 ............................... 15,8 pmol/l (10,3 - 23,2)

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

**18× miss | hematocrit | "Hämatokrit"**
    r5-2v3 [DE plain VFUR wide]  Hämatokrit                           41,7   %   (36,0 - 50,0)
    r5-4v3 [DE plain VURF wide]  Hämatokrit                           23,800   %   (36,000 - 50,000)   -
    r5-5v3 [DE plain VURF wide]  Hämatokrit                           0,50   L/l   0,36 - 0,50

**18× miss | hematocrit | "Hematocrit"**
    r5-2v4 [RO glue VURF single]  Hematocrit 41.700% [36.000 - 50.000]
    r5-4v0 [RO twocol VURF wide]  Hematocrit                           23,8   %   [36,0 - 50,0]   L
    r5-6v0 [RO glue VFUR wide]  Hematocrit                           58,3   ↑   %   36,0 – 50,0

**18× miss | vitamin-d-25-oh | "Vitamina D (25-OH)"**
    r5-3v3 [ES plain VURF single]  Vitamina D (25-OH) 77 ng/mL 30 - 100
    r5-5v4 [ES twocol VFUR wide]  Vitamina D (25-OH)                   84,00   ng/mL   [30,00 - 100,00]
    r5-10v3 [ES twocol FVUR single]  Vitamina D (25-OH) 38,0 ng/mL [30,0 - 100,0]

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

**17× miss | rbc | "Erythrozyten"**
    r5-1v2 [DE plain VFUR wide]  Erythrozyten                         5,350   T/l   4,200 – 5,900
    r5-2v3 [DE plain VFUR wide]  Erythrozyten                         5,25   T/l   (4,20 - 5,90)
    r5-4v3 [DE plain VURF wide]  Erythrozyten                         4,3300   T/l   (4,2000 - 5,9000)

**17× miss | total-bilirubin | "Bilirrubina total"**
    r5-2v0 [ES plain VFUR wide]  Bilirrubina total                    0,6   mg/dL   (0,2 - 1,2)
    r5-3v3 [ES plain VURF single]  Bilirrubina total 0,4 mg/dL 0,2 - 1,2
    r5-5v4 [ES twocol VFUR wide]  Bilirrubina total                    0,500   mg/dL   [0,200 - 1,200]

**17× miss | hematocrit | "Haematocrit"**
    r5-2v2 [UK plain VFUR single]  Haematocrit 0.42 L/L 0.36-0.50
    r5-4v2 [UK twocol VURF wide]  Haematocrit                          0.24   L/L   (0.36 - 0.50)   LOW
    r5-6v2 [UK unitspace VURF single]  Haematocrit 0.58 L / L 0.36 - 0.50 *

**17× miss | hemoglobin | "HEMOGLOBIN"**
    r5-5v1 [US plain VFRU wide]  HEMOGLOBIN                           21.6 H   12.0 - 17.5 g/dL
    r5-6v1 [US glue VFRU wide]  HEMOGLOBIN                           24.8 H   12.0-17.5 g/dL
    r5-7v0 [US glue VFUR tab]  HEMOGLOBIN	16.6g/dL	12.0-17.5

**17× miss | albumin-serum | "ALBUMIN"**
    r5-10v0 [US plain VFRU tab]  ALBUMIN	2.5 Low	3.5-5.0 g/dL
    r5-13v0 [US plain VFUR wide]  ALBUMIN                              3.6   g/dL   3.5 - 5.0
    r5-14v1 [US plain VFUR single]  ALBUMIN 2.8 L g/dL 3.5-5.0

**16× miss | free-t3 | "Freies T3"**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑
    r5-18v3 [DE unitspace VFUR single]  Freies T3 6,1 * pg / ml 2,3 - 4,2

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

**16× miss | wbc | "Leucocitos"**
    r5-1v3 [ES unitspace VURF wide]  Leucocitos                           8,5   x10^3 / µL   4,0 – 11,0
    r5-5v4 [ES twocol VFUR wide]  Leucocitos                           19,000   H   mil/mm3   [4,000 - 11,000]
    r5-8v3 [ES plain VFUR single]  Leucocitos 6,2 mil/mm3 4,0-11,0

**16× miss | ggt | "Gamma GT"**
    r5-2v2 [UK plain VFUR single]  Gamma GT 6 LOW U/L 8-61
    r5-5v4 [ES twocol VFUR wide]  Gamma GT                             7,00   L   U/L   [8,00 - 61,00]
    r5-17v3 [ES wrap VURF wide]  Gamma GT                             41,0   U/L   (8,0 - 61,0)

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

**15× miss | platelet-count | "Thrombozyten"**
    r5-1v2 [DE plain VFUR wide]  Thrombozyten                         340,0   G/l   150,0 – 400,0
    r5-2v3 [DE plain VFUR wide]  Thrombozyten                         246   Tsd/µl   (150 - 400)
    r5-5v3 [DE plain VURF wide]  Thrombozyten                         394   Tsd/µl   150 - 400

…and 964 smaller groups.
