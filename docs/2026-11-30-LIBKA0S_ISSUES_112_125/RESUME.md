# Resuming this run

1. `bash docs/2026-11-30-LIBKA0S_ISSUES_112_125/plan-data/resume-state.sh` prints every item's state from git
   and each repo's branch and dirty count.
2. In each repo, `git switch feat/2026-11-30-libka0s-112-125`. On a dirty tree, read the diff first: finish the
   item it belongs to or stash it. Never `reset --hard` or `checkout .` work you have not read.
3. Pick the first TODO item whose deps are DONE (`items.tsv`), in milestone order. The workflow script for
   M1/M2 is idempotent: an item with a commit is skipped.
4. At a milestone's end, run the green gate (`00_PLAN.md`), push the branch(es), and append a row to
   `plan-data/checkpoints.tsv` with the test totals and pushed heads.
5. LK-120 waits for LK-120D: the owner's answers to the #120 grill, recorded in `EXECUTION_RECORD.md`.
6. Nothing merges, tags or closes an issue without the owner's go-ahead. No consumer re-vendor at all.
