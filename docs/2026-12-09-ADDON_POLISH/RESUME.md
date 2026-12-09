# Resuming the 2026-12-09 addon polish run

1. Read `00_PLAN.md`, then `checkpoints.tsv`: the last row is the last finished milestone.
2. Run `bash plan-data/resume-state.sh`. It shows each addon's phase state (SR, TS, DOC, AT) from commits and
   `refs/notes/ka0s-review`. A phase is done only when its review note says pass.
3. A dirty repo: read the diff before anything else.
4. Relaunch the milestone's workflow (scripts are kept in `plan-data/`) with `resumeFromRunId` in the same
   session. In a new session, launch it over the repos that are not done.
5. Finish only on the owner's go-ahead, in this order: WowAddonStandards (if touched), LibKa0s (if
   touched), dev-copilot (then tag v2.14.0), the 20 addons, then this repo. Then delete every run branch.
