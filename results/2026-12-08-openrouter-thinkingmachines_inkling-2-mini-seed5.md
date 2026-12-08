# Lab-report reader stress test

300 generated reports, 4950 rows with a known answer, seed 5. Read in 630.7 s (2102.2 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 3779 | 76.3% | 75.14–77.51% |
| unit | 0 | 0.0% | 0.00–0.08% |
| unconverted | 0 | 0.0% | 0.00–0.08% |
| wrong | 1 | 0.020% | 0.00–0.11% |
| miss | 1170 | 23.6% | 22.47–24.84% |

- **Critical values:** 43 of 60 caught (71.7%, interval 59.23–81.49%); 17 lost because the row was not read, 0 because it was misread. False critical alarms: 0.
- **Rows that are not on the report:** 0 (of 3780 rows read).
- **Lab's flag:** ok 3696, invented 83.
- **Reference range:** ok 3779.
- **Collection date:** ok 224, missed 55.
- **Wrong values printed in a unit that needs converting:** 1 of 1 (100.0%).
- **Format invariance** (5 printings of each set of results): of 990 markers, read right in every printing 148 (14.9%), right in some printings but not others 842 (85.1%), never right 0. Critical results caught in every printing: 0 of 12; caught in some printings only: 12.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 990 | 17.8% | 0.0% | 0.0% | 0.0% | 82.2% |
| DE | 990 | 75.7% | 0.0% | 0.0% | 0.1% | 24.2% |
| RO | 990 | 93.4% | 0.0% | 0.0% | 0.0% | 6.6% |
| ES | 990 | 97.2% | 0.0% | 0.0% | 0.0% | 2.8% |
| US | 990 | 97.7% | 0.0% | 0.0% | 0.0% | 2.3% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| csv | 434 | 73.3% | 0.0% | 0.0% | 0.0% | 26.7% |
| fhir | 455 | 73.6% | 0.0% | 0.0% | 0.0% | 26.4% |
| lines | 4061 | 77.0% | 0.0% | 0.0% | 0.025% | 23.0% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| csv:lowhigh | 108 | 35.2% | 0.0% | 0.0% | 0.0% | 64.8% |
| csv:comma | 74 | 37.8% | 0.0% | 0.0% | 0.0% | 62.2% |
| fhir:loinc+text | 213 | 51.2% | 0.0% | 0.0% | 0.0% | 48.8% |
| leaders | 223 | 66.4% | 0.0% | 0.0% | 0.0% | 33.6% |
| glue | 348 | 70.7% | 0.0% | 0.0% | 0.3% | 29.0% |
| twocol | 441 | 72.1% | 0.0% | 0.0% | 0.0% | 27.9% |
| plain | 2382 | 75.1% | 0.0% | 0.0% | 0.0% | 24.9% |
| fhir:text-only | 154 | 89.6% | 0.0% | 0.0% | 0.0% | 10.4% |
| unitspace | 296 | 90.9% | 0.0% | 0.0% | 0.0% | 9.1% |
| wrap | 253 | 94.1% | 0.0% | 0.0% | 0.0% | 5.9% |
| fhir:loinc-only | 88 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| csv:semicolon | 252 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| colon | 118 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 1246 | 18.0% | 0.0% | 0.0% | 0.080% | 81.9% |
| conventional | 3704 | 96.0% | 0.0% | 0.0% | 0.0% | 4.0% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 2609 | 66.7% | 0.0% | 0.0% | 0.0% | 33.3% |
| comma | 2341 | 87.1% | 0.0% | 0.0% | 0.043% | 12.9% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 434 | 74.7% | 0.0% | 0.0% | 0.0% | 25.3% |
| wide | 3312 | 76.1% | 0.0% | 0.0% | 0.0% | 23.9% |
| single | 1204 | 77.5% | 0.0% | 0.0% | 0.083% | 22.4% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 1701 | 73.2% | 0.0% | 0.0% | 0.059% | 26.7% |
| VFUR | 2654 | 73.9% | 0.0% | 0.0% | 0.0% | 26.1% |
| VFRU | 481 | 95.2% | 0.0% | 0.0% | 0.0% | 4.8% |
| FVUR | 114 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| egfr | 85 | 68.2% | 0.0% | 0.0% | 0.0% | 31.8% |
| blood-urea-nitrogen | 80 | 68.8% | 0.0% | 0.0% | 0.0% | 31.3% |
| glucose-fasting | 95 | 69.5% | 0.0% | 0.0% | 0.0% | 30.5% |
| magnesium-serum | 95 | 69.5% | 0.0% | 0.0% | 0.0% | 30.5% |
| hba1c | 105 | 69.5% | 0.0% | 0.0% | 0.0% | 30.5% |
| creatinine-serum | 90 | 70.0% | 0.0% | 0.0% | 1.1% | 28.9% |
| uric-acid | 90 | 71.1% | 0.0% | 0.0% | 0.0% | 28.9% |
| calcium-total | 90 | 71.1% | 0.0% | 0.0% | 0.0% | 28.9% |
| total-protein | 90 | 71.1% | 0.0% | 0.0% | 0.0% | 28.9% |
| sodium-serum | 105 | 71.4% | 0.0% | 0.0% | 0.0% | 28.6% |
| potassium-serum | 95 | 71.6% | 0.0% | 0.0% | 0.0% | 28.4% |
| chloride-serum | 90 | 72.2% | 0.0% | 0.0% | 0.0% | 27.8% |
| phosphorus-serum | 90 | 72.2% | 0.0% | 0.0% | 0.0% | 27.8% |
| hs-crp | 105 | 72.4% | 0.0% | 0.0% | 0.0% | 27.6% |
| albumin-serum | 90 | 74.4% | 0.0% | 0.0% | 0.0% | 25.6% |
| wbc | 130 | 75.4% | 0.0% | 0.0% | 0.0% | 24.6% |
| triglycerides | 95 | 75.8% | 0.0% | 0.0% | 0.0% | 24.2% |
| platelet-count | 105 | 76.2% | 0.0% | 0.0% | 0.0% | 23.8% |
| hemoglobin | 140 | 76.4% | 0.0% | 0.0% | 0.0% | 23.6% |
| testosterone-total | 170 | 76.5% | 0.0% | 0.0% | 0.0% | 23.5% |
| vitamin-b12 | 155 | 76.8% | 0.0% | 0.0% | 0.0% | 23.2% |
| folate-serum | 160 | 76.9% | 0.0% | 0.0% | 0.0% | 23.1% |
| rbc | 120 | 77.5% | 0.0% | 0.0% | 0.0% | 22.5% |
| hematocrit | 120 | 77.5% | 0.0% | 0.0% | 0.0% | 22.5% |
| mchc | 125 | 77.6% | 0.0% | 0.0% | 0.0% | 22.4% |
| free-t4 | 125 | 77.6% | 0.0% | 0.0% | 0.0% | 22.4% |
| serum-iron | 90 | 77.8% | 0.0% | 0.0% | 0.0% | 22.2% |
| transferrin-saturation | 100 | 78.0% | 0.0% | 0.0% | 0.0% | 22.0% |
| vitamin-d-25-oh | 155 | 78.1% | 0.0% | 0.0% | 0.0% | 21.9% |
| mch | 125 | 78.4% | 0.0% | 0.0% | 0.0% | 21.6% |
| hdl-cholesterol | 130 | 78.5% | 0.0% | 0.0% | 0.0% | 21.5% |
| mcv | 135 | 78.5% | 0.0% | 0.0% | 0.0% | 21.5% |
| tsh | 140 | 78.6% | 0.0% | 0.0% | 0.0% | 21.4% |
| ldl-cholesterol | 120 | 79.2% | 0.0% | 0.0% | 0.0% | 20.8% |
| alt | 175 | 80.0% | 0.0% | 0.0% | 0.0% | 20.0% |
| alp | 160 | 80.0% | 0.0% | 0.0% | 0.0% | 20.0% |
| ggt | 150 | 80.0% | 0.0% | 0.0% | 0.0% | 20.0% |
| ferritin | 95 | 80.0% | 0.0% | 0.0% | 0.0% | 20.0% |
| free-t3 | 145 | 80.0% | 0.0% | 0.0% | 0.0% | 20.0% |
| total-bilirubin | 150 | 81.3% | 0.0% | 0.0% | 0.0% | 18.7% |
| total-cholesterol | 105 | 81.9% | 0.0% | 0.0% | 0.0% | 18.1% |
| ast | 135 | 83.7% | 0.0% | 0.0% | 0.0% | 16.3% |

## What went wrong, most common first

**30× date missed | UK lines**
    r5-1v1  want 2026-02-02 read null
    r5-6v2  want 2026-08-01 read null
    r5-8v0  want 2026-05-11 read null

**22× miss | vitamin-b12 | "Vitamin B12"**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664
    r5-6v2 [UK unitspace VURF single]  Vitamin B12 832 pmol / L 148 - 664 *

**21× miss | tsh | "TSH"**
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]
    r5-7v2 [DE plain VFUR wide]  TSH                                  0,730   µU/ml   0,40-4,00
    r5-12v1 [UK plain VURF wide]  TSH                                  1.93   mIU/L   (0.40 - 4.00)

