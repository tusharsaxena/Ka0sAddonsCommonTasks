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
