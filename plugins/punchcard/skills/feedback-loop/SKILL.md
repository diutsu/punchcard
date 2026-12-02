---
name: feedback-loop
tier: workflow
description: >
  Load when the user asks for a feedback loop, a skill review, "what skills
  helped" or "how can the skills improve": review recent sessions, propose
  skill fixes, change nothing. Do NOT load to draft new skills (see
  `skill-reviewer`), audit structure (see `skill-maintenance`) or apply changes.
trigger: /feedback-loop
---

# /feedback-loop

Close the loop between use and upkeep. The output is a short list of evidence-backed improvements shown to the user.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Find new skills in repeated manual work | `skill-reviewer` |
| Check skill anatomy, placement, drift, or promote a draft | `skill-maintenance` |
| Apply an approved change | The normal edit flow, after the user picks |

## Procedure

1. **Scope.** Sessions of the last 14 days for the current project. Ask only if the user names another window or all projects.
2. **Extract only the signal.** Read the transcripts as `skill-reviewer` does (locate, stream with a script, skip tool results). Keep per session: user prompts, skill loads (name and turn) and tool-call names.
3. **Score each skill that appeared.**

   | Verdict | Signal |
   |---|---|
   | Useful | Loaded, then the task finished with no correction of the skill's steps |
   | Fought | The user corrected or redirected the agent right after a load or while following it |
   | Ignored | Loaded, then the agent did something else |
   | Missed | The user did by hand, or asked for, what an installed skill covers, and it never loaded |

4. **Read corrections as skill evidence.** A correction counts when it states a rule ("always", "never", "not like that") or repeats across sessions. Map it to the skill whose territory it falls in. No owner: note it for `skill-reviewer`.
5. **Propose improvements.** One per finding: the skill, the evidence (sessions, turns, a few words), the change in one sentence, and the section it touches. Missed skills get a trigger or description edit. Fought skills get a step or hard-rule edit.
6. **Route each proposal to the skill's source.** Own repo, personal skill folder or a marketplace the user maintains: an edit there. Third-party: a note for the upstream, no local edit. Unsure who owns a skill: ask once, with the list.
7. **Present.** Rank by evidence count, five per group at most: Fought, Missed, Ignored, then a one-line list of the Useful skills. End with one question: which proposals to apply, recommendation first.

## Hard rules

- Never edit a skill here, and never edit an installed copy; point to the source.
- Never read or record credentials, keys, tokens or personal data.
- Never quote user prompts in the report.

## Provenance and maintenance

Updated: 2026-12-02. The transcript folder layout depends on the harness; the extraction script is written on first use.

Re-verification commands:
```bash
ls plugins/punchcard/skills/skill-reviewer plugins/punchcard/skills/skill-maintenance
```