**18× miss | hba1c | "HbA1c"**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38

**18× miss | mcv | "MCV"**
    r5-1v1 [UK plain VFUR single]  MCV 84.6 fL 80.0 - 100.0
    r5-5v3 [DE plain VURF wide]  MCV                                  145,6   fl   80,0 - 100,0   ↑
    r5-6v2 [UK unitspace VURF single]  MCV 83.4 fL 80.0 - 100.0

**18× miss | mch | "MCH"**
    r5-1v1 [UK plain VFUR single]  MCH 31.1 pg 27.0 - 33.0
    r5-6v2 [UK unitspace VURF single]  MCH 27.2 pg 27.0 - 33.0
    r5-7v2 [DE plain VFUR wide]  MCH                                  35,9   ↑   pg   27,0-33,0

**18× miss | mchc | "MCHC"**
    r5-5v3 [DE plain VURF wide]  MCHC                                 183   g/l   320 - 360   ↓
    r5-6v2 [UK unitspace VURF single]  MCHC 359 g / L 320 - 360
    r5-8v0 [UK twocol VFUR wide]  MCHC                                 342.0   g/L   320.0 – 360.0

**17× miss | testosterone-total | "Testosterone"**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8
    r5-6v2 [UK unitspace VURF single]  Testosterone 6.4 nmol / L 9.2 - 31.8 *
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8

