# Pre-release check of every roster addon (2026-12-24)

The owner ran `/dev-copilot:wow-pre-release-check all` (dev-copilot 2.33.0, standard v2.138.0) and ruled "Auto accept all of your findings and suggested remediations, and file github issues for the ones deferred to later". The check itself is read-only. The fixes ran as separate steps:

- workflow `wf_f2395e50-7d4`: the check, one agent per addon, then B14 (CurseForge) one addon at a time in the shared browser;
- workflow `wf_6ed7ae4a-333`: the fixes, on `feat/2026-12-24-pre-release-remediation` in 20 addons. KickCD was left out because the settings pilot was building on its branch;
- the lead: the gate re-run, the DropWatcher perf bisect, the pushes, and the issues.

## Verdicts at check time

| Addon | Blank smoke rows (B8) | Proposed | Issue filed for owed items |
|---|---|---|---|
| AbsorbTracker | 13 | 2.1.1 | https://github.com/tusharsaxena/AbsorbTracker/issues/35 |
| AuraMaster | 24 | 2.1.1 | https://github.com/tusharsaxena/AuraMaster/issues/30 |
| BankLedger | 11 | 2.2.0 | https://github.com/tusharsaxena/BankLedger/issues/25 |
| CombatTrail | 20 | 2.1.1 | https://github.com/tusharsaxena/CombatTrail/issues/15 |
| ConsumableMaster | 32 | 2.1.1 | https://github.com/tusharsaxena/ConsumableMaster/issues/52 |
| DropWatcher | 20 | 2.2.0 | https://github.com/tusharsaxena/DropWatcher/issues/25 |
| ItemSearch | 146 | 2.2.0 | https://github.com/tusharsaxena/ItemSearch/issues/18 |
| KickCD | 21 | 2.1.1 | https://github.com/tusharsaxena/KickCD/issues/40 |
| LibKa0sSkinTester | 13 | 2.2.0 | https://github.com/tusharsaxena/LibKa0sSkinTester/issues/2 |
| LootHistory | 19 | 2.2.0 | https://github.com/tusharsaxena/LootHistory/issues/59 |
| MultiMeters | 39 | 2.1.1 | https://github.com/tusharsaxena/MultiMeters/issues/63 |
| OutfitterReborn | 20 | 2.1.1 | https://github.com/tusharsaxena/OutfitterReborn/issues/5 |
| PanelMaster | 14 | 2.1.1 | https://github.com/tusharsaxena/PanelMaster/issues/58 |
| PartyFrameEnhanced | 11 | 2.2.0 | https://github.com/tusharsaxena/PartyFrameEnhanced/issues/18 |
| PremadeGroupsFilterExtension | 5 | 2.1.1 | https://github.com/tusharsaxena/PremadeGroupsFilterExtension/issues/30 |
| PrettyChat | 9 | 2.1.1 | https://github.com/tusharsaxena/PrettyChat/issues/26 |
| QuickComms | 31 | 2.1.1 | https://github.com/tusharsaxena/QuickComms/issues/26 |
| RangeMaster | 13 | 2.1.1 | https://github.com/tusharsaxena/RangeMaster/issues/22 |
| CharacterLedger | 24 | 2.1.1 | https://github.com/tusharsaxena/CharacterLedger/issues/22 |
| TradeCraft | 23 | 2.2.0 | https://github.com/tusharsaxena/TradeCraft/issues/6 |
| WhatGroup | 5 | 2.1.1 | https://github.com/tusharsaxena/WhatGroup/issues/25 |

Every addon was blocked at check time. The common blockers:
- B2 (LibKa0s v1.140.1 against v1.141.0) and B3/B6 (standard v2.137.0 against v2.138.0), in all but ItemSearch;
- B8 (blank in-game checks), in every addon;
- B11 (hot paths changed with no fresh capture), in most;
- B14: every published addon's CurseForge description is an older copy of its README. That is the only field that differs. LibKa0sSkinTester is unpublished and was not evaluated;
- B5 was not evaluated in four addons. The owner confirmed Live Retail is 120107 (2026-12-25), which is what every TOC already carries;
- B9 in CombatTrail: #14 is an open high-severity bug.

## Fixes (branch `feat/2026-12-24-pre-release-remediation`, pushed, unmerged)

- **PRR-LK:** re-vendor LibKa0s v1.141.0, in 19 addons. Adoptions: none recommended. ForeverDB.IsToy was declined where it would force `LibKa0s forever: yes`.
- **PRR-STD:** standard reference v2.138.0, in all 20.
- **PRR-DOC:** sync-docs drift fixes, in 17. AbsorbTracker, OutfitterReborn and LibKa0sSkinTester had none.
- **PRR-B10:** ItemSearch, an upgrade test from the 2.1.0 store to schema v6.
- **PRR-SMOKE:** a dual-client load check row with blank Results, in AuraMaster (INSTALL-12) and PanelMaster.
- **CombatTrail:** the dead export `Results.MarkDirty` removed, inside its PRR-DOC.
- **DropWatcher perf:** `tests/perf.lua` fails on master as well, with the same three Insights overs in api and frames. The bisect over the master export and each branch commit gives identical figures. The cause is a wall-clock dependence in `tests/perf_ceilings.lua`, the same class as DW-16. It is being fixed as PRR-PERF.

**The lead's gate re-run (2026-12-25):** tests on both clients where dual, luacheck and perf all pass in 19 addons (totals in the session scratchpad `prc/gate/`). DropWatcher failed only on the perf overs above.

## Owed

- **The owner:** in-game checks (B7/B8), perf captures (B11) and screenshots (W3). One issue per addon, linked in the table above.
- **After the merge:** the CurseForge description sync (`/dev-copilot:wow-update-curseforge-project apply`), owner pre-approved. Then re-run the check.
- **KickCD:** its B3/B6/B13 fixes are folded into the settings pilot branch.
