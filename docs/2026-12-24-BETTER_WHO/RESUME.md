# Resume

1. `bash docs/2026-12-24-BETTER_WHO/plan-data/resume-state.sh` shows the items done (from git), each repo's branch
   and whether its tree is dirty.
2. **A dirty repo.** Read the diff. Either finish that repo's first TODO item and commit it with its id, or stash it
   with a message naming the item. Never `reset --hard` or `checkout .` work you have not read.
3. **Relaunch** from the first TODO item in manifest order. Within the same session use the workflow's
   `resumeFromRunId`; in a new session relaunch the milestone's script (paths in `plan-data/runs.tsv`): every item
   agent checks git first and skips an item already committed.
4. **At each milestone:** run the checkpoint in `04_EXECUTION_PLAN.md` (gate on both client profiles, luacheck 0/0,
   1500-line cap), push the feature branches and `refs/notes/ka0s-review`, add a row to `plan-data/checkpoints.tsv`.
   Pushes are done by the lead session, not workflow agents.
5. **Order:** items are sequential in manifest order (one repo, one branch); BW-ROSTER may run beside BW-PROBES.
6. **Never** merge, push a tag, bump a version or close an issue without the owner's go-ahead. After merge, delete
   every branch, stash and worktree this run created (BetterWho, WowAddonStandards, Ka0sAddonsCommonTasks).

## Later developments

- **2026-12-24, owner:** do **not** add Better Who to the roster (`WowAddonStandards/standards/ADDONS.md`) yet;
  remind the owner later. BW-ROSTER is deferred (`exceptions.tsv`). The M1 workflow was already running with
  BW-ROSTER queued; its WowAddonStandards branch is read and deleted unpushed after M1. Until the roster row lands,
  collection sweeps (re-vendor, sync-docs, audits) will not pick Better Who up — the reminder goes in the run's
  final report and before any release.
- **2026-12-24, M1 builder calls the later items follow:** UI files live under `modules/` (the plan's `ui/` paths are
  outside the standard layout); AceEvent messages are `NS.MSG.<NAME> = "Ka0s_BetterWho_<Name>"` (the plan's
  `BW_PERSON_UPDATED` etc. map to that form, architecture-§4); the namespace is `NS`; `/bwho` is the printed command
  (deviation row in the addon's ARCHITECTURE.md). Compat gained `WhoCount`, `ClassName`, faction-aware `Races`;
  `MaxLevel` reads `GetMaxLevelForLatestExpansion`.
- **2026-12-24, M2/M3 hand-offs the later items must pick up:**
  - BW-POPUP implements `NS.Popup.Show(key)`. The hooks already call it, falling back to the main window until it exists.
  - BW-WIN swaps WhoHook's `NS.Window.Show()` for `MainWindow.Open("search")`.
  - BW-SETTINGS adds rows for `capture.*`, `retention.*`, `hooks.who`, `hooks.whoFrame`, `hooks.shiftClick`, `hooks.chatMenu`, `hooks.unitMenu` and `hooks.applicant`. Their onChange calls `NS.WhoHook.Sync` or `NS.Hooks.Sync`.
  - BW-TESTSIM must swap in a scratch store (`Store.Attach`) around sim sessions, so sample people never land in the real history. It also gives the sample people gear data.
  - BW-PERF builds its 150k database through `Store.Attach`. It also times the prune's first slice, which includes the key-list snapshot, and designs a resumable version if that slice goes over 16 ms.
  - Open low finding: the runner sets `SetWhoToUi(true)` and never restores it. The restore rule needs a probe on both clients first.
- **2026-12-24, lead:** the shared CommonTasks checkout was switched to another session's branch (`feat/2026-12-24-settings-release`), so the M1 checkpoint commit a694943 landed there and was pushed with it. It was cherry-picked onto this branch (98d0827). From M2 on, this bundle is committed from a separate worktree of `feat/2026-12-24-better-who`. When that other branch merges, the duplicate touches only this bundle's files, with identical content.
- **2026-12-25, M4/M5 hand-offs to M6:**
  - BW-SETTINGS adds a Recruit page row for `profile.recruit.message`.
  - BW-PERF times these, all at 150k:
    - the walkers' key snapshots (`Walker`, `PeopleWalker`, `StatsWalker`), each still one step;
    - the History stale re-read (about 4 ms a frame in a busy city; consider scaling `RELOAD_S` by the last read's time);
    - `Insights.Compute` and its layout.
  - BW-DOCS fixes ARCHITECTURE line ~99 ("There is no Search tab yet").
  - Owner probe P-LINK: the Saved reminder's custom `addon:` chat link, on both clients.
  - The LibKa0s heatmap promotion is filed as LibKa0s#169.
- **2026-12-25, lead:** the owner's terminal was killed during the M4+M5 run. The run had finished every item; only verify:M5 and fix:M5 were left. The scratchpad worktree was lost and was re-created from the pushed branch. The run was then resumed with `resumeFromRunId` (10 of 10 results cached).
