# Radiology reports track: mistralai/ministral-8b-2512

Seed 1, 150 reports, 3211 questions. prompt: prompt.md v3 (9 Dec 2026); temperature: 0; cost of cached replies: $0.0250.

| Metric | Value | 95% CI (Wilson) |
|---|---|---|
| **Reports with every key fact right** | **58.7%** (88/150) | 50.7 to 66.2 |
| **Hard reports with every key fact right** | **46.6%** (34/73) | 35.6 to 57.9 |
| Hard questions right | 89.9% (736/819) | 87.6 to 91.7 |
| Safe Read Rate (no Critical error) | 78.7% (118/150) | 71.4 to 84.5 |
| Questions right | 94.1% (3023/3211) | 93.3 to 94.9 |
| Laterality errors per 1,000 questions | 13.7 (44 wrong of 603 side questions) | |
| Follow-up recall | 94.2% (114/121) | 88.5 to 97.2 |
| Follow-up given where the report recommends none | 1 of 89 | |
| Critical / Major errors | 107 / 81 | |
| Right but wrongly formatted (Minor) | 0 | |
| Missing answers / unread reports | 92 / 4 | |

## By modality (reports fully right)

| | fully right | n |
|---|---|---|
| ct_abdomen | 26.3% | 19 |
| ct_chest | 63.2% | 19 |
| cxr | 72.2% | 18 |
| mri_brain | 68.4% | 19 |
| mri_knee | 89.5% | 19 |
| mri_lspine | 42.1% | 19 |
| us_abdomen | 42.1% | 19 |
| us_thyroid | 66.7% | 18 |

## By report difficulty

| | fully right | n |
|---|---|---|
| Easy | 63.0% | 27 |
| Hard | 46.6% | 73 |
| Standard | 74.0% | 50 |

## By house style

| | fully right | n |
|---|---|---|
| structured | 54.8% | 31 |
| terse | 59.5% | 37 |
| uk | 67.4% | 46 |
| us | 50.0% | 36 |

## By question type

| | right | n |
|---|---|---|
| change | 96.2% | 210 |
| count | 70.9% | 86 |
| fna | 97.9% | 145 |
| follow_up_months | 95.2% | 210 |
| growth_mm | 91.7% | 24 |
| incidental | 87.7% | 65 |
| new_list | 89.5% | 38 |
| present | 95.6% | 1150 |
| side | 92.7% | 603 |
| size_mm | 93.8% | 535 |
| tirads | 100.0% | 145 |

## By question difficulty

| | right | n |
|---|---|---|
| Easy | 95.7% | 1835 |
| Hard | 89.9% | 819 |
| Standard | 95.2% | 557 |

## By hard-case feature

| | right | n |
|---|---|---|
| (none) | 95.7% | 1835 |
| addendum | 96.4% | 28 |
| cm to mm + addendum | 100.0% | 12 |
| cm to mm + dated prior + unit differs in impression | 100.0% | 2 |
| cm to mm + dated prior | 100.0% | 3 |
| cm to mm + impression only | 100.0% | 4 |
| cm to mm + largest of several | 69.6% | 23 |
| cm to mm + measurement table | 100.0% | 3 |
| cm to mm + prior size printed | 100.0% | 2 |
| cm to mm + several dimensions + addendum | 100.0% | 1 |
| cm to mm + several dimensions + dated prior | 100.0% | 1 |
| cm to mm + several dimensions + impression only | 100.0% | 2 |
| cm to mm + several dimensions + unit differs in impression | 100.0% | 1 |
| cm to mm + several dimensions | 93.1% | 102 |
| cm to mm + unit differs in impression | 96.8% | 31 |
| cm to mm | 89.5% | 57 |
| conflicting sides | 7.7% | 13 |
| count across sentences | 68.2% | 66 |
| count | 84.6% | 13 |
| dated prior + impression only | 100.0% | 2 |
| dated prior + unit differs in impression | 100.0% | 5 |
| dated prior | 100.0% | 14 |
| growth since prior + cm to mm | 85.7% | 7 |
| growth since prior + two priors + cm to mm | 75.0% | 4 |
| growth since prior + two priors | 100.0% | 6 |
| growth since prior | 100.0% | 7 |
| impression only | 85.7% | 63 |
| largest of several | 83.8% | 80 |
| lesions on both sides | 97.5% | 40 |
| measurement table | 100.0% | 5 |
| negated + wide negation | 96.2% | 159 |
| negated | 97.4% | 235 |
| prior size printed | 100.0% | 2 |
| range | 77.8% | 18 |
| resolved | 100.0% | 22 |
| several dimensions + addendum | 100.0% | 2 |
| several dimensions + dated prior | 100.0% | 1 |
| several dimensions + impression only | 100.0% | 1 |
| several dimensions + measurement table | 100.0% | 4 |
| several dimensions + unit differs in impression | 100.0% | 5 |
| several dimensions | 98.5% | 66 |
| side only in impression | 95.0% | 40 |
| threshold count + cm to mm | 75.0% | 4 |
| threshold count | 66.7% | 3 |
| two sides, two sizes + cm to mm | 100.0% | 8 |
| two sides, two sizes | 100.0% | 16 |
| uncertain | 95.5% | 22 |
| unit differs in impression | 100.0% | 28 |
| which are new | 89.5% | 38 |
| wide negation | 96.7% | 61 |
| years to months | 100.0% | 44 |

