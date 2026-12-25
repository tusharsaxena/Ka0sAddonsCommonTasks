# 99 — Report: deep sync docs before the release, README first (SD-FIN-10)

Run 2026-12-25. Workflow `wf_134741dc-8fc` (21 sync, 21 README review, 21 verify agents), then
`wf_50942b0b-97d` (held items, 15 apply agents and one independent review), then three review fixes by
the lead. Branch `feat/2026-12-25-sync-docs`; merged on the owner's go-ahead ("go ahead and merge once
the review is clean").

## Per addon

| Addon | Commits on branch | Doc fixes (sync / README / verify) | Verify |
|---|---|---|---|
| AbsorbTracker | 2 | 17 / 6 / 0 | clean |
| AuraMaster | 3 | 6 / 6 / 2 | fixed |
| BankLedger | 4 | 20 / 3 / 0 | clean |
| CharacterLedger | 4 | 9 / 2 / 2 | fixed |
| CombatTrail | 4 | 10 / 5 / 3 | fixed |
| ConsumableMaster | 4 | 17 / 4 / 0 | clean |
| DropWatcher | 4 | 15 / 6 / 1 | fixed |
| KickCD | 3 | 11 / 3 / 2 | fixed |
| LibKa0sSkinTester | 3 | 5 / 4 / 0 | clean |
| LootHistory | 3 | 5 / 3 / 1 | fixed |
| MultiMeters | 3 | 4 / 2 / 3 | fixed |
| OutfitterReborn | 4 | 5 / 7 / 1 | fixed |
| PanelMaster | 3 | 12 / 5 / 0 | clean |
| PartyFrameEnhanced | 2 | 10 / 6 / 0 | clean |
| PremadeGroupsFilterExtension | 4 | 4 / 4 / 0 | clean |
| PrettyChat | 4 | 17 / 4 / 3 | fixed |
| QuickComms | 3 | 14 / 5 / 0 | clean |
| RangeMaster | 3 | 9 / 4 / 0 | clean |
| SearchMaster | 4 | 16 / 5 / 1 | fixed |
| TradeCraft | 3 | 19 / 5 / 0 | clean |
| WhatGroup | 4 | 26 / 2 / 1 | fixed |

Every commit passed the addon's gate (bounded tests per client, luacheck 0/0, the 1500-line cap).

## Held items (41), auto-accepted by the owner

Applied in 15 addons as `SD-FIN-10: held items applied (...)`. Choices worth recording:

- **Dead exports removed:** SearchMaster (SkinPanelIgnored, SkinPanelColor, SkinMonoFont,
  PANEL_FALLBACK, NPC.NeedState), CharacterLedger (Windows/W.ShowAndScrollTo, W.Docks, their helpers
  and the two tests that only exercised them), CombatTrail (LogTable.__reset), DropWatcher
  (NS.HasWidgets, tests moved to NS.MakeDropdown).
- **Kept as test seams, documented:** PrettyChat SessionSummary, QuickComms Compat IsForever,
  RangeMaster Ticker, LibKa0sSkinTester CoreSetup export.
- **Code change:** PremadeGroupsFilterExtension Blocklist.IsBlocked takes IsEmpty's fast path, with a
  new test (709 cases).
- **Changed from the proposal:** CombatTrail's README keeps "(or open Edit Mode)": WoW Forever has Edit
  Mode (LaneAnchor registers its callbacks ungated; the Forever port reports and PFE's Forever smoke
  rows show it).
- **No change by their own proposal:** AbsorbTracker history comments, Item Search mentions in smoke
  rows and migration notes (the record), TradeCraft's README line (would pass 1250 Usage words).
- **ConsumableMaster:** 23 "Owed from" paragraphs whose checks all passed were removed; 5 that still
  name owed or blank checks stay (BAR-47, BAR-49, MACRO-25, PANEL-36, POISON-15, SLASH-20, SKIN-51).
- **Noted, not a doc fix:** LootHistory `modules/Browser.lua` (1494 lines) and `modules/FarmDetails.lua`
  (1497) sit at the 1500-line cap; peel one before the next feature work there.

## Review

Independent review of the 15 held-item commits: one medium finding (PremadeGroupsFilterExtension test
inventory and badge left at 708) and three nits, fixed by the lead (PGFE 2f6c35f, ConsumableMaster
4255c07, BankLedger e8fb3e4); PGFE's double `store()` read on a non-empty list was left as is.

## Not done

- CurseForge descriptions not synced (owner ruling); they are stale copies of the READMEs.
- No tags, no version bumps.