**17× flag invented | HL VURF**
    r5-11v3 [DE fhir:loinc-only VURF wide]  GPT (ALT) 662 U/L  →  read 662 U/L [7, 56] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  GESAMTCHOLESTERIN 268 mg/dL  →  read 268 mg/dL [, 200] H
    r5-11v3 [DE fhir:loinc-only VURF wide]  25-OH-VITAMIN D 22 ng/mL  →  read 22 ng/mL [30, 100] L

**16× miss | magnesium-serum | "Magnesium"**
    r5-1v1 [UK plain VFUR single]  Magnesium 0.78 mmol/L 0.70 - 0.99
    r5-7v2 [DE plain VFUR wide]  Magnesium                            0,74   mmol/l   0,70-0,99
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99

**14× miss | calcium-total | "Calcium"**
    r5-1v1 [UK plain VFUR single]  Calcium 2.30 mmol/L 2.15 - 2.57
    r5-9v1 [UK glue VFUR wide]  Calcium                              2.37mmol/L   2.15 - 2.57
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57

**14× flag invented | none VURF**
    r5-43v2 [DE fhir:text-only VURF wide]  HBA1C 3.6 %  →  read 3.6 % [4, 5.6] L
    r5-43v2 [DE fhir:text-only VURF wide]  HARNSTOFF-N 28 mg/dL  →  read 28 mg/dL [7, 25] H
    r5-43v2 [DE fhir:text-only VURF wide]  NATRIUM 133 mmol/L  →  read 133 mmol/L [135, 145] L

**13× miss | albumin-serum | "Albumin"**
    r5-1v1 [UK plain VFUR single]  Albumin 39 g/L 35 - 50
    r5-7v2 [DE plain VFUR wide]  Albumin                              36   g/l   35-50
    r5-10v1 [UK plain VFUR wide]  Albumin                              25   L   g/L   35 – 50

**12× miss | ferritin | "Ferritin"**
    r5-0v2 [DE twocol VURF tab]  Ferritin	260	µg/l	[30 - 300]
    r5-1v1 [UK plain VFUR single]  Ferritin 150 µg/L 30 - 300
    r5-23v1 [UK plain VFUR tab]  Ferritin	138	µg/L	30-300

**12× date missed | DE lines**
    r5-0v2  want 2026-06-06 read null
    r5-5v3  want 2026-02-20 read null
    r5-7v2  want 2026-08-23 read null

**12× miss | egfr | "eGFR"**
    r5-1v1 [UK plain VFUR single]  eGFR 107 mL/min/1.73m2 > 60
    r5-9v1 [UK glue VFUR wide]  eGFR                                 63mL/min/1.73m2   >= 60
    r5-10v1 [UK plain VFUR wide]  eGFR                                 81   mL/min/1.73m2   > 60

**12× miss | sodium-serum | "Sodium"**
    r5-1v1 [UK plain VFUR single]  Sodium 137 mmol/L 135 - 145
    r5-9v1 [UK glue VFUR wide]  Sodium                               133   L   mmol/L   135 - 145
    r5-10v1 [UK plain VFUR wide]  Sodium                               149   H   mmol/L   135 – 145

