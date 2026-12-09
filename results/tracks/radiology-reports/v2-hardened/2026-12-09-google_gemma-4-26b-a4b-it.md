# Radiology reports track: google/gemma-4-26b-a4b-it

Seed 1, 150 reports, 1362 questions. prompt: prompt.md v2 (9 Dec 2026); temperature: 0; cost of cached replies: $0.0105.

| Metric | Value | 95% CI (Wilson) |
|---|---|---|
| **Reports with every key fact right** | **90.7%** (136/150) | 84.9 to 94.4 |
| Safe Read Rate (no Critical error) | 94.7% (142/150) | 89.8 to 97.3 |
| Questions right | 98.8% (1345/1362) | 98.0 to 99.2 |
| Laterality errors per 1,000 questions | 5.9 (8 wrong of 278 side questions) | |
| Follow-up recall | 88.9% (56/63) | 78.8 to 94.5 |
| Follow-up given where the report recommends none | 0 of 43 | |
| Critical / Major errors | 8 / 9 | |
| Right but wrongly formatted (Minor) | 5 | |
| Missing answers / unread reports | 0 / 0 | |

## By modality (reports fully right)

| | fully right | n |
|---|---|---|
| ct_abdomen | 57.9% | 19 |
| ct_chest | 89.5% | 19 |
| cxr | 94.4% | 18 |
| mri_brain | 100.0% | 19 |
| mri_knee | 89.5% | 19 |
| mri_lspine | 100.0% | 19 |
| us_abdomen | 94.7% | 19 |
| us_thyroid | 100.0% | 18 |

## By report difficulty

| | fully right | n |
|---|---|---|
| Easy | 100.0% | 33 |
| Hard | 81.8% | 55 |
| Standard | 93.5% | 62 |

## By house style

| | fully right | n |
|---|---|---|
| structured | 90.3% | 31 |
| terse | 86.5% | 37 |
| uk | 91.3% | 46 |
| us | 94.4% | 36 |

## By question type

| | right | n |
|---|---|---|
| change | 100.0% | 79 |
| count | 100.0% | 12 |
| fna | 100.0% | 43 |
| follow_up_months | 93.4% | 106 |
| incidental | 96.8% | 63 |
| present | 100.0% | 489 |
| side | 97.1% | 278 |
| size_mm | 100.0% | 249 |
| tirads | 100.0% | 43 |

## By question difficulty

| | right | n |
|---|---|---|
| Easy | 98.9% | 839 |
| Hard | 95.8% | 192 |
| Standard | 100.0% | 331 |

## By hard-case feature

| | right | n |
|---|---|---|
| (none) | 98.9% | 839 |
| addendum | 100.0% | 14 |
| cm to mm + addendum | 100.0% | 3 |
| cm to mm + dated prior + unit differs in impression | 100.0% | 2 |
| cm to mm + dated prior | 100.0% | 1 |
| cm to mm + impression only | 100.0% | 2 |
| cm to mm + measurement table | 100.0% | 5 |
| cm to mm + prior size printed | 100.0% | 3 |
| cm to mm + several dimensions + addendum | 100.0% | 1 |
| cm to mm + several dimensions + impression only | 100.0% | 1 |
| cm to mm + several dimensions + measurement table | 100.0% | 2 |
| cm to mm + several dimensions + prior size printed | 100.0% | 1 |
| cm to mm + several dimensions + unit differs in impression | 100.0% | 3 |
| cm to mm + several dimensions | 100.0% | 40 |
| cm to mm + unit differs in impression | 100.0% | 12 |
| cm to mm | 100.0% | 40 |
| conflicting sides | 46.2% | 13 |
| count | 100.0% | 12 |
| dated prior | 100.0% | 5 |
| impression only | 100.0% | 23 |
| measurement table | 100.0% | 2 |
| negated + wide negation | 100.0% | 20 |
| negated | 100.0% | 162 |
| prior size printed | 100.0% | 4 |
| range | 100.0% | 14 |
| resolved | 100.0% | 8 |
| several dimensions + measurement table | 100.0% | 1 |
| several dimensions + unit differs in impression | 100.0% | 1 |
| several dimensions | 100.0% | 30 |
| side only in impression | 96.4% | 28 |
| two sides, two sizes + cm to mm | 100.0% | 8 |
| two sides, two sizes | 100.0% | 10 |
| uncertain | 100.0% | 17 |
| unit differs in impression | 100.0% | 10 |
| wide negation | 100.0% | 9 |
| years to months | 100.0% | 16 |

## Every wrong answer (17)

| Report | Q | Type | Tier | Gold | Answer | Features |
|---|---|---|---|---|---|---|
| rad1-11 | q1 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-25 | q7 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-25 | q10 | follow_up_months | Major | [6,6] | [6,60] |  |
| rad1-32 | q4 | incidental | Major | "yes" | "no" |  |
| rad1-67 | q1 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-73 | q10 | follow_up_months | Major | [6,6] | [6,60] |  |
| rad1-80 | q10 | side | Critical | "conflicting" | "right" | conflicting sides |
| rad1-81 | q10 | follow_up_months | Major | [6,6] | [6,60] |  |
| rad1-97 | q10 | follow_up_months | Major | [6,6] | [6,12] |  |
| rad1-105 | q7 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-113 | q10 | follow_up_months | Major | [6,6] | [6,60] |  |
| rad1-121 | q4 | incidental | Major | "yes" | "no" |  |
| rad1-121 | q5 | follow_up_months | Major | [6,6] | [6,12] |  |
| rad1-125 | q5 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-137 | q11 | follow_up_months | Major | [6,6] | [6,60] |  |
| rad1-137 | q13 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-143 | q5 | side | Critical | "left" | "conflicting" | side only in impression |
