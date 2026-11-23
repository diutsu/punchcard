---
name: todo
tier: workflow
description: >
  Capture a follow-up in the personal wiki from any session: a one-line todo
  in the weekly note, or a task note when the item needs its own
  page, linked back to what spawned it. Load on "add to my todo", "remind me
  to", "park this", "follow up on", "track this as a task". Do NOT load for
  the weekly week-start routine, for findings worth a report (see `capture`),
  for tasks of a code repo (see `tracker` in `project-management`), or for the
  vault's frontmatter rules (see `wiki-model`).
trigger: /todo
---

# /todo

One skill, two sizes. Small: a line in the weekly note. Large: a task note, plus a line in the weekly note that links to it. Vault location and frontmatter come from `wiki-model`.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Week-start routine: roll over, sort and normalise the weekly note | not written yet; planned as its own skill |
| A report, finding or pasted blob worth keeping | `capture` |
| Backlog of a code repo | `tracker` in `project-management` |
| Frontmatter keys, naming, link form | `wiki-model` |

## 1. Decide the size

Make a task note only when one of these holds. Otherwise write a line.

| Test | Line | Task note |
|---|---|---|
| The action fits one line of at most 120 characters with its link | yes | |
| It needs notes, steps or a checklist to do | | yes |
| It has a due date, a status to track, or an owner other than the user | | yes |
| It will outlive the week and others will read it | | yes |

Unsure: write the line. Promote it later.

## 2. Preconditions

1. Run `wiki doctor --json`. On failure, tell the user and stop. Read `vault_root` and the `todo` destination.
2. Find the open items with `wiki list todo --query "<key words>"` (read-only). A match means the item exists: report it and add nothing.

## 3. Small: a line

Write with `wiki todo --dedupe "<action text>"`. Add `--date YYYY-MM-DD` only to target another week. Pass no `--section`: the weekly groups change every week.

Line format (Obsidian Tasks syntax):

- `wiki` adds the `- [ ] ` marker. The text starts with a word, never `-` or the marker.
- One line, no newline. A newline makes several checkboxes.
- Verb first. Name repo, branch or PR, and ticket, so the line reads cold next week.
- Link the origin: a vault doc as `[[folder/Doc name.md]]`, anything else as `[short label](clean URL)` with tracking and view query strings stripped.
- Never write a done, cancelled or comment marker.
- If the line passes 120 characters, shorten the action text first and move detail to a nested bullet. `wiki` cannot write a nested bullet: edit the file once, directly under the line you wrote, with one tab-indented `- ` line, and touch no other line.

## 4. Large: a task note

1. Read the task folder from `tasks_folder` in `wiki doctor --json` (the `tasks.folder` setting). If it is null, stop and ask the user to set it.
2. Read one or two existing notes in that folder and copy their key set and order. If the folder holds no notes yet, use the base keys plus `status` and `priority` only, and tell the user.
3. Write `<topic-slug>.md` in that folder, kebab-case, no date in the name, by hand: `wiki capture --meta` takes the `sources.md` path for `--url`, so capture cannot set extra keys. A note holds:
   - the copied task keys: `title`, `status`, `priority`, `projects` as a wikilink to the spawning initiative or doc, optional `due`; take the `status` and `priority` values from the existing notes
   - the base keys per `wiki-model`, so wiki validation passes
   - a body with the context to act on cold, and a link back to the origin (a vault wikilink or a clean URL)
4. Add the weekly line per section 3: action text plus `[[<task-folder>/<note>.md]]`.
5. Add the note to the origin doc's `references` only if the origin is a vault doc and the user asks.

## 5. Report

Say which size you chose and why, the path or line written, and anything not done with the reason.

## Hard rules

- Never run `wiki add` or `wiki todo` without `--dedupe`.
- Never hardcode the task folder or weekly note path. Read them from `wiki doctor --json`.
- Never restate base frontmatter keys or allowed values. Point to `wiki-model`. Task keys come from existing task notes.
- Never write more than the one direct edit named in section 3 into the weekly note.
- Never make a task note for a one-line action.
- Never create a task note without a link back to its origin and a line in the weekly note.

## Provenance and maintenance

Updated: 2026-11-20. Sources: the `wiki` CLI help and `docs/reference/cli.md`, the vault `CLAUDE.md` (checkbox and link rules), and the existing task notes in `tasks_folder`.

Re-verification commands:
```bash
wiki add --help
wiki list --help
wiki capture --help
wiki doctor --json | grep -n tasks_folder
```
