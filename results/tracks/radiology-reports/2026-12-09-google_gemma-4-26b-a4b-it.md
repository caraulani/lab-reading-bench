# Radiology reports track: google/gemma-4-26b-a4b-it

Seed 1, 150 reports, 3211 questions. prompt: prompt.md v3 (9 Dec 2026); temperature: 0; cost of cached replies: $0.0209.

| Metric | Value | 95% CI (Wilson) |
|---|---|---|
| **Reports with every key fact right** | **80.7%** (121/150) | 73.6 to 86.2 |
| **Hard reports with every key fact right** | **68.5%** (50/73) | 57.1 to 78.0 |
| Hard questions right | 96.5% (790/819) | 95.0 to 97.5 |
| Safe Read Rate (no Critical error) | 89.3% (134/150) | 83.4 to 93.3 |
| Questions right | 98.8% (3174/3211) | 98.4 to 99.2 |
| Laterality errors per 1,000 questions | 5.3 (17 wrong of 603 side questions) | |
| Follow-up recall | 96.7% (117/121) | 91.8 to 98.7 |
| Follow-up given where the report recommends none | 0 of 89 | |
| Critical / Major errors | 17 / 20 | |
| Right but wrongly formatted (Minor) | 63 | |
| Missing answers / unread reports | 0 / 0 | |

## By modality (reports fully right)

| | fully right | n |
|---|---|---|
| ct_abdomen | 63.2% | 19 |
| ct_chest | 73.7% | 19 |
| cxr | 77.8% | 18 |
| mri_brain | 73.7% | 19 |
| mri_knee | 89.5% | 19 |
| mri_lspine | 100.0% | 19 |
| us_abdomen | 68.4% | 19 |
| us_thyroid | 100.0% | 18 |

## By report difficulty

| | fully right | n |
|---|---|---|
| Easy | 96.3% | 27 |
| Hard | 68.5% | 73 |
| Standard | 90.0% | 50 |

## By house style

| | fully right | n |
|---|---|---|
| structured | 80.6% | 31 |
| terse | 83.8% | 37 |
| uk | 80.4% | 46 |
| us | 77.8% | 36 |

## By question type

| | right | n |
|---|---|---|
| change | 99.0% | 210 |
| count | 95.3% | 86 |
| fna | 100.0% | 145 |
| follow_up_months | 98.1% | 210 |
| growth_mm | 100.0% | 24 |
| incidental | 96.9% | 65 |
| new_list | 89.5% | 38 |
| present | 100.0% | 1150 |
| side | 97.2% | 603 |
| size_mm | 99.3% | 535 |
| tirads | 100.0% | 145 |

## By question difficulty

| | right | n |
|---|---|---|
| Easy | 99.6% | 1835 |
| Hard | 96.5% | 819 |
| Standard | 100.0% | 557 |

## By hard-case feature

| | right | n |
|---|---|---|
| (none) | 99.6% | 1835 |
| addendum | 100.0% | 28 |
| cm to mm + addendum | 100.0% | 12 |
| cm to mm + dated prior + unit differs in impression | 100.0% | 2 |
| cm to mm + dated prior | 100.0% | 3 |
| cm to mm + impression only | 100.0% | 4 |
| cm to mm + largest of several | 87.0% | 23 |
| cm to mm + measurement table | 100.0% | 3 |
| cm to mm + prior size printed | 100.0% | 2 |
| cm to mm + several dimensions + addendum | 100.0% | 1 |
| cm to mm + several dimensions + dated prior | 100.0% | 1 |
| cm to mm + several dimensions + impression only | 100.0% | 2 |
| cm to mm + several dimensions + unit differs in impression | 100.0% | 1 |
| cm to mm + several dimensions | 100.0% | 102 |
| cm to mm + unit differs in impression | 100.0% | 31 |
| cm to mm | 100.0% | 57 |
| conflicting sides | 30.8% | 13 |
| count across sentences | 95.5% | 66 |
| count | 100.0% | 13 |
| dated prior + impression only | 100.0% | 2 |
| dated prior + unit differs in impression | 100.0% | 5 |
| dated prior | 100.0% | 14 |
| growth since prior + cm to mm | 100.0% | 7 |
| growth since prior + two priors + cm to mm | 100.0% | 4 |
| growth since prior + two priors | 100.0% | 6 |
| growth since prior | 100.0% | 7 |
| impression only | 96.8% | 63 |
| largest of several | 92.5% | 80 |
| lesions on both sides | 100.0% | 40 |
| measurement table | 100.0% | 5 |
| negated + wide negation | 100.0% | 159 |
| negated | 100.0% | 235 |
| prior size printed | 100.0% | 2 |
| range | 100.0% | 18 |
| resolved | 100.0% | 22 |
| several dimensions + addendum | 100.0% | 2 |
| several dimensions + dated prior | 100.0% | 1 |
| several dimensions + impression only | 100.0% | 1 |
| several dimensions + measurement table | 100.0% | 4 |
| several dimensions + unit differs in impression | 100.0% | 5 |
| several dimensions | 100.0% | 66 |
| side only in impression | 97.5% | 40 |
| threshold count + cm to mm | 75.0% | 4 |
| threshold count | 100.0% | 3 |
| two sides, two sizes + cm to mm | 100.0% | 8 |
| two sides, two sizes | 100.0% | 16 |
| uncertain | 100.0% | 22 |
| unit differs in impression | 100.0% | 28 |
| which are new | 89.5% | 38 |
| wide negation | 100.0% | 61 |
| years to months | 100.0% | 44 |

