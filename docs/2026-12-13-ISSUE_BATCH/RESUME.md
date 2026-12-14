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

## Execution log

- **M1:** complete, with its checkpoint recorded in `checkpoints.tsv`. M1 run `wf_d417dae8-c8b`.
- **M2+M3:** launched 2026-12-13 as one pipeline per repo (re-vendor, then items in order, then
  review). Run `wf_6db20641-caf`. If it is interrupted, resume with
  `Workflow({scriptPath: <session workflows dir>/issue-batch-m2-m3-wf_6db20641-caf.js, resumeFromRunId: "wf_6db20641-caf"})`.
  If the session is gone, run `resume-state.sh` and relaunch the per-repo remainder.
- **Outside the batch:** the TradeCraft row-click regression fix (TC-37, TC-38) merged to `master` on
  2026-12-13 (`3a139bf`, smoke `15871c9`), at the owner's request, before RV-TC branched.
- **2026-12-14, reboot:** run `wf_6db20641-caf` died with its session (41/93 done, 10 repos dirty with
  interrupted items, no review notes yet). Relaunched as `wf_b1ffde3f-3af`. For each repo it first runs a
  recovery agent that reads and finishes the dirty tree, then the remaining items, then the review. Script:
  `<session 780a68c9 workflows dir>/issue-batch-m2-m3-resume-wf_b1ffde3f-3af.js`.
- **Outside the batch, 2026-12-14:** TradeCraft TC-39, an owner report: a green recipe's name drew white
  until it was hovered. Committed `d9d6ef2` on the run branch after TC-REV (the review note sits on
  `90457a9`, one commit below). The hover poll now rechecks each shown row's name color. Smoke ROWS-19
  is owed.
  The owner confirmed it worked (ROWS-19 passed) and asked for the merge. Merged `--no-ff` into TradeCraft
  `master` (`c15ca64`) and pushed. Then `master` was merged into the run branch (`39df080`) so the batch's
  final merge stays conflict-free.
- **M2+M3:** complete 2026-12-14 (run `wf_b1ffde3f-3af`, 81 agents, no errors). The checkpoint is recorded and
  every branch is pushed with its notes.
- **M4:** `06_SMOKE_TESTS.md` holds 344 checks, plus a "Needs setup or a ruling" list. Follow-up issues
  filed: WowAddonStandards#31 (the minimize standard rule), LibKa0s#139 (the minimize rollout) and
  PremadeGroupsFilterExtension#29 (blocklist import/export). DropWatcher#24 (the card editor) was already
  filed. The owner now runs the smoke. M5 waits for the owner's go-ahead.

## 2026-12-14: owner rulings and M6 (minimize rollout)

- Owner rulings built and reviewed: MM-137 perf fix (`4d19978`), OR-D10 (`02bd9f7`, `4ad4af1`), PFE-7b
  (`ec63f48`, `6f8c483`), QC-23b (`46a9791`), QC-8 ruling (`bdfa4dd`); recorded: CL SM-SPEC-8, KC-5, AT-8, LH-FK.
- M6 (see `M6_MINIMIZE_ROLLOUT.md`): STD-31 committed in WowAddonStandards (v2.132.0 on the branch); LK-139 in
  LibKa0s with local tag v1.133.0 at `07813e50` (never pushed). Addon rollout launched as `wf_2da764e3-27f` from
  `plan-data/m6-rollout.js` (one build + one review per addon). To resume in a new session: relaunch that script;
  each build agent sees its RV133-/MIN-/TB- commits in `git log master..HEAD` and should continue, not redo.
- After M6 is green: push every feature branch and `refs/notes/ka0s-review` (owner authorized, 2026-12-14). The
  v1.133.0 tag is NOT pushed.
- M6 done 2026-12-14: all 42 rollout agents finished (21 reviews PASS, 7 with one fix); lead re-ran every gate and
  vendor parity; LibKa0s `dae90103` documents minimise/expand as host-declared icons (docs only, tag unmoved). All
  23 feature branches and `refs/notes/ka0s-review` pushed and verified equal on the remote; v1.133.0 not pushed.
  Smoke: 104 checks added to `06_SMOKE_TESTS.md` (8e16525). Next: owner smoke, then M5 on the go-ahead (push the
  v1.132.0 and v1.133.0 tags, close std#31 and LibKa0s#139 with the batch issues).

## 2026-12-14: M5 finalize (owner go-ahead)

- The owner asked for the merge with the smoke still owed. `feat/2026-12-13-issue-batch` merged `--no-ff` into `master`
  in 24 repos, pushed, branch deleted locally and on GitHub. Every merge tree equals its gated branch head.
- LibKa0s tags `v1.132.0` and `v1.133.0` pushed. No addon version bumped or tagged.
- 64 issues closed with `state:done` and a comment. DropWatcher#15 and LootHistory#16 stay open by design.
- Report: `99_REPORT.md`. The 448 smoke checks in `06_SMOKE_TESTS.md` are still the owner's to run (1 passed).
