# Lab-report reader stress test

244 generated reports, 1792 rows with a known answer, seed 5, only kind=lines. Read in 1739.8 s (7130.2 ms a report).

| Outcome | Rows | Share | 95% interval |
|---|---|---|---|
| ok | 1493 | 83.3% | 81.52–84.97% |
| unit | 1 | 0.056% | 0.01–0.32% |
| unconverted | 30 | 1.7% | 1.18–2.38% |
| wrong | 92 | 5.1% | 4.20–6.26% |
| miss | 176 | 9.8% | 8.53–11.29% |

- **Critical values:** 25 of 31 caught (80.6%, interval 63.72–90.81%); 3 lost because the row was not read, 3 because it was misread. False critical alarms: 3.
- **Rows that are not on the report:** 3 (of 1619 rows read).
- **Lab's flag:** ok 1445, invented 79.
- **Reference range:** ok 1493, wrong 27, missed 4.
- **Collection date:** ok 89, missed 8.
- **Crashes:** 147.
- **Wrong values printed in a unit that needs converting:** 80 of 92 (87.0%).
- **Format invariance** (5 printings of each set of results): of 438 markers, read right in every printing 180 (41.1%), right in some printings but not others 258 (58.9%), never right 0. Critical results caught in every printing: 3 of 8; caught in some printings only: 5.

## By locale
| locale | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| UK | 312 | 44.6% | 0.3% | 9.0% | 17.9% | 28.2% |
| DE | 380 | 70.5% | 0.0% | 0.5% | 9.5% | 19.5% |
| RO | 338 | 97.3% | 0.0% | 0.0% | 0.0% | 2.7% |
| US | 392 | 99.2% | 0.0% | 0.0% | 0.0% | 0.8% |
| ES | 370 | 99.5% | 0.0% | 0.0% | 0.0% | 0.5% |

## By kind
| kind | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| lines | 1792 | 83.3% | 0.056% | 1.7% | 5.1% | 9.8% |

## By variant
| variant | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| plain | 1131 | 79.5% | 0.088% | 2.5% | 6.2% | 11.8% |
| leaders | 88 | 79.5% | 0.0% | 2.3% | 15.9% | 2.3% |
| twocol | 191 | 85.3% | 0.0% | 0.0% | 1.6% | 13.1% |
| unitspace | 176 | 92.6% | 0.0% | 0.0% | 0.0% | 7.4% |
| glue | 117 | 93.2% | 0.0% | 0.0% | 4.3% | 2.6% |
| colon | 34 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| wrap | 55 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By units
| units | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| SI | 438 | 49.8% | 0.2% | 6.8% | 20.5% | 22.6% |
| conventional | 1354 | 94.2% | 0.0% | 0.0% | 0.1% | 5.7% |

## By decimal
| decimal | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| point | 818 | 78.0% | 0.1% | 3.4% | 6.8% | 11.6% |
| comma | 974 | 87.8% | 0.0% | 0.2% | 3.7% | 8.3% |

## By sep
| sep | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| tab | 180 | 61.1% | 0.6% | 10.0% | 0.0% | 28.3% |
| wide | 1133 | 83.4% | 0.0% | 0.8% | 6.2% | 9.6% |
| single | 479 | 91.4% | 0.0% | 0.6% | 4.6% | 3.3% |

## By order
| order | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| VURF | 476 | 78.2% | 0.2% | 4.8% | 8.2% | 8.6% |
| VFUR | 1030 | 81.3% | 0.0% | 0.7% | 5.1% | 12.9% |
| VFRU | 207 | 99.0% | 0.0% | 0.0% | 0.0% | 1.0% |
| FVUR | 79 | 100.0% | 0.0% | 0.0% | 0.0% | 0.0% |

