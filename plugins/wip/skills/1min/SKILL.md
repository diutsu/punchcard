---
name: 1min
tier: workflow
description: >
  Fast pick-and-do from the weekly todo of the personal wiki: read the open
  items, offer three that fit in 1-5 minutes, take "1", "2 done" or "1 done 3
  done" as replies, add context only on request, and tidy up after a done.
  Load on "1min", "I have a few minutes", "quick wins", "something small to
  do". Do NOT load to add a todo (see `todo`), to plan the week, or to work a
  task that needs more than five minutes.
trigger: /1min
---

# /1min

The reader has minutes, not attention. Answer fast: no research, no planning, no preamble. Vault location and checkbox rules come from `wiki-model` and the vault's own `CLAUDE.md`.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Add or promote a todo | `todo` |
| Week-start routine: roll over, sort, normalise | not written yet |
| A finding or report worth keeping | `capture` |
| Frontmatter keys, naming, link form | `wiki-model` |

## 1. Offer three

1. Run `wiki list todo --json`. It is read-only. On failure, say so in one line and stop.
2. Pick three open items that look doable in 1-5 minutes. Judge from the line text only; open no linked page yet.

   | Prefer | Skip |
   |---|---|
   | One clear verb, one link to act on | Items with a nested checklist |
   | Reply, approve, read, confirm, file, merge | Items that say "design", "investigate", "write" |
   | Overdue or due today | Items waiting on someone else |

3. Print exactly this shape, then stop:

   ```
   1. <what to do> (~2 min) <link to act on>
   2. ...
   3. ...
   Reply: 1 | 2 | 3 for context, or "1 done", "1 done 3 done".
   ```

   Keep each line to one clause. The link is the one on the todo line, unchanged. If fewer than three items fit, show fewer and say so. If none fit, say so and show the shortest open item.

## 2. Context, only on request

On a bare number, read the linked page or note and give at most four lines: why it matters, the first action, what "done" looks like. If the item line already says it all, answer "No more context: <first action>". Never go further than the item.

## 3. Mark done

On "N done" (one or several):

1. Map each number to its todo line from the last offer.
2. Run `wiki todo --done "<distinctive words of the item>" --json`. The CLI marks the one matching open line `- [x]` with today's `✅` date and touches nothing else.

   | Result | Action |
   |---|---|
   | `done` | Continue |
   | `already-done` | Say so; write nothing |
   | `ambiguous` (exit 2) | Retry once with more words from the item text |
   | `line-too-long` | Shorten the item text with the reader's yes, then retry |
   | `no-match` (exit 4) | Report it; never edit the note by hand |
3. Run `wiki list todo --json` and confirm the item is gone. Say "step done: <short item text>".

## 4. Tidy

Do only what the finished item implies, each in one line of report:

| Case | Action |
|---|---|
| The line linked a task note and no other open line links it | Set the note's `status` to a done value copied from existing task notes, per `wiki-model` |
| The same action appears on another open line | Mark that line done too |
| The work produced a follow-up | Offer it as one line for `todo`; add nothing unasked |

Then show replacements for the freed slots with section 1 and end.

## Hard rules

- Never spend more than two tool calls before the first offer.
- Never open a linked page before the reader asks for context or picks the item.
- Never edit a weekly note line other than the one the reader marked done.
- Never mark an item done on a number the reader did not give.
- Never hardcode a vault or weekly note path; read it from `wiki doctor --json`.
- Never add todo lines without the reader's yes.

## Provenance and maintenance

Updated: 2026-11-23. Requested by the user; no session evidence yet. The done-marker form is not confirmed against a real vault: first use settles it.

Re-verification commands:
```bash
wiki list --help
wiki doctor --json | grep -n weekly
```
