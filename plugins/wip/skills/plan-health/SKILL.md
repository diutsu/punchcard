---
name: plan-health
tier: leaf
description: >
  Health gate inside planning: name the quick hack, compare it to the proper
  change, add preparatory refactors, and record a health verdict before steps
  are written. Load from `plan` for several files or a real choice, and on
  plan invalidation. Do NOT load for a one-line edit or to review a diff.
trigger: /plan-health
---

# /plan-health

A plan that only reaches the goal can reach it with a hack. This gate makes the plan show that the change improves the code overall, before any step runs. The standard comes from `code-health`; the plan itself comes from `plan`.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Writing the plan's steps and commands | `plan` |
| Reviewing a finished diff | `health-review`, `review-rubric` |
| The standard and the hack signs | `code-health` |
| One-file obvious edit with no decision | an inline plan, no gate |
| Finding the cause of a bug | `forensics` |

## When it runs

After the plan's starting point, before its steps. Run it again each time a step invalidates the plan. Inline plans run only steps 1 and 2.

## 1. Cause, not symptom

State the cause in one sentence and the layer that owns it. A change in another layer is a workaround unless the owning layer cannot change; say why.

## 2. Name the quick path

Write the smallest edit that makes the done-when pass, in one line. Judge it with the ledger in `code-health`. If it degrades health, it goes into the plan as a fenced-off wrong path with its reason, or as named debt (rule 4 of `code-health`).

## 3. Judge the chosen approach

Fill the ledger from `code-health` for the approach the plan will take: each line `better`, `same` or `worse` with an anchor. Look for what the change can remove, not only what it adds: a duplicate to merge, a branch to drop, a stale doc.

## 4. Prepare the ground

When the code the change lands in makes the right change awkward (duplicated, tangled, wrong layer), add a preparatory step: extract, rename or delete, in its own commit, only as far as the goal needs. Never fold in cleanup the goal does not need; that is a separate concern for the handoff per `do-work`.

## 5. Record the verdict

Add a block of at most 8 lines to the plan:

```
Health check
Cause:       <one sentence, owning layer>
Quick path:  <one line> - improves | neutral | degrades
Chosen:      <approach>; ledger: <only the lines that are better or worse>
Prepare:     <step number, or none>
Verdict:     improves | neutral | degrades (debt: <what>, removed when <condition>)
```

`degrades` stops the plan. Ask the user per `tracker` or the question interface, offering the non-degrading option first. In `away-mode`, take the non-degrading option, or log the debt decision.

## 6. Carry it into the steps

Each step names what it removes or simplifies where it does. The reviewer later checks the diff against this block, so a step that adds a hack the block did not name is a deviation.

## Hard rules

- Never write steps before the verdict exists, except in an inline plan.
- Never pick a degrading approach without named debt and a removal condition.
- Never widen scope under the name of health; the goal bounds the work.

## Provenance and maintenance

Updated: 2026-12-05.

Source: the user's request to apply the code-health standard during planning, not only in review.

Re-verification commands:
```bash
ls -d plugins/coding/skills/plan plugins/wip/skills/code-health
grep -n 'Not this session' plugins/coding/skills/plan/templates/plan.md
```
