# RESUME: IR follow-ups

1. **State.** Run `bash plan-data/resume-state.sh`. It reads git alone: an item is done when a commit whose subject starts `<ID>: ` is on `feat/2026-12-22-ir-followups`, or on master after the merge.
2. **An interrupted item.** Read the dirty diff in its repo. Either finish it, or stash it with a message naming the item. Never `reset --hard` unread work.
3. **Relaunch.** Run `Workflow({scriptPath: plan-data/fu-run.workflow.js, resumeFromRunId: <last id in runs.tsv>})` in the same session, or launch afresh: every worker checks for its own commits first.
4. **Checkpoint.**
   - After M1, the lead runs the LibKa0s gate on both profiles, plus luacheck, perf and the file caps.
   - After M3, the lead runs every addon's gate.
   - Then the lead pushes the feature branches and the notes, and appends to `checkpoints.tsv`.
5. **Finalize.** Only on the owner's go-ahead. Order: LibKa0s, then the 21 addons, then CommonTasks.
