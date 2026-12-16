# 2026-12-16: pre-release test/sim data and doc sync

**Owner request (2026-12-16):** "update test/sim mode data (we'll be releasing changes soon) for all addons
that support it. After that do a detailed sync docs on all all addons". It came after the LootHistory
`--jobs` fix (LH-JOBS, same branch).

## Scope

All 21 roster addons (`../WowAddonStandards/standards/ADDONS.md`), branch `feat/2026-12-16-pre-release` in
each, cut from `master` after the round 9 merge. An addon whose test mode and simulator have nothing to add
gets a bundle that says so and no data commits.

## What "update" covers

The release carries everything on `master` since `2.0.0-release`: the 2026-12-13 issue batch (its test/sim
data landed in `docs/2026-12-14-TEST_SIM_NEW_FEATURES/`), the fade and folded marker run, and owner
feedback rounds 8, 8b and 9. Each addon's agent reads `git log 2.0.0-release..master` and the earlier
`docs/test-sim/` bundles, so it adds only what is still missing.

## Method, per addon (one pipeline)

1. **Research:** Phase 1 of `/dev-copilot:wow-test-sim-mode-data` (dev-copilot 2.31.2), writing
   `docs/test-sim/2026-12-16/` 01 to 03. Commit `TS2-0`.
2. **Approval:** the owner's request approves every P1 row, and every P2/P3 row on a feature changed since
   `2.0.0-release`. Rows on older features are deferred for the owner.
3. **Execute:** Phase 2, tests first, gate per fix, smoke rows with blank Results, `TS2-<n>` commits.
4. **Review:** an independent agent checks the data commits, fixes real defects (`TS2-REV`) and leaves a
   `ka0s-review` note.
5. **Sync docs:** `/dev-copilot:sync-docs` with the WoW overlay, content sync only, one commit
   `SD-FIN-08: sync docs with the code (...)`. Items the spec reserves for the owner (comment-citation
   corrections, deleting a documented feature, new docs, ambiguous drift) are collected, not applied.
   A de-AI pass on every README edit; README Usage stays about 1000 words (at most 1250).
6. **Verify:** a second agent checks the sync diff against the code and fixes errors in it only.

Run script: `plan-data/pre-release.js`.

## After the run

1. The lead re-runs every gate (each roster client, luacheck) and pushes the branches.
2. Smoke rows go into `06_SMOKE_TESTS.md` here, owner-reserved doc items into `99_REPORT.md`.
3. Merge only on the owner's go-ahead. No tags, no version bumps.
