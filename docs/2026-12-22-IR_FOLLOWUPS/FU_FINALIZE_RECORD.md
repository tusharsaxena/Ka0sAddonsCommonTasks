# Finalize record: IR follow-ups (2026-12-23)

The plan stays frozen; this file records what happened after M2+M3.

## Owner rulings, 2026-12-23

- **Smoke:** the owner said "assume all smoke tests pass". Every owed row is ruled passed by the owner: the 70 rows of `06_SMOKE_TESTS.md`, SB-3 in `FU_ADDENDUM_SEARCHBOX.md`, Item Search NS-TIP-26..28, and the 199 rows of the IS redesign run (`../2026-12-21-IS_REDESIGN_LK140/06_SMOKE_TESTS.md`). The rows' Result cells were not filled in one by one; this ruling is the record.
- **Finalize:** sync docs, merge to master, delete every branch, close the addressed issues, push the LibKa0s tags v1.139.0 and v1.139.1.

## Added after M2+M3 (owner requests in the client, all merged)

| Item | Repo | Commit | What |
|---|---|---|---|
| FU-LK-SBLOOP + FU-LK-REL2 | LibKa0s | e6dda225, a8a57746 | v1.139.1: the search box no longer re-fires its own OnTextChanged on Forever (type-ahead and the caret work again) |
| FU-RV2-* | 21 addons | one per repo | re-vendor v1.139.1 |
| FU-IS-TYPEDBG, FU-IS-WHBOX | ItemSearch | 684fd5d, 5a4f416 | `[SEARCH]` debug lines; the Wowhead Link window as a small fixed window |
| FU-IS-GAP2 | ItemSearch | 7f9ffe3 | the tooltip icon's spacer measured and asked wider (drawn 19.3 of 23) |
| FU-IS-NODOT | ItemSearch | 7b06088 | no dot before Quests and Worth per kill rows; Still need's switch named for its heading |
| FU-IS-HEADGAP | ItemSearch | f0bc10e | a 1-pt spacer line under every section heading (about 3 px), item and creature tooltips; six hover byte ceilings raised by one line's cost each |

## Finalize

- SD-FU doc sync: 15 commits, 7 repos with no drift (AuraMaster, BankLedger, ConsumableMaster, LibKa0sSkinTester, MultiMeters, WhatGroup, and CommonTasks itself).
- The merge results were gated again before any push. The finalize script's own vendor-drift check first stopped all 21 pushes, because it counted the files each addon prunes (icons, sounds, the Forever data files) as drift. Re-checked as content differences plus files only in the addon's copy: 0 in all 21, for `libs/LibKa0s` and `tests/_kit`.
- Heads: see the `M4 finalize` row of `plan-data/checkpoints.tsv`.
- Issues closed: LibKa0s #140-#143 and #153-#163.
- Filed for the next run: ItemSearch #15 (repeatable turn-in quests blacklist) and #16 (review the Still need logic).