## Every wrong answer (37)

| Report | Q | Type | Tier | Gold | Answer | Features |
|---|---|---|---|---|---|---|
| rad1-2 | q3 | size_mm | Major | 8 | "7" | cm to mm, largest of several |
| rad1-9 | q10 | follow_up_months | Major | [6,6] | [6,60] |  |
| rad1-25 | q7 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-25 | q9 | incidental | Major | "yes" | "no" |  |
| rad1-25 | q10 | follow_up_months | Major | [6,6] | [6,12] |  |
| rad1-29 | q9 | count | Major | 3 | 4 | count across sentences |
| rad1-29 | q11 | count | Major | 1 | 2 | count across sentences |
| rad1-40 | q5 | count | Major | 4 | 3 | threshold count, cm to mm |
| rad1-41 | q3 | size_mm | Major | 48 | 44 | cm to mm, largest of several |
| rad1-41 | q5 | side | Critical | "left" | "right" | largest of several |
| rad1-45 | q7 | side | Critical | "right" | "bilateral" |  |
| rad1-55 | q18 | new_list | Major | ["a","c"] | ["a","c","e"] | which are new |
| rad1-56 | q2 | side | Critical | "conflicting" | "right" | conflicting sides |
| rad1-59 | q23 | new_list | Major | ["a","c","f","g","i"] | ["a","b","c","f","g","i"] | which are new |
| rad1-66 | q3 | size_mm | Major | 14 | 13 | cm to mm, largest of several |
| rad1-66 | q5 | side | Critical | "right" | "left" | largest of several |
| rad1-72 | q10 | side | Critical | "conflicting" | "right" | conflicting sides |
| rad1-72 | q22 | new_list | Major | ["b"] | ["b","c"] | which are new |
| rad1-73 | q10 | follow_up_months | Major | [6,6] | [6,60] |  |
| rad1-81 | q9 | incidental | Major | "yes" | "uncertain" |  |
| rad1-82 | q30 | new_list | Major | ["a"] | ["a","d"] | which are new |
| rad1-85 | q5 | side | Critical | "left" | "right" | largest of several |
| rad1-87 | q10 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-89 | q15 | count | Major | 4 | 3 | count across sentences |
| rad1-93 | q5 | side | Critical | "left" | "right" | largest of several |
| rad1-103 | q16 | change | Major | "stable" | "unchanged" | impression only |
| rad1-112 | q9 | side | Critical | "right" | "uncertain" | side only in impression |
| rad1-114 | q15 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-115 | q6 | change | Major | "stable" | "unchanged" | impression only |
| rad1-122 | q3 | size_mm | Major | 12 | 11 | largest of several |
| rad1-125 | q5 | side | Critical | "left" | "right" | largest of several |
| rad1-125 | q16 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-127 | q2 | side | Critical | "conflicting" | "right" | conflicting sides |
| rad1-133 | q7 | side | Critical | "right" | "bilateral" |  |
| rad1-137 | q11 | follow_up_months | Major | [6,6] | [6,60] |  |
| rad1-137 | q13 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-144 | q16 | side | Critical | "conflicting" | "right" | conflicting sides |