## By marker
| marker | rows | ok | unit | unconverted | wrong | miss |
|---|---|---|---|---|---|---|
| mchc | 48 | 62.5% | 0.0% | 2.1% | 6.3% | 29.2% |
| hba1c | 46 | 69.6% | 0.0% | 2.2% | 21.7% | 6.5% |
| magnesium-serum | 41 | 70.7% | 0.0% | 14.6% | 7.3% | 7.3% |
| folate-serum | 49 | 71.4% | 0.0% | 0.0% | 12.2% | 16.3% |
| free-t4 | 36 | 72.2% | 0.0% | 2.8% | 19.4% | 5.6% |
| free-t3 | 44 | 72.7% | 0.0% | 4.5% | 9.1% | 13.6% |
| vitamin-b12 | 53 | 73.6% | 0.0% | 0.0% | 15.1% | 11.3% |
| serum-iron | 19 | 73.7% | 0.0% | 0.0% | 5.3% | 21.1% |
| phosphorus-serum | 38 | 73.7% | 0.0% | 13.2% | 2.6% | 10.5% |
| testosterone-total | 50 | 74.0% | 0.0% | 0.0% | 16.0% | 10.0% |
| ferritin | 24 | 75.0% | 0.0% | 0.0% | 8.3% | 16.7% |
| uric-acid | 36 | 75.0% | 0.0% | 2.8% | 13.9% | 8.3% |
| calcium-total | 33 | 75.8% | 0.0% | 6.1% | 9.1% | 9.1% |
| triglycerides | 43 | 76.7% | 0.0% | 2.3% | 11.6% | 9.3% |
| vitamin-d-25-oh | 46 | 78.3% | 0.0% | 0.0% | 8.7% | 13.0% |
| transferrin-saturation | 24 | 79.2% | 0.0% | 0.0% | 0.0% | 20.8% |
| ldl-cholesterol | 41 | 82.9% | 0.0% | 2.4% | 4.9% | 9.8% |
| hdl-cholesterol | 48 | 83.3% | 0.0% | 2.1% | 6.3% | 8.3% |
| creatinine-serum | 31 | 83.9% | 0.0% | 3.2% | 6.5% | 6.5% |
| sodium-serum | 46 | 87.0% | 0.0% | 0.0% | 6.5% | 6.5% |
| wbc | 46 | 87.0% | 2.2% | 0.0% | 0.0% | 10.9% |
| total-bilirubin | 56 | 87.5% | 0.0% | 1.8% | 5.4% | 5.4% |
| ggt | 48 | 87.5% | 0.0% | 0.0% | 2.1% | 10.4% |
| mcv | 48 | 87.5% | 0.0% | 0.0% | 0.0% | 12.5% |
| hematocrit | 56 | 87.5% | 0.0% | 1.8% | 1.8% | 8.9% |
| mch | 42 | 88.1% | 0.0% | 0.0% | 0.0% | 11.9% |
| rbc | 51 | 88.2% | 0.0% | 0.0% | 0.0% | 11.8% |
| total-cholesterol | 34 | 88.2% | 0.0% | 2.9% | 2.9% | 5.9% |
| alp | 53 | 88.7% | 0.0% | 0.0% | 3.8% | 7.5% |
| platelet-count | 47 | 89.4% | 0.0% | 0.0% | 0.0% | 10.6% |
| potassium-serum | 38 | 89.5% | 0.0% | 0.0% | 2.6% | 7.9% |
| total-protein | 38 | 89.5% | 0.0% | 2.6% | 0.0% | 7.9% |
| hemoglobin | 58 | 89.7% | 0.0% | 3.4% | 0.0% | 6.9% |
| alt | 62 | 90.3% | 0.0% | 0.0% | 1.6% | 8.1% |
| albumin-serum | 31 | 90.3% | 0.0% | 0.0% | 0.0% | 9.7% |
| blood-urea-nitrogen | 42 | 90.5% | 0.0% | 0.0% | 2.4% | 7.1% |
| glucose-fasting | 43 | 90.7% | 0.0% | 2.3% | 0.0% | 7.0% |
| ast | 46 | 91.3% | 0.0% | 0.0% | 2.2% | 6.5% |
| tsh | 39 | 92.3% | 0.0% | 0.0% | 0.0% | 7.7% |
| hs-crp | 41 | 92.7% | 0.0% | 0.0% | 0.0% | 7.3% |
| egfr | 43 | 93.0% | 0.0% | 0.0% | 0.0% | 7.0% |
| chloride-serum | 34 | 97.1% | 0.0% | 0.0% | 0.0% | 2.9% |

## What went wrong, most common first

**147× crash | ENOENT: no such file or directory, open '/Users/jc/Projects/LifeFrom-open/lab-re**
    r5-24v0
    r5-24v1
    r5-24v2

**43× flag invented | none VFUR**
    r5-1v2 [DE plain VFUR wide]  Kreatinin                            1,680   mg/dl   0,600 – 1,300  →  read 1.68 mg/dL [0.6, 1.3] H
    r5-1v2 [DE plain VFUR wide]  Kalium                               2,80   mmol/l   3,50 – 5,10  →  read 2.8 mmol/L [3.5, 5.1] L
    r5-1v2 [DE plain VFUR wide]  Vitamin D (25-OH)                    24,0   ng/ml   30,0 – 100,0  →  read 24 ng/mL [30, 100] L

**27× flag invented | none VURF**
    r5-2v4 [RO glue VURF single]  GGT 6.00U/L [8.00 - 61.00]  →  read 6 U/L [8, 61] L
    r5-4v4 [ES unitspace VURF wide]  GPT (ALT)                            4,0   U / L   (7,0 - 56,0)  →  read 4 U/L [7, 56] L
    r5-4v4 [ES unitspace VURF wide]  LEUCOCITOS                           2,40   x10^3 / µL   (4,00 - 11,00)  →  read 2.4 Thousand/uL [4, 11] L

