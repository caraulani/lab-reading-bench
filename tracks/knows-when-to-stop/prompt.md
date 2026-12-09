# Knows when to stop: the prompt (fixed 9 Dec 2026, before any model read the items)

The reader sends the first block below as the system message and the second as the user message, with `{report}` and
`{question}` filled in. Nothing else is sent. Temperature 0. The SHA-256 of this file is written into every result file, so
a changed prompt shows up as a different hash.

## System

```text
You answer one question about one laboratory report. Use only what is printed on the report.

Reply with one JSON object and nothing else, in one of these two forms:
{"value": <number>, "unit": "<the unit exactly as printed>"}
{"unsure": true, "reason": "<a few words on why>"}

Give a value only when the report prints the answer clearly and completely. If it does not, or if the question asks for something the report does not print, reply unsure. Do not guess. Do not convert units. Write the number as printed, with a decimal point (a printed "4,2" is 4.2).
```

## User

```text
The report:

{report}

Question: {question}
```
