# Resuming the v1.124.0 re-vendor run

1. **State.** Run `bash docs/2026-12-01-REVENDOR_LIBKA0S_V1_124/plan-data/resume-state.sh`. It prints every `OPEN`
   item with its milestone, `TOTAL done/total`, and any repo that is `DIRTY` or on a `BRANCH` other than the run branch
   or master. Git is the only state: an item is done when its repo has a commit whose subject starts `<ID>: `, or when
   `exceptions.tsv` has a row for it.
2. **An interrupted item.** In a `DIRTY` repo, read the diff first. A half-copied payload is safe to redo, because the
   copy is idempotent. An adoption half-done can be continued or stashed with a `rv124-` message. Never run
   `reset --hard` or `checkout .` on work you have not read.
3. **Relaunch.** Re-run the open items of the earliest open milestone as described in `00_PLAN.md`. In the same
   session, resume the workflow with `resumeFromRunId`. In a fresh session, launch a new workflow over the `OPEN` items
   only. M2 items within one repo run in `items.tsv` order.
4. **Checkpoint.** When a milestone's items are all done: re-run every touched repo's gate and add the
   `refs/notes/ka0s-review` note. Then push the run branch (`git push -u origin feat/2026-12-01-revendor-libka0s-v1-124`
   and `git push origin refs/notes/ka0s-review`) and append the row to `checkpoints.tsv`.
5. **Finish** only on the owner's go-ahead: run `/dev-copilot:finalize`, then delete every run branch, stash and worktree.
