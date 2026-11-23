---
name: wiki-model
tier: reference
description: >
  The one home of the personal-wiki vault model, schema version 1: how to find
  the vault, the base frontmatter every doc carries and what each key, role and
  state means, the layering rule for other doc conventions, the hashtag layer,
  file naming, markdown constraints and wikilink form. Load before writing,
  checking or placing any doc in the vault, and when another personal-wiki
  skill points here. Do NOT load for prose style, for docs in a code repo, or
  to run checks.
trigger: /wiki-model
---

# /wiki-model

Schema version: 1. Other personal-wiki skills point here and never restate it.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Prose style of a doc | `writing-style` in `techdocs` |
| Placing docs in a code repo, repo doc frontmatter | `docs-management` |
| Running checks over the vault | `audit` |
| Folder layout of the vault | the vault's own `CLAUDE.md` |

## 1. Find the vault

1. Run `wiki doctor --json`. It prints `vault_root` and `content_root`.
2. `WIKI_VAULT` overrides discovery.
3. Read and write only inside `vault_root`. Write docs under `content_root`.

## 2. Base frontmatter

Every doc under the content root opens with YAML frontmatter. `wiki capture` writes keys in this order: `type`, `created`, `updated`, `state`, `tags`, `role`, then `expires` when it applies. Keep that order.

| Key | Meaning |
|---|---|
| `type` | What kind of doc it is (plan, decision, analysis, index, ...) |
| `created` | ISO date of the first draft. Keep it across rewrites, moves and renames. Backfill from file birth time, never today |
| `updated` | ISO date of the last edit. Every edit sets it to that day |
| `state` | `wip` content may shift; `active` current and kept fresh; `stale` frozen but still referenced, add a note at the top that points to the current source; `archived` superseded, kept for history |
| `tags` | One flat list: topic words, provenance or audience tags, and hashtag-layer tags (section 4) |
| `role` | `sot` settled and approved source of truth, kept fresh because others read it. `derived` generated from a `sot` doc, never edited to hold new facts. `temp` scratch with an end date |

A draft or exploration is `temp`, however long or good it is. Use `sot` only for a settled position, one per topic per folder.

Conditional keys:

| Key | When |
|---|---|
| `expires` | Required with `role: temp`. ISO date. Past it, the doc is due for deletion by hand |
| `derived_from` | Required with `role: derived`. Relative path to the `sot` doc |
| `references` | Optional list of related vault docs, as paths relative to this doc. Never a code path |
| `relevant-files` | Optional list of code files, as `<repo>/<path-within-repo>` |
| Source URLs | Optional keys such as `github-pr`, `jira`. Full URL, always a top-level key, never nested: Obsidian renders nested YAML as unusable JSON |

`author` is optional and is not repeated in the body. The body starts at the `#` title: no date, author or status bullets.

## 3. Layering with other conventions

The wiki requires only its base keys. A doc written in the wiki under another convention (for example the `techdocs` doc frontmatter) adds that convention's keys on top. Wiki validation checks the base keys and ignores keys it does not own.

Where a key name collides (`type`, `state`, `created`, `updated`), the wiki's allowed values apply inside the wiki.

## 4. Allowed values and the hashtag layer

This skill does not list allowed `type`, `state`, `role` or `tags` values. The `wiki` CLI owns them in its config `vocab`. No verb prints `vocab`. To read it live:

1. Run `wiki doctor --json` and read `sources`: the config layers in merge order.
2. Read each listed file, later layers win: defaults, user config, `.wiki.json` in `vault_root`.
3. Out-of-vocab values draw a warning from `wiki capture`. Extend the vocab in config instead of inventing a value.

Never make a tag that copies `type` or `state`.

Hashtag layer: a person, initiative or area gets a reusable tag in the same `tags` list.

- Lowercase kebab-case, no spaces.
- One home doc declares a tag with `owns-tags: [<tag>]`. Any doc may use it. Two docs declaring one tag is a conflict.
- No central tag registry file. Derive it by scanning `owns-tags`.
- Use inline `#tag` in prose for a paragraph-level mention. Frontmatter holds the doc-level claim.
- Never remove a tag from an archived doc.

## 5. Naming, markdown and links

- File name: doc kind plus topic, for example `service-boundary-rules.md`. A date in the name, as in a daily or meeting note, is part of the name and may differ from `created`.
- Every folder or initiative that has several docs has one index doc (`type: index`) listing them.
- Obsidian renders CommonMark. A list item continues at its content column: 2 for `- `, 3 for `1. `. Four extra spaces makes an indented code block.
- A checkbox line is one line, at most 120 characters with indent and marker. The next line is blank or another list item. Put detail in a nested bullet.
- Link a vault doc as a wikilink with the vault-relative path: `[[folder/Doc name.md]]`. Never a backticked path.
- Link an external thing as `[short label](clean URL)`. Strip tracking and view query strings.

## Hard rules

- Never write a doc outside `vault_root`.
- Never restate allowed vocab values in a skill. Point to the config.
- Never nest a source URL in frontmatter.
- Never set `role: sot` on a `wip` doc.
- Never leave `updated` unchanged after an edit.

## Provenance and maintenance

Updated: 2026-11-20. Sources: the vault `CLAUDE.md` (frontmatter, hashtag layer, naming, markdown flavour), the vault frontmatter hook, and the `wiki` CLI (`frontmatter.py`, `config.py`, `config.default.json`).

Re-verification commands:
```bash
wiki doctor --json
wiki capture --help
```