**9× flag invented | none VFRU**
    r5-16v0 [US colon VFRU wide]  GLUCOSE:                             57   70-99 mg/dL  →  read 57 mg/dL [70, 99] L
    r5-16v0 [US colon VFRU wide]  HEMOGLOBIN A1C:                      7.3   4.0-5.6 %  →  read 7.3 % [4, 5.6] H
    r5-16v0 [US colon VFRU wide]  EGFR:                                38   >60 mL/min/1.73m2  →  read 38 mL/min/1.73m2 [60, ] L

**7× miss | mchc | "CHEM"**
    r5-2v4 [RO glue VURF single]  CHEM 32.600g/dL [32.000 - 36.000]
    r5-4v0 [RO twocol VURF wide]  CHEM                                 35,0   g/dl   [32,0 - 36,0]
    r5-5v0 [RO leaders VFUR wide]  CHEM ..............................   18,30   g/dL   32,00 - 36,00

**6× miss | mchc | "MCHC"**
    r5-6v2 [UK unitspace VURF single]  MCHC 359 g / L 320 - 360
    r5-8v0 [UK twocol VFUR wide]  MCHC                                 342.0   g/L   320.0 – 360.0
    r5-10v2 [DE plain VFUR wide]  MCHC                                 29,1   -   g/dl   [32,0 - 36,0]

**5× wrong | hba1c | point plain | unit mmol/mol**
    r5-1v1 [UK plain VFUR single]  HbA1c 30 mmol/mol 20 - 38  →  read 4.7 % [1.2, 2.2]
    r5-10v1 [UK plain VFUR wide]  HbA1c                                37   mmol/mol   20 – 38  →  read 1.66 % [0.8, 1.52]
    r5-12v1 [UK plain VURF wide]  HbA1c                                34   mmol/mol   (20 - 38)  →  read 5.7 % [3.5, 6.3]

**5× wrong | vitamin-b12 | point plain | unit pmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin B12 556 pmol/L 148 - 664  →  read 146.4 pg/mL [148, 664] L
    r5-11v2 [UK plain VURF single]  VITAMIN B12 94 pmol/L 148 – 664  →  read 36.1 pg/mL [57.2, 258.4] L
    r5-13v1 [UK plain VFUR wide]  Vitamin B12                          399   pmol/L   148 – 664  →  read 153.5 pg/mL [57, 255]

**5× wrong | folate-serum | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Folate 34.7 nmol/L 6.8 - 45.3  →  read 5.12 ng/mL [6.8, 45.3] L
    r5-11v2 [UK plain VURF single]  FOLATE 47.4 nmol/L 6.8 – 45.3  →  read 1.5 ng/mL [0.27, 1.82]
    r5-13v1 [UK plain VFUR wide]  Folate                               22.4   nmol/L   6.8 – 45.3  →  read 1.28 ng/mL [0.38, 2.55]

**5× wrong | testosterone-total | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Testosterone 31.2 nmol/L 9.2 - 31.8  →  read 1.88 ng/dL [9.2, 31.8] L
    r5-10v1 [UK plain VFUR wide]  Testosterone                         22.1   nmol/L   9.2 – 31.8  →  read 343.3 ng/dL
    r5-11v2 [UK plain VURF single]  TESTOSTERONE 15.0 nmol/L 9.2 – 31.8  →  read 4.37 ng/dL [2.7, 9.2]

**5× miss | mcv | "MCV"**
    r5-6v2 [UK unitspace VURF single]  MCV 83.4 fL 80.0 - 100.0
    r5-8v0 [UK twocol VFUR wide]  MCV                                  80.20   fL   80.00 – 100.00
    r5-16v2 [DE plain VFUR wide]  MCV                                  94,1   fl   (80,0 - 100,0)

**5× miss | mch | "MCH"**
    r5-6v2 [UK unitspace VURF single]  MCH 27.2 pg 27.0 - 33.0
    r5-8v0 [UK twocol VFUR wide]  MCH                                  32.30   pg   27.00 – 33.00
    r5-16v2 [DE plain VFUR wide]  MCH                                  28,4   pg   (27,0 - 33,0)

**5× miss | vitamin-b12 | "Vitamin B12"**
    r5-6v2 [UK unitspace VURF single]  Vitamin B12 832 pmol / L 148 - 664 *
    r5-10v1 [UK plain VFUR wide]  Vitamin B12                          501   pmol/L   148 – 664
    r5-10v2 [DE plain VFUR wide]  Vitamin B12                          679   pg/ml   [200 - 900]

**5× date missed | UK lines**
    r5-6v2  want 2026-08-01 read null
    r5-8v0  want 2026-05-11 read null
    r5-18v2  want 2026-10-23 read null

