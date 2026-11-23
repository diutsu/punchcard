# personal-wiki

Build, operate, maintain and review a personal wiki: an Obsidian vault of docs, tasks and notes. The skills work from any session and act only inside the vault.

## Install

```
/plugin install personal-wiki --marketplace diutsu/punchcard
```

## Requirements

- The `wiki` CLI on `PATH`. Skills find the vault with `wiki doctor --json` (`vault_root`, `content_root`); set `WIKI_VAULT` to point at another folder.
- Obsidian with the community plugins the vault uses (for example Tasks for checkbox syntax).

## Scope

In: setting up a vault, filing into it, searching it, keeping its frontmatter, links and indexes valid, the owner-and-model review loop on drafts, and the todo and task notes.

Out: how prose is written and reviewed (`techdocs`), diagrams, and slide decks built from docs.

## Skills

| Skill | Tier | Use it to | Status |
|---|---|---|---|
| `wiki-model` | reference | Look up the vault model: frontmatter keys and what they mean, roles, expiry, derived docs, tags, naming and links | ready |
| `wiki-setup` | workflow | Prepare a folder as a personal wiki: `wiki` config, vault `CLAUDE.md`, hooks, enabled plugins | ready |
| `capture` | workflow | File a blob, a link or a finished report into the right place with valid frontmatter | ready |
| `recall` | workflow | Answer "what do we know about X" from the vault, sources of truth first, stale docs flagged | ready |
| `audit` | workflow | Run `wiki audit` and `wiki fix` for frontmatter, hygiene and link problems; judge what the CLI leaves open | ready |
| `todo` | workflow | Add a todo line to the weekly note, or a task note when the item needs one | ready |
| `excalidraw-import` | workflow | File an Excalidraw share link into the vault as a scene file and a text digest | draft in `wip` |

| Agent | Use it to |
|---|---|
| `vault-librarian` | Read-only lookup: where something lives, which doc is the source of truth, what points at a file, where a new doc belongs |

## Division of work with the `wiki` CLI

The CLI does every mechanical check, repair and script: frontmatter validation, link checks, fixes with one right answer. It also owns the allowed frontmatter values (`vocab` in its config). Skills decide what needs judgment and explain what the model means.

## Frontmatter

Version 1 is the vault's current schema, described in `wiki-model`. The wiki requires only its base keys. A doc written in the wiki under another convention, such as the `techdocs` doc frontmatter, adds its own keys on top, and wiki validation ignores keys it does not own.

## Open items

- Doc-comment loop: one mechanic for owner-and-model review of drafts, and its name.
- Validate dated file names. `wiki-model` allows a date in a file name and lets it differ from `created`, and `wiki audit` does not check names. Goal: confirm this causes no confusion in practice. Done when, after a month of use, `recall` and `wiki obs` results show no topic doc whose dated name misled a search or a link, or the rule is changed.
