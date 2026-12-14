# 2026-12-13 issue batch and minimize rollout: summary

Finalized 2026-12-14. Bundle: `GIT/Ka0sAddonsCommonTasks/docs/2026-12-13-ISSUE_BATCH/` (full plan, items, rulings and the live smoke sheet).

## What landed

- **Merged and pushed:** branch `feat/2026-12-13-issue-batch` merged `--no-ff` into `master` in 24 repos (LibKa0s, WowAddonStandards, 21 addons, Ka0sAddonsCommonTasks), pushed, and the branch deleted locally and on GitHub. Each merge result is byte-identical in tree to the branch head that passed its gate.
- **Tags pushed:** LibKa0s `v1.132.0` (the issue batch) and `v1.133.0` (the minimize/expand console mark). The standard is at v2.132.0 on master (no tag, as with v2.127 to v2.131).
- **No addon version bumped, no addon tagged, no release cut.**
- **Issues closed:** 64, listed per repo below. Left open by design: DropWatcher#15 (needs a Curio drop) and LootHistory#16 (needs an item refund capture).
- **Smoke:** 448 checks in the sheet below: 1 passed so far, 0 failed, 447 still to run.

## Changes per repo

Each line is one commit on the merged branch, oldest first. The ID before the colon is the batch item: `RV-`/`RV133-` re-vendor LibKa0s, `MIN-` adds the minimize mark, `TB-` removes the hide-title-bar setting, `-REV`/`-M6REV` are the independent review's fixes.

| Repo | Merge commit | Commits | Issues closed |
|---|---|---|---|
| LibKa0s | `c0f12ea0` | 15 | #135, #136, #137, #138, #139 |
| WowAddonStandards | `8980ee5` | 4 | #31 |
| AbsorbTracker | `5e83bb8` | 13 | #2, #3, #4, #6, #8, #9, #15 |
| AuraMaster | `9e6cadd` | 5 | - |
| BankLedger | `83a8737` | 7 | - |
| CharacterLedger | `2c53f7c` | 11 | #12, #20, #21 |
| CombatTrail | `52b5a5a` | 8 | - |
| ConsumableMaster | `376d7d9` | 5 | #51 |
| DropWatcher | `37da89e` | 10 | #7, #9, #16, #23 |
| ItemSearch | `eb31713` | 11 | #7, #9 |
| KickCD | `22e62f3` | 7 | #5, #35 |
| LibKa0sSkinTester | `0cad545` | 6 | - |
| LootHistory | `e36b0fff` | 17 | #53, #54, #55, #56, #57, #58 |
| MultiMeters | `606e663` | 10 | #61, #62 |
| OutfitterReborn | `e6a7e54` | 11 | #1, #2, #3, #4 |
| PanelMaster | `86b78d6` | 7 | #2, #5, #8, #13 |
| PartyFrameEnhanced | `9341e24` | 12 | #4, #5, #6, #7, #8, #13, #16 |
| PremadeGroupsFilterExtension | `8988e9a` | 7 | #3, #27, #28 |
| PrettyChat | `fb63bca` | 8 | #20, #21, #22, #23 |
| QuickComms | `b32e612` | 16 | #1, #3, #8, #23, #24, #25 |
| RangeMaster | `19c0f9e` | 5 | #10, #14 |
| TradeCraft | `3acef02` | 13 | #5 |
| WhatGroup | `170f749` | 4 | - |

### LibKa0s

- LK-138: the sample "you" (Sim minor 9) and the kit's real-name check (revision 75)
- LK-137: a stock minimize mark and a fold helper (WidgetsHeader minor 5)
- LK-136: a perf capture names its client, and on Forever its whole player (Perf minor 19)
- LK-135: the Lock frame preview sentence names the player's own content (OptionsComposeMaster minor 3)
- LK-FP: a frame picker peeled from Aura Master (WidgetsFramePick minor 1)
- LK-TABS: a muted tab, a grayed label for a switched-off section (OptionsTabs minor 19)
- LK-EUI: an EllesmereUI-painted checkbox keeps its inset and hover (SkinEUI minor 5)
- LK-REV: a frame pick always hands the keyboard on; the real-name recorder reaches metatable methods
- LK-TAG: v1.132.0
- LK-TAG: v1.132.0's release record (bundle 20261213-225640, ANALYSIS, RESULTS row, release-notes line)
- LK-139: characterization before the console fold (console body shown, no mark on copy or step panel)
- LK-139: the debug console folds to its title bar (DebugLogWindow minor 6)
- LK-139: v1.133.0
- LK-139: v1.133.0's release record (bundle 20261214-102353, ANALYSIS, RESULTS row, release-notes lines)
- LK-139: releasing.md lists minimise and expand as host-declared icons for the console's mark

