---
name: capture
tier: workflow
description: >
  File something into the personal wiki from any session, through the `wiki`
  CLI: a raw blob (pasted text, a bare URL, a half-formed thought, a screenshot
  description) or a finished report the session hands over (investigation,
  audit, changeset, postmortem). Decides the folder, type, role, tags and
  expiry, writes the doc or a one-line entry, and returns its wikilink. Load on
  "capture this", "save this", "note this for later", "file this", "write this
  up", "save a report". Do NOT load to draft or edit prose (see `techdocs`), to
  fetch a page behind a URL, to add a todo line or task note, or to check and
  repair existing docs.
trigger: /capture
---

# /capture

The value is the decision: where it goes, what it is, how long it lives. The write is one `wiki` call. Vocab, frontmatter keys and roles are in `wiki-model`; this skill points there and never restates them.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Drafting, rewriting or reviewing the prose of a report | `writing-style`, then `editorial-review` in `techdocs`; file the result here |
| Looking up what the vault knows about a topic | `recall` |
| A todo line or task note | `todo` |
| Frontmatter, link or hygiene problems in existing docs | `audit` |
| An Excalidraw share link | `excalidraw-import` |
| A Google Doc must be mirrored in and kept in sync | `wiki snapshot` (see `wiki snapshot --help`) |

## 1. Precondition

1. Run `wiki doctor --json`. On failure, tell the user and stop. Never write a vault file by hand: that skips frontmatter, naming and vocab checks.
2. Load `wiki-model` for the base frontmatter, roles and vocab.

## 2. Classify the input

| Input | Route |
|---|---|
| Finished write-up from this session with findings or conclusions | Standalone doc (section 4) |
| Raw blob worth keeping as its own doc | Standalone doc (section 4) |
| One line: a link to read, a reminder, a fragment | `wiki inbox --dedupe <text>`, or `wiki add --dedupe <dest> <text>` when the user names a destination. Stop after step 1 of section 5 |
| Bare URL and the user wants the content | Not this skill (see table above) |

Test for a standalone doc: would a reader, later, need more than one line and some context? If not, it is a line.

A report with no stated conclusions: ask the user for them. Do not infer conclusions or go research the topic.

## 3. Find the target

1. Read the vault `CLAUDE.md` under `vault_root` for the folder layout and which folders hold which doc kinds.
2. Search for an existing doc on the topic: `wiki obs "<topic>" --limit 10`, then `wiki find "<regex>" --limit 10` for body text.
3. A doc on the topic exists: append to it or update it with a normal edit, set its `updated`, and stop. A second doc on one topic is duplication.
4. The user named a folder: use it verbatim. Missing folder: say so, do not invent a structure.
5. One folder clearly fits: use it and state the assumption in the reply. Two fit: ask.
6. Nothing fits: land it in the vault's inbox folder (named in the vault `CLAUDE.md`). A neutral landing beats a plausible wrong folder, which goes stale unseen.

## 4. Write a standalone doc

```bash
wiki capture "<body>" --into <dir> --type <type> --role temp \
  --expires-days 30 --title "<title>" --tags <a,b> --json
```

Take `rel_path` from the JSON. For a long body, write it to a scratch file and pass `"$(cat <file>)"`.

| Flag | Decision |
|---|---|
| `--type` | The kind the doc is, from the vault vocab (read it as `wiki-model` section 4 says). Use the closest value. A vocab warning means fix the flag, never the body |
| `--role` | Default `temp` with `--expires-days`: a capture is scratch until someone decides otherwise. `sot` only when the user says it is the settled record. `derived` only with `--derived-from <path>` to its `sot` doc |
| `--tags` | Reuse tags already on neighbour docs in the target folder. Skip a tag rather than invent one |
| `--title` | Doc kind plus topic. Leave `--name` unset unless you have a real kind-plus-topic file name; never date-prefix |
| `--url` | A link mentioned in passing, not fetched. Ask which one matters when there are several; skip incidental ones |
| `--state` | Leave the default. A finished report is still `temp` |
| `--overwrite` | Only to re-file the same `--name` after the user asked for a change |

A filed report that must last: do not stretch the expiry. Say so and ask where a lasting doc lives, per the vault `CLAUDE.md`.

Source links (`github-pr`, `jira` and similar) have no `wiki capture` flag. Edit them into the written file as top-level frontmatter keys, per `wiki-model`.

## 5. Report back

1. For a line: say which destination received it.
2. For a doc: give the wikilink as `[[<rel_path>]]`, the folder choice with the one-clause reason, and role plus expiry.
3. List anything not done and why, such as a skipped `--url` or an unresolved folder question.

## Hard rules

- Never write into the vault without `wiki`; never outside `vault_root`.
- Never draft or restyle report prose here. File what the author or `techdocs` produced.
- Never default a capture to `sot`. Promotion is the user's call.
- Never create a second doc when one on the topic exists.
- Never invent a folder, a `type` or a tag outside the vault vocab.
- Never run `wiki capture` or `wiki add` just to test; both write to the vault.
- Never fetch a URL's content in this skill.

## Provenance and maintenance

Updated: 2026-11-20. Sources: the `wiki` CLI help, the `wiki-model` skill, and the capture and report-filing procedures of the owner's vault.

Re-verification commands:
```bash
wiki --help
wiki capture --help
wiki add --help
wiki obs --help
wiki find --help
wiki doctor --json
```
