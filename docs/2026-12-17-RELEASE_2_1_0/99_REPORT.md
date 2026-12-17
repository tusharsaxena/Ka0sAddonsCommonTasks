# Release 2.1.0: execution record (2026-12-17)

All 21 roster addons were released at 2.1.0. Twenty publish to CurseForge; LibKa0sSkinTester is tagged but never published.

## REL-GATE

The first gate run (`--release 2.1.0`, plus the Forever headless run for Retail+Forever addons) was **refused** in 15 addons:

- 56 functions over CCN 15 in 14 addons (there were none at 2.0.0, and the commit gate does not measure complexity);
- perf ceilings broken in AbsorbTracker (`appearancePass`), PremadeGroupsFilterExtension (`combatEvents`) and QuickComms (`padRebuild12`);
- lizard blind in BankLedger `tests/test_fade.lua`.

The evidence is in `inputs/gate-run-1-refused/<Repo>/` (manifest, CCN warnings, perf.txt). The refused bundles were removed from the addon trees before re-gating, so each addon carries one 2.1.0 release bundle.

The owner chose "fix all, then release". The fixes went in as `REL-FIX:` commits, behaviour-preserving and green on every client:

| Addon | REL-FIX | What |
|---|---|---|
| AbsorbTracker | ffd8e95 | 3 CCN splits. `appearancePass` re-pinned: 258 calls (the fade's IsProtected check, LibKa0s#98); byte ceiling 318 → 88 after two counting-proxy artifacts were fixed |
| BankLedger | 50510e3 | blind file fixed (table hoisted out of a `for` header); 2 CCN splits |
| CharacterLedger | 5e8785a | 13 CCN splits |
| CombatTrail | 3473216 | 1 CCN split |
| ConsumableMaster | 944f7d7 | 3 CCN splits |
| DropWatcher | 4e78326 | 2 CCN splits |
| KickCD | 1d2cdf2 | 1 CCN split |
| LootHistory | aec31f15 | 8 CCN splits |
| MultiMeters | 80ea5ee | 2 CCN splits |
| PartyFrameEnhanced | c206366 | 1 CCN split |
| PremadeGroupsFilterExtension | f544fb7 | perf: a mock artifact (the fader read `IsProtected` on a mock frame without one); ceiling unchanged |
| QuickComms | b3edb05 | perf fixed in code (V.Choose/V.Any, R.Matches): padRebuild12 now below the 2.0.0 figure; 4 CCN splits |
| RangeMaster | 33bf921 | 1 CCN split |
| TradeCraft | 75a808e | 6 CCN splits |
| WhatGroup | 9e3e85f | 1 test-case split |

Re-gate: all six gates passed in all 21 (lint 0/0, 0 failed, perf pass or the documented skip (PanelMaster has no perf.lua; BankLedger and PrettyChat are under the performance-§12 exemption), CCN warnings 0, blindFiles 0, crashedFiles 0). The Forever headless run was green for every Retail+Forever addon.

## REL-BUMP

Each addon has a `REL-BUMP: Release 2.1.0` commit: the TOC and version constants, a new Version History row dated 2026-12-17, the release bundle with `ANALYSIS.md` (Preview and simulation: **Refreshed**, owner answer; showcase staleness recorded), and the RESULTS.md watch list.

## REL-MERGE

`feat/2026-12-17-release-2.1.0` was merged `--no-ff` into `master` and pushed in all 21. The branches were deleted (never pushed).

## REL-CF

`/dev-copilot:wow-update-curseforge-project all`. Only the description differed, in all 20 published projects: name, slug, summary, categories, license, source, relations, GitHub link and logo matched. Wiki and donation were unread (not exposed by the read endpoints) and so not written. The owner approved applying all 20. Every description now reads back the same as master's README. Four (LootHistory, MultiMeters, RangeMaster, TradeCraft) did not stick on the first batch: a stale "saved" toast let the loop move on mid-save. They were redone one at a time and verified. Word diffs are in `cf-description-diffs.md`.

OutfitterReborn rename reminder: the CurseForge source URL and GitHub link already name `tusharsaxena/OutfitterReborn`. The GitHub packager webhook is keyed by project id and its last delivery returned 200. Nothing is left to switch.

## REL-TAG and REL-PUSH

An annotated `2.1.0-release` ("Release 2.1.0") was created on each master merge commit. All 21 tags were pushed in parallel within 17:57:12–17:57:15 UTC, and every remote tag matches the local one.

## Follow-ups (not blocking, recorded in each addon's RESULTS.md / ANALYSIS.md)

- **Accepted ×3** (owed a split or a tracked deviation ID, anti-pattern #53):
  - AuraMaster `modules/Anchors_Snap.lua`
  - BankLedger `tests/test_browser.lua`, `tests/test_profiles.lua`
  - ConsumableMaster `tests/test_settingsui.lua`, `tests/wow_mock.lua`
  - DropWatcher `locales/enUS.lua`, `modules/WindowCells.lua`, `modules/WindowGroup.lua`, `tests/test_window_group.lua`, `tests/test_window_shell.lua`
  - LootHistory `settings/Schema.lua`, `tests/test_browsertable.lua`, `tests/test_database.lua`
  - PanelMaster `tests/test_slash.lua`
  - QuickComms `tests/test_library.lua`, `tests/test_pad.lua`, `tests/test_page_groups.lua`, `tests/wow_mock.lua`
  - RangeMaster `modules/Container.lua`, `tests/test_range.lua`, `tests/test_settings_containers.lua` (×3 if the refused 2.0.0 attempt counts)
  - WhatGroup `tests/test_libka0s.lua`
- **Near the 1500 cap:**
  - LootHistory `modules/FarmDetails.lua` (1495)
  - QuickComms `modules/Library.lua` (1494)
  - CharacterLedger `modules/Journal.lua` (1493)
  - DropWatcher `modules/Window.lua` (1 line under its test pin)
- **Owed splits:**
  - AuraMaster AMS-14 (`settings/Schema.lua`, overdue)
  - ItemSearch `modules/ItemSearchWindow.lua` (1357, past its 1250 split line)
  - TradeCraft `core/Compat.lua` and `modules/RecipeList.lua` peels
- **At CCN 15** (one branch from failing the next gate): PartyFrameEnhanced `syncEvents`, WhatGroup `reloadProfile`.
- **Perf:**
  - PartyFrameEnhanced `settingsDrag` bytes doubled (no ceiling)
  - QuickComms `dialOpenClose` +480 B/iter (under its ceiling)
- **Showcases are stale** in every addon that has one (4 to 37 UI commits since capture).
