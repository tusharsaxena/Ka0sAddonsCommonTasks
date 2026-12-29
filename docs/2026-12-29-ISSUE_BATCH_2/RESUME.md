# Resume

The owner's request of 2026-12-29 is the go-ahead to build and to push feature branches. Merging needs a further one. Git is the only state.

1. `bash plan-data/resume-state.sh` (or with `M1`, or a repo name). `ready:` is what can start now.
2. A dirty tree on the run branch is one interrupted item: read the diff, then finish or stash it. Never reset work you have not read. On another branch
   it belongs to someone else.
3. Relaunch the ready items, one agent at a time per repo (`04_EXECUTION_PLAN.md` section 3).
4. When a milestone shows nothing open, run section 4, push, and add a row to `checkpoints.tsv`.
5. The owner's steps: the smoke run and the go-ahead to merge.

## Execution log

- 2026-12-29: four questions answered, plan written, build started.
- 2026-12-29 M1 passed. To tell the owner: a Gold broker text of Account total picked before this run was the old default, so the game never saved it; it has to be picked once more. Ceilings re-pinned in LootHistory: goldBrokerRefresh api 7 to 10, goldTooltip api 521 to 547, farmSessionsFirstOpen bytes 519600 to 522500, testStart lowered. LK-27 reads "does not bind on pickup" as bind type 0, 2 or 3. Search Master reads nodes through GatherKind only, so LK-176 has nothing to adopt there (call). The five addons with their own scale sentence drop it.
- 2026-12-29 the owner added MultiMeters#64 to the run (item MM-64). Bisected to the LibKa0s v1.145.0 re-vendor (9ed23da): the chart columns fit their texts, and each text and width is checked for a Retail secret. All 412 extra calls are that check, nothing is drawn twice, so the four checks got new ceilings with the reason; no code changed.
- 2026-12-29 the sweep review found that Search Master can take a node's skill by object id after all; the M1 call to leave it out is withdrawn and the fix is in R2-SM.
- 2026-12-29 M2 passed; the smoke sheet is written. Waiting for the owner: the smoke run and the go-ahead to merge. Owner passes cleared: DropWatcher COLL-10, LootHistory GOLD-11 and GOLD-12, SearchMaster IS-16.
- 2026-12-30 the owner added their own character to Better Who's history (item BW-SELF). Built, reviewed independently, seven findings fixed; 1299 tests, 0 failed, lint 0/0, perf 45 checks 0 over. Five smoke rows added (part 4).
- 2026-12-30 the owner picked board D for the gold broker's hover, with a 30-day line and the Warband bank on Retail (item LH-TIP2), and asked for Better Who on their own frame's right-click menu (more of BW-SELF). Three smoke rows: GOLD-12 rewritten, GOLD-16 and HOOKS-8 new.
- 2026-12-30 the owner said "looks good, go ahead and merge" after seeing the gold hover window in the game. All 24 repos merged, no version bumps. No smoke result was given row by row, so the rows in 06_SMOKE_TESTS.md stay blank and are still the owner's to run.