**5× unconverted | magnesium-serum | mmol/L**
    r5-10v1 [UK plain VFUR wide]  Magnesium                            0.74   mmol/L   0.70 – 0.99  →  read 0.74 mmol/L [0.7, 0.99]
    r5-12v1 [UK plain VURF wide]  Magnesium                            0.86   mmol/L   (0.70 - 0.99)  →  read 0.86 mmol/L [0.7, 0.99]
    r5-13v1 [UK plain VFUR wide]  Magnesium                            0.78   mmol/L   0.70 – 0.99  →  read 0.78 mmol/L [0.7, 0.99]

**4× miss | ferritin | "Ferritin"**
    r5-0v2 [DE twocol VURF tab]  Ferritin	260	µg/l	[30 - 300]
    r5-16v2 [DE plain VFUR wide]  Ferritin                             218   ng/ml   (30 - 300)
    r5-18v2 [UK plain VURF wide]  Ferritin                             395   µg/L   30 – 300   H

**4× range wrong | UK spaced | two-sided**
    r5-1v1 [UK plain VFUR single]  Creatinine 149 µmol/L 53 - 115  →  read 1.68 mg/dL [0.6, 1.28]
    r5-1v1 [UK plain VFUR single]  Uric acid 190 µmol/L 149 - 416  →  read 3.18 mg/dL [2.54, 7.14]
    r5-1v1 [UK plain VFUR single]  Phosphate 1.16 mmol/L 0.81 - 1.45  →  read 3.58 mg/dL [24.6, 43.4]

**4× wrong | vitamin-d-25-oh | point plain | unit nmol/L**
    r5-1v1 [UK plain VFUR single]  Vitamin D 60 nmol/L 75 - 250  →  read 18.58 ng/mL [75, 250] L
    r5-11v2 [UK plain VURF single]  25-OH VITAMIN D 55 nmol/L 75 – 250  →  read 2.12 ng/mL [2.94, 9.8] L
    r5-14v2 [UK plain VURF wide]  25-OH VITAMIN D                      225   nmol/L   75-250  →  read 89.1 ng/mL [29.5, 97.6]

**4× unconverted | phosphorus-serum | mmol/L**
    r5-10v1 [UK plain VFUR wide]  Phosphate                            0.97   mmol/L   0.81 – 1.45  →  read 0.97 mmol/L [0.81, 1.45]
    r5-12v1 [UK plain VURF wide]  Phosphate                            1.71   mmol/L   (0.81 - 1.45)  →  read 1.71 mmol/L [0.81, 1.45] H
    r5-14v2 [UK plain VURF wide]  PHOSPHATE                            1.32   mmol/L   0.81-1.45  →  read 1.32 mmol/L [0.81, 1.45]

**3× miss | alt | "GPT (ALT)"**
    r5-0v2 [DE twocol VURF tab]  GPT (ALT)	47	U/l	[7 - 56]
    r5-10v2 [DE plain VFUR wide]  GPT (ALT)                            27   U/l   [7 - 56]
    r5-16v2 [DE plain VFUR wide]  GPT (ALT)                            39   U/l   (7 - 56)

**3× miss | alp | "Alkalische Phosphatase"**
    r5-0v2 [DE twocol VURF tab]  Alkalische Phosphatase	23	U/l	[44 - 147]
    r5-10v2 [DE plain VFUR wide]  Alkalische Phosphatase               143   U/l   [44 - 147]
    r5-16v2 [DE plain VFUR wide]  Alkalische Phosphatase               95   U/l   (44 - 147)

**3× miss | tsh | "TSH"**
    r5-0v2 [DE twocol VURF tab]  TSH	0,22	mIU/l	[0,40 - 4,00]
    r5-18v2 [UK plain VURF wide]  TSH                                  2.64   mIU/L   0.40 – 4.00
    r5-23v1 [UK plain VFUR tab]  TSH	4.54	H	mIU/L	0.40-4.00

**3× date missed | DE lines**
    r5-0v2  want 2026-06-06 read null
    r5-10v2  want 2026-08-07 read null
    r5-16v2  want 2026-11-11 read null

**3× range wrong | DE spaced | two-sided**
    r5-5v3 [DE plain VURF wide]  Gesamtbilirubin                      9   µmol/l   3 - 21  →  read 0.53 mg/dL [0.18, 1.29]
    r5-5v3 [DE plain VURF wide]  Vitamin D (25-OH)                    210   nmol/l   75 - 250  →  read 83.6 ng/mL [29.5, 98]
    r5-9v2 [DE plain VFUR wide]  Glucose                              4,5   mmol/l   3,9 - 5,5  →  read 81 mg/dL [69.7, 99]

**3× miss | hematocrit | "Haematocrit"**
    r5-6v2 [UK unitspace VURF single]  Haematocrit 0.58 L / L 0.36 - 0.50 *
    r5-21v1 [UK plain VURF wide]  Haematocrit                          0.41   L/L   0.36 - 0.50
    r5-23v1 [UK plain VFUR tab]  Haematocrit	0.34	L	L/L	0.36-0.50

