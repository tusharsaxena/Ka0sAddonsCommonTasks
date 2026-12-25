# Ka0s Better Who: execution record

This run followed `04_EXECUTION_PLAN.md` on `feat/2026-12-24-better-who` in BetterWho and Ka0sAddonsCommonTasks.
Four workflow runs (`plan-data/runs.tsv`) built it: one agent per item, with a gate and an adversarial verify
at every milestone. Written 2026-12-25 by BW-CHK.

## Where it stands

- All 27 manifest items are done. BW-REPO, BW-ROSTER (deferred by the owner) and BW-REVIEW are rows in
  `plan-data/exceptions.tsv`. BW-REVIEW's work went in as BW-RVW-01..03, the plan's own naming, so no commit
  subject starts `BW-REVIEW:`.
- BetterWho has 50 commits from `master` to b9d318c.
- **Not pushed:** BetterWho's head b9d318c (origin has 00b424a, from M5) and its `refs/notes/ka0s-review` note.
  This bundle's BW-CHK commit is not pushed either. Pushing is the lead's job, not a workflow agent's.
- **Nothing merged, tagged, bumped or released.** No GitHub write.

## Commits by item (BetterWho)

| Milestone | Items (commits) |
|---|---|
| M1 | BW-SCAF (4), BW-PROBES (1), BW-VFY-M1 (2: 08df0b9, 4e0cb42) |
| M2 | BW-STORE (2), BW-CAPTURE, BW-GROUPS, BW-INSPECT, BW-VFY-M2 (2: 1ec188f, 6ed1ace) |
| M3 | BW-WHO, BW-WHOHOOK, BW-HOOKS, BW-VFY-M3 (3: b676b4a, 34c4322, d00095b) |
| M4 | BW-WIN, BW-SEARCH, BW-CARD, BW-POPUP, BW-VFY-M4 (5: 7263f5f, 1624a2e, ba1a5fc, 2aa810b, 62d51c7) |
| M5 | BW-HIST, BW-INS, BW-GUILDS, BW-SAVED, BW-VFY-M5 (2: 8640b1f, 00b424a) |
| M6 | BW-SETTINGS 5364016, BW-TESTSIM eb21de7, BW-PERF a87bd2c + d119ca1, BW-DOCS 784e166 + 00bae72, BW-GATE de33fdb + c2776e6, BW-VFY-M6 (4: e60cde2, bfadd34, 8e2428f, 892b04c) |
| M7 | BW-RVW-01 6bddcb3, BW-RVW-02 e777d4a, BW-RVW-03 b9d318c (review bundle `docs/reviews/2026-12-25/`) |

Milestones M1 to M5 are recorded with their evidence in `plan-data/checkpoints.tsv`. RESUME.md "Later developments"
holds the conventions and the hand-offs between milestones.

## M6 and M7

- **M6 verify** found four issues, all fixed in BW-VFY-M6:
  - test mode's sample "Guild check" level-up was not in `Saved.Delta`'s shape;
  - the Data page's Defaults button shortened retention without asking;
  - the 150k tabs walked their first step past its count bound (this cleared the automated record's one
    over-ceiling, below);
  - the world scenario's level-up step used a player already at the cap.
- **The automated-test record** `docs/automated-tests/20261225-041403/` came out **amber**. Lint, tests and
  complexity passed (max CCN 15, 0 warnings). One perf ceiling was over: `insights_compute_150k_open`, on bytes,
  and the reading depends on timing. 8e2428f bounds that walk's first step. The review and this checkpoint both
  measured 23 budget checks, 0 over. The release battery (`/dev-copilot:bump-version`) writes a fresh record.
- **BW-REVIEW** was a whole-addon WoW review (`docs/reviews/2026-12-25/`):
  - F-001, high: a sighting captured in test mode was packed against the sample store's lists. Fixed in 6bddcb3.
  - F-002, medium: a saved run that crossed test mode's start or end could stamp a real saved search. Fixed in
    e777d4a.
  - F-003 (medium, a test that could not go red) and F-004 (low, inventory header) were fixed in 6bddcb3.
  - **F-005, medium, carried:** `SetWhoToUi(true)` is never restored. The right restore value waits on probe
    P-WHO4 on both clients.
  - The summary is the `refs/notes/ka0s-review` note on b9d318c.

## BW-CHK gate (re-run 2026-12-25 at b9d318c)

