# Resuming the v1.124.1 hotfix run

1. `bash docs/2026-12-02-LIBKA0S_V1_124_1_HOTFIX/plan-data/resume-state.sh` prints every OPEN item and `TOTAL`. LK-1241 is
   done when the `v1.124.1` tag exists; an RV1241 item is done when its repo has a commit whose subject starts `<ID>: `.
2. In a dirty addon, read the diff first. A half-copied payload is safe to redo.
3. Re-run open RV1241 items with `plan-data/m1-workflow.js` (args: the open items).
4. FIN on the owner's go-ahead, which was given for this run on 2026-12-02.