**3× miss | platelet-count | "Platelets"**
    r5-6v2 [UK unitspace VURF single]  Platelets 276 ×10⁹ / L 150 - 400
    r5-21v1 [UK plain VURF wide]  Platelets                            259   x10^9/L   150 - 400
    r5-23v1 [UK plain VFUR tab]  Platelets	175	10*9/L	150-400

**3× miss | vitamin-d-25-oh | "Vitamin D"**
    r5-6v2 [UK unitspace VURF single]  Vitamin D 52 nmol / L 75 - 250 *
    r5-10v1 [UK plain VFUR wide]  Vitamin D                            95   nmol/L   75 – 250
    r5-23v1 [UK plain VFUR tab]  Vitamin D	215	nmol/L	75-250

**3× range wrong | DE tight | two-sided**
    r5-7v2 [DE plain VFUR wide]  Glukose                              4,0   mmol/l   3,9-5,5  →  read 72 mg/dL [69.75, 99]
    r5-7v2 [DE plain VFUR wide]  Kreatinin                            55   µmol/l   53-115  →  read 0.62 mg/dL [0.6, 1.29]
    r5-7v2 [DE plain VFUR wide]  Kalzium                              2,32   mmol/l   2,15-2,57  →  read 9.28 mg/dL [8.3, 9.8]

**3× miss | folate-serum | "Folsäure"**
    r5-7v2 [DE plain VFUR wide]  Folsäure                             29,5   nmol/l   6,8-45,3
    r5-10v2 [DE plain VFUR wide]  Folsäure                             3,6   ng/ml   [3,0 - 20,0]
    r5-16v2 [DE plain VFUR wide]  Folsäure                             14,9   ng/ml   (3,0 - 20,0)

**3× range wrong | UK dash | two-sided**
    r5-10v1 [UK plain VFUR wide]  Glucose                              3.7   L   mmol/L   3.9 – 5.5  →  read 66.6 mg/dL [63, 99] L
    r5-13v1 [UK plain VFUR wide]  Creatinine                           217   µmol/L   53 – 115  →  read 2.45 mg/dL [0.6, 1.29]
    r5-13v1 [UK plain VFUR wide]  Phosphate                            1.55   mmol/L   0.81 – 1.45  →  read 4.84 mg/dL [2.6, 4.5]

**3× wrong | triglycerides | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  Triglycerides                        1.91   H   mmol/L   < 1.69  →  read 33.63 mg/dL [, 29.68] H
    r5-11v2 [UK plain VURF single]  TRIGLYCERIDES 0.86 mmol/L <1.69  →  read 33.5 mg/dL [, 60.6]
    r5-12v1 [UK plain VURF wide]  Triglycerides                        2.29   mmol/L   <1.69  →  read 88.44 mg/dL [, 65.13] H

**3× miss | magnesium-serum | "Magnesium"**
    r5-10v2 [DE plain VFUR wide]  Magnesium                            1,8   mg/dl   [1,7 - 2,4]
    r5-16v2 [DE plain VFUR wide]  Magnesium                            2,0   mg/dl   (1,7 - 2,4)
    r5-23v1 [UK plain VFUR tab]  Magnesium	0.91	mmol/L	0.70-0.99

**3× miss | albumin-serum | "Albumin"**
    r5-10v2 [DE plain VFUR wide]  Albumin                              2,5   -   g/dl   [3,5 - 5,0]
    r5-16v2 [DE plain VFUR wide]  Albumin                              3,6   g/dl   (3,5 - 5,0)
    r5-23v1 [UK plain VFUR tab]  Albumin	48	g/L	35-50

**3× miss | free-t3 | "Free T3"**
    r5-18v2 [UK plain VURF wide]  Free T3                              9.4   pmol/L   3.5 – 6.5   H
    r5-21v1 [UK plain VURF wide]  Free T3                              4.9   pmol/L   3.5 - 6.5
    r5-23v1 [UK plain VFUR tab]  Free T3	3.7	pmol/L	3.5-6.5

**2× miss | ggt | "GGT"**
    r5-0v2 [DE twocol VURF tab]  GGT	25	U/l	[8 - 61]
    r5-12v0 [US plain VFRU wide]  GGT                                  59   8 - 61 U/L

**2× miss | serum-iron | "Eisen"**
    r5-0v2 [DE twocol VURF tab]  Eisen	24,0	µmol/l	[9,0 - 30,4]
    r5-16v2 [DE plain VFUR wide]  Eisen                                41   L   µg/dl   (50 - 170)

**2× miss | transferrin-saturation | "Transferrinsättigung"**
    r5-0v2 [DE twocol VURF tab]  Transferrinsättigung	48	%	[20 - 50]
    r5-16v2 [DE plain VFUR wide]  Transferrinsättigung                 40   %   (20 - 50)

