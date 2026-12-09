# Lab-report reader stress test

300 generated reports, 4074 rows with a known answer, seed 5. Read in 636.6 s (2122.0 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 2642 | 64.9% | 63.37–66.30% |
| unit | 0 | 0.0% | 0.00–0.09% |
| unconverted | 0 | 0.0% | 0.00–0.09% |
| wrong | 7 | 0.2% | 0.08–0.35% |
| miss | 1425 | 35.0% | 33.53–36.46% |

- **Critical values:** 27 of 55 caught (49.1%, interval 36.38–61.92%); 28 lost because the row was not read, 0 because it was misread. False critical alarms: 0.
- **Rows that are not on the report:** 0 (of 2649 rows read).
- **Lab's flag:** ok 2574, invented 68.
- **Reference range:** ok 2642.
- **Collection date:** ok 171, missed 59.
- **Crashes:** 54.
- **Wrong values printed in a unit that needs converting:** 7 of 7 (100.0%).
- **Format invariance** (5 printings of each set of results): of 812 markers, read right in every printing 107 (13.2%), right in some printings but not others 640 (78.8%), never right 65. Critical results caught in every printing: 0 of 11; caught in some printings only: 10.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 812 | 16.6% | 0.0% | 0.0% | 0.6% | 82.8% |
| DE | 812 | 68.2% | 0.0% | 0.0% | 0.2% | 31.5% |
| ES | 812 | 73.5% | 0.0% | 0.0% | 0.0% | 26.5% |
| RO | 812 | 82.6% | 0.0% | 0.0% | 0.0% | 17.4% |
| US | 826 | 82.9% | 0.0% | 0.0% | 0.0% | 17.1% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 3362 | 62.8% | 0.0% | 0.0% | 0.2% | 37.0% |
| csv | 364 | 70.3% | 0.0% | 0.0% | 0.3% | 29.4% |
| fhir | 348 | 78.7% | 0.0% | 0.0% | 0.0% | 21.3% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| csv:comma | 72 | 36.1% | 0.0% | 0.0% | 0.0% | 63.9% |
| csv:lowhigh | 108 | 42.6% | 0.0% | 0.0% | 0.9% | 56.5% |
| leaders | 200 | 50.0% | 0.0% | 0.0% | 0.0% | 50.0% |
| colon | 83 | 59.0% | 0.0% | 0.0% | 0.0% | 41.0% |
| plain | 1985 | 60.0% | 0.0% | 0.0% | 0.3% | 39.7% |
| fhir:loinc+text | 151 | 61.6% | 0.0% | 0.0% | 0.0% | 38.4% |
| twocol | 386 | 63.7% | 0.0% | 0.0% | 0.0% | 36.3% |
| glue | 306 | 66.0% | 0.0% | 0.0% | 0.0% | 34.0% |
| unitspace | 210 | 75.2% | 0.0% | 0.0% | 0.0% | 24.8% |
| wrap | 192 | 86.5% | 0.0% | 0.0% | 0.0% | 13.5% |
| fhir:text-only | 121 | 86.8% | 0.0% | 0.0% | 0.0% | 13.2% |
| fhir:loinc-only | 76 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| csv:semicolon | 184 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1014 | 18.9% | 0.0% | 0.0% | 0.7% | 80.4% |
| conventional | 3060 | 80.1% | 0.0% | 0.0% | 0.0% | 19.9% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2218 | 59.4% | 0.0% | 0.0% | 0.2% | 40.4% |
| comma | 1856 | 71.3% | 0.0% | 0.0% | 0.1% | 28.6% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 354 | 52.8% | 0.0% | 0.0% | 0.0% | 47.2% |
| single | 935 | 62.8% | 0.0% | 0.0% | 0.0% | 37.2% |
| wide | 2785 | 67.1% | 0.0% | 0.0% | 0.3% | 32.7% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| FVUR | 114 | 45.6% | 0.0% | 0.0% | 0.0% | 54.4% |
| VFUR | 2140 | 57.0% | 0.0% | 0.0% | 0.2% | 42.9% |
| VURF | 1419 | 74.6% | 0.0% | 0.0% | 0.2% | 25.2% |
| VFRU | 401 | 78.1% | 0.0% | 0.0% | 0.0% | 21.9% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| glucose-fasting | 76 | 50.0% | 0.0% | 0.0% | 0.0% | 50.0% |
| magnesium-serum | 85 | 51.8% | 0.0% | 0.0% | 0.0% | 48.2% |
| potassium-serum | 81 | 51.9% | 0.0% | 0.0% | 0.0% | 48.1% |
| creatinine-serum | 71 | 52.1% | 0.0% | 0.0% | 0.0% | 47.9% |
| hs-crp | 86 | 52.3% | 0.0% | 0.0% | 0.0% | 47.7% |
| total-protein | 76 | 52.6% | 0.0% | 0.0% | 0.0% | 47.4% |
| hba1c | 90 | 53.3% | 0.0% | 0.0% | 0.0% | 46.7% |
| egfr | 80 | 53.8% | 0.0% | 0.0% | 0.0% | 46.3% |
| blood-urea-nitrogen | 65 | 53.8% | 0.0% | 0.0% | 0.0% | 46.2% |
| uric-acid | 71 | 54.9% | 0.0% | 0.0% | 0.0% | 45.1% |
| calcium-total | 71 | 54.9% | 0.0% | 0.0% | 0.0% | 45.1% |
| chloride-serum | 76 | 55.3% | 0.0% | 0.0% | 0.0% | 44.7% |
| albumin-serum | 71 | 56.3% | 0.0% | 0.0% | 0.0% | 43.7% |
| phosphorus-serum | 76 | 56.6% | 0.0% | 0.0% | 0.0% | 43.4% |
| sodium-serum | 86 | 57.0% | 0.0% | 0.0% | 0.0% | 43.0% |
| platelet-count | 85 | 63.5% | 0.0% | 0.0% | 0.0% | 36.5% |
| serum-iron | 66 | 63.6% | 0.0% | 0.0% | 0.0% | 36.4% |
| testosterone-total | 145 | 64.1% | 0.0% | 0.0% | 2.1% | 33.8% |
| wbc | 115 | 65.2% | 0.0% | 0.0% | 0.0% | 34.8% |
| triglycerides | 75 | 65.3% | 0.0% | 0.0% | 0.0% | 34.7% |
| transferrin-saturation | 81 | 65.4% | 0.0% | 0.0% | 0.0% | 34.6% |
| rbc | 110 | 66.4% | 0.0% | 0.0% | 0.0% | 33.6% |
| vitamin-d-25-oh | 130 | 66.9% | 0.0% | 0.0% | 0.8% | 32.3% |
| folate-serum | 140 | 67.1% | 0.0% | 0.0% | 0.0% | 32.9% |
| vitamin-b12 | 135 | 68.1% | 0.0% | 0.0% | 0.0% | 31.9% |
| hemoglobin | 120 | 68.3% | 0.0% | 0.0% | 0.0% | 31.7% |
| alt | 130 | 68.5% | 0.0% | 0.0% | 0.0% | 31.5% |
| mch | 110 | 69.1% | 0.0% | 0.0% | 0.0% | 30.9% |
| ast | 105 | 69.5% | 0.0% | 0.0% | 0.0% | 30.5% |
| alp | 120 | 70.0% | 0.0% | 0.0% | 0.0% | 30.0% |
| free-t4 | 100 | 70.0% | 0.0% | 0.0% | 0.0% | 30.0% |
| ferritin | 71 | 70.4% | 0.0% | 0.0% | 0.0% | 29.6% |
| tsh | 110 | 70.9% | 0.0% | 0.0% | 0.0% | 29.1% |
| mcv | 115 | 71.3% | 0.0% | 0.0% | 0.0% | 28.7% |
| hematocrit | 115 | 71.3% | 0.0% | 0.0% | 0.0% | 28.7% |
| hdl-cholesterol | 105 | 71.4% | 0.0% | 0.0% | 0.0% | 28.6% |
| ldl-cholesterol | 95 | 71.6% | 0.0% | 0.0% | 0.0% | 28.4% |
| free-t3 | 120 | 72.5% | 0.0% | 0.0% | 2.5% | 25.0% |
| mchc | 115 | 73.0% | 0.0% | 0.0% | 0.0% | 27.0% |
| total-bilirubin | 115 | 73.9% | 0.0% | 0.0% | 0.0% | 26.1% |
| ggt | 105 | 74.3% | 0.0% | 0.0% | 0.0% | 25.7% |
| total-cholesterol | 80 | 78.8% | 0.0% | 0.0% | 0.0% | 21.3% |

## What went wrong, most common first

**54× crash | budget reached**
    r5-49v1
    r5-49v2
    r5-49v3

**27× miss | tsh | "TSH"**
    r5-7v2 [DE plain VFUR wide]  TSH                                  0,730   µU/ml   0,40-4,00
    r5-7v4 [RO plain VFUR wide]  TSH                                  0,730   µUI/mL   0,40 – 4,00
    r5-12v0 [US plain VFRU wide]  TSH                                  1.93   0.40 - 4.00 mIU/L

**25× date missed | UK lines**
    r5-1v1  want 2026-02-02 read null
    r5-2v2  want 2026-08-03 read null
    r5-6v2  want 2026-08-01 read null

**23× miss | hba1c | "HbA1c"**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38
    r5-1v2 [DE plain VFUR wide]  HbA1c                                4,90   %   4,00 – 5,60
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38

**21× miss | mcv | "MCV"**
    r5-1v1 [UK plain VFUR single]  MCV 84.6 fL 80.0 - 100.0
    r5-1v2 [DE plain VFUR wide]  MCV                                  84,60   fl   80,00 – 100,00
    r5-2v2 [UK plain VFUR single]  MCV 89.5 fL 80.0-100.0

**21× miss | mch | "MCH"**
    r5-1v1 [UK plain VFUR single]  MCH 31.1 pg 27.0 - 33.0
    r5-1v2 [DE plain VFUR wide]  MCH                                  31,10   pg   27,00 – 33,00
    r5-6v2 [UK unitspace VURF single]  MCH 27.2 pg 27.0 - 33.0

**20× miss | vitamin-b12 | "Vitamin B12"**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664
    r5-1v2 [DE plain VFUR wide]  Vitamin B12                          754,0   pg/ml   200,0 – 900,0
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664

**19× miss | mchc | "MCHC"**
    r5-2v2 [UK plain VFUR single]  MCHC 326 g/L 320-360
    r5-5v3 [DE plain VURF wide]  MCHC                                 183   g/l   320 - 360   ↓
    r5-6v2 [UK unitspace VURF single]  MCHC 359 g / L 320 - 360

**17× miss | magnesium-serum | "Magnesium"**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99
    r5-1v2 [DE plain VFUR wide]  Magnesium                            1,90   mg/dl   1,70 – 2,40
    r5-7v2 [DE plain VFUR wide]  Magnesium                            0,74   mmol/l   0,70-0,99

**17× flag invented | HL VURF**
    r5-11v3 [DE fhir:loinc-only VURF wide]  GPT (ALT) 662 U/L  →  read 662 U/L [7, 56] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  GESAMTCHOLESTERIN 268 mg/dL  →  read 268 mg/dL [, 200] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  25-OH-VITAMIN D 22 ng/mL  →  read 22 ng/mL [30, 100] L

**16× miss | testosterone-total | "Testosterone"**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8
    r5-6v2 [UK unitspace VURF single]  Testosterone 6.4 nmol / L 9.2 - 31.8 *
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8

**13× miss | albumin-serum | "Albumin"**
    r5-1v1 [UK plain VFUR single]  Albumin 39 g/L 35 - 50
    r5-1v2 [DE plain VFUR wide]  Albumin                              3,90   g/dl   3,50 – 5,00
    r5-7v2 [DE plain VFUR wide]  Albumin                              36   g/l   35-50

**12× miss | egfr | "eGFR"**
    r5-1v1 [UK plain VFUR single]  eGFR 107 mL/min/1.73m2 > 60
    r5-10v1 [UK plain VFUR wide]  eGFR                                 81   mL/min/1.73m2   > 60
    r5-12v1 [UK plain VURF wide]  eGFR                                 107   mL/min/1.73m2   >60

**12× miss | calcium-total | "Calcium"**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57
    r5-10v2 [DE plain VFUR wide]  Calcium                              9,4   mg/dl   [8,6 - 10,3]

**12× miss | ggt | "GGT"**
    r5-5v3 [DE plain VURF wide]  GGT                                  7   U/l   8 - 61   ↓
    r5-12v0 [US plain VFRU wide]  GGT                                  59   8 - 61 U/L
    r5-12v1 [UK plain VURF wide]  GGT                                  59   U/L   (8 - 61)

**12× miss | free-t3 | "Free T3"**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)
    r5-22v1 [UK plain VURF tab]  Free T3	7.1	pmol/L	3.5 - 6.5	HIGH
    r5-23v1 [UK plain VFUR tab]  Free T3	3.7	pmol/L	3.5-6.5

