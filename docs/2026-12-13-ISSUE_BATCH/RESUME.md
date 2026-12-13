# Resume

1. `bash plan-data/resume-state.sh [M1|M2|M3|<Repo>]`: progress from git. An item is done when a commit
   `<ID>: ` exists on `feat/2026-12-13-issue-batch` in its repo, or `plan-data/exceptions.tsv` lists it.
2. A repo with a dirty tree on the run branch holds an interrupted item. Read the diff and finish it or
   stash it. Never `reset --hard` or `checkout .` work you have not read.
3. Relaunch the remaining items milestone by milestone (`00_OVERVIEW.md`). M3 items run one agent per
   repo and follow `01_ITEMS.md`. An **Owner ruling** line wins.
4. Checkpoints:
   - **M1:** the LibKa0s gate is green, `v1.132.0` is tagged locally, and the LibKa0s and WowAddonStandards
     branches are pushed.
   - **M2:** each addon's gate is green, and `libs/LibKa0s` and `tests/_kit` match `git -C ../LibKa0s
     archive v1.132.0`. Push the branches.
   - **M3:** each repo's gate is green and it has a review note (`refs/notes/ka0s-review`). Push the branch
     with its notes.
   - After each checkpoint, append a row to `checkpoints.tsv`: the milestone, the date, the evidence and
     the pushed heads.
5. M5 (finalize) runs only on the owner's explicit go-ahead.
