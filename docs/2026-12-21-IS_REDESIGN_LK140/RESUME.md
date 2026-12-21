# Resume

1. `bash docs/2026-12-21-IS_REDESIGN_LK140/plan-data/resume-state.sh` shows:
   - the items that are done, read from git;
   - each repo's branch and whether its tree is dirty;
   - whether the v1.138.0 tag exists.
2. **A dirty repo.** Read the diff. Then either:
   - finish that repo's first TODO item and commit it with its id; or
   - stash the work with a message that names the item.

   Never `reset --hard` or `checkout .` work you have not read.
3. **Relaunch** from the first TODO item in manifest order. A workflow is resumable within the same session with `resumeFromRunId`. In a new session, relaunch the script fresh: every step checks git first and skips work that is already committed. Run ids and script paths are in `plan-data/runs.tsv`.
4. **At each milestone:**
   - run the checkpoint in `04_EXECUTION_PLAN.md`;
   - push the feature branches and the `refs/notes/ka0s-review` notes;
   - add a row to `plan-data/checkpoints.tsv`.
5. **Order and dependencies:**
   - M1 runs LibKa0s sequentially, with the standard and dev-copilot in parallel.
   - M2 (Item Search) and M3 (the other 20 addons) start after IR-LK-REL. They run in parallel because the addons are separate repos.
   - M4 comes after both.
6. **Never** merge, push a tag, bump a version or close an issue without the owner's go-ahead (M5).
