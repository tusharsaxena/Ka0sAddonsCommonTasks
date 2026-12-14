# 2026-12-14 test and sim data: report

**Outcome:** every addon's test mode or simulator now shows the 2026-12-13 batch's new features. All 19
branches are pushed with their review notes. Nothing is merged.

## Per addon

| Addon | Fixes landed | Smoke rows | Review | Pushed head |
|---|---|---|---|---|
| AbsorbTracker | 9 | 5 | PASS | `dab6f7f` |
| BankLedger | 8 | 2 | PASS_AFTER_FIX | `3177a6b` |
| CharacterLedger | 8 | 6 | PASS | `676f21c` |
| CombatTrail | 8 | 5 | PASS | `7286e4d` |
| ConsumableMaster | 7 | 2 | PASS | `fcb18a3` |
| DropWatcher | 10 | 6 | PASS | `26cc006` |
| ItemSearch | 6 | 6 | PASS | `6168c7f` |
| KickCD | 8 | 6 | PASS_AFTER_FIX | `133270d` |
| LibKa0sSkinTester | 6 | 4 | PASS_AFTER_FIX | `c8ca595` |
| LootHistory | 11 | 3 | PASS | `dd88641f` |
| MultiMeters | 8 | 11 | PASS_AFTER_FIX | `8e426fc` |
| OutfitterReborn | 4 | 4 | PASS | `382b737` |
| PanelMaster | 11 | 7 | PASS | `fb997f1` |
| PartyFrameEnhanced | 7 | 3 | PASS | `8a86cdf` |
| PremadeGroupsFilterExtension | 9 | 6 | PASS | `0b8a844` |
| PrettyChat | 4 | 4 | PASS | `9602e2b` |
| QuickComms | 5 | 4 | PASS_AFTER_FIX | `aefc1d3` |
| RangeMaster | 4 | 3 | PASS_AFTER_FIX | `0a3f2a5` |
| TradeCraft | 5 | 2 | PASS | `b14d543` |

## Also on the branch

- **DropWatcher `26cc006`, DW-FIT (owner report, 2026-12-15).** Auto size never grows the compact window past its own
  height. With no Drops drag, the tallest falls back to the stored height, then to 560, where it used to be 900. Smoke
  COMPACT-17.
- **CharacterLedger `a4a1277`, `63d686c`, `676f21c`, CL-TIP (owner approved option A of the tooltip mockup,
  2026-12-15).** The row tooltips are redesigned. "~" stays, because five skin faces lack U+2248. Crit is never drawn
  below 0%. Smoke SM-ROWTIP-1..6, and eight rows amended.
- **OutfitterReborn OR-3b.** The first-load trigger migration fix was merged to master (`f4eaeb5`) on the owner's
  in-game confirmation.

## Lead check (2026-12-15)

Every addon passes:

- tests on its roster clients, 0 failed;
- luacheck 0/0;
- `libs/LibKa0s` and `tests/_kit` equal to the v1.133.0 tag;
- the committed inventory equals the badge equals the passing count (OutfitterReborn counts its client-only cases,
  as on master);
- a clean tree and a review note.

No authored file is over 1500 lines, apart from PrettyChat's exempt GlobalStrings data. CL-TIP had a lead check and no
separate agent review.

## Left for the owner

- **Deferred rows on older features:** in each addon's `docs/test-sim/2026-12-14/03_FIX_LIST.md`.
- **Library idea, not filed:** several hosts hand-build a test-mode word on a folded title bar. A LibKa0s Fold or
  TestStrip option could carry it.
- **Run incident:** two agents shared a scratch script that regenerated docs in MultiMeters, PremadeGroupsFilterExtension
  and TradeCraft. The lead check found every inventory and badge correct.
- **Smoke:** 97 checks in `06_SMOKE_TESTS.md`.
