---
name: writing-style
tier: reference
description: >
  The one prose style for every doc, report and review: one named reader,
  general before specific, plain words, no LLM tells. Load before drafting or
  rewriting more than a few paragraphs. Do NOT load for doc placement
  (docs-management), code comments (backend-code) or skeletons (doc-templates).
trigger: /writing-style
---

# /writing-style

A rule card. The full guide, with a before-and-after example for each reader rule, is `./references/style-guide.md`; the catalogue of LLM tells and word lists is `./references/llm-tells.md`. Read the guide before a long draft.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Which folder or frontmatter a doc gets | `docs-management` |
| The skeleton of an ADR, design doc, PRD or research doc | `doc-templates` |
| Critiquing and editing a finished draft | `editorial-review` |
| Code comments and docstrings | `backend-code` |

## Rules

1. **Write for one reader.** Before drafting, name who reads the doc, why they open it and what they can already reach (the code, the config, other docs). Keep a sentence only when that reader has a use for it. Assume a smart reader who can search and follow links but may lack the domain context.
2. **Depth follows the reader.** A reader outside the team needs to use the system, so the internals stay out, except a small detail that helps them understand it. A reader inside the team can open the code, so give the why (the business rule, the product goal) instead of quoted values and code.
3. **General first, then specific.** Open the doc and each section with the point, then give the detail, so a reader who stops or skips ahead keeps the main points. Follow a general statement with a short example and say how it fits. A tutorial is the exception: it starts from the concrete case. Exceptions follow the main line in their own paragraph or section, only the ones this reader needs; a condition that decides a step goes before the step.
4. **Explain, do not rule.** Say what a thing is for and why it holds. Join ideas with their reasoning ("X, so Y, while Z") instead of a run of short verdicts.
5. **One idea per sentence, one topic per paragraph.** Cut a sentence down to what transmits its point, and stop before the reader has to pause at each word to decode it. There is no word cap. Break a sentence when it carries two claims, and a paragraph when it moves to a second topic.
6. **Active voice, no nominalizations.** Name who acts: "storage rejects the write", "configure", not "performs configuration of".
7. **No filler.** Cut "in order to", "it should be noted", "basically", "essentially", signpost lead-ins, and counts that carry no content ("two caveats matter"). A paragraph makes its point once and does not end on a conclusion.
8. **One term per concept.** Define a term before an example uses it. Avoid words that overclaim ("invariant" for something that can change).
9. **Show it.** A short example, even a partial one, anchors a point, and a diagram carries a complex sequence or non-trivial logic. Draw examples from a generic domain the reader knows (online shop, logistics, hospital), and avoid terms and cases the reader is not familiar with.
10. **Backtick every angle-bracket placeholder** in prose: `` `<date>` ``, never bare. CommonMark reads a bare one as raw HTML.
11. **Sentence-case headings.** Bold only for a defined term or a rule label. No emoji.
12. **Cite the record, not the retelling.** Link to the DOI, publisher page or author's own post. Quote only words checked against the original; otherwise mark a paraphrase. State a claim at its source's strength and credit whoever made it.
13. **Plain verbs.** Write "is" and "has", not "serves as", "stands as", "boasts", "features".
14. **Do not copy what the system holds.** Code, config values and lists of system entities go stale at the next change. Generate them, or keep the few examples that make the point and say where the full set is. Write a value the way a person reads it, with the configured value in brackets: 5 hours (300 minutes).
15. **Name teams and link where to reach them.** Refer to a team, never a person or a specific role, and link its communication channel with the channel name as the label. Links to lines of code go stale; for code links see `docs-management`.

## LLM tells

Write none of these; the catalogue gives the pattern and the rewrite for each.

- significance puffery ("pivotal", "testament", "evolving landscape")
- trailing "-ing" analysis clauses ("highlighting...", "ensuring...")
- vague attribution ("experts say", "industry reports") and vague links ("associated with", "in connection with")
- stress on a source's existence ("featured in", "his profile identifies him as") instead of what it says
- formulaic "challenges and outlook" sections and upbeat codas
- vocabulary clusters (delve, tapestry, leverage, robust, seamless, comprehensive, crucial, pivotal, meticulous, intricate, underscore, showcase, foster, enhance, multifaceted, utilize)
- "not just X but Y", "not X but Y", "Y rather than X"; forced triplets; synonym-swapping for one referent
- disclaimers about missing sources ("details are limited", "does not by itself establish") that fill the gap with guesses
- closing summaries and "in conclusion"
- hedging that fills a gap with speculation
- em-dash overuse; every sentence the same length
- title-case headings, scattered bold, bold-label bullet lists
- chatbot residue: offers, apologies, leftover placeholders, markdown in plain text
- dead links, sources that do not back the claim, `utm_` tracking parameters

## Final pass

1. Run `sh ./scripts/lint-prose.sh <file>` (relative to this skill folder); fix every `file:line: pattern` it prints. A `warn:` line marks a long sentence or paragraph: read it again and split it if the reader would stumble.
2. Verify the content, because removing surface tells does not fix unsupported claims: open each link, check each quote against its source, re-run each command.

## Hard rules

- Never scrub tells from a claim you cannot support; cut or source the claim.

## Provenance and maintenance

Updated: 2026-11-27. Source for the LLM-tells rules: Wikipedia, "Signs of AI writing" (https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing).

Re-verification commands:
```bash
sh plugins/techdocs/skills/writing-style/scripts/lint-prose.sh plugins/techdocs/skills/writing-style/references/style-guide.md
wc -l plugins/techdocs/skills/writing-style/SKILL.md
```
