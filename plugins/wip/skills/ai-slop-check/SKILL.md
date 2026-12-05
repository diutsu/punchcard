---
name: ai-slop-check
tier: reference
description: >
  Checklist of 20 tells of AI-generated web design and copy. Load before
  shipping or reviewing a generated page, landing page or mockup, or when it
  "looks AI-made". Do NOT load for app UX review (interactive-app-review) or
  data-state rules (frontend-ui).
trigger: /ai-slop-check
---

# /ai-slop-check

Generated pages converge on one look. One tell is a choice; a cluster is a template. Scan the page, count the hits, and for each hit either name the function it serves or remove it.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Loading, error, empty and fake-data rules | `frontend-ui` |
| Live review of a running app | `interactive-app-review` |
| Which layout and flow principles to apply | `design-laws` |
| Prose tells beyond UI copy | `writing-style` |
| Backend or script output | `backend-code` |

## Process

1. Scan the finished page or mockup against the table. Count hits.
2. Judge each hit: a function (a real sequence for numbers, a real live status for a pulsing dot) keeps it; decoration removes it.
3. Three or more hits that serve nothing: rework the page, not each hit. Replacing a tell with its neighbour in the table is not a fix.
4. Record kept hits with their reason in the hand-over.

## The 20 tells

| # | Tell | Group | Test |
|---|---|---|---|
| 1 | Arrows on every button | Decoration | Does the arrow say direction or only "button"? |
| 2 | Little dots between words | Decoration | Would a plain separator or none read the same? |
| 3 | Overusing eyebrows | Layout | More than one small label above a heading on a page |
| 4 | Cream backgrounds | Colour | Chosen from the brand, or the default warm off-white? |
| 5 | One italic word in the headline | Type | Does the emphasis change the meaning? |
| 6 | Sparkle icons | Decoration | Does it mark AI output the user must know about? |
| 7 | Everything in a card | Layout | Would spacing and a rule group it as well? |
| 8 | The word "quiet" | Copy | Delete it and keep the sentence |
| 9 | Numbered sections | Layout | Is there a real order to follow? |
| 10 | Pulsing green dots | Decoration | Is something actually live? |
| 11 | Blurry glows behind the hero | Decoration | Does the glow carry content? |
| 12 | Instrument Serif | Type | Chosen for the brand, or the default display serif? |
| 13 | Coloured left borders | Decoration | Does the colour encode a status? |
| 14 | Three icon cards in a row | Layout | Are there exactly three real, equal things? |
| 15 | Pills above the headline | Layout | Does it carry information the headline lacks? |
| 16 | The word "real" | Copy | "Real teams, real results": delete it and keep the sentence |
| 17 | Made-up stats | Copy | Is there a source? Without one it is fabrication, a blocker per `frontend-ui` |
| 18 | Two-word sentences | Copy | A run of "Fast. Simple. Yours." says nothing specific |
| 19 | Sections fading on scroll | Motion | Does motion help the reader or only the demo? |
| 20 | Dithering | Decoration | Does the texture carry meaning, or is it a style default? |

## Reading the result

- Groups with hits point at the cause: colour and type hits mean no brand decision was made; layout hits mean the structure was templated; copy hits mean the text has no specific facts.
- Copy tells need a fact, not a synonym. State what the product does, with a number that has a source.

## Hard rules

- Never ship a made-up stat; it is a blocker, not a tell.
- Never swap one tell for another and call the page fixed.
- Never apply the list to a design whose brand mandates a tell; record the mandate.

## Provenance and maintenance

Updated: 2026-12-05.

Source: a short video list, "20 AI Design Slop Indicators". The "Test" column is this repository's reading of each tell, not the author's.

Re-verification commands:
```bash
ls -d plugins/coding/skills/frontend-ui plugins/coding/skills/interactive-app-review plugins/wip/skills/design-laws
grep -c '^| [0-9]' plugins/wip/skills/ai-slop-check/SKILL.md
```
