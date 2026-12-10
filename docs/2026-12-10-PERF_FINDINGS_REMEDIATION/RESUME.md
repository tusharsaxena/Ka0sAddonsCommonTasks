# Resume

1. **State:** `docs/2026-12-10-PERF_FINDINGS_REMEDIATION/plan-data/resume-state.sh` lists every item as DONE or todo, computed from git.
2. **Interrupted item:** in its repo, run `git status` on `feat/2026-12-10-perf-findings`. Read what is uncommitted, then either finish the item and commit it as `<ID>: ...` or stash it with a message. Never `reset --hard` or `checkout .` work you have not read.
3. **Relaunch:** the workflow scripts are under this session's `workflows/scripts/`. Relaunch with `resumeFromRunId`, or start a fresh run for the items still todo only. The prompts take the todo list from `resume-state.sh`.
4. **Milestone checkpoint:** every touched repo's gate is green, its `refs/notes/ka0s-review` note is present on the branch head, and the branch is pushed together with the notes (`git push origin <branch> refs/notes/ka0s-review`). Then append a row to `checkpoints.tsv`.
5. **Finalize:** only on the owner's explicit go-ahead (PF-FIN-02).
