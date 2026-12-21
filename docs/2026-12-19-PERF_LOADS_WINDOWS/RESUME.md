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
7. **Finalized 2026-12-21** on the owner's go-ahead, before the smoke test, which the owner runs later: LibKa0s, WowAddonStandards and the 21 addons were merged `--no-ff` into `master`, pushed, and their feature branches deleted (row `PL-FIN` in `plan-data/checkpoints.tsv`). The LibKa0s `v1.137.0` tag is pushed. No addon version bumps or tags, and no tag for the standard v2.136.0. The nine library follow-ups are filed as LibKa0s#154 to #162. Still open:
   - the owner's smoke test, from `06_SMOKE_TESTS.md`; a CSV copy with every row's steps is at `Documents/Ka0sPendingSmoke-2026-12-21-PERF-LOADS.csv`;
   - closing LibKa0s#146 to #150 and #152 once their smoke checks pass;
   - closing ItemSearch#14, as done or as "not ours", depending on smoke IS-57's A/B result.
8. **Smoke waived 2026-12-21.** The owner ruled every check in `06_SMOKE_TESTS.md` passed without running them in game ("assume all smoke tests pass"). IS-57's A/B was ruled passed too, so ItemSearch#14 was closed as done. LibKa0s#146 to #150, #152 and ItemSearch#14 are closed and labelled `state:done`. The run is complete.
