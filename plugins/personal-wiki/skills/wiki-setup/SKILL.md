---
name: wiki-setup
tier: workflow
description: >
  Prepare a folder as a personal wiki, or check and repair an existing one,
  idempotently: `wiki` on PATH, vault location and config, a short vault
  `CLAUDE.md`, project plugin settings and the `wiki` hook. Load when the user
  starts a new vault, moves to a new machine, or asks whether the vault is set
  up correctly. Do NOT load to file, search or fix docs, to change what the
  vault model means, or to install the `wiki` CLI itself.
trigger: /wiki-setup
---

# /wiki-setup

Each step checks first and writes only when the check fails. A second run on a healthy vault changes nothing. The vault model lives in `wiki-model`; this skill does not restate it.

## When NOT to use this skill

| Situation | Use instead |
|---|---|
| File a blob, link or report | `capture` |
| Find what the vault says | `recall` |
| Frontmatter, link or hygiene problems | `audit` |
| What a frontmatter key or role means | `wiki-model` |
| Add a todo line | `todo` |

## Steps

Run the steps in order. Stop at the first failed precondition.

1. **Preconditions.** Run `wiki --help`; if it fails, stop and tell the user to install `wiki`. Confirm the vault folder exists and holds an `.obsidian/` folder. A git repo is recommended, because `wiki fix` dates docs from git history; say so when `git rev-parse` fails, and do not run `git init` unasked. In a git repo, the vault `.gitignore` ignores `.*.lock`, the lock files `wiki` holds while it writes; propose the line when it is missing.
2. **Vault location.** Run `wiki doctor --json` from the vault. `vault_root` must be the folder. If it is not, the user sets it in one of: `WIKI_VAULT`, the `vault` key in `~/.config/wiki/config.json`, or `--vault`. Prefer the user config for a permanent choice.
3. **Config.** Write a key only when it differs from the default; `config.default.json` in the `wiki` repo lists every default. User-wide values go in `~/.config/wiki/config.json`, per-vault values in `<vault>/.wiki.json`: `vocab` overrides, `tasks.folder`, destination changes, and `audit` settings such as excluded folders. Lists replace, dictionaries merge. Show the user the full diff, or the whole new file, and write only after approval.
4. **Vault `CLAUDE.md`.** If missing, draft it from `references/vault-claude-md.md` and ask the user for the folder layout table. If present, check that it holds the layout, points to the plugin skills, and does not restate `wiki-model`; report gaps, and edit only with approval.
5. **Plugin settings.** In `<vault>/.claude/settings.json`, `enabledPlugins` has `personal-wiki`, `punchcard` and `techdocs` on. Turn off plugins that add nothing in a wiki, such as code writing, code review and CI, to save context and avoid conflicting instructions. Find the installed names with `claude plugin list`, mark each plugin keep or off with a reason, and let the user confirm the list. Never edit `~/.claude/settings.json`.
6. **Hook.** Run `wiki hooks status`. If it lists no entry, run `wiki hooks install` from the vault, then `wiki hooks status` again to confirm. Project scope only. The command backs up `settings.json` to `settings.json.bak`. Rerun it after upgrading `wiki`, so new hook entries get installed.
7. **Verify.** `wiki doctor` reports no problems (exit 0), and `wiki audit --summary --fail-on never` runs.
8. **Report** three lists: created, changed, already fine. Add anything skipped and why.

## Hard rules

- Never write a config file, `CLAUDE.md` or `settings.json` before the user has seen the diff.
- Never write a config key whose value equals the default.
- Never install hooks or change `enabledPlugins` in user settings; the vault's `.claude/` only.
- Never hardcode the owner's plugin list or folder names; derive both from the machine and the user.
- Never run `git init`, move vault folders or edit docs; that is not setup.
- Never restate `wiki-model` in the vault `CLAUDE.md`; point to it.

## Provenance and maintenance

Updated: 2026-11-20. Source: `docs/reference/cli.md` and `config.default.json` in the `wiki` repo.

Re-verification commands:
```bash
wiki --help
wiki hooks --help
wiki doctor --help
wiki audit --help
claude plugin list
```