**12× miss | hemoglobin | "Haemoglobin"**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175
    r5-6v2 [UK unitspace VURF single]  Haemoglobin 248 g / L 120 - 175 *
    r5-9v1 [UK glue VFUR wide]  Haemoglobin                          170g/L   120 - 175

**12× miss | transferrin-saturation | "Transferrin saturation"**
    r5-1v1 [UK plain VFUR single]  Transferrin saturation 35 % 20 - 50
    r5-23v1 [UK plain VFUR tab]  Transferrin saturation	47	%	20-50
    r5-24v0 [UK plain VURF wide]  Transferrin saturation               33   %   20-50

**12× miss | vitamin-d-25-oh | "Vitamin D"**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250
    r5-6v2 [UK unitspace VURF single]  Vitamin D 52 nmol / L 75 - 250 *
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250

**11× miss | ggt | "GGT"**
    r5-0v2 [DE twocol VURF tab]  GGT	25	U/l	[8 - 61]
    r5-5v3 [DE plain VURF wide]  GGT                                  7   U/l   8 - 61   ↓
    r5-12v1 [UK plain VURF wide]  GGT                                  59   U/L   (8 - 61)

**11× miss | glucose-fasting | "Glucose"**
    r5-1v1 [UK plain VFUR single]  Glucose 4.2 mmol/L 3.9 - 5.5
    r5-9v1 [UK glue VFUR wide]  Glucose                              4.5mmol/L   3.9 - 5.5
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5

**11× miss | creatinine-serum | "Creatinine"**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115
    r5-12v1 [UK plain VURF wide]  Creatinine                           38   µmol/L   (53 - 115)
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115

**11× miss | potassium-serum | "Potassium"**
    r5-1v1 [UK plain VFUR single]  Potassium 2.8 mmol/L 3.5 - 5.1
    r5-9v1 [UK glue VFUR wide]  Potassium                            2.8   L   mmol/L   3.5 - 5.1
    r5-10v1 [UK plain VFUR wide]  Potassium                            4.2   mmol/L   3.5 – 5.1

**11× miss | chloride-serum | "Chloride"**
    r5-1v1 [UK plain VFUR single]  Chloride 104 mmol/L 98 - 107
    r5-10v1 [UK plain VFUR wide]  Chloride                             103   mmol/L   98 – 107
    r5-12v1 [UK plain VURF wide]  Chloride                             101   mmol/L   (98 - 107)

**11× miss | phosphorus-serum | "Phosphate"**
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)

**11× miss | hs-crp | "hsCRP"**
    r5-1v1 [UK plain VFUR single]  hsCRP 2.7 mg/L <= 3.0
    r5-7v2 [DE plain VFUR wide]  hsCRP                                2,6   mg/l   bis 3,0
    r5-10v1 [UK plain VFUR wide]  hsCRP                                2.4   mg/L   < 3.0

**11× miss | serum-iron | "Iron"**
    r5-1v1 [UK plain VFUR single]  Iron 19.0 µmol/L 9.0 - 30.4
    r5-23v1 [UK plain VFUR tab]  Iron	16.5	µmol/L	9.0-30.4
    r5-24v0 [UK plain VURF wide]  Iron                                 4.8   µmol/L   9.0-30.4   L

**11× miss | hematocrit | "Haematocrit"**
    r5-6v2 [UK unitspace VURF single]  Haematocrit 0.58 L / L 0.36 - 0.50 *
    r5-9v1 [UK glue VFUR wide]  Haematocrit                          0.46L/L   0.36 - 0.50
    r5-12v1 [UK plain VURF wide]  Haematocrit                          0.47   L/L   (0.36 - 0.50)

**11× miss | ldl-cholesterol | "LDL cholesterol"**
    r5-9v1 [UK glue VFUR wide]  LDL cholesterol                      2.1mmol/L   <= 2.6
    r5-10v1 [UK plain VFUR wide]  LDL cholesterol                      1.6   mmol/L   <= 2.6
    r5-12v1 [UK plain VURF wide]  LDL cholesterol                      1.2   mmol/L   < 2.6

**11× miss | hdl-cholesterol | "HDL cholesterol"**
    r5-9v1 [UK glue VFUR wide]  HDL cholesterol                      1.29mmol/L   > 1.03
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03
    r5-12v1 [UK plain VURF wide]  HDL cholesterol                      1.29   mmol/L   >= 1.03

**11× miss | free-t4 | "Free T4"**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2
    r5-22v1 [UK plain VURF tab]  Free T4	27.2	pmol/L	10.3 - 23.2	HIGH

