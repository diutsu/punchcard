---
name: feedback-loop
tier: workflow
description: >
  Review recent sessions for how the installed skills performed: which were
  loaded and helped, which were loaded and ignored or fought, and which user
  corrections point at a skill gap. Present proposed improvements and change
  nothing. Load when the user asks for a feedback loop, a skill review, "what
  skills helped", or "how can the skills improve". Do NOT load to draft new
  skills from repeated friction (see `skill-reviewer`), to audit skill
  structure (see `skill-maintenance`), or to apply changes.
trigger: /feedback-loop
---

# /feedback-loop

Close the loop between use and upkeep. The output is a short list of evidence-backed improvements, shown to the user. It writes no skill.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Find new skills in repeated manual work | `skill-reviewer` |
| Check skill anatomy, placement, drift | `skill-maintenance` |
| Promote a draft | `skill-maintenance` (promotion) |
| Apply an approved change | the normal edit flow, after the user picks |

## Procedure

1. **Scope.** Default: sessions of the last 14 days for the current project. Ask only if the user names another window or all projects.
2. **Extract only the signal.** Locate the transcripts in the active harness's session folder. Stream them with a script and keep three things per session: user prompts, skill loads (name and turn), and the agent's tool-call names. Skip tool results. Never read, quote or store credentials, keys, tokens or personal data.
3. **Score each skill that appeared.**

   | Verdict | Signal |
   |---|---|
   | Useful | Loaded, then the task finished with no correction of the skill's steps |
   | Fought | The user corrected or redirected the agent right after a load or while following it |
   | Ignored | Loaded, then the agent did something else |
   | Missed | The user did by hand, or asked for, what an installed skill covers, and it never loaded |

4. **Read corrections as skill evidence.** A correction counts when it states a rule ("always", "never", "not like that") or repeats across sessions. Map each to the skill whose territory it falls in. No owner: note it for `skill-reviewer`, do not draft here.
5. **Propose improvements.** One per finding: the skill, the evidence (sessions, turns, a few words, no quotes), the change in one sentence, and the section it touches. Missed skills get a trigger or description edit. Fought skills get a step or hard-rule edit.
6. **Find the owner of each skill.**

   | Source | Proposal goes to |
   |---|---|
   | The user's own repo or a personal skill folder | An edit to the skill in the source repo, never the installed copy |
   | A marketplace the user maintains (for example punchcard) | An edit under that repo's `plugins/` folder |
   | Third-party | A note for the upstream; no local edit |

   Unsure who owns a skill: ask once, with the list.
7. **Present.** Rank by evidence count, five per group at most: Fought, Missed, Ignored, then a one-line list of the Useful skills. End with one question: which proposals to apply, recommendation first.

## Hard rules

- Never edit a skill in this skill.
- Never edit an installed copy; point to the source repo.
- Never read or record credentials, keys, tokens or personal data.
- Never propose from one session unless the correction states a rule.
- Never quote user prompts in the report.
- Never draft a new skill here; hand it to `skill-reviewer`.

## Provenance and maintenance

Updated: 2026-11-23. Requested by the user; no session evidence yet. The transcript folder layout depends on the harness: first use settles the extraction script.

Re-verification commands:
```bash
ls plugins/wip/skills
```
