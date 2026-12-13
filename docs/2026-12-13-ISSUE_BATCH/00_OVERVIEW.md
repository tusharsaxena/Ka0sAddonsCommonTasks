# 2026-12-13 Issue batch: owner-picked GitHub issues across the collection

The owner asked on 2026-12-13 for a large batch of open GitHub issues to be worked across 17 repos, plus a
set of closures. This bundle is the resumable, checkpointed plan. Once executed it is frozen: later
developments go in `99_REPORT.md`, `RESUME.md` or `checkpoints.tsv`.

- Run branch in every touched repo: `feat/2026-12-13-issue-batch`
- Manifest: `plan-data/items.tsv` (92 items). Progress: `bash plan-data/resume-state.sh`
- Per-item spec: `01_ITEMS.md`, generated from the read-only scout (`inputs/scout.json`) with the owner's
  rulings laid over it. An **Owner ruling** line wins over everything else in an item.
- UX mockups the owner chose from: https://claude.ai/artifact/4t2pNCChPT3UHWNyB9gt4u (DW#9 card styles,
  LH#56 Holdings layouts)

## Closed before planning (no code, 2026-12-13)

| Closure | Issues |
|---|---|
| Owner: will-not-do | LH#9, LH#11, CT#4, RM#12, KC#3, KC#4 (no longer relevant), QC#2, AT#5, WG#24 |
| Owner: done | AM#25, LibKa0s#103 |
| Owner rulings in the question rounds: will-not-do | DW#8, RM#13, PM#26 |
| Owner: done (no change wanted) | CT#9 |
| Already built, with evidence, so closed as done | DW#22, LH#34, LH#17, CL#13, CT#13, CT#6, RM#15, QC#4, PFE#15, KC#34, KC#1 |

## Deferred by the owner (left open, untouched)

LibKa0s#134 (global appearance), LibKa0s#121 (slot editor), LibKa0s#98 (fade), LH#49 (merge Bank Ledger),
CT#14 (BM pet), PFE#2 (more frame systems), PM#11 (player artwork).

Left open by design: DW#15 (ITEM-6/7 still need a Curio drop; its SKIN rows join this run's smoke sheet),
LH#16 (needs the owner to capture an item refund; there is a smoke row for it).

## Owner rulings (2026-12-13)

- **DW#9:** a "Card style" setting with four styles: Detailed (today's card, the default), Two lines, Three lines and
  Four lines without numbers, as drawn on the canvas, with a live card preview on the settings page.
  No editor in this run; file a GitHub issue for a card-layout editor.
- **LH#56:** option B, one column per location.
- **LibKa0s#138:** the sample "you" keeps the player's real class and spec. Only the name and realm are
  replaced.
- **AT#15:** three modes: Max health (the default), a Custom value, and Percentage of max health, which
  falls back to max health when the value is secret.
- **CL#20:** every stat row and weapon skill at once. A number comes from an API where one exists; otherwise
  it is a published formula labelled "estimate", with its source cited and a probe filed.
- **QC#23/#24:** seed both into the library as new top-level groups (Pings, Raid marks) that are always
  available. They are not injected into existing pads or dials.
- **QC#8:** any macro text, as a fifth "Macro" action. Imported callouts have their macro text stripped.
- **OR#4:** drop click-to-open.
- **PFE#5:** build it, with every style row overridable per unit, stored sparsely.
- The owner accepted the recommendations elsewhere. The lead decides the rest from each item's
  *Decisions* line.

## Milestones

| M | What | Repos | Checkpoint |
|---|---|---|---|
| M0 | This plan | CommonTasks | committed |
| M1 | LibKa0s v1.132.0: #138, #137, #136, #135 library row, FramePicker peel (for AT#6 and PM#13), OptionsTabs disabled tab (for PC#21), SkinEUI checkbox borderInset (for PGFE#28); the standard's perf playbook edit | LibKa0s, WowAddonStandards | LibKa0s gate green, local tag `v1.132.0`, branches pushed |
| M2 | Re-vendor v1.132.0 into all 21 roster addons (they ship together), adopt #138 where test or sim shows the player, and fix each repo's open LibKa0s#135 rows | 21 addons | every gate green, payload matches the tag, branches pushed |
| M3 | Issue work, one agent per repo, on the re-vendored branch | 16 addons | per-repo gate green, independent review recorded as `refs/notes/ka0s-review`, branches pushed |
| M4 | Smoke sheet `06_SMOKE_TESTS.md`; follow-up issues filed (DW card editor, #137 standard rule and rollout, deferred phases) | CommonTasks | the owner runs the smoke |
| M5 | Finalize on the owner's go-ahead: merge `--no-ff`, push, push the tags, close the issues, delete branches, stashes and worktrees | all | `99_REPORT.md` |

## Rules for executors

- Each repo's `CLAUDE.md` governs work in it: its green gate (`lua tests/run.lua` and
  `~/.claude/dev-copilot/bin/ka0s-bounded luacheck .`), the 1500-line cap and the standards compliance.
- Commit subjects start `<ID>: ` (for example `DW-9: ...`). One commit may carry several ids.
- Build for Retail and Forever in one codebase unless the roster row says the addon is single-client.
- Never mark a smoke check passed. Add the item's smoke rows to the repo's `docs/smoke-tests.md` and to
  this bundle's `06_SMOKE_TESTS.md`.
- No temporary test edits in the live tree (the game loads these folders through symlinks).
- New files land LF. Where an addon's eol test needs CRLF, `git rm --cached` + `git checkout` the file
  after committing.
- Never push `master`, never tag-push and never bump a version. The lead pushes feature branches at
  checkpoints.