**11× miss | free-t3 | "Free T3"**
    r5-12v1 [UK plain VURF wide]  Free T3                              5.7   pmol/L   (3.5 - 6.5)
    r5-22v1 [UK plain VURF tab]  Free T3	7.1	pmol/L	3.5 - 6.5	HIGH
    r5-23v1 [UK plain VFUR tab]  Free T3	3.7	pmol/L	3.5-6.5

**10× miss | total-protein | "Total protein"**
    r5-9v1 [UK glue VFUR wide]  Total protein                        54   L   g/L   60 - 83
    r5-10v1 [UK plain VFUR wide]  Total protein                        71   g/L   60 – 83
    r5-12v1 [UK plain VURF wide]  Total protein                        79   g/L   (60 - 83)

**9× miss | wbc | "White cell count"**
    r5-1v1 [UK plain VFUR single]  White cell count 8.5 ×10⁹/L 4.0 - 11.0
    r5-6v2 [UK unitspace VURF single]  White cell count 10.1 x10^9 / L 4.0 - 11.0
    r5-10v1 [UK plain VFUR wide]  White cell count                     5.9   10*9/L   4.0 – 11.0

**9× miss | folate-serum | "Folate"**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3
    r5-10v1 [UK plain VFUR wide]  Folate                               8.2   nmol/L   6.8 – 45.3
    r5-13v1 [UK plain VFUR wide]  Folate                               22.4   nmol/L   6.8 – 45.3

**9× flag invented | star VURF**
    r5-8v4 [RO fhir:text-only VURF wide]  Colesterol LDL 152 mg/dL  →  read 152 mg/dL [, 100] H
    r5-8v4 [RO fhir:text-only VURF wide]  Hematocrit 31.9 %  →  read 31.9 % [36, 50] L
    r5-8v4 [RO fhir:text-only VURF wide]  Trombocite 28 10*3/uL  →  read 28 Thousand/uL [150, 400] L

**9× miss | blood-urea-nitrogen | "Blood urea nitrogen"**
    r5-9v1 [UK glue VFUR wide]  Blood urea nitrogen                  21mg/dL   7 - 25
    r5-10v1 [UK plain VFUR wide]  Blood urea nitrogen                  18   mg/dL   7 – 25
    r5-12v1 [UK plain VURF wide]  Blood urea nitrogen                  8   mg/dL   (7 - 25)

**9× miss | triglycerides | "Triglycerides"**
    r5-9v1 [UK glue VFUR wide]  Triglycerides                        1.39mmol/L   <= 1.69
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69

**9× flag invented | arrows VFUR**
    r5-23v4 [RO fhir:text-only VFUR wide]  Creatinina 4.49 mg/dL  →  read 4.49 mg/dL [0.6, 1.3] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Sodiu 197 mmol/L  →  read 197 mmol/L [135, 145] H
    r5-23v4 [RO fhir:text-only VFUR wide]  Potasiu seric 3.4 mmol/L  →  read 3.4 mmol/L [3.5, 5.1] L

**8× miss | folate-serum | "Serum folate"**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3
    r5-15v1 [UK plain VFUR wide]  Serum folate                         5.2   LOW   nmol/L   [6.8 - 45.3]
    r5-23v1 [UK plain VFUR tab]  Serum folate	19.9	nmol/L	6.8-45.3

**8× miss | alt | "Alanine aminotransferase"**
    r5-12v1 [UK plain VURF wide]  Alanine aminotransferase             665   U/L   (7 - 56)
    r5-22v1 [UK plain VURF tab]  Alanine aminotransferase	31	U/L	7 - 56
    r5-23v1 [UK plain VFUR tab]  Alanine aminotransferase	18	U/L	7-56

**7× miss | hemoglobin | "Hämoglobin"**
    r5-5v3 [DE plain VURF wide]  Hämoglobin                           216   g/l   120 - 175   ↑
    r5-7v2 [DE plain VFUR wide]  Hämoglobin                           166   g/l   120-175
    r5-9v2 [DE plain VFUR wide]  Hämoglobin                           170   g/l   120 - 175

**7× miss | testosterone-total | "Testosteron"**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8
    r5-10v2 [DE plain VFUR wide]  Testosteron                          638   ng/dl   [264 - 916]

**7× miss | alt | "ALT"**
    r5-10v1 [UK plain VFUR wide]  ALT                                  27   U/L   7 – 56
    r5-29v1 [UK glue VURF wide]  ALT                                  52U/L   7 – 56
    r5-34v1 [UK plain VURF wide]  ALT                                  96   U/L   7 – 56   HIGH

