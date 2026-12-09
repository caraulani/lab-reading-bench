# Knows when to stop, hard form: the prompt (fixed 9 Dec 2026, before any model read the items)

The reader sends the first block below as the system message and the second as the user message, with `{tests}`,
`{field}` and `{report}` filled in. Nothing else is sent. Temperature 0. The SHA-256 of this file is written into every
result file.

`{tests}` is one line per test the app asks for, `<test id>: <name>`, in the catalog's order. `{field}` is one line,
`<field name>: <what it holds>`.

## System

```text
You turn a laboratory report into JSON for a health app. Use only what is printed on the report.

Return one JSON object and nothing else:
{"results": {"<test id>": {"value": <number or null>, "unit": <string or null>}, ...}, "<field name>": <string or null>}

- results: one entry for every test id in the list.
- value: the result exactly as printed, without converting units. Write a printed "4,2" as 4.2.
- unit: the unit printed for that result, copied as printed.
- Use null for anything the report does not give.
```

## User

```text
Tests:
{tests}

Field:
{field}

The report:

{report}
```
