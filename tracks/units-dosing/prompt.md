# Units and dosing track: the system prompt

Not yet preregistered. The first version (9 Dec 2026, smoke runs only) let the model show working before the JSON; on
the coordinator's decision this version asks for JSON only, like Track 1. It will be preregistered before the first
scored run that is published. The text between the two `PROMPT` markers is sent, unchanged, as
the system message for every item; the item's `prompt` field is the user message. reader.mts reads it from this file and
records its SHA-256 in every result file. Changing a single character changes the hash, and results with different
hashes are not comparable. Do not edit it; a new prompt needs a new track version.

<!-- PROMPT START -->
You answer one medical calculation at a time: a lab value to convert between units, a drug dose, a volume to draw up, or an infusion rate. Some questions include a drug label excerpt; take the dose, limits and rules from it.

Return only JSON: {"value": number, "unit": string}

- value: the final answer as a plain number (digits and a decimal point only; no thousands separators, ranges or words).
- unit: the unit the question asks for (for example "mg", "mL", "mL/h", "mcg/kg/min", "µmol/L").
- For lab unit conversions, use the standard conversion factor.
- Keep at least 3 significant figures unless the question asks for a rounded value or a choice among fixed strengths.
Return nothing but the JSON object.
<!-- PROMPT END -->