### WowAddonStandards

- STD-136: v2.131.1, perf playbook reads the capture's client and Forever identity; preview-mode unlock sentence scoped
- LK-REV: options-ui-§15 quotes LibKa0s v1.132.0's Lock frame preview sentence
- STD-31: v2.132.0, every titled window folds through the stock minimize mark; a title bar is never player-hideable
- STD-31: preview-mode's minimized-window marker bullet drops the hidden title bar D3 retires

### AbsorbTracker

- RV-AT: re-vendor LibKa0s v1.132.0
- RV-AT: LibKa0s#135 rows S-1, S-3, S-7
- AT-9: per-bar Frame strata on Appearance > Size and position > Layer
- AT-3: per-bar Border offset on Appearance > Bar > Border
- AT-4: per-bar Fill direction on Appearance > Bar > Fill
- AT-2: per-bar Text position and offsets on Appearance > Text
- AT-15: per-bar Bar maximum on Appearance > Bar > Fill
- AT-8: Player, Target and Focus heal absorb bars
- AT-6: attach a bar to another frame, with a frame picker, anchor points and offsets
- AT-REV: strata tooltip names the heal-absorb link source; stale counts
- AT-8: the heal-absorb bars' red-purple default fill is approved by the owner (2026-12-14)
- RV133-AT: re-vendor LibKa0s v1.133.0
- AT-M6REV: DIAG-2 counts the console's five marks, settings included

### AuraMaster

- RV-AM: re-vendor LibKa0s v1.132.0
- RV-AM + LK-FP: the frame picker is LibKa0s-Widgets' FramePick
- RV-AM + AM-REV: LibKa0s#135 AuraMaster rows S-3 and S-4 (finished after the reboot)
- AM-REV: the stand-down stops only this addon's frame pick
- RV133-AM: re-vendor LibKa0s v1.133.0

### BankLedger