**2× unconverted | hemoglobin | g/L**
    r5-1v1 [UK plain VFUR single]  Haemoglobin 127 g/L 120 - 175  →  read 127 g/L [120, 175]
    r5-22v1 [UK plain VURF tab]  Haemoglobin	168	g/L	120 - 175  →  read 168 g/L [120, 175]

**2× wrong | ferritin | point plain | unit µg/L**
    r5-1v1 [UK plain VFUR single]  Ferritin 150 µg/L 30 - 300  →  read 28.57 ng/mL [30, 300] L
    r5-2v2 [UK plain VFUR single]  Ferritin 165 µg/L 30-300  →  read 16.5 ng/mL [3, 30]

**2× wrong | free-t4 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  fT4                                  16,5   pmol/l   10,3 - 23,2  →  read 0.67 ng/dL [0.42, 0.96]
    r5-7v2 [DE plain VFUR wide]  fT4                                  20,1   pmol/l   10,3-23,2  →  read 3.24 ng/dL [1.65, 3.68]

**2× wrong | free-t3 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Freies T3                            7,4   pmol/l   3,5 - 6,5   ↑  →  read 2.67 pg/mL [1.38, 6.5] H
    r5-7v2 [DE plain VFUR wide]  fT3                                  3,7   pmol/l   3,5-6,5  →  read 0.57 ng/dL [0.5, 1]

**2× wrong | vitamin-b12 | comma plain | unit pmol/l**
    r5-5v3 [DE plain VURF wide]  Vitamin B12                          591   pmol/l   148 - 664  →  read 223.3 pg/mL [57, 255]
    r5-7v2 [DE plain VFUR wide]  Vitamin B12                          777   ↑   pmol/l   148-664  →  read 561.1 pg/mL [148, 664]

**2× wrong | testosterone-total | comma plain | unit nmol/l**
    r5-5v3 [DE plain VURF wide]  Testosteron                          17,2   nmol/l   9,2 - 31,8  →  read 5.56 ng/dL [3.6, 12.6]
    r5-7v2 [DE plain VFUR wide]  Testosteron                          13,8   nmol/l   9,2-31,8  →  read 1.38 nmol/L [0.92, 3.18]

**2× miss | wbc | "White cell count"**
    r5-6v2 [UK unitspace VURF single]  White cell count 10.1 x10^9 / L 4.0 - 11.0
    r5-23v1 [UK plain VFUR tab]  White cell count	35.5	H	x10^9/L	4.0-11.0

**2× miss | rbc | "RBC"**
    r5-6v2 [UK unitspace VURF single]  RBC 5.69 10*12 / L 4.20 - 5.90
    r5-21v1 [UK plain VURF wide]  RBC                                  6.31   ×10¹²/L   4.20 - 5.90

**2× miss | hemoglobin | "Haemoglobin"**
    r5-6v2 [UK unitspace VURF single]  Haemoglobin 248 g / L 120 - 175 *
    r5-21v1 [UK plain VURF wide]  Haemoglobin                          139   g/L   120 - 175

**2× miss | folate-serum | "Serum folate"**
    r5-6v2 [UK unitspace VURF single]  Serum folate 41.0 nmol / L 6.8 - 45.3
    r5-23v1 [UK plain VFUR tab]  Serum folate	19.9	nmol/L	6.8-45.3

**2× miss | testosterone-total | "Testosterone"**
    r5-6v2 [UK unitspace VURF single]  Testosterone 6.4 nmol / L 9.2 - 31.8 *
    r5-23v1 [UK plain VFUR tab]  Testosterone	10.5	nmol/L	9.2-31.8

**2× wrong | hba1c | comma plain | unit mmol/mol**
    r5-7v2 [DE plain VFUR wide]  HbA1c                                21   mmol/mol   20-38  →  read 0.96 %
    r5-9v2 [DE plain VFUR wide]  HbA1c                                27   mmol/mol   20 - 38  →  read 4.7 %

**2× wrong | uric-acid | comma plain | unit µmol/l**
    r5-7v2 [DE plain VFUR wide]  Harnsäure                            190   µmol/l   149-416  →  read 10.8 mg/dL [8.45, 24.4]
    r5-9v2 [DE plain VFUR wide]  Harnsäure                            399   µmol/l   149 - 416  →  read 6.2 mg/dL [2.4, 6.7]

**2× wrong | uric-acid | point plain | unit µmol/L**
    r5-10v1 [UK plain VFUR wide]  Urate                                83   L   µmol/L   149 – 416  →  read 7.05 mg/dL [8, 25.8] H
    r5-13v1 [UK plain VFUR wide]  Urate                                291   µmol/L   149 – 416  →  read 3.47 mg/dL [1.7, 4.7]