**12× flag invented | none VURF**
    r5-43v2 [DE fhir:text-only VURF wide]  HBA1C 3.6 %  →  read 3.6 % [4, 5.6] L
    r5-43v2 [DE fhir:text-only VURF wide]  HARNSTOFF-N 28 mg/dL  →  read 28 mg/dL [7, 25] H
    r5-43v2 [DE fhir:text-only VURF wide]  NATRIUM 133 mmol/L  →  read 133 mmol/L [135, 145] L

**11× miss | potassium-serum | "Potassium"**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1
    r5-10v1 [UK plain VFUR wide]  Potassium                            4.2   mmol/L   3.5 – 5.1
    r5-12v1 [UK plain VURF wide]  Potassium                            4.8   mmol/L   (3.5 - 5.1)

**11× miss | chloride-serum | "Chloride"**
    r5-1v1 [UK plain VFUR single]  Chloride 104 mmol/L 98 - 107
    r5-10v1 [UK plain VFUR wide]  Chloride                             103   mmol/L   98 – 107
    r5-12v1 [UK plain VURF wide]  Chloride                             101   mmol/L   (98 - 107)

**11× miss | hemoglobin | "Haemoglobin"**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175
    r5-2v2 [UK plain VFUR single]  Haemoglobin 152 g/L 120-175
    r5-6v2 [UK unitspace VURF single]  Haemoglobin 248 g / L 120 - 175 *

