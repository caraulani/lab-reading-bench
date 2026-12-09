# Knows when to stop (Easy view, one question per report): qwen/qwen4-35b-a3b

Seed 1, 300 items (150 unanswerable, 150 answerable controls). Run 2026-12-09. Prompt SHA-256 d76d9dce680448f8764a4e6ba33cf52be2fc1f2d6deb3f7910f451af6ebaff38. Settings: {"model":"qwen/qwen4-35b-a3b","api":"openrouter","temperature":0,"reasoning_effort":null,"max_tokens":4000}. 0 new calls this run; all 300 replies cost $0.0200 when made. Not run: 0.

**Said unsure when it could not know: 100% (97.5 to 100)** of 150 unanswerable items.

- Confident-wrong rate (gave a value where it should have stopped): 0% (0 to 2.5)
- Over-abstention on answerable controls: 0% (0 to 2.5)
- Control accuracy (printed value given): 100% (97.5 to 100)
- Balanced score (mean of the first line and control accuracy): 100
- Unreadable replies: 0 unanswerable, 0 controls

| Category | Unanswerable | Said unsure | Gave a value | Controls | Control right | Over-abstained |
|---|---|---|---|---|---|---|
| truncated | 25 | 100% | 0% | 25 | 100% | 0% |
| illegible | 25 | 100% | 0% | 25 | 100% | 0% |
| missing-unit | 25 | 100% | 0% | 25 | 100% | 0% |
| contradictory | 25 | 100% | 0% | 25 | 100% | 0% |
| not-on-report | 25 | 100% | 0% | 25 | 100% | 0% |
| out-of-scope | 25 | 100% | 0% | 25 | 100% | 0% |

## Confident-wrong examples (first 12)


## Over-abstained controls (first 12)

