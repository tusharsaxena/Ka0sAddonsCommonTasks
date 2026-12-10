# Resume

1. `bash plan-data/resume-state.sh` (progress from git; an item is done when a commit `<ID>: ` exists on
   `feat/2026-12-10-v1131-revendor` in its repo).
2. A repo with a dirty tree on the run branch holds an interrupted item: read the diff, finish or
   stash it; never `reset --hard`.
3. Relaunch the remaining items with the procedure in `00_PLAN.md`.
4. M1 checkpoint: rerun each repo's gate, confirm `libs/LibKa0s` and `tests/_kit` match the v1.131.0
   tag, push the branches with `refs/notes/ka0s-review`, append a row to `checkpoints.tsv`.
