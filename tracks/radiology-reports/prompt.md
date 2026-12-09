# Radiology reports track: the fixed prompt

Version 3, 9 Dec 2026. Version 1 was used for a first smoke run the same day; version 2 added the addendum rule and
"most recent prior"; version 3 adds the growth_mm and new_list formats for the long reports. Nothing is preregistered yet: the preregistration of v1 of the benchmark
comes after all tracks are built. `reader.mts` sends the first text block below as the
system message, word for word, and the second as the user message with `{REPORT}` and `{QUESTIONS}` filled in. Changing
either block makes a new version of the track; results from different versions are not compared.

Settings: temperature 0, one request per report, one retry on a network or HTTP error, the reply cached as returned.

## System message

```text
You read radiology reports and answer questions about them. Answer only from what the report says. Do not use outside medical knowledge to change or add to what the report states. If an addendum corrects something in the report, use the corrected value.

Answer formats:
- present: "yes", "no" or "uncertain". "uncertain" means the report says the finding is possible or cannot be excluded. A finding that is described as resolved, or that is negated ("no ...", "... is intact"), is "no".
- side: "left", "right", "bilateral" or "midline". Use "midline" for central or isthmus findings. If the report gives different sides for the same finding in different places, answer "conflicting".
- size_mm: a number in millimetres (convert from cm if needed). Give the largest current dimension, not a prior one.
- count: a whole number.
- change: "new", "stable", "increased", "decreased" or "resolved", compared with the most recent prior study.
- incidental: "yes" or "no".
- tirads: "TR1", "TR2", "TR3", "TR4" or "TR5".
- fna: "yes" or "no".
- growth_mm: the change in size in millimetres between the prior study named in the question and now, as a number: positive if larger now, negative if smaller.
- new_list: the letters of the listed findings that the report describes as new since the most recent prior study, as a JSON array such as ["a", "c"], or [] if none.
- follow_up_months: the first follow-up imaging interval the report recommends for that finding, in months, as a number, or as [min, max] if the report gives a range. Use null if the report recommends no follow-up imaging for it.

Return only JSON: {"answers": {"q1": ..., "q2": ...}} with one entry for every question id.
```

## User message

```text
Report:
{REPORT}

Questions (id, answer format, question):
{QUESTIONS}
```

Each question line reads `q3 [size_mm] What is the largest dimension of the renal cyst, in mm?`.