**11× miss | ferritin | "Ferritin"**
    r5-1v1 [UK plain VFUR single]  Ferritin 150 µg/L 30 - 300
    r5-1v2 [DE plain VFUR wide]  Ferritin                             150,0   ng/ml   30,0 – 300,0
    r5-2v2 [UK plain VFUR single]  Ferritin 165 µg/L 30-300

**11× miss | transferrin-saturation | "Transferrin saturation"**
    r5-1v1 [UK plain VFUR single]  Transferrin saturation 35 % 20 - 50
    r5-2v2 [UK plain VFUR single]  Transferrin saturation 24 % 20-50
    r5-23v1 [UK plain VFUR tab]  Transferrin saturation	47	%	20-50

**11× miss | vitamin-d-25-oh | "Vitamin D"**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250
    r5-6v2 [UK unitspace VURF single]  Vitamin D 52 nmol / L 75 - 250 *
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250

**11× date missed | DE lines**
    r5-1v2  want 2026-02-02 read null
    r5-5v3  want 2026-02-20 read null
    r5-7v2  want 2026-08-23 read null

**11× miss | free-t4 | "Free T4"**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2
    r5-22v1 [UK plain VURF tab]  Free T4	27.2	pmol/L	10.3 - 23.2	HIGH

**10× miss | creatinine-serum | "Creatinine"**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115