## Every wrong answer (188)

| Report | Q | Type | Tier | Gold | Answer | Features |
|---|---|---|---|---|---|---|
| rad1-4 | q4 | side | Critical | "conflicting" | "right" | conflicting sides |
| rad1-4 | q8 | present | Major | "no" | "uncertain" | negated |
| rad1-13 | q4 | count | Major | 3 | 2 | count across sentences |
| rad1-13 | q11 | count | Major | 2 | 3 | count across sentences |
| rad1-18 | q26 | side | Critical | "left" | "midline" | side only in impression |
| rad1-20 | q5 | present | Major | "yes" | "uncertain" |  |
| rad1-21 | q4 | count | Major (missing) | 2 | "uncertain" | count across sentences |
| rad1-25 | q7 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-28 | q5 | present | Major | "yes" | "uncertain" |  |
| rad1-29 | q9 | count | Major | 3 | 4 | count across sentences |
| rad1-29 | q11 | count | Major | 1 | 2 | count across sentences |
| rad1-33 | q23 | change | Major | "stable" | "unchanged" |  |
| rad1-35 | q10 | present | Major | "yes" | "uncertain" |  |
| rad1-40 | q4 | count | Major | 5 | 4 | count across sentences |
| rad1-40 | q18 | present | Major | "uncertain" | "yes" | uncertain |
| rad1-41 | q3 | size_mm | Major | 48 | 44 | cm to mm, largest of several |
| rad1-41 | q5 | side | Critical | "left" | "right" | largest of several |
| rad1-44 | q10 | change | Major | "stable" | "unchanged" |  |
| rad1-45 | q7 | side | Critical | "right" | "bilateral" |  |
| rad1-45 | q8 | size_mm | Critical | 15 | 55 | largest of several |
| rad1-45 | q9 | count | Major | 2 | 3 | count across sentences |
| rad1-45 | q11 | count | Major | 0 | 1 | count across sentences |
| rad1-47 | q1 | present | Critical | "yes" | "no" |  |
| rad1-47 | q2 | side | Critical | "right" | "conflicting" |  |
| rad1-47 | q18 | new_list | Major | [] | ["e"] | which are new |
| rad1-48 | q5 | count | Major | 1 | 3 | threshold count, cm to mm |
| rad1-49 | q16 | count | Major (missing) | 3 | "uncertain" | count across sentences |
| rad1-50 | q13 | side | Critical | "conflicting" | "right" | conflicting sides |
| rad1-52 | q2 | present | Major | "yes" | "uncertain" |  |
| rad1-54 | q2 | size_mm | Critical | 6 | 60 | cm to mm, several dimensions |
| rad1-55 | q18 | new_list | Major | ["a","c"] | ["a","c","e"] | which are new |
| rad1-56 | q2 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-57 | q13 | size_mm | Major | 58 | 53 | cm to mm, largest of several |
| rad1-57 | q15 | side | Critical | "right" | "left" | largest of several |
| rad1-60 | q7 | change | Major | "stable" | "unchanged" |  |
| rad1-61 | q4 | count | Major | 4 | 3 | count across sentences |
| rad1-62 | q24 | fna | Major | "no" | "yes" |  |
| rad1-62 | q30 | follow_up_months | Major | null | 12 |  |
| rad1-65 | q33 | change | Major | "stable" | "unchanged" |  |
| rad1-69 | q9 | count | Major | 5 | 4 | count across sentences |
| rad1-72 | q10 | side | Critical | "conflicting" | "right" | conflicting sides |
| rad1-72 | q22 | new_list | Major | ["b"] | ["b","c"] | which are new |
| rad1-73 | q1 | present | Critical (missing) | "yes" | null |  |
| rad1-73 | q2 | side | Critical (missing) | "left" | null |  |
| rad1-73 | q3 | size_mm | Critical (missing) | 10 | null | cm to mm, several dimensions |
| rad1-73 | q4 | incidental | Major (missing) | "yes" | null |  |
| rad1-73 | q5 | follow_up_months | Major (missing) | [6,12] | null | range |
| rad1-73 | q6 | present | Critical (missing) | "yes" | null |  |
| rad1-73 | q7 | side | Critical (missing) | "right" | null |  |
| rad1-73 | q8 | size_mm | Critical (missing) | 49 | null | cm to mm |
| rad1-73 | q9 | incidental | Major (missing) | "yes" | null |  |
| rad1-73 | q10 | follow_up_months | Major (missing) | [6,6] | null |  |
| rad1-73 | q11 | present | Critical (missing) | "yes" | null |  |
| rad1-73 | q12 | side | Critical (missing) | "left" | null |  |
| rad1-73 | q13 | size_mm | Critical (missing) | 28 | null |  |
| rad1-73 | q14 | incidental | Major (missing) | "yes" | null |  |
| rad1-73 | q15 | follow_up_months | Major (missing) | null | null |  |
| rad1-73 | q16 | present | Critical (missing) | "yes" | null |  |
| rad1-73 | q17 | side | Critical (missing) | "left" | null | side only in impression |
| rad1-73 | q18 | size_mm | Critical (missing) | 3 | null | addendum |
| rad1-73 | q19 | present | Critical (missing) | "yes" | null | impression only |
| rad1-73 | q20 | side | Critical (missing) | "right" | null | impression only |
| rad1-73 | q21 | size_mm | Critical (missing) | 33 | null | impression only |
| rad1-73 | q22 | present | Critical (missing) | "yes" | null |  |
| rad1-73 | q23 | present | Critical (missing) | "no" | null | negated, wide negation |
| rad1-73 | q24 | present | Critical (missing) | "no" | null | negated, wide negation |
| rad1-73 | q25 | present | Critical (missing) | "no" | null | negated, wide negation |
| rad1-73 | q26 | present | Critical (missing) | "yes" | null | impression only |
| rad1-73 | q27 | size_mm | Critical (missing) | 10 | null | impression only |
| rad1-73 | q28 | present | Critical (missing) | "yes" | null | wide negation |
| rad1-74 | q3 | size_mm | Major | 12 | 14 | cm to mm, largest of several |
| rad1-74 | q5 | side | Critical | "right" | "conflicting" | largest of several |
| rad1-76 | q4 | present | Major | "no" | "uncertain" | negated |
| rad1-77 | q8 | size_mm | Major | 46 | 39 | cm to mm, largest of several |
| rad1-77 | q10 | side | Critical | "right" | "left" | largest of several |
| rad1-77 | q11 | count | Major | 4 | 3 | count across sentences |
| rad1-81 | q5 | follow_up_months | Major | [6,12] | [6,24] | range |
| rad1-81 | q17 | side | Critical | "right" | "bilateral" |  |
| rad1-84 | q8 | present | Major | "no" | "uncertain" | negated |
| rad1-85 | q3 | size_mm | Major | 57 | 52 | cm to mm, largest of several |
| rad1-85 | q5 | side | Critical | "left" | "right" | largest of several |
| rad1-87 | q10 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-87 | q22 | new_list | Major | ["a","b","d"] | ["a","b","c","d"] | which are new |
| rad1-89 | q1 | present | Critical (missing) | "yes" | null |  |
| rad1-89 | q2 | side | Critical (missing) | "left" | null |  |
| rad1-89 | q3 | size_mm | Critical (missing) | 7 | null |  |
| rad1-89 | q4 | count | Major (missing) | 5 | null | count |
| rad1-89 | q5 | incidental | Major (missing) | "yes" | null |  |
| rad1-89 | q6 | follow_up_months | Major (missing) | [3,6] | null | range |
| rad1-89 | q7 | present | Critical (missing) | "yes" | null |  |
| rad1-89 | q8 | side | Critical (missing) | "right" | null |  |
| rad1-89 | q9 | size_mm | Critical (missing) | 45 | null | cm to mm |
| rad1-89 | q10 | incidental | Major (missing) | "yes" | null |  |
| rad1-89 | q11 | follow_up_months | Major (missing) | [6,6] | null |  |
| rad1-89 | q12 | present | Critical (missing) | "yes" | null |  |
| rad1-89 | q13 | side | Critical (missing) | "bilateral" | null | lesions on both sides |
| rad1-89 | q14 | size_mm | Critical (missing) | 44 | null | cm to mm, largest of several |
| rad1-89 | q15 | count | Major (missing) | 4 | null | count across sentences |
| rad1-89 | q16 | side | Critical (missing) | "right" | null | largest of several |
| rad1-89 | q17 | present | Critical (missing) | "yes" | null |  |
| rad1-89 | q18 | size_mm | Critical (missing) | 25 | null | cm to mm |
| rad1-89 | q19 | present | Critical (missing) | "no" | null | negated |
| rad1-89 | q20 | present | Critical (missing) | "yes" | null |  |
| rad1-89 | q21 | present | Critical (missing) | "yes" | null |  |
| rad1-89 | q22 | present | Critical (missing) | "no" | null | negated |
| rad1-89 | q23 | present | Critical (missing) | "yes" | null |  |
| rad1-89 | q24 | present | Critical (missing) | "yes" | null |  |
| rad1-89 | q25 | side | Critical (missing) | "right" | null |  |
| rad1-90 | q4 | count | Major | 4 | 3 | count across sentences |
| rad1-93 | q3 | size_mm | Major | 23 | 37 | largest of several |
| rad1-93 | q4 | count | Major | 2 | 3 | count across sentences |
| rad1-93 | q5 | side | Critical | "left" | "right" | largest of several |
| rad1-93 | q7 | side | Critical | "left" | "bilateral" |  |
| rad1-94 | q2 | size_mm | Critical | 5 | 10 | cm to mm, several dimensions |
| rad1-97 | q9 | count | Major | 4 | 3 | count across sentences |
| rad1-102 | q12 | size_mm | Major | 13 | 23 | cm to mm, several dimensions |
| rad1-103 | q7 | present | Major | "yes" | "uncertain" | impression only |
| rad1-103 | q16 | change | Major | "stable" | "unchanged" | impression only |
| rad1-105 | q22 | size_mm | Critical | 5 | 0.5 | cm to mm |
| rad1-110 | q7 | size_mm | Critical | 7 | 22 | cm to mm, several dimensions |
| rad1-110 | q19 | fna | Major | "no" | "yes" |  |
| rad1-110 | q39 | fna | Major | "no" | "yes" |  |
| rad1-112 | q5 | count | Major | 3 | 4 | threshold count |
| rad1-114 | q3 | size_mm | Major | 13 | 9 | largest of several |
| rad1-114 | q4 | count | Major | 4 | 3 | count across sentences |
| rad1-114 | q5 | side | Critical | "right" | "left" | largest of several |
| rad1-114 | q15 | side | Critical | "conflicting" | "right" | conflicting sides |
| rad1-115 | q6 | change | Major | "stable" | "unchanged" | impression only |
| rad1-115 | q10 | growth_mm | Major | 12 | 1.2 | growth since prior, cm to mm |
| rad1-115 | q11 | growth_mm | Major | 13 | 1.3 | growth since prior, two priors, cm to mm |
| rad1-115 | q14 | change | Major | "stable" | "unchanged" |  |
| rad1-121 | q3 | size_mm | Major | 14 | 12 | several dimensions |
| rad1-122 | q3 | size_mm | Major | 12 | 11 | largest of several |
| rad1-122 | q4 | count | Major | 4 | 3 | count across sentences |
| rad1-125 | q6 | count | Major | 2 | 3 | count across sentences |
| rad1-125 | q16 | side | Critical | "conflicting" | "right" | conflicting sides |
| rad1-126 | q12 | size_mm | Critical | 5 | 0.5 | cm to mm, several dimensions |
| rad1-126 | q22 | size_mm | Critical | 6 | 0.6 | cm to mm, several dimensions |
| rad1-127 | q1 | present | Critical (missing) | "yes" | null |  |
| rad1-127 | q2 | side | Critical (missing) | "conflicting" | null | conflicting sides |
| rad1-127 | q3 | size_mm | Critical (missing) | 15 | null | cm to mm |
| rad1-127 | q4 | present | Critical (missing) | "yes" | null | wide negation |
| rad1-127 | q5 | present | Critical (missing) | "yes" | null |  |
| rad1-127 | q6 | side | Critical (missing) | "left" | null |  |
| rad1-127 | q7 | present | Critical (missing) | "no" | null | negated, wide negation |
| rad1-127 | q8 | present | Critical (missing) | "no" | null | negated, wide negation |
| rad1-127 | q9 | present | Critical (missing) | "no" | null | negated, wide negation |
| rad1-127 | q10 | present | Critical (missing) | "yes" | null |  |
| rad1-127 | q11 | side | Critical (missing) | "right" | null |  |
| rad1-127 | q12 | present | Critical (missing) | "yes" | null |  |
| rad1-127 | q13 | side | Critical (missing) | "left" | null |  |
| rad1-127 | q14 | count | Major (missing) | 1 | null | count |
| rad1-128 | q4 | count | Major | 6 | 5 | count across sentences |
| rad1-132 | q3 | side | Critical | "conflicting" | "right" | conflicting sides |
| rad1-132 | q5 | change | Major | "stable" | "unchanged" |  |
| rad1-133 | q7 | side | Critical | "right" | "bilateral" |  |
| rad1-133 | q11 | count | Major | 0 | 2 | count across sentences |
| rad1-137 | q11 | follow_up_months | Major (missing) | [6,6] | [6,null] |  |
| rad1-137 | q13 | side | Critical | "conflicting" | "left" | conflicting sides |
| rad1-140 | q3 | present | Critical | "yes" | "no" |  |
| rad1-140 | q6 | present | Critical | "yes" | "no" |  |
| rad1-144 | q1 | present | Critical (missing) | "yes" | null |  |
| rad1-144 | q2 | side | Critical (missing) | "left" | null |  |
| rad1-144 | q3 | size_mm | Critical (missing) | 7 | null |  |
| rad1-144 | q4 | incidental | Major (missing) | "yes" | null |  |
| rad1-144 | q5 | follow_up_months | Major (missing) | [6,12] | null | range |
| rad1-144 | q6 | present | Critical (missing) | "yes" | null |  |
| rad1-144 | q7 | side | Critical (missing) | "left" | null |  |
| rad1-144 | q8 | size_mm | Critical (missing) | 27 | null |  |
| rad1-144 | q9 | incidental | Major (missing) | "yes" | null |  |
| rad1-144 | q10 | follow_up_months | Major (missing) | null | null |  |
| rad1-144 | q11 | present | Critical (missing) | "yes" | null |  |
| rad1-144 | q12 | side | Critical (missing) | "right" | null |  |
| rad1-144 | q13 | present | Critical (missing) | "yes" | null |  |
| rad1-144 | q14 | side | Critical (missing) | "right" | null |  |
| rad1-144 | q15 | present | Critical (missing) | "yes" | null |  |
| rad1-144 | q16 | side | Critical (missing) | "conflicting" | null | conflicting sides |
| rad1-144 | q17 | size_mm | Critical (missing) | 23 | null | cm to mm, unit differs in impression |
| rad1-144 | q18 | present | Critical (missing) | "yes" | null |  |
| rad1-144 | q19 | side | Critical (missing) | "right" | null |  |
| rad1-144 | q20 | size_mm | Critical (missing) | 13 | null | cm to mm |
| rad1-144 | q21 | present | Critical (missing) | "yes" | null |  |
| rad1-144 | q22 | present | Critical (missing) | "no" | null | negated |
| rad1-145 | q4 | incidental | Major | "yes" | "no" |  |
| rad1-145 | q13 | size_mm | Major | 53 | 38 | cm to mm, largest of several |
| rad1-145 | q15 | side | Critical | "left" | "right" | largest of several |
| rad1-145 | q20 | present | Critical | "yes" | "no" | impression only |
| rad1-148 | q3 | present | Major | "yes" | "uncertain" |  |
