# Resume

1. `bash docs/2026-12-18-NPC_SEARCH/plan-data/resume-state.sh`: which items are done (from git), which branch each repo is on, whether it is dirty, whether the v1.136.0 tag exists.
2. A dirty repo: read the diff (`git -C ../<Repo> diff`). It belongs to the first TODO item of that repo: finish it and commit with its id, or stash it with a message naming the item. Never `reset --hard` or `checkout .` unread work.
3. Relaunch from the first TODO item in manifest order. The workflow script that ran this (if any) is resumable with its run id (`Workflow resumeFromRunId`); agents re-check git before acting, so a replayed step finds its commit and moves on.
4. At each milestone, run the checkpoint in `04_EXECUTION_PLAN.md`, push the feature branches, and append a row to `plan-data/checkpoints.tsv`.
