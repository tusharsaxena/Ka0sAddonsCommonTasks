# Test/sim re-look rulings (lead's judgement, 2026-12-26)

The owner asked to regenerate test/sim data for every roster addon and said "use your best judgement for
this, dont wait for my approval". Phase 1 bundles: `<Addon>/docs/test-sim/2026-12-26/`. Rule used: take
every P1 and P2 and every cheap P3 that adds a test or fixes a real defect; defer the held "large" sample
states (a new state word, M) and anything needing a library change; never clear an owner's pass for a
wording-only change.

| Addon | Taken | Deferred / not taken |
|---|---|---|
| AbsorbTracker | TS-1 | |
| AuraMaster | (nothing proposed) | TS2-4, TS-6, TS-7 stay deferred |
| BankLedger | | TS-1 Deferred to LibKa0s#171 (ExportWindow marker); TS-2 (wording, would clear a pass), TS-3 (held large sample) |
| CombatTrail | TS-1 (12.1.7 season gear), TS-2, TS-3 | TS-1's Retail stats block (`modules/MockFights.lua:62-64`; no DB2 source for 12.1.7 stat values) |
| ConsumableMaster | (nothing proposed) | |
| DropWatcher | TS-1 | |
| KickCD | TS-1 to TS-6 | |
| LibKa0sSkinTester | | TS-1, TS-2 (optional specimens) |
| LootHistory | TS-2 (wording, pass stands), TS-3 (12.1.7 season currency) | TS-1 + TS-4 (held large sample), export marker per LibKa0s#171 |
| MultiMeters | TS-31 | TS-30 Deferred to LibKa0s#171 |
| OutfitterReborn | TS-1 | CO-1 stays deferred |
| PanelMaster | TS-1 | |
| PartyFrameEnhanced | (nothing proposed) | |
| PremadeGroupsFilterExtension | TS-1 (title wording in steps; Results kept with an amendment note, DIAG-6 already covers the new title) | |
| PrettyChat | (nothing proposed) | |
| QuickComms | TS-1 (combat-edge rebuild bug, fix + case), TS-2 | |
| RangeMaster | TS-1 (refuse the picker during a sweep), TS-2, TS-3 | |
| SearchMaster | TS-1 to TS-6 (all recommendations yes) | |
| CharacterLedger | TS-1 (relabel the arrow), TS-2 | |
| TradeCraft | TS-1 (`MB.Weigh`), TS-2 (skill 120), TS-3 | |
| WhatGroup | (nothing proposed) | |

Step 1b per addon: *Refreshed* where a row was taken, *Current* where nothing was proposed (citing the
bundle), and BankLedger and MultiMeters *Refreshed* with the export marker Deferred to LibKa0s#171.

## After Phase 2 (2026-12-26)

- Reviews: 12 of 14 clean. Fixed by the lead: SearchMaster's sample toy row (Orb of Deception, quality 3 and
  class 4 per ForeverDB; `d2605ed`) and RangeMaster's PRESET-7 row cut off from the Pending sign-off table
  (`7825e6a`).
- Noted, not taken: LootHistory's sample Holdings give Hero Mistcrest up to about 2,400 while the client caps
  it at 100 (`modules/TestData.lua:173`); settings copy still names Valorstones as an example.
- **New smoke rows: owner ruled them passed** (AskUserQuestion answer "Rule them passed", 2026-12-26):
  CharacterLedger SM-TS-22; CombatTrail SM-CT-M26, SM-CT-M16; KickCD SIM-32, SIM-33; LootHistory TM-5;
  OutfitterReborn TSM-OR-13; QuickComms PAD-36; RangeMaster PRESET-7; TradeCraft TEST-10, TRACK-11;
  SearchMaster NS-TM-2, NS-TM-6, NS-TM-7, WH-10.
- Order: releasing-§2.B1 needs the default branch, so each `feat/2026-12-26-release` merges to master and
  pushes before its bump; the bump commits on master.
