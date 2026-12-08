# Resuming the 2026-12-08 collection sweep

1. **Read `00_PLAN.md` and `checkpoints.tsv`.** The last row of `checkpoints.tsv` is the last finished
   milestone.
2. **Get the item state.** Once M2 has written `plan-data/items.tsv`, run
   `bash docs/2026-12-08-COLLECTION_SWEEP/plan-data/resume-state.sh`. It prints:
   - every `OPEN` item with its milestone and repo;
   - `TOTAL done/total`;
   - any repo that is `DIRTY`, or on a branch other than the run branch or master.

   Git is the only state. An item is done when its repo has a commit whose subject starts `<ID>: `, or
   when `plan-data/exceptions.tsv` has a row for it.
3. **During M1**, before items exist: a repo's discovery is done when its branch has a commit
   `CS-D-<repo>: audit and review bundles 2026-12-08`.
4. **An interrupted item in a `DIRTY` repo.** Read the diff before anything else. Never run
   `reset --hard` or `checkout .` on work you have not read.
5. **Relaunch.** In the same session, resume the workflow with `resumeFromRunId`; the scripts are kept in
   `plan-data/`. In a fresh session, launch a new workflow over the `OPEN` items only.
6. **Checkpoint.** At the end of each milestone:
   - re-run each touched repo's gate;
   - push the run branch (`git push -u origin feat/2026-12-08-collection-sweep`);
   - append a row to `checkpoints.tsv`.
7. **Finish** only on the owner's go-ahead: `/dev-copilot:finalize`, then delete every run branch, stash
   and worktree. The LibKa0s merge and tag are the one pre-authorized exception (M3).
8. **Declines** go in `DECLINES.md`, never in a GitHub issue.

**State at 2026-12-09:** M0 to M7 are checkpointed and every run branch is pushed. The run is waiting for the
owner's go-ahead. Finalize in the order `99_REPORT.md` §7 gives: WowAddonStandards, then LibKa0s's
post-release branch, then the 21 addons and this repo. After the merges, run the "after-merge" actions in
`plan-data/gh-plan.json`, then clean up.

**Finalized 2026-12-09.** Every repo is merged to master and pushed, the run branch is deleted everywhere, and the after-merge issue closes are done (row FIN in `checkpoints.tsv`). Still owed to the owner: the `06_SMOKE_TESTS.md` in-game pass, the owner checks in `99_REPORT.md` §6 (PFE-16's close of PartyFrameEnhanced#15 included), and the `DECLINES.md` review.
