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

## Round 1 merged (owner go-ahead, 2026-12-25)

All 20 `feat/2026-12-24-pre-release-remediation` branches merged `--no-ff`, gated on the merge, pushed and
deleted. The CurseForge descriptions were then synced in 19 addons and read back as matching (KickCD was
checked only; its sync waits for its pilot merge).

## Round 2 (branch `feat/2026-12-25-pre-release-remediation-2`)

- **PRR2-LK:** re-vendor LibKa0s v1.142.0 (payload only; adoption candidates deferred), in all 20.
- **PRR2-DOC:** drift the re-check found: 14 dead exports deleted, a `SetAlpha` stub on the Toast stubs
  in DropWatcher, CharacterLedger, CombatTrail and QuickComms, and vendored-tag citations rolled to v1.142.0.
- **PRR2-SMOKE:** CombatTrail's smoke tables converted to a Result column.
- **CombatTrail #14** lowered from high to medium on the owner's ruling (2026-12-25), so it no longer
  blocks under releasing-§2.B9.

### Merged (owner go-ahead, 2026-12-25)

Each merge was gated on the merge result (tests on both clients where dual, luacheck 0/0), pushed, and the
branch deleted locally and on origin.

| Addon | Merge | Retail | Forever | luacheck |
|---|---|---|---|---|
| AbsorbTracker | ba39e48 | 1295 passed | 1295 passed | 0/0 in 103 |
| AuraMaster | b9eb375 | 2733 passed | 2732 passed | 0/0 in 252 |
| BankLedger | 70087b8 | 2020 passed | 1998 passed | 0/0 in 143 |
| CharacterLedger | 7eecbaa | 1438 passed | 1438 passed | 0/0 in 239 |
| CombatTrail | 29c8cc2 | 2060 passed | 2050 passed | 0/0 in 235 |
| ConsumableMaster | 23fdf48 | 1762 passed | 1762 passed | 0/0 in 176 |
| DropWatcher | cac4b8b | 2808 passed | 2696 passed | 0/0 in 281 |
| ItemSearch | a97bb8e | 973 passed | 973 passed | 0/0 in 156 |
| LibKa0sSkinTester | 3f975b5 | 1057 passed | 1057 passed | 0/0 in 90 |
| LootHistory | 92744dd8 | 3574 passed | 3555 passed | 0/0 in 281 |
| MultiMeters | c7aa923 | 2846 passed | n/a | 0/0 in 210 |
| OutfitterReborn | 4e38c7d | 1792 passed | 1819 passed | 0/0 in 217 |
| PanelMaster | 5954aba | 1351 passed | 1351 passed | 0/0 in 98 |
| PartyFrameEnhanced | 75f8f6b | 807 passed | 807 passed | 0/0 in 101 |
| PremadeGroupsFilterExtension | 27c7d89 | 708 passed | n/a | 0/0 in 84 |
| PrettyChat | c5f6e52 | 780 passed | 780 passed | 0/0 in 77 |
| QuickComms | 3450f86 | 2355 passed | 2355 passed | 0/0 in 207 |
| RangeMaster | 303cb56 | 1005 passed | 1005 passed | 0/0 in 127 |
| TradeCraft | 8ae10e0 | 1017 passed | 1017 passed | 0/0 in 140 |
| WhatGroup | b26d90d | 1221 passed | n/a | 0/0 in 82 |

## Owed after round 2

- **The owner, in game:** the per-client load check (B7) and the smoke rows since each tag (B8).
- **KickCD:** re-vendor LibKa0s v1.142.0, then the CurseForge sync.
- Then re-run `/dev-copilot:wow-pre-release-check all` on dev-copilot 2.34.0 for the remaining blockers.

## Round 3 (owner go-ahead, 2026-12-25)

- **PRR3-SMOKE (CombatTrail):** the owner reported CombatTrail working in game. Recorded as "owner
  reported pass (2026-12-25)" on SM-CT-L13 (both clients, the B7 load check) and the 22 checks new since
  2.1.0-release (RM104-106, PL1-11, IC1-7). The helper then reads CombatTrail's B8 blocking list as empty.
  CombatTrail #14 had already been lowered to medium the same day.
- **PRR3-STD:** standard reference v2.139.0 in all 21 addons. The quirks catalogs' text is the same at
  v2.138.0 and v2.139.0, so only the vendored stamps moved; the three-place reference carries no version.
  Branch `feat/2026-12-25-standard-v2-139`, merged `--no-ff`, gated on the merge, pushed, deleted.
- **B11 and LibKa0s v1.142.0:** the library diff v1.141.0..v1.142.0 changes no OnUpdate body, combat
  handler or tooltip fill (opacity and fade settings applied when a frame shows, the WaypointArrow scale and
  sample strip), so the re-vendor adds no perf capture to any addon. The addons' own changes since 2.1.0
  are judged per addon by the next full pre-release check.