| Check | Result |
|---|---|
| `lua tests/run.lua` (Retail) | 383 passed / 0 failed / 1 skipped (384) |
| `KA0S_KIT_CLIENT=forever lua tests/run.lua` | 383 passed / 0 failed / 1 skipped (384) |
| `ka0s-bounded luacheck .` | 0 warnings / 0 errors in 100 files |
| Largest authored `.lua` | `modules/Store.lua` 1294 lines (cap 1500) |
| `tests/perf.lua` | 23 budget checks, 0 over (`load_150k` 22.8 ms against 100; `prune_150k_chunked` 5.2 ms per step against 10) |

## Builder calls the owner should know about

- **Layout and naming:** UI files live under `modules/`, not `ui/`. Message names take the form `NS.MSG.*` =
  `Ka0s_BetterWho_<Name>`. `/bwho` is the command the addon prints. All three are recorded in RESUME.md and as
  ARCHITECTURE.md deviation rows.
- **Global cap:** `Store.GLOBAL_CAP` stays at 150,000 sightings, set from the perf scenarios
  (`docs/performance.md`). It is not a setting. `docs/settings-panel.md` has the fixed-by-design register.
- **Builder calls per item:** these are listed in `docs/known-limitations.md`, with the ARCHITECTURE.md hub
  summarizing them, and in `docs/taint.md` for the hooks.

## Owed

- **Your smoke run:** the 21 probes in `docs/forever-probes.md` and the 98 checks in `docs/smoke-tests.md`, as
  set out in `06_SMOKE_TESTS.md`. That includes symlinking BetterWho into both clients, which neither has yet.
- **Your go-ahead** before merging BetterWho and this bundle (`/dev-copilot:finalize`). After the merge, delete
  the branch in both repos, plus the CommonTasks scratch worktree.
- **The roster row (reminder):** Better Who is still not in `WowAddonStandards/standards/ADDONS.md`, by your
  ruling of 2026-12-24. Add it before any release, or collection sweeps (re-vendor, sync-docs, audits) will
  keep skipping it.
- **Follow-ups:**
  - F-005, once P-WHO4 is answered.
  - The owner probe P-LINK (the Saved reminder's chat link).
  - LibKa0s#169 (heatmap promotion).
  - A re-vendor to LibKa0s v1.142.0: 20 roster addons are already on it, and BetterWho vendors v1.141.0.

## Lead's close-out (2026-12-25)

- The lead re-ran the gate at BetterWho b9d318c: Retail 383/0/1, Forever 383/0/1, luacheck 0/0 in 100 files. BetterWho (with `refs/notes/ka0s-review`) and this bundle branch are pushed.
- Follow-ups filed:
  - BetterWho#1: the runner never restores `SetWhoToUi` (F-005); waits on probe P-WHO4.
  - BetterWho#2: Guilds recruiting and No guild detail read in one call at 30k people.
  - BetterWho#3: person summaries have no cap of their own.
  - LibKa0s#170: the kit's `lizard_sighted` misses a continued `or (` line.
  - LibKa0s#169, filed at M5: the heatmap promotion.
- Owner call open: retention settings are per profile, but the history is account-wide, so the shortest profile's value wins at the next prune. Loot History stores retention account-wide.
- Still owed:
  - the owner's Forever probes and smoke checks (`06_SMOKE_TESTS.md`);
  - the owner's go-ahead to merge;
  - the roster row, deferred by the owner;
  - a fresh automated-test record at release.

## After the build: owner fix and merge (2026-12-25)

- **Owner report (Forever):** the Guilds tab's "/who all of <guild>" button raised `ADDON_ACTION_BLOCKED` for
  `SendWho()`. The button switched to the Search tab, which hid the clicked button, before sending. Fixed in
  BetterWho 2f62cfb: it sends first, then switches tabs. The fix also added a test, a `docs/forever-quirks.md`
  entry and a GLD-3 note.
- **Owner:** "basic functionality works fine, go ahead and merge push etc. Do not tag for release yet."
  This was not a smoke run, so the rows in `06_SMOKE_TESTS.md` and BetterWho `docs/smoke-tests.md` stay blank.
- **Merged:** BetterWho `feat/2026-12-24-better-who` was merged `--no-ff` into master at 225e590 and pushed;
  the branch was deleted locally and on origin. The gate on the merge result: Retail 383/0/1, Forever 383/0/1,
  luacheck 0/0 in 100 files. The vendored LibKa0s matches the v1.141.0 tag, apart from the files it prunes.
- **Not done:** no tag, no version bump, no CurseForge project. The roster row is still deferred (see Owed).
