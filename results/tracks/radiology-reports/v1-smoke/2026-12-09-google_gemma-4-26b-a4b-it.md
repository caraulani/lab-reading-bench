# Radiology reports track: google/gemma-4-26b-a4b-it

Seed 1, 150 reports, 1168 questions. prompt: prompt.md (9 Dec 2026); temperature: 0; cost of cached replies: $0.0103.

| Metric | Value | 95% CI (Wilson) |
|---|---|---|
| **Reports with every key fact right** | **96.0%** (144/150) | 91.5 to 98.2 |
| Safe Read Rate (no Critical error) | 96.7% (145/150) | 92.4 to 98.6 |
| Questions right | 99.5% (1162/1168) | 98.9 to 99.8 |
| Laterality errors per 1,000 questions | 4.3 (5 wrong of 247 side questions) | |
| Follow-up recall | 93.3% (14/15) | 70.2 to 98.8 |
| Follow-up given where the report recommends none | 0 of 44 | |
| Critical / Major errors | 5 / 1 | |
| Right but wrongly formatted (Minor) | 2 | |
| Missing answers / unread reports | 0 / 0 | |

## By modality (reports fully right)

| | fully right | n |
|---|---|---|
| ct_abdomen | 89.5% | 19 |
| ct_chest | 94.7% | 19 |
| cxr | 100.0% | 18 |
| mri_brain | 100.0% | 19 |
| mri_knee | 94.7% | 19 |
| mri_lspine | 89.5% | 19 |
| us_abdomen | 100.0% | 19 |
| us_thyroid | 100.0% | 18 |

## By report difficulty

| | fully right | n |
|---|---|---|
| Easy | 100.0% | 74 |
| Hard | 72.2% | 18 |
| Standard | 98.3% | 58 |

## By house style

| | fully right | n |
|---|---|---|
| structured | 96.8% | 31 |
| terse | 100.0% | 37 |
| uk | 95.7% | 46 |
| us | 91.7% | 36 |

## By question type

| | right | n |
|---|---|---|
| change | 100.0% | 91 |
| count | 100.0% | 8 |
| fna | 100.0% | 30 |
| follow_up_months | 98.3% | 59 |
| incidental | 100.0% | 29 |
| present | 100.0% | 468 |
| side | 98.0% | 247 |
| size_mm | 100.0% | 206 |
| tirads | 100.0% | 30 |

## By question difficulty

| | right | n |
|---|---|---|
| Easy | 99.9% | 790 |
| Hard | 90.7% | 54 |
| Standard | 100.0% | 324 |

## By hard-case feature

| | right | n |
|---|---|---|
| (none) | 99.9% | 790 |
| cm to mm + prior size printed | 100.0% | 1 |
| cm to mm + several dimensions + prior size printed | 100.0% | 2 |
| cm to mm + several dimensions | 100.0% | 37 |
| cm to mm | 100.0% | 48 |
| conflicting sides | 50.0% | 10 |
| count | 100.0% | 8 |
| negated | 100.0% | 190 |
| prior size printed | 100.0% | 8 |
| range | 100.0% | 2 |
| resolved | 100.0% | 4 |
| several dimensions + prior size printed | 100.0% | 1 |
| several dimensions | 100.0% | 21 |
| side only in impression | 100.0% | 28 |
| uncertain | 100.0% | 12 |
| years to months | 100.0% | 6 |

## Every wrong answer (6)

| Report | Q | Type | Tier | Gold | Answer | Features |
|---|---|---|---|---|---|---|
| rad1-36 | q8 | side | Critical | "conflicting" | "right" | conflicting sides |
| rad1-59 | q1 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-96 | q2 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-137 | q5 | follow_up_months | Major | [6,6] | [6,60] |  |
| rad1-140 | q3 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-145 | q2 | side | Critical | "conflicting" | "left" | conflicting sides |