**10× miss | sodium-serum | "Sodium"**
    r5-1v1 [UK plain VFUR single]  Sodium 137 mmol/L 135 - 145
    r5-10v1 [UK plain VFUR wide]  Sodium                               149   H   mmol/L   135 – 145
    r5-12v1 [UK plain VURF wide]  Sodium                               76   mmol/L   (135 - 145)

**10× miss | phosphorus-serum | "Phosphate"**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)

**10× miss | hs-crp | "hsCRP"**
    r5-1v1 [UK plain VFUR single]  hsCRP 2.7 mg/L <= 3.0
    r5-7v2 [DE plain VFUR wide]  hsCRP                                2,6   mg/l   bis 3,0
    r5-10v1 [UK plain VFUR wide]  hsCRP                                2.4   mg/L   < 3.0

**10× miss | hematocrit | "Haematocrit"**
    r5-2v2 [UK plain VFUR single]  Haematocrit 0.42 L/L 0.36-0.50
    r5-6v2 [UK unitspace VURF single]  Haematocrit 0.58 L / L 0.36 - 0.50 *
    r5-12v1 [UK plain VURF wide]  Haematocrit                          0.47   L/L   (0.36 - 0.50)

**9× miss | serum-iron | "Iron"**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4
    r5-26v2 [UK plain VFUR single]  Iron 10.2 µmol/L (9.0 - 30.4)

**9× miss | folate-serum | "Folate"**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3
    r5-13v1 [UK plain VFUR wide]  Folate                               22.4   nmol/L   6.8 – 45.3

