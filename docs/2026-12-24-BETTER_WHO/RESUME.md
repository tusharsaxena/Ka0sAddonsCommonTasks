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
