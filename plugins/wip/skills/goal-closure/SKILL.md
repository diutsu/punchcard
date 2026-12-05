---
name: goal-closure
tier: leaf
description: >
  Closing gate: close a task only when every plan step is done and the goal is
  observed in the target state. Catches "committed but migration not run" and
  "all steps done, goal unmet". Load before closing or reporting done. Do NOT
  load for the loop (do-work) or test-writing rules (validation-and-qa).
trigger: /goal-closure
---

# /goal-closure

Closing on activity is the failure: a step finished, the commit exists, the suite is green, and the goal is still not true. This gate closes on outcome. It runs after verify, review and docs, in place of the bare done-when check of `validation-and-qa`, and uses that skill's gate, stub and honest-reporting rules unchanged.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Running plan, execute and review | `do-work` |
| The gate commands, stubs, test discipline | `validation-and-qa` |
| Which branch may close a task | the landing check in `tracker` |
| Explaining why the goal is unmet | `forensics` |
| Claims of "faster" or "better" | `validation-and-qa` section 7 |

## 1. Reconcile the steps

Build one table from the plan, before closing:

| Step | Done evidence | Effect evidence |
|---|---|---|
| `<step>` | `<command and exit code seen>` | `<observed state in the target>`, or `not observed` |

Every step ends `done` (both columns filled), `dropped` (reason recorded on the task) or `open`. One `open` step, or a step with only the first column, means the task does not close. Work that stopped after an early step is `open`, however green the suite.

## 2. Check the effect, not the diff

A commit is not an effect. Observe the target state the goal names.

| Change | Effect evidence |
|---|---|
| Migration | It ran on the target database; a schema or version query shows it; a backfill reports its row count |
| Config or env | The running process holds the new value, after the reload it needs |
| Build or deploy | The running artifact's version or hash matches the commit, and its health check answers |
| Script or job | It ran once with its output seen; a scheduled run is registered |
| Data fix | Counts before and after match the plan's expected numbers |
| Bug fix | The original repro fails on the baseline and passes now |
| Dependency or infra | Present in the environment the code actually runs in |
| Merge | The commits are on the integration branch, per `tracker` |

Where only the user can act (a production migration, a deploy), the step is `open`: the task goes to review with a `NOT RUN:` line holding the exact command, per `tracker`.

## 3. Replay the goal

Run the goal and each done-when item as its reader would meet it, from outside the diff: the original symptom, request or acceptance scenario against the real state. Record the observed value beside the expected one.

## 4. Pick the close state

| Observed | State | Report |
|---|---|---|
| Every step done, the goal replayed true | done | the table, plus follow-ups filed |
| Every step done, effect not yet observable | in review | `NOT RUN:` or `UNVERIFIED:` with the exact check |
| Steps open | in progress | the open steps and the next one |
| Every step done, goal replayed false | in progress | the observed value, then return to `plan` as a plan invalidation; the plan was wrong, and its steps do not count as the goal |

"Should work" and "the diff does it" are never an observation.

## Hard rules

- Never close a task with an `open` step.
- Never treat a green suite or a landed commit as the goal reached.
- Never move on after a failed replay without re-planning.

## Provenance and maintenance

Updated: 2026-12-05.

Source: the user's request that closing check the goal, after a case where a change was committed and its migration was never run.

Re-verification commands:
```bash
grep -n 'done-when check' plugins/coding/skills/validation-and-qa/SKILL.md plugins/coding/skills/do-work/SKILL.md
grep -n 'landing' plugins/project-management/skills/tracker/SKILL.md
```