**2× unconverted | calcium-total | mmol/L**
    r5-10v1 [UK plain VFUR wide]  Calcium                              2.35   mmol/L   2.15 – 2.57  →  read 2.35 mmol/L [2.15, 2.57]
    r5-22v1 [UK plain VURF tab]  Calcium	2.52	mmol/L	2.15 - 2.57  →  read 2.52 mmol/L [2.15, 2.57]

**2× wrong | hdl-cholesterol | point plain | unit mmol/L**
    r5-10v1 [UK plain VFUR wide]  HDL cholesterol                      1.27   mmol/L   >= 1.03  →  read 23.52 mg/dL [19.35, ]
    r5-12v1 [UK plain VURF wide]  HDL cholesterol                      1.29   mmol/L   >= 1.03  →  read 48.4 mg/dL [39.18, ]

**2× wrong | mchc | point plain | unit g/L**
    r5-10v1 [UK plain VFUR wide]  MCHC                                 291   L   g/L   320 – 360  →  read 37.8 g/dL [32, 36] L
    r5-12v1 [UK plain VURF wide]  MCHC                                 327   g/L   (320 - 360)  →  read 327 g/dL [320, 360]

**2× miss | glucose-fasting | "Glucose"**
    r5-10v2 [DE plain VFUR wide]  Glucose                              67   -   mg/dl   [70 - 99]
    r5-23v1 [UK plain VFUR tab]  Glucose	4.8	mmol/L	3.9-5.5

**2× miss | hba1c | "HbA1c"**
    r5-10v2 [DE plain VFUR wide]  HbA1c                                5,5   %   [4,0 - 5,6]
    r5-16v2 [DE plain VFUR wide]  HbA1c                                7,3   H   %   (4,0 - 5,6)

**2× miss | blood-urea-nitrogen | "Harnstoff-N"**
    r5-10v2 [DE plain VFUR wide]  Harnstoff-N                          18   mg/dl   [7 - 25]
    r5-16v2 [DE plain VFUR wide]  Harnstoff-N                          9   mg/dl   (7 - 25)

**2× miss | egfr | "eGFR (CKD-EPI)"**
    r5-10v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       81   mL/min/1.73m2   > 60
    r5-16v2 [DE plain VFUR wide]  eGFR (CKD-EPI)                       38   L   mL/min/1.73m2   > 60

**2× miss | uric-acid | "Harnsäure"**
    r5-10v2 [DE plain VFUR wide]  Harnsäure                            1,4   -   mg/dl   [2,5 - 7,0]
    r5-16v2 [DE plain VFUR wide]  Harnsäure                            4,9   mg/dl   (2,5 - 7,0)

**2× miss | sodium-serum | "Natrium"**
    r5-10v2 [DE plain VFUR wide]  Natrium                              149   +   mmol/l   [135 - 145]
    r5-16v2 [DE plain VFUR wide]  Natrium                              144   mmol/l   (135 - 145)

**2× miss | potassium-serum | "Kalium"**
    r5-10v2 [DE plain VFUR wide]  Kalium                               4,2   mmol/l   [3,5 - 5,1]
    r5-16v2 [DE plain VFUR wide]  Kalium                               4,3   mmol/l   (3,5 - 5,1)

**2× miss | calcium-total | "Calcium"**
    r5-10v2 [DE plain VFUR wide]  Calcium                              9,4   mg/dl   [8,6 - 10,3]
    r5-23v1 [UK plain VFUR tab]  Calcium	2.22	mmol/L	2.15-2.57

**2× miss | phosphorus-serum | "Phosphat"**
    r5-10v2 [DE plain VFUR wide]  Phosphat                             3,0   mg/dl   [2,5 - 4,5]
    r5-16v2 [DE plain VFUR wide]  Phosphat                             3,9   mg/dl   (2,5 - 4,5)

**2× miss | total-protein | "Gesamteiweiß"**
    r5-10v2 [DE plain VFUR wide]  Gesamteiweiß                         7,1   g/dl   [6,0 - 8,3]
    r5-16v2 [DE plain VFUR wide]  Gesamteiweiß                         7,8   g/dl   (6,0 - 8,3)

**2× miss | hs-crp | "hsCRP"**
    r5-10v2 [DE plain VFUR wide]  hsCRP                                2,4   mg/l   < 3,0
    r5-23v1 [UK plain VFUR tab]  hsCRP	4.6	H	mg/L	<= 3.0

**2× miss | ldl-cholesterol | "LDL-Cholesterin"**
    r5-10v2 [DE plain VFUR wide]  LDL-Cholesterin                      60   mg/dl   < 100
    r5-16v2 [DE plain VFUR wide]  LDL-Cholesterin                      82   mg/dl   < 100

**2× miss | hdl-cholesterol | "HDL-Cholesterin"**
    r5-10v2 [DE plain VFUR wide]  HDL-Cholesterin                      49   mg/dl   >40
    r5-16v2 [DE plain VFUR wide]  HDL-Cholesterin                      66   mg/dl   >= 40

