---
name: recall
tier: workflow
description: >
  Answer "what do we know about X" from the personal wiki, from any session:
  search the vault, rank source-of-truth docs above derived and temp ones, flag
  stale, archived and expired docs before the user acts on them, and cite every
  claim as a wikilink. Load when the user asks what is known, decided or
  written down about a topic, wants a refresher, or asks "did we already write
  this". Do NOT load to file, edit or fix docs, to check vault hygiene, or to
  read code in a repo.
trigger: /recall
---

# /recall

Answers from what the vault says, not from memory. Read-only. The vault model (roles, state, `expires`) lives in `wiki-model`; this skill applies it and does not restate it.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| File a blob, link or report into the vault | `capture` |
| Frontmatter, link or hygiene problems | `audit` |
| What a role, state or key means | `wiki-model` |
| Question about code in a repo | `codebase-search` in `coding` |

## 1. Find the vault

Run `wiki doctor --json` and read `vault_root`. Search and read only inside it.

## 2. Search

Run these in order. Stop when the topic is covered.

| Command | Finds |
|---|---|
| `wiki obs "<topic>" --json` | Notes by title, folder, frontmatter, then body. Each hit has `path` and `matched` |
| `wiki find "<regex>"` | Body lines, case-insensitive regex. Use `\|` for alternatives |
| `wiki open "<topic>" --no-open` | Best-matching note, without opening Obsidian |

If a pass returns nothing, retry with the words an author would have typed: an acronym, a class name, a synonym. One query shape rarely matches how a topic is written.

Wide lookups (several areas, or more than about 5 candidate docs): dispatch the `vault-librarian` agent. It returns paths with frontmatter facts, so the bodies stay out of this context.

## 3. Read and rank

1. Read the frontmatter of each candidate. Open the body of the top few. A matched line is not the argument.
2. Rank by `role`: `sot`, then `derived`, then `temp`. Inside a tier, newest `updated` first. A stale `sot` still outranks a fresh `temp` doc.
3. A missing `role` is unknown. Say so. Never present it as `sot`.
4. Follow `references` and `derived_from` of the top hits. A doc one hop away often holds the missing context.
5. Two `sot` docs on one topic is a conflict. Report both.

## 4. Flag before the user acts

Attach the flag to the claim it weakens, not to a closing disclaimer.

| Signal | Say |
|---|---|
| `state: stale` | Frozen. Name the current source from the note at its top |
| `state: archived` | Superseded. Name what replaced it, if the doc says |
| `state: wip` | Content may still shift |
| `expires` in the past | Due for deletion. Do not rely on it |
| `updated` far behind newer matches | Possibly outdated. Give the date |

## 5. Answer

1. One short synthesis. Every claim traces to a doc you opened.
2. Cite each claim as a wikilink with the vault-relative path: `[[folder/Doc name.md]]`.
3. If the vault has nothing, or only tangential hits, say "nothing in the vault covers this" and name the queries tried. Do not fill the gap from general knowledge.
4. If you found a fix to make (missing `role`, dead reference), name it and point to `audit`. Do not fix it.

## Hard rules

- Never write, move or delete anything in the vault.
- Never state a claim you did not read in a doc.
- Never rank a doc as `sot` when its `role` is missing.
- Never cite a doc as a backticked path. Use a wikilink.
- Never hide a stale, archived or expired flag in a footer.
- Never restate `wiki-model`. Point to it.

## Provenance and maintenance

Updated: 2026-11-20. Sources: the `wiki` CLI verbs `obs`, `find`, `open` and `doctor`, and `wiki-model`.

Re-verification commands:
```bash
wiki obs --help
wiki find --help
wiki open --help
wiki doctor --json
```