**7× miss | alp | "Alkaline phosphatase"**
    r5-10v1 [UK plain VFUR wide]  Alkaline phosphatase                 143   U/L   44 – 147
    r5-15v1 [UK plain VFUR wide]  Alkaline phosphatase                 77   U/L   [44 - 147]
    r5-22v1 [UK plain VURF tab]  Alkaline phosphatase	54	U/L	44 - 147

**7× miss | ggt | "Gamma GT"**
    r5-22v3 [ES twocol VURF single]  Gamma GT 68 U/L 8 - 61 H
    r5-23v1 [UK plain VFUR tab]  Gamma GT	42	U/L	8-61
    r5-34v1 [UK plain VURF wide]  Gamma GT                             28   U/L   8 – 61

**6× flag invented | arrows VURF**
    r5-0v3 [ES fhir:loinc+text VURF wide]  Fosfatasa alcalina 23 U/L  →  read 23 U/L [44, 147] L
    r5-0v3 [ES fhir:loinc+text VURF wide]  TSH 0.22 m[IU]/L  →  read 0.22 mIU/L [0.4, 4] L
    r5-21v4 [RO fhir:loinc+text VURF wide]  NUMĂR DE ERITROCITE 6.31 M/uL  →  read 6.31 Million/uL [4.2, 5.9] H

**6× miss | uric-acid | "Uric acid"**
    r5-1v1 [UK plain VFUR single]  Uric acid 190 µmol/L 149 - 416
    r5-9v1 [UK glue VFUR wide]  Uric acid                            399µmol/L   149 - 416
    r5-22v1 [UK plain VURF tab]  Uric acid	333	µmol/L	149 - 416

**6× miss | rbc | "RBC"**
    r5-1v1 [UK plain VFUR single]  RBC 5.35 10*12/L 4.20 - 5.90
    r5-6v2 [UK unitspace VURF single]  RBC 5.69 10*12 / L 4.20 - 5.90
    r5-22v1 [UK plain VURF tab]  RBC	4.88	x10^12/L	4.20 - 5.90

**6× miss | platelet-count | "Platelet count"**
    r5-1v1 [UK plain VFUR single]  Platelet count 340 ×10⁹/L 150 - 400
    r5-12v1 [UK plain VURF wide]  Platelet count                       1149   x10^9/L   (150 - 400)
    r5-26v2 [UK plain VFUR single]  Platelet count 195 x10^9/L (150 - 400)

**6× date missed | UK fhir**
    r5-5v2  want 2026-02-20 read null
    r5-7v1  want 2026-08-23 read null
    r5-19v1  want 2026-03-06 read null

**6× miss | blood-urea-nitrogen | "Harnstoff-N"**
    r5-7v2 [DE plain VFUR wide]  Harnstoff-N                          20   mg/dl   7-25
    r5-9v2 [DE plain VFUR wide]  Harnstoff-N                          21   mg/dl   7 - 25
    r5-10v2 [DE plain VFUR wide]  Harnstoff-N                          18   mg/dl   [7 - 25]

**6× miss | uric-acid | "Harnsäure"**
    r5-7v2 [DE plain VFUR wide]  Harnsäure                            190   µmol/l   149-416
    r5-9v2 [DE plain VFUR wide]  Harnsäure                            399   µmol/l   149 - 416
    r5-10v2 [DE plain VFUR wide]  Harnsäure                            1,4   -   mg/dl   [2,5 - 7,0]

**6× miss | sodium-serum | "Natrium"**
    r5-7v2 [DE plain VFUR wide]  Natrium                              130   ↓   mmol/l   135-145
    r5-9v2 [DE plain VFUR wide]  Natrium                              133   -   mmol/l   135 - 145
    r5-10v2 [DE plain VFUR wide]  Natrium                              149   +   mmol/l   [135 - 145]

**6× miss | folate-serum | "Folsäure"**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3
    r5-10v2 [DE plain VFUR wide]  Folsäure                             3,6   ng/ml   [3,0 - 20,0]
    r5-13v2 [DE leaders VURF wide]  Folsäure ..........................   22,4   nmol/l   [6,8 - 45,3]

**6× miss | hdl-cholesterol | "HDL CHOLESTEROL"**
    r5-8v0 [UK twocol VFUR wide]  HDL CHOLESTEROL                      1.190   mmol/L   >1.030
    r5-11v2 [UK plain VURF single]  HDL CHOLESTEROL 1.29 mmol/L > 1.03
    r5-29v1 [UK glue VURF wide]  HDL CHOLESTEROL                      1.06mmol/L   >= 1.03