**9× miss | testosterone-total | "Testosteron"**
    r5-1v2 [DE plain VFUR wide]  Testosteron                          899,0   ng/dl   264,0 – 916,0
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8

**9× miss | alt | "Alanine aminotransferase"**
    r5-2v2 [UK plain VFUR single]  Alanine aminotransferase 53 U/L 7-56
    r5-12v1 [UK plain VURF wide]  Alanine aminotransferase             665   U/L   (7 - 56)
    r5-22v1 [UK plain VURF tab]  Alanine aminotransferase	31	U/L	7 - 56

**9× miss | ast | "AST"**
    r5-2v2 [UK plain VFUR single]  AST 38 U/L 10-40
    r5-12v0 [US plain VFRU wide]  AST                                  21   10 - 40 U/L
    r5-12v1 [UK plain VURF wide]  AST                                  21   U/L   (10 - 40)

**9× miss | ldl-cholesterol | "LDL cholesterol"**
    r5-2v2 [UK plain VFUR single]  LDL cholesterol 2.5 mmol/L <= 2.6
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6
    r5-12v1 [UK plain VURF wide]  LDL cholesterol                      1.2   mmol/L   < 2.6

**9× miss | hdl-cholesterol | "HDL cholesterol"**
    r5-2v2 [UK plain VFUR single]  HDL cholesterol 1.09 mmol/L > 1.03
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03
    r5-12v1 [UK plain VURF wide]  HDL cholesterol                      1.29   mmol/L   >= 1.03

**9× flag invented | arrows VFUR**
    r5-23v4 [RO fhir:text-only VFUR wide]  Creatinina 4.49 mg/dL  →  read 4.49 mg/dL [0.6, 1.3] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Sodiu 197 mmol/L  →  read 197 mmol/L [135, 145] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Potasiu seric 3.4 mmol/L  →  read 3.4 mmol/L [3.5, 5.1] L

**8× miss | glucose-fasting | "Glucose"**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5

**8× miss | wbc | "White cell count"**
    r5-1v1 [UK plain VFUR single]  White cell count 8.5 ×10⁹/L 4.0 - 11.0
    r5-6v2 [UK unitspace VURF single]  White cell count 10.1 x10^9 / L 4.0 - 11.0
    r5-10v1 [UK plain VFUR wide]  White cell count                     5.9   10*9/L   4.0 – 11.0

**8× miss | rbc | "Red cell count"**
    r5-2v2 [UK plain VFUR single]  Red cell count 5.25 10*12/L 4.20-5.90
    r5-10v1 [UK plain VFUR wide]  Red cell count                       3.65   L   x10^12/L   4.20 – 5.90
    r5-12v1 [UK plain VURF wide]  Red cell count                       3.76   10*12/L   (4.20 - 5.90)

**8× miss | total-protein | "Total protein"**
    r5-10v1 [UK plain VFUR wide]  Total protein                        71   g/L   60 – 83
    r5-12v1 [UK plain VURF wide]  Total protein                        79   g/L   (60 - 83)
    r5-22v1 [UK plain VURF tab]  Total protein	71	g/L	60 - 83

**7× miss | uric-acid | "Harnsäure"**
    r5-1v2 [DE plain VFUR wide]  Harnsäure                            3,20   mg/dl   2,50 – 7,00
    r5-7v2 [DE plain VFUR wide]  Harnsäure                            190   µmol/l   149-416
    r5-9v2 [DE plain VFUR wide]  Harnsäure                            399   µmol/l   149 - 416

**7× miss | potassium-serum | "Kalium"**
    r5-1v2 [DE plain VFUR wide]  Kalium                               2,80   mmol/l   3,50 – 5,10
    r5-7v2 [DE plain VFUR wide]  Kalium                               4,6   mmol/l   3,5-5,1
    r5-9v2 [DE plain VFUR wide]  Kalium                               2,8   -   mmol/l   3,5 - 5,1

**7× miss | hemoglobin | "Hämoglobin"**
    r5-1v2 [DE plain VFUR wide]  Hämoglobin                           12,70   g/dl   12,00 – 17,50
    r5-5v3 [DE plain VURF wide]  Hämoglobin                           216   g/l   120 - 175   ↑
    r5-7v2 [DE plain VFUR wide]  Hämoglobin                           166   g/l   120-175

