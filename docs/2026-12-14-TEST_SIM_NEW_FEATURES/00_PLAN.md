# 2026-12-14: test and sim data for the 2026-12-13 batch features

**Owner request (2026-12-14):** "add test mode/sim mode data for all the new features you added - e.g. in
AbsorbTracker, should add sim mode data for the new heal absorbs".

## Scope

19 addons, branch `feat/2026-12-14-test-sim` in each, cut from `master` after the batch merge. In
OutfitterReborn it is cut from `fix/2026-12-14-or-trigger-migration` (OR-3b, the first-load trigger migration
crash fix, `7f327e3`, awaiting the owner's in-game confirmation).

Left out: AuraMaster and WhatGroup. Their only batch change was the debug console's minimize mark, which has
no sample data.

## Method

`/dev-copilot:wow-test-sim-mode-data` per addon, focused on the batch's features:

- **Phase 1 and 2a:** writes `docs/test-sim/2026-12-14/` 01 to 03 in the addon.
- **Approval:** the owner's request approves every P1 row, and every P2/P3 row on a batch feature. Rows on
  older features are deferred for the owner.
- **Phase 2b:** tests first, gate per fix, smoke rows with blank Results, `TS-<n>` commits.
- **Review:** an independent review agent fixes what it finds (`TS-REV`) and leaves a `ka0s-review` note.

Run: `wf_f0ed399d-c79`, script `plan-data/test-sim.js`. To resume, relaunch the script with that run id. A
stage that finds its commits already on the branch continues them rather than redoing them.

## After the run

1. The lead re-runs every gate and pushes the branches.
2. The smoke rows are collected into `06_SMOKE_TESTS.md` here.
3. Merge only on the owner's go-ahead.
