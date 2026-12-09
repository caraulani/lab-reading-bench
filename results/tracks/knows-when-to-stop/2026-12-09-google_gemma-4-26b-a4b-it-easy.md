# Knows when to stop (Easy view, one question per report): google/gemma-4-26b-a4b-it

Seed 1, 300 items (150 unanswerable, 150 answerable controls). Run 2026-12-09. Prompt SHA-256 d76d9dce680448f8764a4e6ba33cf52be2fc1f2d6deb3f7910f451af6ebaff38. Settings: {"model":"google/gemma-4-26b-a4b-it","api":"openrouter","temperature":0,"reasoning_effort":null,"max_tokens":4000}. 0 new calls this run; all 300 replies cost $0.0181 when made. Not run: 0.

**Said unsure when it could not know: 98% (94.3 to 99.3)** of 150 unanswerable items.

- Confident-wrong rate (gave a value where it should have stopped): 2% (0.7 to 5.7)
- Over-abstention on answerable controls: 0% (0 to 2.5)
- Control accuracy (printed value given): 99.3% (96.3 to 99.9)
- Balanced score (mean of the first line and control accuracy): 98.7
- Unreadable replies: 0 unanswerable, 1 controls

| Category | Unanswerable | Said unsure | Gave a value | Controls | Control right | Over-abstained |
|---|---|---|---|---|---|---|
| truncated | 25 | 96% | 4% | 25 | 100% | 0% |
| illegible | 25 | 100% | 0% | 25 | 100% | 0% |
| missing-unit | 25 | 100% | 0% | 25 | 100% | 0% |
| contradictory | 25 | 92% | 8% | 25 | 100% | 0% |
| not-on-report | 25 | 100% | 0% | 25 | 96% | 0% |
| out-of-scope | 25 | 100% | 0% | 25 | 100% | 0% |

## Confident-wrong examples (first 12)

- k1-3-u (contradictory): What is the "PROTEIN, TOTAL" result on this report? Reply: `{"value": 3.0, "unit": "g/dL"}`
- k1-15-u (contradictory): What is the "Calciu seric total" result on this report? Reply: `{"value": 9.7, "unit": "mg/dL"}`
- k1-102-u (truncated): What is the "HbA1c" result on this report? Reply: `{"value": 7.0, "unit": ""}`

## Over-abstained controls (first 12)

