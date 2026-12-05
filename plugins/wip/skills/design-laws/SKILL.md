---
name: design-laws
tier: reference
description: >
  Twenty named UX laws, grouped by decision, each with when to apply it and a
  check. Load when designing a screen, flow or form, or before reviewing a
  mockup. Do NOT load for data-state rules (frontend-ui), generated-look checks
  (ai-slop-check) or backend work.
trigger: /design-laws
---

# /design-laws

Twenty laws are too many to hold at once. Pick the three to five that bear on the screen in hand, apply their check, and ignore the rest. Name the law in the plan or review so the reasoning is visible.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Loading, error, empty and unavailable states | `frontend-ui` |
| Tells of a generated look | `ai-slop-check` |
| Review of a running app | `interactive-app-review` |
| Mockup or doc layout in a document | `doc-templates` |
| Backend, scripts, pipelines | `backend-code` |

## Process

1. State what the screen must let the user do, in one sentence.
2. Pick the laws from the group that matches the hardest decision.
3. Apply each check to the design and write the verdict in one line.
4. When two laws conflict, the goal in step 1 decides; say which won.

## The laws

### Grouping and layout

| Law | Check |
|---|---|
| Proximity | Related items sit closer to each other than to unrelated ones |
| Common region | Related items share a boundary or background |
| Similarity | Items that work alike look alike; items that differ look different |
| Uniform connectedness | A line or shared shape connects what is related, and it outranks proximity |
| Prägnanz | The layout reads as its simplest shape on first sight |

### Attention and memory

| Law | Check |
|---|---|
| Von Restorff effect | One thing per screen is made to stand out, and it is the thing that matters |
| Serial position effect | Key items sit first or last in a list or navigation, not in the middle |
| Zeigarnik effect | Unfinished work is visible, so users come back to it |
| Recognition over recall | Options and context are shown, not memorised |
| Peak-end rule | The strongest moment and the last step of a flow are the ones to get right |

### Complexity and effort

| Law | Check |
|---|---|
| Cognitive load | Each screen asks for one decision at a time |
| Progressive disclosure | Advanced options wait behind the common path |
| Tesler's law | The irreducible complexity is moved to the system, not left to the user |
| Occam's razor | Of two designs that do the job, take the one with fewer elements |
| Pareto principle | The few features that cover most use are the most prominent |
| Default effect | The default is the choice most users should make |
| Paradox of the active user | Users skip the manual, so the first screen works without one |

### Motivation and pace

| Law | Check |
|---|---|
| Goal-gradient effect | Progress toward a goal is shown, and the first step is already counted |
| Parkinson's law | A task gets only the time it needs: short forms, tight limits, no open-ended steps |
| Aesthetic-usability effect | A polished look raises trust, and masks usability problems in tests |

## Reading the result

- Conflicts are normal: Von Restorff against Occam's razor (emphasis against fewer elements) and Cognitive load against Progressive disclosure (one decision at a time against hidden options). Decide with the goal.
- A law is a prompt for a check, not a rule. Test with the user when a decision is contested.

## Hard rules

- Never cite a law without applying its check.
- Never apply all twenty to one screen.
- Never use the aesthetic-usability effect to excuse a failed usability check.

## Provenance and maintenance

Updated: 2026-12-05.

Source: a short video list, "20 Design Laws to Give Claude", which names the laws only. The groups, the checks and the conflicts are this repository's reading of the standard UX laws.

Re-verification commands:
```bash
ls -d plugins/coding/skills/frontend-ui plugins/wip/skills/ai-slop-check
grep -c '^| [A-Z]' plugins/wip/skills/design-laws/SKILL.md
```
