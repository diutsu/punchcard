---
name: audit
tier: workflow
description: >
  Keep the personal wiki valid: run `wiki audit`, let `wiki fix` repair what has
  one right answer, and decide the rest by reading the docs (missing or wrong
  `type`, `role`, `state`, expiry, dead references, vocab violations, long
  checkbox lines). Reports counts before and after. Load on "audit the vault",
  "check these docs", "fix frontmatter", "clean up the wiki", before sharing a
  batch of docs, or after a long editing session. Do NOT load to file new
  content (see `capture`), to look something up (see `recall`), to move docs
  to another folder, or to judge prose quality (see `techdocs`).
trigger: /audit
---

# /audit

The CLI runs every mechanical check and repair. This skill runs it, then decides what needs reading and judgment. Meaning of keys, roles and states is in `wiki-model`; this skill points there and never restates it.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| Filing a new blob or report | `capture` |
| Finding what the vault knows about a topic | `recall` |
| Prose style or editorial review of a doc | `writing-style`, `editorial-review` in `techdocs` |
| Setting up the vault, config or hooks | `wiki-setup` |
| Moving a doc to a better folder | `wiki mv`, after asking the user |
| What a frontmatter key or role means | `wiki-model` |

## 1. Audit

1. Run `wiki doctor --json`. On failure, tell the user and stop.
2. Run `wiki audit --json --fail-on never [PATH...]`. Use the files or folder the user names, else the whole vault. Add `--code` or `--skip` patterns to narrow a run.
3. Read `summary` (`by_code`, `by_severity`, `fixable`) and `skipped_checks`. Do not paste raw findings. Show one table: code, severity, count, fixable or judgment token.
4. Save these counts as the "before" figures.

## 2. Mechanical repairs

1. Run `wiki fix [PATH...]`. It writes nothing.
2. Show the plan: files, edits per code, and the `skipped` list with reasons (`dirty`, `archived`, `unsupported-frontmatter`, `conflict`, `changed`).
3. Ask the user to confirm. Run `wiki fix --apply [PATH...]` only after a yes.
4. A `dirty` skip means uncommitted changes. Tell the user. Offer `--allow-dirty` or commit-first, and never pass `--allow-dirty` unasked.
5. Re-run `wiki audit` on the same scope. A second `wiki fix` plans nothing.

Never hand-edit what `wiki fix` can repair.

## 3. Judgment items

Take every finding with a `judgment` token. Decide per token as `references/judgment-tokens.md` says.

1. Group findings by token, then by folder. Cap a batch near 15 docs.
2. Read enough of each doc to classify: title and first section first, the whole doc only when the title misleads. For wide lookups (which doc is the `sot` for a folder, who points at a dead target) dispatch the `vault-librarian` agent.
3. Present each batch as one table: doc, finding, proposed edit, confidence. Put guesses in a separate "uncertain" list with the two candidates.
4. Wait for the user. Apply exactly what was confirmed with the edit tool, set `updated` on every edited doc, and leave pulled-out docs untouched.
5. Re-run `wiki audit FILE...` on the edited files. A count that rose is a regression: name the file.

Rules for the open decisions:

- Expired temp docs and empty docs are deletion candidates. List them with the evidence. Never delete.
- A vocab violation is fixed in the doc, or the user decides to extend the vault config `vocab`. Never invent a value.
- A dead reference with several candidates is the user's call, never a guess.
- A `state: archived` doc stays as it is.

## 4. Report

1. Counts before and after, per code.
2. Applied: `wiki fix` edits and confirmed judgment edits, as counts plus the files.
3. Left, with the reason: skipped by `wiki fix`, waiting on a user decision, unchanged by choice.
4. Deletion candidates and proposed vocab extensions, listed and not acted on.

## 5. Coverage gap

`wiki audit --help` lists the checks the installed CLI runs. For a problem it does not check, read the vault only when the user asks, with `wiki find`, `wiki obs` and `vault-librarian`, and report it as a manual finding, never as `wiki audit` output.

## Hard rules

- Never edit a vault file to clear a finding that `wiki fix` can repair.
- Never run `wiki fix --apply` without the user's confirmation in this session.
- Never pass `--allow-dirty` unasked.
- Never delete a file. Present deletion candidates and stop.
- Never edit a `state: archived` doc.
- Never backfill `created` or `updated` with today's date for an old doc.
- Never write the vault config; propose the `vocab` change to the user.
- Never guess between several targets for a dead reference.

## Provenance and maintenance

Updated: 2026-11-20. Sources: the `wiki` CLI help and reference for `audit` and `fix`, its audit design (check catalogue, phases), and the owner's earlier doc-audit, link-doctor and conform procedures, generalised.

Re-verification commands:
```bash
wiki audit --help
wiki fix --help
wiki audit --json --fail-on never --summary
wiki fix
wiki doctor --json
```
