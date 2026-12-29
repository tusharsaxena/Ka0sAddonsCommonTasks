# Resume

The owner gave the go-ahead to build on 2026-12-28 (`checkpoints.tsv`). Merging needs a further one.

Git is the only state. At most one uncommitted item per repo can be lost.

1. **Where are we?** `bash plan-data/resume-state.sh` (or with `M3`, or a repo name). An item is done when a commit
   `<ID>: ...` is on `feat/2026-12-28-issue-batch` in its repo, or on `master` after the merge, or when
   `plan-data/exceptions.tsv` lists it with a command that proves it. The `ready:` line is what can start now.
2. **Dirty trees.** The script names them. On the run branch, a dirty tree is one interrupted item: read the diff, then finish
   it or stash it. Never `reset --hard` or `checkout .` work you have not read. On any other branch it belongs to someone else:
   leave it alone and work on something else until it is clean.
3. **Relaunch.** Start the ready items, one agent at a time per repo, following `04_EXECUTION_PLAN.md` §3. Items already
   committed are skipped. An item with no `refs/notes/ka0s-review` note still needs its review.
4. **Checkpoint.** When a milestone shows no open items, run §4 of the plan, push, and add a row to `checkpoints.tsv`.
5. **Owner's steps.** The in-game smoke run, and the go-ahead to merge. Nothing merges and no tag is pushed before that.

## Repos other sessions were using on 2026-12-28

- **SearchMaster** was on `feat/2026-12-28-pre-release`. Start RV-SM only when that branch is merged, or the owner says otherwise. Then recheck the line numbers in `tasks/L3`.
- **BetterWho** had its debug branch merged that afternoon. Check it is clean before RV-BW.

## Execution log

- 2026-12-28: spec approved in the mockup round; plan written. Waiting for the go-ahead to build.
- 2026-12-28: go-ahead to build. Branches cut in LibKa0s, LootHistory and WowAddonStandards; M1 and the first part of M3 (LH-01 to LH-11, LH-14, LH-15) started.
- 2026-12-28 20:55: M1 passed. M2 started on every addon but SearchMaster (its pre-release branch is still in use).
- 2026-12-28 22:55: SearchMaster's pre-release branch is on `master` (d2fca08) and the owner said to start. Baseline: 1015 passed, 0 failed, 1 skipped; lint 0/0. Branch cut; RV-SM and the seven SM items started. The pre-release work had taken five smoke ids the plan reserves, so the plan's IS-75, IS-76, NS-TIP-37, NS-WIN-28, NS-TM-8 and DIAG-8 are built as IS-76, IS-77, NS-TIP-38, NS-WIN-29, NS-TM-9 and DIAG-14.
- 2026-12-28 23:45: 20 addons passed their M2 checkpoint and were pushed (`checkpoints.tsv`). The owner approved CombatTrail's `insightsFilter` ceilings and ruled that explained growth in perf counts is the lead's call from now on. Follow-ups found, beyond plan §7: RangeMaster's skin picker test fails when the suite is split in 3 (on `master` too); MultiMeters is over four Insights perf ceilings on `master`; BetterWho's `nameplate_burst_capital_deduped` bytes ceiling passes or fails by chance on `master`; the library's Tool window scale tooltip names windows some addons lack, and Master scale, which PrettyChat lacks; DropWatcher's COLL-10 expects a "Kind: Reagent" tooltip line the code does not show. Owed at M5: DropWatcher's Insights time checks rerun on an idle computer (30 to 31 ms of 32 under load).
- 2026-12-29 00:15: SearchMaster passed its checkpoint and was pushed; M2 is complete. WS-02 done. Owner passes cleared because the row's words or display changed: IS-52, IS-59, NS-WD-2, NS-WD-7, NS-WD-8. Deviation to tell the owner: Ashen Acolyte's worth is about 10s 19c, not the spec's 9s 23c, because its samples cover 36 corpses and the approved rule pulls only samples under 20. Follow-up for LibKa0s: `MergeNamedObjects` gives a merged chest the sample of its likeliest part, even when that part is thin and another is well recorded.
- 2026-12-29 02:40: M3, M4 and the build side of M5 passed and were pushed. Every item is committed; nothing is merged and the v1.148.0 tag is local. The second Loot History review found one should-fix (a split session could end before time its clock had counted) and two minors, all fixed, and one question for the owner. **Owner to rule (LH-24):** farming back and forth across a zone border on the default settings saves nothing and prints a chat line for nearly every loot, because each part is under the 5 minute minimum. The code follows R4 as ruled. Owner passes cleared, beyond those listed above: DropWatcher STATE-13, COLL-10, INSIGHT-3, ROLLS-11; LootHistory TM-5, LED-12, TR-1, TOAST-10, TOAST-34, FARM-21, FARM-24, FARM-25, FARM-35, FOREVER-15. More follow-ups: LootHistory's README Tests badge is stale until the next recorded battery; its perf check `farmSessionsFirstOpen` builds no frames, so it no longer measures a first open; the library's bar chart caps its value column at 92 px.
- 2026-12-29 03:10: **the owner ruled on LH-24:** a new session starts after three loots in a row in another zone, not at the first. This amends R4's "split at every zone change". Built in LootHistory 4174cce6: the first two loots stay in the old session, a loot back in its zone starts the count over, and a loot window with its lines is one loot. Smoke row FARM-80 reworded. Nothing is left to rule; the smoke run and the merge go-ahead are the owner's.
- 2026-12-29 03:46: **a second owner ruling, on LH-22:** before a session starts, a loot in another zone no longer starts the count over. Built in LootHistory 2f5f3758: the loots within the window count whatever their zones, and the session belongs to the zone most of them were in. FARM-80 covers it.
- 2026-12-29 13:12: **the owner gave the go-ahead to merge.** All 24 code repos merged `--no-ff` and pushed, WowAddonStandards and LibKa0s first; tag v1.148.0 pushed. Every merged tree equals its branch's tree and the gates were rerun on it. The twelve built issues are closed as done and SearchMaster#12 as not planned. Follow-ups filed: DropWatcher#27 #28, TradeCraft#8, LibKa0s#176 to #180, RangeMaster#24, MultiMeters#64, LootHistory#62. Not filed: BetterWho's `nameplate_burst_capital_deduped` ceiling, which passed three runs out of three with the same figures. LibKa0s's Consumers table was not re-swept, because it has been behind since 2026-12-08 (LibKa0s#180). The smoke Results in `06_SMOKE_TESTS.md` are still blank and the owner's to fill.
- 2026-12-29 14:04: **the owner marked all 123 smoke checks as passed**, recorded here and in each addon's `docs/smoke-tests.md`. LibKa0s#180 done without a release (94db3d5a): the Consumers table matches the addons, and `tools/consumers_table.py` checks it. BetterWho's flaky `nameplate_burst_capital_deduped` fixed (caf6ed8): it ran on the real clock, 9 of 20 runs were over, and a clock set back under the run read up to 1,285,876 bytes; the scenario now holds the clock and 10 of 10 runs read the same.
