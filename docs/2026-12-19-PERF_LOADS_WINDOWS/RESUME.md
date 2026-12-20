# Resume

1. `bash docs/2026-12-19-PERF_LOADS_WINDOWS/plan-data/resume-state.sh` shows:
   - the done items, from git (the per-addon audits count as done once `inputs/audit/<Addon>.md` is committed under a `PL-AUD:` commit);
   - each repo's branch and whether it is dirty;
   - whether the v1.137.0 tag exists.
2. A dirty repo: read the diff, finish the first TODO item of that repo and commit it with its id, or stash it with a message naming the item. Never `reset --hard` or `checkout .` unread work.
3. Relaunch from the first TODO item in manifest order. A workflow run is resumable with its run id (`Workflow resumeFromRunId`). Agents re-check git before acting, so a replayed step finds its commit and moves on.
4. At each milestone, run the checkpoint in `04_EXECUTION_PLAN.md`, push the feature branches and review notes, and append a row to `plan-data/checkpoints.tsv`.
5. Workflow run ids are recorded in `plan-data/runs.tsv`.
6. M4 runs as workflow `wf_c99ce65e-046` from `plan-data/m4-rollout.workflow.js` (args: `{"addons": [...the 21 roster addons...]}`). If it dies, relaunch it with `resumeFromRunId` only in the same session; in a new session, relaunch the script fresh. Every step checks git first and skips work already committed.
