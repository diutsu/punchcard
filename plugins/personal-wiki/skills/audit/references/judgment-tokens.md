# Judgment tokens

Each `wiki audit` finding without a repair carries a `judgment` token. This table is the decision per token. Allowed `type`, `state` and `role` values come from the vault config (`wiki-model` section 4), never from this file.

| Token | Fires for | Decide | Evidence to read |
|---|---|---|---|
| `infer-frontmatter` | `fm-missing`, `fm-key-missing` for `type`, `state`, `tags` | Write the block, or the missing keys. `type` from the content kind, `state` honestly (`wip` unless the doc is kept fresh), `role` as `temp` with `expires` unless the user says it is settled. Dates: never today | The `#` title, the first section, neighbour docs in the folder, git history of the file |
| `fix-date` | `fm-date-format` (not a date plus time), `date-order` | Decide which date is wrong. `created` is the first draft: take the earliest of git first-add and file birth time. `updated` is the content date | `git log --follow --format=%cs -- FILE`, file times |
| `choose-vocab-or-extend` | `vocab-type`, `vocab-state` | Either the doc moves to the closest allowed value, or the value is legitimate and the vault config `vocab` gains it. Propose the extension to the user; never write config unasked | The allowed values, how many docs use the value, the doc content |
| `infer-role` | `role-missing`, `vocab-role` | `sot` only for a settled, approved position, one per topic per folder. `derived` only with a source. Anything else is `temp` | A `sot` already in the folder (ask `vault-librarian`), the doc's state and age |
| `set-expiry` | `role-expires-missing` | Pick an end date that matches how long the scratch is useful. A doc with no plausible end is not `temp`: raise it as a deletion or re-role question | The doc content, its age |
| `find-source` | `role-derived-from-missing` | Name the `sot` doc it derives from, or change the role | Doc content, links, folder |
| `shorten-checkbox` | `md-checkbox-long`, `md-checkbox-continuation` | Shorten the line to the limit and move detail into a nested bullet, or add a blank line after it | The line, `wiki-model` section 5 |
| `choose-reference-target` | `ref-dead` with no single candidate | Pick the doc the entry meant, or drop the entry. Never guess between candidates | `wiki obs`, `wiki find`, git rename history, `vault-librarian` |

Every edit that changes the body or a key also sets `updated` to the edit day, per `wiki-model`. Skip docs with `state: archived`: report them, do not edit them.