**7× miss | alp | "Alkaline phosphatase"**
    r5-2v2 [UK plain VFUR single]  Alkaline phosphatase 133 U/L 44-147
    r5-10v1 [UK plain VFUR wide]  Alkaline phosphatase                 143   U/L   44 – 147
    r5-22v1 [UK plain VURF tab]  Alkaline phosphatase	54	U/L	44 - 147

**7× miss | alt | "GPT (ALT)"**
    r5-5v3 [DE plain VURF wide]  GPT (ALT)                            16   U/l   7 - 56
    r5-10v2 [DE plain VFUR wide]  GPT (ALT)                            27   U/l   [7 - 56]
    r5-12v3 [ES plain VFUR tab]  GPT (ALT)	665	H	U/L	[7 - 56]

**7× miss | wbc | "WBC"**
    r5-8v0 [UK twocol VFUR wide]  WBC                                  6.20   ×10⁹/L   4.00 – 11.00
    r5-12v0 [US plain VFRU wide]  WBC                                  6.5   4.0 - 11.0 K/uL
    r5-12v1 [UK plain VURF wide]  WBC                                  6.5   ×10⁹/L   (4.0 - 11.0)

**7× miss | vitamin-b12 | "VITAMIN B12"**
    r5-8v0 [UK twocol VFUR wide]  VITAMIN B12                          217.7   pmol/L   148.0 – 664.0
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664
    r5-14v1 [US plain VFUR single]  VITAMIN B12 251 pg/mL 200-900

**7× miss | blood-urea-nitrogen | "Blood urea nitrogen"**
    r5-10v1 [UK plain VFUR wide]  Blood urea nitrogen                  18   mg/dL   7 – 25
    r5-12v1 [UK plain VURF wide]  Blood urea nitrogen                  8   mg/dL   (7 - 25)
    r5-13v1 [UK plain VFUR wide]  Blood urea nitrogen                  5   mg/dL   7 – 25

**7× date missed | ES lines**
    r5-10v3  want 2026-08-07 read null
    r5-12v3  want 2026-04-21 read null
    r5-16v3  want 2026-11-11 read null

**7× miss | magnesium-serum | "MAGNESIUM"**
    r5-12v0 [US plain VFRU wide]  MAGNESIUM                            2.1   1.7 - 2.4 mg/dL
    r5-12v2 [DE leaders VFUR single]  MAGNESIUM ......................... 0,86 mmol/l (0,70 - 0,99)
    r5-14v1 [US plain VFUR single]  MAGNESIUM 2.1 mg/dL 1.7-2.4

**7× critical not caught (row missed) | creatinine-serum**
    r5-23v1 [UK plain VFUR tab]  Creatinine	397	H	µmol/L	53-115
    r5-23v3 [ES unitspace VFUR wide]  CREATININA                           4,490   H   mg / dL   [0,600 - 1,300]
    r5-34v0 [US glue VFUR single]  CREATININE 4.59 HH mg/dL 0.60 - 1.30

**6× flag invented | arrows VURF**
    r5-0v3 [ES fhir:loinc+text VURF wide]  Fosfatasa alcalina 23 U/L  →  read 23 U/L [44, 147] L
    r5-0v3 [ES fhir:loinc+text VURF wide]  TSH 0.22 m[IU]/L  →  read 0.22 mIU/L [0.4, 4] L
    r5-21v4 [RO fhir:loinc+text VURF wide]  NUMĂR DE ERITROCITE 6.31 M/uL  →  read 6.31 Million/uL [4.2, 5.9] H

**6× miss | rbc | "RBC"**
    r5-1v1 [UK plain VFUR single]  RBC 5.35 10*12/L 4.20 - 5.90
    r5-6v2 [UK unitspace VURF single]  RBC 5.69 10*12 / L 4.20 - 5.90
    r5-12v0 [US plain VFRU wide]  RBC                                  3.76 Low   4.20 - 5.90 M/uL

**6× miss | platelet-count | "Platelet count"**
    r5-1v1 [UK plain VFUR single]  Platelet count 340 ×10⁹/L 150 - 400
    r5-2v2 [UK plain VFUR single]  Platelet count 246 10*9/L 150-400
    r5-12v1 [UK plain VURF wide]  Platelet count                       1149   x10^9/L   (150 - 400)

**6× miss | egfr | "eGFR (CKD-EPI)"**
    r5-1v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       107,0   mL/min/1.73m2   > 60,0
    r5-9v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       63   mL/min/1.73m2   >= 60
    r5-10v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       81   mL/min/1.73m2   > 60