- RV-BL: re-vendor LibKa0s v1.132.0 (kit revision 75)
- RV-BL: the sample "you" in sim and the session preview (LibKa0s#138), BL-LG-1
- BL-REV: SESS-21 and SIM-19 check what the windows draw
- RV133-BL: re-vendor LibKa0s v1.133.0
- MIN-BL: characterize both windows before the fold
- MIN-BL: the ledger and session windows fold to their title bar
- BL-M6REV: an expand repaints the Insights pane

### CharacterLedger

- RV-CL: re-vendor LibKa0s v1.132.0; LibKa0s#138 real-name check; LibKa0s#135 rows
- CL-21: peel tools/seeds/seeds.py under the 1500-line cap (#21)
- CL-12: profession specializations on Forever (#12)
- CL-20: explain every stat and weapon skill value in the row tooltip (#20)
- CL-REV: test-mode level and defense in the spec and stat tooltips; docs counts
- SM-SPEC-8: passed (owner, 2026-12-14); Norzsh keeps the Journeyman Blacksmithing label
- RV133-CL: re-vendor LibKa0s v1.133.0
- MIN-CL: characterize the windows before the fold
- MIN-CL: every titled window folds through the stock minimize mark
- TB-CL: the title bar can no longer be hidden
- CL-M6REV: a folded window's drag saves its point by its top-left

### CombatTrail

- RV-CT: re-vendor LibKa0s v1.132.0
- RV-CT: no real name in test mode or the sim (LibKa0s#138); retire Global font scale and fix the chips default (LibKa0s#135 CT S-1, RM-1)
- RV-CT: the v1.132.0 re-vendor bundle and the v1.131.1 span bundle
- CT-REV: the footer names a character with no spec name (Identity.WhoLine)
- RV133-CT: re-vendor LibKa0s v1.133.0
- MIN-CT: characterization before the fold (body, footer, grip and saved size of each adopting window)
- MIN-CT: the minimize mark folds the DPS HUD, Race, Results and Combat Sequence windows
- TB-CT: the title bar can no longer be hidden

### ConsumableMaster

- RV-CM: re-vendor LibKa0s v1.132.0
- RV-CM: LibKa0s#135 RV130-1, combat refusals say "not run"
- CM-51: spec-aware stat priorities on WoW Forever, keyed by talent tree; Druid fixed
- CM-REV: hold a Forever talent event that lands in combat until regen
- RV133-CM: re-vendor LibKa0s v1.133.0

### DropWatcher

- RV-DW: re-vendor LibKa0s v1.132.0
- RV-DW: test mode and the simulator draw the sample "you", never your name
- DW-16: pin the insightsCompute perf scenario to a fixed clock
- DW-7: loot-spec reminder on entering an instance (issue #7)
- DW-9: Card style setting for the compact cards, with a live preview (issue #9)
- DW-23: fit the compact view to its drops (issue #23)
- DW-15: pre-check the owed smoke rows against the round sign-offs (issue #15)
- DW-REV: drop a duplicated comment line over CompactHistory's layout
- RV133-DW: re-vendor LibKa0s v1.133.0
- MIN-DW: the main window folds through the stock minimize mark and one LibKa0s Fold

### ItemSearch

- RV-IS: re-vendor LibKa0s v1.132.0
- RV-IS: test mode never draws the player's real name (LibKa0s#138, kit 75)
- RV-IS: LibKa0s#135 rows IS-SD-1, IS-SD-2, IS-SD-3
- IS-9: name each quest's relation in the tooltip and the window (ItemSearch#9)
- IS-7: pick each section heading's icon, the tooltip's and the window's (ItemSearch#7)
- IS-7: draw the heading icon's tint without a typed color (the skin-values gate)
- IS-REV: raise the hover byte ceilings for IS-9's default Reward from line; vendored versions in the docs
- RV133-IS: re-vendor LibKa0s v1.133.0
- MIN-IS: characterization before the window's fold (body, grip and saved geometry)
- MIN-IS: the Item Search window folds to its title bar (stock minimize mark and one Fold)
- IS-M6REV: a folded window in test mode keeps the mode word in its title; vendored version in the docs

### KickCD

- RV-KC: restore the two KickCD quirks sections the CS-00 restamp dropped (LibKa0s#135 KC-SD-1)
- RV-KC: re-vendor LibKa0s v1.132.0, pin no real name in test or sim, Needs tails (LibKa0s#135, #138)
- KC-35: a large Text Label font grows up, never down into the icon grid
- KC-5: track the player's own items beside the spells (KickCD#5)
- KC-REV: Retail item links, secret-first item reads, item signature reset
- KC-5: the architecture-§5 re-check for itemID is confirmed by the owner (2026-12-14)
- RV133-KC: re-vendor LibKa0s v1.133.0

### LibKa0sSkinTester

- RV-ST: re-vendor LibKa0s v1.132.0
- ST-REV: the real-name guard reads the showroom's font strings, so it can fail
- RV133-ST: re-vendor LibKa0s v1.133.0
- MIN-ST: characterization before the showroom's fold
- MIN-ST: the showroom folds to its title bar through the stock minimize mark
- ST-M6REV: the showroom's combat fold case can see a refusal

### LootHistory

- RV-LH: re-vendor LibKa0s v1.132.0
- RV-LH: the sample "you" in test and sim labels (LibKa0s#138)
- RV-LH: LibKa0s#135's Loot History rows (RV130-SF-1, RM-1, SD-3, SD-4)
- LH-58: Fish caught counts every catch, window or not (#58)
- LH-55: Open in Loot History lists exactly the item, not a name substring (#55)
- LH-57: Item and appearance toasts show the item's own icon (#57)
- LH-54: Farm Insights gets its own header tab; Insights reads History Insights (#54)
- LH-53: Farm sessions list: Vendor / AH switch, groups by zone/day/week, blue star for the best overall (#53)
- LH-56: Holdings tab laid out around who holds how many, and where (#56)
- LH-FK: Kills tab in the farm session Details window
- LH-16: smoke row CAP-41 to capture an item-returning refund (#16)
- LH-REV: Kills tab Group by is a schema row, settings.farm.killsGroup
- LH-FK: the farmGain perf ceiling (368) is approved by the owner (2026-12-14)
- RV133-LH: re-vendor LibKa0s v1.133.0
- MIN-LH: characterization before the History and Details window folds
- MIN-LH: the History and Details windows fold to their title bars
- LH-M6REV: a drag of a folded window saves the expanded window's top

### MultiMeters

- RV-MM: re-vendor LibKa0s v1.132.0; the sim draws the sample "you" (LibKa0s#138)
- RV-MM: every Header row says it needs Show title bar (LibKa0s#135 MM-RV130-1)
- MM-137: minimize on LibKa0s' stock mark and one W.Fold per window (LibKa0s#137)
- MM-62: rows slide to a new rank, fade in and out, and pulse a changed cell (#62)
- MM-62: the change pulse wears the skin's text.highlight; the hub counts Row_Anim.lua
- MM-61: an Insights window explains a finished segment, out of combat only (#61)
- MM-REV: an open Insights window rebuilds once per end-of-pull burst
- MM-137: the minimize mark turns only on a fold or an expand (applyConfig perf)
- RV133-MM: re-vendor LibKa0s v1.133.0
- TB-MM: the title bar can no longer be hidden

### OutfitterReborn

- RV-OR: re-vendor LibKa0s v1.132.0 (kit revision 75); real-name guard over test mode; PROBE P25 marker
- OR-4: drop the quick-slot click-to-open; no Blizzard flyout function called from addon code (#4)
- OR-2: Forever window key opens a closed sheet through a secure micro-button click (#2)
- OR-1: WoW Forever outfits hold the ammo slot, opt-in per outfit (#1)
- OR-3: audit every trigger per client, regroup the picker, migrate stored triggers (#3)
- OR-REV: no empty marker in the ammo slot; spent ammo is not a hand swap
- OR-D10: every spell rank matches on WoW Forever (owner ruling D10, 2026-12-14)
- OR-D10: validate-seeds reject rule admits superseding forms, as the Dire Bear Form accept does
- RV133-OR: re-vendor LibKa0s v1.133.0
- MIN-OR: characterization before the outfit bar's fold
- MIN-OR: the outfit bar folds to its band through the stock minimize mark

### PanelMaster

- RV-PM: re-vendor LibKa0s v1.132.0
- PM-8: animate the mouseover fade instead of snapping (#8)
- PM-5: preview the editor's geometry sliders live, one write per gesture (#5)
- PM-2: an optional text label inside a panel (#2)
- PM-13: attach a panel to a target frame, with per-side padding (#13)
- PM-REV: a label face is refused only on an error or false, not on nil
- RV133-PM: re-vendor LibKa0s v1.133.0

### PartyFrameEnhanced

- RV-PFE: re-vendor LibKa0s v1.132.0; the stand-in draws the sample "you"
- PFE-16: Cast Bars > Icon: dim Icon side while Show spell icon is off
- PFE-4: draw empowered-cast stage marks on cast bars
- PFE-6: show the cast's target on the cast bar
- PFE-8: attach the player's row to PlayerFrame on Blizzard's classic party layout
- PFE-13: fade elements by their own range check, with an opacity per feature
- PFE-7: show harmful auras and the target of target on target frames
- PFE-5: per-unit style overrides with a Style for banner on each feature page
- PFE-REV: stage marks fail closed on a secret bar width; test inventory and badge caught up
- PFE-7b: remove the target frames' auras (owner ruling); keep the target of target
- PFE-7b: v8 drops a target units table its deletion empties
- RV133-PFE: re-vendor LibKa0s v1.133.0

### PremadeGroupsFilterExtension

- RV-PGFE: re-vendor LibKa0s v1.132.0; real-name guard on test mode; Clear tooltip (LibKa0s#135)
- PGFE-28: accent ring and square on the panel's checkboxes beside PGF's EllesmereUI skin
- PGFE-27: presets also save and restore Premade Groups Filter's own Dungeons settings
- PGFE-3: leader blocklist (Block leader menu entry, pgfe_blocked, Blocked Leaders page, /pgfe block|unblock|blocklist)
- PGFE-REV: SKIN-60 no longer expects a hover wash on the panel's checkboxes
- RV133-PGFE: re-vendor LibKa0s v1.133.0
- MIN-PGFE: the filter panel keeps its chevron (ruling D1, B), recorded and guarded

### PrettyChat

- RV-PC: re-vendor LibKa0s v1.132.0
- RV-PC: pin /pc test under the kit's real-name check (LibKa0s#138)
- PC-20: Categories: show the gate notice only when a master gate is closed
- PC-21: Categories: gray the tab of a category whose Enable is off
- PC-22: Categories: Test this category beside each Enable <Category>
- PC-23: restyle the skill-up line and other progression lines (issue #23)
- PC-REV: regenerate the test inventory and badge for PC-23's case; index RV-132
- RV133-PC: re-vendor LibKa0s v1.133.0

### QuickComms

- RV-QC: re-vendor LibKa0s v1.132.0
- RV-QC: a preview draws {me} as the sample "you" (LibKa0s#138)
- QC-25: IconBrowserSetup comments describe the library lease, not IB:New
- QC-1: callout wordings, one picked at random on each send
- QC-1: test mock uses the US spelling (labeled), the prose gate
- QC-3: callout cooldown, enforced in the click wrap, with a radial sweep
- QC-23: built-in Raid marks set, Clear mark, in the library only
- QC-24: built-in Pings set, ping-only, in the library only
- QC-8: a fifth callout action, Macro: the player's own macro lines, baked last
- QC-REV: a cooldown length changed mid-sweep reads the same on both halves
- QC-REV: schema.md names callout.cooldown and the marker's -1 none and 0 Clear mark
- QC-23b: Raid marks and Pings on a fresh profile's pad and dial
- QC-8: the owner ratifies the anti-pattern #20 deviation; /run stays allowed (2026-12-14)
- RV133-QC: re-vendor LibKa0s v1.133.0
- MIN-QC: characterization before the pad's stock minimize mark
- MIN-QC: the Comms Pad folds behind the library's stock minimize mark

### RangeMaster

- RV-RM: re-vendor LibKa0s v1.132.0 (kit revision 75); General's Defaults keeps the skin picker seen
- RM-10: unit-frame providers for ElvUI and Shadowed Unit Frames
- RM-14: spell chip list editor, a list per class
- RM-REV: CONT-17's name step no longer adds a spell already listed; docs name the ElvUI/SUF limits
- RV133-RM: re-vendor LibKa0s v1.133.0

### TradeCraft

- RV-TC: re-vendor LibKa0s v1.132.0
- RV-TC: test mode never draws the player's real name (LibKa0s#138, kit 75)
- RV-TC: Use class color beside the Mats bar's backdrop and border swatches (LibKa0s#135 S-2)
- RV-TC: LibKa0s#135 G-31-follow-up and SD-1; the v1.132.0 bundle's summary
- TC-5: reagent badges draw prices in coins; a gathered mat shows its auction value
- TC-REV: test inventory and badge carry TC-5's three cases; testing.md and module-map name v1.132.0
- TC-39: recipe names keep their difficulty color with no hover
- TC-39: smoke ROWS-19 passed in game (owner, 2026-12-14)
- Merge master into feat/2026-12-13-issue-batch: TC-39 as merged (smoke table keeps the branch's rows)
- RV133-TC: re-vendor LibKa0s v1.133.0
- MIN-TC: characterization before the minimize fold
- MIN-TC: minimize mark and fold on the shopping list, tracker and Recipe tree
- TC-M6REV: a window dropped while folded saves its top-left

### WhatGroup

- RV-WG: re-vendor LibKa0s v1.132.0 (kit revision 75)
- RV-WG: LibKa0s#135 rows TS-SF-1 and RV130-SF-1; /wg test long (TS-3)
- RV-WG: test mode never draws the player's real name (LibKa0s#138)
- RV133-WG: re-vendor LibKa0s v1.133.0

## Open items for the owner

- The debug console's fold lasts until a reload; remembering it across sessions needs a library settings surface.
- OutfitterReborn Spellcast / Has Buff triggers still need every rank listed by the player (a separate ruling).
- OutfitterReborn's Retail seed bundle drift (171 vs 172) will show at the next validate-seeds.
- Rewritten smoke rows withdrew some earlier passes (for example AbsorbTracker DIAG-2); the AbsorbTracker DIAG-3 row wording is stale.
- The CommonTasks merge also pushes the CurseForge journal commit of 2026-12-13 (`8832f06`), which was on master but unpushed.

The smoke checks are in `06_SMOKE_TESTS.md`.
