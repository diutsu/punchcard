---
name: code-health
tier: reference
description: >
  The code-health standard: a change passes when it clearly improves the code
  overall, even if imperfect. Health ledger, signs of a quick hack, blocker vs
  nit. Load from `plan-health` or `health-review`, or on "is this a hack?".
  Do NOT load to run the loop (do-work) or define done (goal-closure).
trigger: /code-health
---

# /code-health

One question decides a plan or a diff: does it leave the codebase healthier than it found it? Perfect is not the bar. Worse is a fail. Better with imperfections passes.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Gating a plan before its steps are written | `plan-health` |
| Reviewing a diff with this standard | `health-review` |
| Scoring with the 0-10 rubric | `review-rubric` |
| Code style, comment and layering rules | `backend-code`, `frontend-ui` |
| Proving the goal was reached | `goal-closure` |

## 1. The question

Does this change, as a whole, make the code easier to understand, change and trust than before? Answer `improves`, `neutral` or `degrades`, with one sentence of evidence. A change that reaches its goal and degrades health is not done; it is debt, and debt is a named decision (section 4).

## 2. Health ledger

Judge each line as `better`, `same` or `worse`, citing one anchor.

| Line | Better means | Worse means |
|---|---|---|
| Duplication | One home for the rule; a copy removed | A second copy of an existing helper or rule |
| Boundaries | The change sits in the layer that owns the cause | A caller patches around a callee, or a layer is skipped |
| Special cases | Fewer branches, flags and exceptions | A branch keyed on the failing input, a bypass flag |
| Tests | New behaviour and edges asserted; a regression test for a fix | Untested behaviour, or a test bent to pass |
| Dead weight | Dead code, stale docs or scaffolding removed | Left behind, or added "for later" |
| Surface | Smaller or clearer API, config and state | More knobs, modes or states than the goal needs |
| Honesty | Errors and unknowns are visible | Swallowed errors, stubs or fabricated values |

## 3. Signs of a quick hack

Any one is a flag, to be explained or removed:

- A condition that names the failing input, user, id or file.
- A new flag, env var or retry that hides the failure instead of ending it.
- Copied code from a neighbour with small edits.
- A catch that logs and continues, or a widened type or mock that silences an error.
- A test edited to match the new output.
- A fix in the layer where the symptom shows, not the layer that causes it.
- "Temporary", "for now" or a TODO with no removal condition.

## 4. Debt is a decision

A degrading approach is acceptable only when all three hold:

1. The goal cannot be reached another way within the work in hand.
2. The debt is named: what it is, why now, and the condition that removes it.
3. The person who owns the call has made it, or, in `away-mode`, it sits in the decisions log with the non-degrading option that was passed over.

## 5. Severity

| Level | Meaning | Effect |
|---|---|---|
| `blocker` | Breaks the goal, loses data, is a stub shown as done, lacks tests for new behaviour, or degrades health with no named debt | Must be fixed |
| `should` | A real maintainability problem the change introduced | Fix now, or name why not |
| `nit` | Style, taste or a preference with no effect on behaviour | Optional; prefix `Nit:`; never changes the verdict |

## 6. Perfectionism bound

- Judge the change, not the file. A flaw the change did not introduce or touch goes to leftovers per `do-work`.
- Better is the bar. Do not hold a change for a cleaner design that adds nothing to the goal.
- A review or plan that lists only nits has found a healthy change. Say so and approve.

## Hard rules

- Never fail a change on nits alone.
- Never pass a change that degrades health with no named debt.

## Provenance and maintenance

Updated: 2026-12-05.

Source: Google's published code review standard ("approve once the change definitely improves overall code health, even if it is not perfect"), as summarised in a short video; the hack signs are from this repository's review practice.

Re-verification commands:
```bash
for s in plan-health health-review review-rubric backend-code frontend-ui goal-closure; do ls -d plugins/*/skills/$s >/dev/null || echo "missing $s"; done
```