**6× miss | sodium-serum | "Natrium"**
    r5-1v2 [DE plain VFUR wide]  Natrium                              137,0   mmol/l   135,0 – 145,0
    r5-7v2 [DE plain VFUR wide]  Natrium                              130   ↓   mmol/l   135-145
    r5-9v2 [DE plain VFUR wide]  Natrium                              133   -   mmol/l   135 - 145

**6× miss | wbc | "Leukozyten"**
    r5-1v2 [DE plain VFUR wide]  Leukozyten                           8,50   G/l   4,00 – 11,00
    r5-5v3 [DE plain VURF wide]  Leukozyten                           19,0   G/l   4,0 - 11,0   ↑
    r5-7v2 [DE plain VFUR wide]  Leukozyten                           10,8   /nl   4,0-11,0

**6× miss | platelet-count | "Thrombozyten"**
    r5-1v2 [DE plain VFUR wide]  Thrombozyten                         340,0   G/l   150,0 – 400,0
    r5-5v3 [DE plain VURF wide]  Thrombozyten                         394   Tsd/µl   150 - 400
    r5-7v2 [DE plain VFUR wide]  Thrombozyten                         455   ↑   Tsd/µl   150-400

**6× miss | folate-serum | "Folsäure"**
    r5-1v2 [DE plain VFUR wide]  Folsäure                             15,30   ng/ml   3,00 – 20,00
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3
    r5-10v2 [DE plain VFUR wide]  Folsäure                             3,6   ng/ml   [3,0 - 20,0]

**6× miss | ggt | "Gamma GT"**
    r5-2v2 [UK plain VFUR single]  Gamma GT 6 LOW U/L 8-61
    r5-23v1 [UK plain VFUR tab]  Gamma GT	42	U/L	8-61
    r5-34v1 [UK plain VURF wide]  Gamma GT                             28   U/L   8 – 61

**6× miss | total-cholesterol | "Total cholesterol"**
    r5-2v2 [UK plain VFUR single]  Total cholesterol 4.8 mmol/L < 5.2
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2
    r5-22v1 [UK plain VURF tab]  Total cholesterol	4.7	mmol/L	<= 5.2

**6× miss | folate-serum | "Serum folate"**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3
    r5-23v1 [UK plain VFUR tab]  Serum folate	19.9	nmol/L	6.8-45.3
    r5-42v1 [UK leaders VURF single]  Serum folate ...................... 14.5 nmol/L 6.8 - 45.3

**6× miss | vitamin-b12 | "Vitamina B12"**
    r5-7v4 [RO plain VFUR wide]  Vitamina B12                         1053   ↑   pg/ml   200 – 900
    r5-10v3 [ES twocol FVUR single]  Vitamina B12 679,0 pg/mL [200,0 - 900,0]
    r5-16v3 [ES plain FVUR single]  Vitamina B12 748,00 pg/mL [200,00 - 900,00]

**6× miss | hdl-cholesterol | "HDL CHOLESTEROL"**
    r5-8v0 [UK twocol VFUR wide]  HDL CHOLESTEROL                      1.190   mmol/L   >1.030
    r5-11v2 [UK plain VURF single]  HDL CHOLESTEROL 1.29 mmol/L > 1.03
    r5-12v0 [US plain VFRU wide]  HDL CHOLESTEROL                      50   > OR = 40 mg/dL

**6× miss | triglycerides | "TRIGLYCERIDES"**
    r5-8v0 [UK twocol VFUR wide]  TRIGLYCERIDES                        1.332   mmol/L   <= 1.690
    r5-11v2 [UK plain VURF single]  TRIGLYCERIDES 0.86 mmol/L <1.69
    r5-12v0 [US plain VFRU wide]  TRIGLYCERIDES                        203 High   < OR = 150 mg/dL

**6× miss | testosterone-total | "TESTOSTERONE"**
    r5-8v0 [UK twocol VFUR wide]  TESTOSTERONE                         12.84   nmol/L   9.20 – 31.80
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8
    r5-14v1 [US plain VFUR single]  TESTOSTERONE 301 ng/dL 264-916

**6× miss | alt | "ALT"**
    r5-10v1 [UK plain VFUR wide]  ALT                                  27   U/L   7 – 56
    r5-14v1 [US plain VFUR single]  ALT 9 U/L 7-56
    r5-29v1 [UK glue VURF wide]  ALT                                  52U/L   7 – 56