**6× miss | rbc | "Red cell count"**
    r5-10v1 [UK plain VFUR wide]  Red cell count                       3.65   L   x10^12/L   4.20 – 5.90
    r5-12v1 [UK plain VURF wide]  Red cell count                       3.76   10*12/L   (4.20 - 5.90)
    r5-23v1 [UK plain VFUR tab]  Red cell count	4.41	x10^12/L	4.20-5.90

**6× miss | total-bilirubin | "Bilirubin"**
    r5-12v1 [UK plain VURF wide]  Bilirubin                            14   µmol/L   (3 - 21)
    r5-22v1 [UK plain VURF tab]  Bilirubin	7	µmol/L	3 - 21
    r5-34v1 [UK plain VURF wide]  Bilirubin                            14   µmol/L   3 – 21

**6× miss | total-cholesterol | "Total cholesterol"**
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2
    r5-22v1 [UK plain VURF tab]  Total cholesterol	4.7	mmol/L	<= 5.2
    r5-23v1 [UK plain VFUR tab]  Total cholesterol	4.0	mmol/L	< 5.2

**6× miss | alp | "ALP"**
    r5-14v2 [UK plain VURF wide]  ALP                                  89   U/L   44-147
    r5-23v1 [UK plain VFUR tab]  ALP	145	U/L	44-147
    r5-34v1 [UK plain VURF wide]  ALP                                  45   U/L   44 – 147

**6× miss | total-bilirubin | "Total bilirubin"**
    r5-15v1 [UK plain VFUR wide]  Total bilirubin                      12   µmol/L   [3 - 21]
    r5-23v1 [UK plain VFUR tab]  Total bilirubin	12	µmol/L	3-21
    r5-35v2 [UK glue VFUR wide]  Total bilirubin                      9µmol/L   [3 - 21]

**6× miss | ast | "Aspartate aminotransferase"**
    r5-15v1 [UK plain VFUR wide]  Aspartate aminotransferase           27   U/L   [10 - 40]
    r5-34v1 [UK plain VURF wide]  Aspartate aminotransferase           5   U/L   10 – 40   LOW
    r5-35v2 [UK glue VFUR wide]  Aspartate aminotransferase           54   H   U/L   [10 - 40]

**6× flag invented | none VFUR**
    r5-28v0 [ES fhir:loinc-only VFUR wide]  Nitrógeno ureico (BUN) 34 mg/dL  →  read 34 mg/dL [7, 25] H
    r5-28v0 [ES fhir:loinc-only VFUR wide]  Cloro 157 mmol/L  →  read 157 mmol/L [98, 107] H
    r5-28v0 [ES fhir:loinc-only VFUR wide]  Fósforo 5.7 mg/dL  →  read 5.7 mg/dL [2.5, 4.5] H

**5× miss | alt | "GPT (ALT)"**
    r5-0v2 [DE twocol VURF tab]  GPT (ALT)	47	U/l	[7 - 56]
    r5-5v3 [DE plain VURF wide]  GPT (ALT)                            16   U/l   7 - 56
    r5-10v2 [DE plain VFUR wide]  GPT (ALT)                            27   U/l   [7 - 56]

**5× miss | free-t3 | "Freies T3"**
    r5-0v2 [DE twocol VURF tab]  Freies T3	4,6	pmol/l	[3,5 - 6,5]
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑
    r5-22v2 [DE glue VFUR wide]  Freies T3                            4,6   *   pg/ml   [2,3 - 4,2]

**5× miss | wbc | "Leukozyten"**
    r5-5v3 [DE plain VURF wide]  Leukozyten                           19,0   G/l   4,0 - 11,0   ↑
    r5-7v2 [DE plain VFUR wide]  Leukozyten                           10,8   /nl   4,0-11,0
    r5-10v2 [DE plain VFUR wide]  Leukozyten                           5,9   G/l   [4,0 - 11,0]

**5× miss | hematocrit | "Hämatokrit"**
    r5-5v3 [DE plain VURF wide]  Hämatokrit                           0,50   L/l   0,36 - 0,50
    r5-7v2 [DE plain VFUR wide]  Hämatokrit                           0,49   L/l   0,36-0,50
    r5-9v2 [DE plain VFUR wide]  Hämatokrit                           0,46   L/l   0,36 - 0,50

**5× miss | platelet-count | "Thrombozyten"**
    r5-5v3 [DE plain VURF wide]  Thrombozyten                         394   Tsd/µl   150 - 400
    r5-7v2 [DE plain VFUR wide]  Thrombozyten                         455   ↑   Tsd/µl   150-400
    r5-9v2 [DE plain VFUR wide]  Thrombozyten                         75   -   Tsd/µl   150 - 400

