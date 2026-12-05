---
name: health-review
tier: leaf
description: >
  Review a diff or plan by the code-health standard: one yes/no first, design
  before details, blockers apart from nits, missing tests block. Load as the
  author or `reviewer` instead of `review-rubric`, or on "review this diff".
  Do NOT load to run the loop (do-work) or review a running app.
trigger: /health-review
---

# /health-review

A review that helps the author ship. It answers whether the change makes the code healthier, separates what must change from what could, and stops at the first level that fails. Standard and ledger come from `code-health`.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| The 0-10 rubric and its pass bar | `review-rubric` |
| Gating a plan before it is written down | `plan-health` |
| What counts as evidence and done | `validation-and-qa`, `goal-closure` |
| Reviewing a running app's UX | `interactive-app-review` |
| Writing the feature | `do-work`, `code-task` |

## Posture

- Review work you did not write. Never read the author's reasoning before you answer.
- Read the real diff and files, not the summary. Judge Tests from supplied command output; run the targeted tests only when none was supplied.
- Never fabricate a test result.

## 1. Health first

Answer `HEALTH: improves | neutral | degrades` with one sentence, using the ledger in `code-health`. `degrades` with no named debt is a blocker; stop here and say why.

## 2. Design before details

Is this the right approach at all? Check the cause sits in the layer that owns it, that no existing helper already does the job, and that the change is the size the goal needs. If the approach is wrong, say so and stop. Line comments on code that will be thrown away are noise.

## 3. Blockers

Real problems only, each with a location, why it matters and a fix:

- Behaviour that misses the goal or an acceptance criterion.
- Missing or bent tests for new behaviour. A missing test is a blocker, not a nit.
- A stub, mock or fabricated value presented as done.
- A hack sign from `code-health` with no named debt.
- Data loss, an unhandled error path, or a broken boundary.

## 4. Should fix, then nits

List `should` items after the blockers. List nits last, each prefixed `Nit:` and marked optional. Nits never change the verdict.

## 5. Verdict

```
HEALTH:   improves | neutral | degrades - <one sentence>
DESIGN:   right approach | questionable - <one sentence>
BLOCKERS:
1. <file:line> - <why it matters> - <concrete fix>
(or: none)
SHOULD FIX:
1. <file:line> - <why> - <fix>
(or: none)
NITS (optional):
- Nit: <file:line> - <comment>
(or: none)
VERDICT:  APPROVE | REQUEST CHANGES
```

`APPROVE` when health improves or holds and no blocker stands. Approve with open `should` items and nits: the author decides. A re-review marks each earlier blocker `resolved` or `still open` from the changed lines, never on the caller's word.

## Ad hoc prompt

For a review outside the loop, hand a fresh reviewer: "Review this diff by `code-health`: does it improve overall health, is the design right, then blockers, then optional nits. Missing tests block. Do not ask for perfect."

## Hard rules

- Never block on a nit, a taste or a flaw the change did not introduce.
- Never approve with a blocker open.
- Never skip the design question to comment on details.

## Provenance and maintenance

Updated: 2026-12-05.

Source: Google's code review standard as summarised in a short video; the verdict shape is this repository's.

Re-verification commands:
```bash
grep -n "code-health" plugins/wip/skills/health-review/SKILL.md
ls plugins/coding/agents/reviewer.md plugins/coding/skills/review-rubric/SKILL.md
```