| Addon | Merge | Retail | Forever | luacheck |
|---|---|---|---|---|
| AbsorbTracker | a2e73aa | 1295 | 1295 | 0/0 in 103 |
| AuraMaster | 5cdc905 | 2733 | 2732 | 0/0 in 252 |
| BankLedger | 7cd375c | 2020 | 1998 | 0/0 in 143 |
| CombatTrail | 0b67473 | 2060 | 2050 | 0/0 in 235 |
| ConsumableMaster | 976bdae | 1762 | 1762 | 0/0 in 176 |
| DropWatcher | 0d45fbb | 2808 | 2696 | 0/0 in 281 |
| ItemSearch | 98dd687 | 973 | 973 | 0/0 in 156 |
| KickCD | e73d3e6 | 2178 | 2168 | 0/0 in 193 |
| LibKa0sSkinTester | 9ec797e | 1057 | 1057 | 0/0 in 90 |
| LootHistory | ebb5f5e1 | 3574 | 3555 | 0/0 in 281 |
| MultiMeters | 5875a1e | 2846 | n/a | 0/0 in 210 |
| OutfitterReborn | d528b28 | 1792 | 1819 | 0/0 in 217 |
| PanelMaster | eea78c8 | 1351 | 1351 | 0/0 in 98 |
| PartyFrameEnhanced | f2fd1ec | 807 | 807 | 0/0 in 101 |
| PremadeGroupsFilterExtension | affd3f2 | 708 | n/a | 0/0 in 84 |
| PrettyChat | 5cb2ebe | 780 | 780 | 0/0 in 77 |
| QuickComms | 978a8e2 | 2355 | 2355 | 0/0 in 207 |
| RangeMaster | 9c116c5 | 1005 | 1005 | 0/0 in 127 |
| CharacterLedger | 505760a | 1438 | 1438 | 0/0 in 239 |
| TradeCraft | f5dcb16 | 1017 | 1017 | 0/0 in 140 |
| WhatGroup | 4666c0d | 1221 | n/a | 0/0 in 82 |

## Owner rulings, 2026-12-25 (late)

- **Smoke rows since 2.1.0-release: all pass.** Recorded as "owner reported pass (2026-12-25)" on every
  B8-blocking check in the 20 other addons (branch `feat/2026-12-25-owner-smoke`, pushed, unmerged).
- **The load check on each client: all pass.** AuraMaster INSTALL-12 and PanelMaster INSTALL-10 filled
  per client; the other 15 dual-client addons get a `REL-LOAD-1` row (releasing-§2.B7) carrying the
  owner's pass on Retail and WoW Forever (LootHistory's index table names it). Retail-only addons
  (MultiMeters, PGFE, WhatGroup) have no B7.
- **Perf captures (B11): not needed** for this release round.
- Each branch re-read by the release helper: 0 blocking in all 20 once dev-copilot 2.34.1's parser fix is
  applied (`feat/2026-12-25-prerelease-parser`, pushed, unmerged): an escaped `\|` in a table cell
  (KickCD SREV-1) and step text "in the Result:" (PrettyChat PANEL-32) were misread as blank Results.
- Issues filed on request: TradeCraft #7 (mats bar header with a Character / Account toggle),
  ItemSearch #19 (reindex only on change, delta indexing), LootHistory #60 (gold broker and Accountant-style
  window; brainstorm first).

## Owner smoke merged (owner go-ahead, 2026-12-25)

`feat/2026-12-25-owner-smoke` merged `--no-ff` in 20 addons, gated on the merge, pushed and deleted
(CombatTrail's record had already merged with PRR3-STD). dev-copilot 2.34.1 merged 1151aeb.

| Addon | Merge | Retail | Forever | luacheck |
|---|---|---|---|---|
| AbsorbTracker | dd24c36 | 1295 | 1295 | 0/0 in 103 |
| AuraMaster | 426e255 | 2733 | 2732 | 0/0 in 252 |
| BankLedger | 7854998 | 2020 | 1998 | 0/0 in 143 |
| CharacterLedger | b67ded4 | 1438 | 1438 | 0/0 in 239 |
| ConsumableMaster | 9cf0d70 | 1762 | 1762 | 0/0 in 176 |
| DropWatcher | 53e04e0 | 2808 | 2696 | 0/0 in 281 |
| ItemSearch | 196e960 | 973 | 973 | 0/0 in 156 |
| KickCD | ae1cfaa | 2178 | 2168 | 0/0 in 193 |
| LibKa0sSkinTester | 3104f71 | 1057 | 1057 | 0/0 in 90 |
| LootHistory | 9efdb328 | 3574 | 3555 | 0/0 in 281 |
| MultiMeters | bad0bbf | 2846 | n/a | 0/0 in 210 |
| OutfitterReborn | aa44adc | 1792 | 1819 | 0/0 in 217 |
| PanelMaster | fdfb4b8 | 1351 | 1351 | 0/0 in 98 |
| PartyFrameEnhanced | 1192419 | 807 | 807 | 0/0 in 101 |
| PremadeGroupsFilterExtension | acdc618 | 708 | n/a | 0/0 in 84 |
| PrettyChat | 71b9dc9 | 780 | 780 | 0/0 in 77 |
| QuickComms | e9a063a | 2355 | 2355 | 0/0 in 207 |
| RangeMaster | c2c241a | 1005 | 1005 | 0/0 in 127 |
| TradeCraft | 071b1b8 | 1017 | 1017 | 0/0 in 140 |
| WhatGroup | 60c34dd | 1221 | n/a | 0/0 in 82 |
