# Side findings 2026-12-10: report

Everything below sits on `feat/2026-12-10-side-findings` in Ka0sAddonsCommonTasks and the 20 roster addons, reviewed
(note `SF review: pass`) and pushed. Not merged; it waits for the owner's go-ahead. LibKa0s v1.130.1 is already
released (owner-authorized); its run branch equals master.

## Done

| Step | Outcome |
|---|---|
| Smoke | The 266 rows of the 2026-12-09 SMOKE.md read `pass (owner-marked 2026-12-10)` in each addon's docs/smoke-tests.md; SMOKE.md is ticked 266 of 266. The agents' edit was refused by the permission classifier in six addons (DropWatcher, KickCD, PanelMaster, PartyFrameEnhanced, PremadeGroupsFilterExtension, TradeCraft); the lead made those edits. AbsorbTracker BAR-13 kept its still-open placement clause. |
| LibKa0s v1.130.1 | The automated-test runner reads perf rows wider than five columns (KC-AT-1). Kit revision 74; no LibStub minor moved; library-stack-§7's counts still hold. Tag v1.130.1 on origin. |
| Re-vendor | v1.130.1 in all 20 addons, with a bundle in each `docs/revendor/2026-12-10-v1.130.1/`. Nothing to adopt. |
| AbsorbTracker S-8 | The 146 to 436 bytes/pass rise was a measuring error: the perf counter did not wrap the strip's gear mark added in LibKa0s v1.107.0. tests/perf.lua now wraps it; appearancePass reads about 150 bytes, ceiling 442 to 175. |
| ItemSearch IS-SD-6 | The rise came from the v1.129.0 ForeverDB re-vendor, not the three suspects. The per-hover `Status()` table is gone (itemSearchTipAsk 768.6 to 0.6 bytes); the 672 cold bytes left are ItemSources' vendorInfo/origin tables (a LibKa0s change, written up in docs/performance.md). Ceilings added on all three tooltip scenarios. |
| KickCD KC-AT-1 | The new bundle counts 7 scenarios with the book/iter column; tests/perf.lua unchanged. The spellPoll rise is GC timing in the harness, not a real allocation (recorded in ANALYSIS.md). |
| LootHistory | **Ctrl-Alt-L:** the binding shipped as `CTRL-ALT-L`, but the client matches presses in `ALT-CTRL-L` order, so no press ever fired. Bindings.xml is fixed and a once-per-session repair moves an already-saved out-of-order chord. **Needs an in-game check: smoke row TIP-27.** AT-2: ceilings and scan pins on the seven ungated scenarios; the three near-cap test files split. SD-2: scenario 9 measures it, and the R-10 memo was adopted on the figure (docs/performance.md). |
| CharacterLedger | 13 functions at CCN 15 now at 14 or below, behind 12 new characterization cases (1259 to 1271). One red bundle (the test process was killed mid-run, likely memory pressure) is kept beside the green re-run. |
| Leftovers | Adversarial review of 64 open findings: 37 to address, 27 dropped with reasons. Filed as https://github.com/tusharsaxena/LibKa0s/issues/135. |
| Owner request | Global appearance settings: https://github.com/tusharsaxena/LibKa0s/issues/134. |

## Owed by the owner

- The merge go-ahead.
- In game: LootHistory TIP-27 (Ctrl-Alt-L opens the hovered item in Loot History).
- Triage of LibKa0s #134 and #135.

## Finalize order

Ka0sAddonsCommonTasks record last; the 20 addons are independent. LibKa0s: delete the run branch only.