**2× miss | triglycerides | "Triglyceride"**
    r5-10v2 [DE plain VFUR wide]  Triglyceride                         169   +   mg/dl   < 150
    r5-16v2 [DE plain VFUR wide]  Triglyceride                         209   H   mg/dl   bis 150

**2× miss | wbc | "Leukozyten"**
    r5-10v2 [DE plain VFUR wide]  Leukozyten                           5,9   G/l   [4,0 - 11,0]
    r5-16v2 [DE plain VFUR wide]  Leukozyten                           15,6   H   Tsd/µl   (4,0 - 11,0)

**2× miss | rbc | "Erythrozyten"**
    r5-10v2 [DE plain VFUR wide]  Erythrozyten                         3,65   -   Mio/µl   [4,20 - 5,90]
    r5-16v2 [DE plain VFUR wide]  Erythrozyten                         6,94   H   /pl   (4,20 - 5,90)

**2× miss | hemoglobin | "Hämoglobin"**
    r5-10v2 [DE plain VFUR wide]  Hämoglobin                           14,0   g/dl   [12,0 - 17,5]
    r5-16v2 [DE plain VFUR wide]  Hämoglobin                           15,8   g/dl   (12,0 - 17,5)

**2× miss | testosterone-total | "Testosteron"**
    r5-10v2 [DE plain VFUR wide]  Testosteron                          638   ng/dl   [264 - 916]
    r5-16v2 [DE plain VFUR wide]  Testosteron                          186   L   ng/dl   (264 - 916)

**2× range wrong | UK dash | upper only**
    r5-11v2 [UK plain VURF single]  TOTAL CHOLESTEROL 6.9 mmol/L <5.2  →  read 267.1 mg/dL [, 181.6] H
    r5-11v2 [UK plain VURF single]  LDL CHOLESTEROL 2.3 mmol/L <= 2.6  →  read 89 mg/dL [, 98.8]

**2× critical not caught (misread) | sodium-serum**
    r5-12v1 [UK plain VURF wide]  Sodium                               76   mmol/L   (135 - 145)  →  read 135 mmol/L [135, 145]
    r5-12v2 [DE leaders VFUR single]  NATRIUM ........................... 76 - mmol/l (135 - 145)  →  read 135 mmol/L [135, 145]

**2× range wrong | UK paren | upper only**
    r5-12v1 [UK plain VURF wide]  Total cholesterol                    4.4   mmol/L   <5.2  →  read 170.4 mg/dL [, 197.6]
    r5-12v1 [UK plain VURF wide]  LDL cholesterol                      1.2   mmol/L   < 2.6  →  read 46.32 mg/dL [38.8, 98.64]

**2× wrong | free-t4 | point plain | unit pmol/L**
    r5-12v1 [UK plain VURF wide]  Free T4                              15.8   pmol/L   (10.3 - 23.2)  →  read 15.8 ng/dL [10.3, 23.2]
    r5-13v1 [UK plain VFUR wide]  Free T4                              18.4   pmol/L   10.3 – 23.2  →  read 0.29 ng/dL [0.42, 1.7]

**2× wrong | hba1c | comma leaders | unit mmol/mol**
    r5-12v2 [DE leaders VFUR single]  HBA1C ............................. 34 mmol/mol (20 - 38)  →  read 5.4 % [3.2, 5.9]
    r5-13v2 [DE leaders VURF wide]  HbA1c .............................   16   mmol/mol   [20 - 38]   ↓  →  read 0.28 % [0.36, 0.68] L

**2× wrong | free-t4 | comma leaders | unit pmol/l**
    r5-12v2 [DE leaders VFUR single]  FT4 ............................... 15,8 pmol/l (10,3 - 23,2)  →  read 2.55 ng/dL [0.8, 1.7] H
    r5-13v2 [DE leaders VURF wide]  Freies T4 .........................   18,4   pmol/l   [10,3 - 23,2]  →  read 0.36 ng/dL [0.16, 0.35]

**2× range missed | ES bracket | lower only**
    r5-12v3 [ES plain VFUR tab]  Filtrado glomerular estimado (CKD-EPI)	107	mL/min/1.73m2	>60  →  read 107 mL/min/1.73m2
    r5-13v3 [ES plain VURF wide]  Filtrado glomerular estimado (CKD-EPI)   101   mL/min/1.73m2   >60  →  read 101 mL/min/1.73m2

**2× range wrong | DE bracket | two-sided**
    r5-13v2 [DE leaders VURF wide]  Kreatinin .........................   217   µmol/l   [53 - 115]   ↑  →  read 2.45 mg/dL [0.6, 1.29] H
    r5-13v2 [DE leaders VURF wide]  Harnsäure .........................   291   µmol/l   [149 - 416]  →  read 4.85 mg/dL [2.46, 6.91]

…and 131 smaller groups.