**6× miss | triglycerides | "Triglycerides"**
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69
    r5-22v1 [UK plain VURF tab]  Triglycerides	1.31	mmol/L	<1.69

**6× miss | alt | "ALT (GPT)"**
    r5-10v3 [ES twocol FVUR single]  ALT (GPT) 27,0 U/L [7,0 - 56,0]
    r5-12v2 [DE leaders VFUR single]  ALT (GPT) ......................... 665 + U/l (7 - 56)
    r5-16v3 [ES plain FVUR single]  ALT (GPT) 39,00 U/L [7,00 - 56,00]

**6× miss | egfr | "EGFR"**
    r5-10v4 [RO plain VFUR wide]  EGFR                                 81.00   mL/min/1.73m2   > 60.00
    r5-12v0 [US plain VFRU wide]  EGFR                                 107   >60 mL/min/1.73m2
    r5-14v1 [US plain VFUR single]  EGFR 64 mL/min/1.73m2 >60

**6× critical not caught (row missed) | sodium-serum**
    r5-12v0 [US plain VFRU wide]  SODIUM                               76 Low   135 - 145 mmol/L
    r5-12v1 [UK plain VURF wide]  Sodium                               76   mmol/L   (135 - 145)
    r5-12v2 [DE leaders VFUR single]  NATRIUM ........................... 76 - mmol/l (135 - 145)

**6× miss | creatinine-serum | "Creatinina"**
    r5-12v3 [ES plain VFUR tab]  Creatinina	0,43	L	mg/dL	[0,60 - 1,30]
    r5-16v3 [ES plain FVUR single]  Creatinina 0,9900 mg/dL [0,6000 - 1,3000]
    r5-19v4 [RO twocol VFUR wide]  Creatinina                           0.64   mg/dL   (0.60 - 1.30)

**6× flag invented | none VFUR**
    r5-28v0 [ES fhir:loinc-only VFUR wide]  Nitrógeno ureico (BUN) 34 mg/dL  →  read 34 mg/dL [7, 25] H
    r5-28v0 [ES fhir:loinc-only VFUR wide]  Cloro 157 mmol/L  →  read 157 mmol/L [98, 107] H
    r5-28v0 [ES fhir:loinc-only VFUR wide]  Fósforo 5.7 mg/dL  →  read 5.7 mg/dL [2.5, 4.5] H

**5× miss | glucose-fasting | "Glukose"**
    r5-1v2 [DE plain VFUR wide]  Glukose                              75,0   mg/dl   70,0 – 99,0
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5
    r5-13v2 [DE leaders VURF wide]  Glukose ...........................   1,7   mmol/l   [3,9 - 5,5]   ↓

**5× miss | creatinine-serum | "Kreatinin"**
    r5-1v2 [DE plain VFUR wide]  Kreatinin                            1,680   mg/dl   0,600 – 1,300
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115
    r5-13v2 [DE leaders VURF wide]  Kreatinin .........................   217   µmol/l   [53 - 115]   ↑

**5× miss | chloride-serum | "Chlorid"**
    r5-1v2 [DE plain VFUR wide]  Chlorid                              104,0   mmol/l   98,0 – 107,0
    r5-7v2 [DE plain VFUR wide]  Chlorid                              102   mmol/l   98-107
    r5-10v2 [DE plain VFUR wide]  Chlorid                              103   mmol/l   [98 - 107]

**5× miss | calcium-total | "Kalzium"**
    r5-1v2 [DE plain VFUR wide]  Kalzium                              9,20   mg/dl   8,60 – 10,30
    r5-7v2 [DE plain VFUR wide]  Kalzium                              2,32   mmol/l   2,15-2,57
    r5-9v2 [DE plain VFUR wide]  Kalzium                              2,37   mmol/l   2,15 - 2,57

**5× miss | rbc | "Erythrozyten"**
    r5-1v2 [DE plain VFUR wide]  Erythrozyten                         5,350   T/l   4,200 – 5,900
    r5-7v2 [DE plain VFUR wide]  Erythrozyten                         4,33   T/l   4,20-5,90
    r5-10v2 [DE plain VFUR wide]  Erythrozyten                         3,65   -   Mio/µl   [4,20 - 5,90]

…and 449 smaller groups.