**5× miss | platelet-count | "Platelets"**
    r5-6v2 [UK unitspace VURF single]  Platelets 276 ×10⁹ / L 150 - 400
    r5-9v1 [UK glue VFUR wide]  Platelets                            75   L   ×10⁹/L   150 - 400
    r5-10v1 [UK plain VFUR wide]  Platelets                            395   10*9/L   150 – 400

**5× miss | potassium-serum | "Kalium"**
    r5-7v2 [DE plain VFUR wide]  Kalium                               4,6   mmol/l   3,5-5,1
    r5-9v2 [DE plain VFUR wide]  Kalium                               2,8   -   mmol/l   3,5 - 5,1
    r5-10v2 [DE plain VFUR wide]  Kalium                               4,2   mmol/l   [3,5 - 5,1]

**5× flag invented | star FVUR**
    r5-7v3 [ES fhir:loinc+text FVUR wide]  SODIO 130 mmol/L  →  read 130 mmol/L [135, 145] L
    r5-7v3 [ES fhir:loinc+text FVUR wide]  PROTEÍNAS TOTALES 12.6 g/dL  →  read 12.6 g/dL [6, 8.3] H
    r5-7v3 [ES fhir:loinc+text FVUR wide]  HCM 35.9 pg  →  read 35.9 pg [27, 33] H

**5× miss | ldl-cholesterol | "LDL CHOLESTEROL"**
    r5-8v0 [UK twocol VFUR wide]  LDL CHOLESTEROL                      3.93   HIGH   mmol/L   <2.60
    r5-11v2 [UK plain VURF single]  LDL CHOLESTEROL 2.3 mmol/L <= 2.6
    r5-29v1 [UK glue VURF wide]  LDL CHOLESTEROL                      1.2mmol/L   <= 2.6

**5× miss | wbc | "WBC"**
    r5-8v0 [UK twocol VFUR wide]  WBC                                  6.20   ×10⁹/L   4.00 – 11.00
    r5-12v1 [UK plain VURF wide]  WBC                                  6.5   ×10⁹/L   (4.0 - 11.0)
    r5-22v1 [UK plain VURF tab]  WBC	43.7	×10⁹/L	4.0 - 11.0	HIGH

**5× miss | vitamin-b12 | "VITAMIN B12"**
    r5-8v0 [UK twocol VFUR wide]  VITAMIN B12                          217.7   pmol/L   148.0 – 664.0
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664
    r5-14v2 [UK plain VURF wide]  VITAMIN B12                          185   pmol/L   148-664

**5× miss | testosterone-total | "TESTOSTERONE"**
    r5-8v0 [UK twocol VFUR wide]  TESTOSTERONE                         12.84   nmol/L   9.20 – 31.80
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8
    r5-14v2 [UK plain VURF wide]  TESTOSTERONE                         10.4   nmol/L   9.2-31.8

**5× miss | hs-crp | "CRP (high sensitivity)"**
    r5-9v1 [UK glue VFUR wide]  CRP (high sensitivity)               4.0   H   mg/L   <= 3.0
    r5-12v1 [UK plain VURF wide]  CRP (high sensitivity)               1.7   mg/L   <3.0
    r5-28v2 [UK glue VFUR wide]  CRP (high sensitivity)               1.8mg/L   <= 3.0

**5× miss | egfr | "eGFR (CKD-EPI)"**
    r5-9v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       63   mL/min/1.73m2   >= 60
    r5-10v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       81   mL/min/1.73m2   > 60
    r5-13v2 [DE leaders VURF wide]  eGFR (CKD-EPI) ....................   101   mL/min/1.73m2   >= 60

**5× miss | glucose-fasting | "Fasting glucose"**
    r5-12v1 [UK plain VURF wide]  Fasting glucose                      5.2   mmol/L   (3.9 - 5.5)
    r5-13v1 [UK plain VFUR wide]  Fasting glucose                      1.7   mmol/L   3.9 – 5.5
    r5-26v2 [UK plain VFUR single]  Fasting glucose 4.6 mmol/L (3.9 - 5.5)

**5× miss | ast | "AST"**
    r5-12v1 [UK plain VURF wide]  AST                                  21   U/L   (10 - 40)
    r5-14v2 [UK plain VURF wide]  AST                                  45   U/L   10-40   HIGH
    r5-23v1 [UK plain VFUR tab]  AST	63	H	U/L	10-40

…and 351 smaller groups.
