FACT-CHECK of the recon reports. ItemSearch is at 3442497 and LibKa0s at c0824ae7. Both trees were clean and I made no edits.

## Verified claims (all hold)

1. **Creature-tooltip quest marks are inverted.**
   - `questMarkOf` at ItemSearch/modules/NPCSearchTip.lua:128-132 maps:
     - in log → `QuestMark("inLog")`, which is the Available `!` tinted is.inLog (ItemSearchTip.lua:170-171);
     - ready → green `?`;
     - done → check;
     - everything else → `"log"`, which is the Incomplete gray `?`.
   - `dropLine` at NPCSearchTip.lua:160-171 has the same inversion: forQuest gets the orange `!` and questDrop gets the gray `?`.
   - The `high` (dim `!`) mark is never used in the tooltip.
2. **"its drop"** is `RELATION.drop` (NPCSearchTip.lua:79). It means "this creature drops an item that is an objective of this quest". `questRight` (:134-140) renders it as "<why> · in your log" or "<why> · level N".
3. **Worth per kill.** `NPC.Worth` (NPCSearchModel.lua:143-149) is round(Σ perKill) + money.average.
   - perKill = chance × sell (dropRows, :199-217). It is nil for quest-class items, an unknown chance or no price.
   - sell = the client's cached sellPrice, else ForeverDB iprice (`sellOf` :163-169).
   - It is computed once in static facts (:285) over all drops, so low-chance world drops count even while hidden.
   - Vendor price only: the Auction column is never part of worth.
   - The tooltip shows the line only when total > 0, and the sub-lines only when both parts are > 0 (NPCSearchTip.lua:195-204).
4. **Still need.** `NPC.StillNeed` (NPCSearchModel.lua:555-561) lists collectible drops (class recipe, misc or unknown, :422-424) past the first `rows` drops, where `me.collect` is true.
   - It scans at most STILL_NEED_SCAN=12 (Constants.lua:263; the window report says 260, which is wrong).
   - World-drop collectibles are kept aside and listed even with World drops off (IS13-7).
   - Its row mark is `QuestMark("done")`, the green check (NPCSearchTip.lua:189). That collides with the owner's "check = completed quest".
5. **The verdict box was never removed.**
   - The file history (aba7762, fdf1dab, a0e09e0, dcbf916, 44f152d, 2d18b9a) has no removal.
   - `paint()` calls `VP().Paint(frame, shownItem, m)` every time (ItemSearchWindow.lua:1086).
   - `IVP.Paint` hides the panel when itemID is nil or the bags+bank count is ≤ 0 (ItemSearchVerdictPanel.lua:337-343).
   - `shownItem` is nil for creature and quest subjects (ItemSearchWindow.lua:1164).
   - So the owner only sees it for an item he carries. Since NPC Search (ff64e60) made creature subjects common, he sees it far less often.
6. **Icon API.**
   - `ICON_ZOOM = 0.07` (SkinPaintControls.lua:853); it only tightens (:865).
   - `S.SquareIcon` crops 0.08 when `opts.crop` is set (:793).
   - `lib.IconText` uses 5:59 of 64, which is 0.078 (Widgets.lua:892).
   - The rule lives only in LibKa0s docs/api/README.md:855-880 and cites the owner's own SMOKE_ROUND5 call 9 (0.07).
   - So 0.08 supersedes an earlier owner ruling; say so when presenting it.
7. **NPC Drops pin column is first** (NPCSearchTabs.lua:55). The width math checks out: fixed widths are 28+130+80+80+80+80=478, which leaves Item about 79 px at 980 wide with Auctionator loaded.
8. **#141.** IS `Compat.TomTomLoaded` checks `tomTom()` (the global) only (CompatSearch.lua:609-611). `WP.Resolve` uses the auto/tomtom/arrow vocabulary (ItemSearchWaypoint.lua:68-76).

## Corrections and nuances the reports miss

- **The window's NPC Quests tab is already correct.** `NC.MARK = {log="log", ready="ready", done="done", available="can", later="high"}` (NPCSearchCells.lua:259). The inversion is tooltip-only: `questMarkOf` plus `dropLine`.
  - The fix can reuse NC.MARK or ISC.QuestStatus.
  - The `inLog` QUEST_MARK entry then becomes dead or is retinted.
  - Tests that pin the current behaviour: tests/test_npc_search_tip.lua:292-313.
- **Item Search icons today:**
  - The Matches row icons (`ItemSearchGrid.lua:787`) have no SetTexCoord and no IconBorder. They already break the existing 0.07 rule, before the 0.08 change.
  - ItemSearchHeadIcons uses CROP_IN=4/64 (0.0625), and its comment says 0.07.
- **Line-number drift (minor):**
  - sellOf is at :163-169, not :160-165.
  - Worth is at :143-149, not :137-148.
- **The Questie reference image** ("WhatsApp Image 2026-12-20 at 11.21.54.jpeg") is not on disk under /mnt/d/Profile/Users/Tushar or /home/tushar. Ask the owner for its path before mocking up the drop counter.

## Gaps the owner's questions need answered

- **Item icon for top drops** replaces `NT.BadgeGlyph` (NPCSearchTip.lua:101-118), which is the verdict signal and is gated by the `tooltip.badge` setting. The owner must rule where Keep/Hold/Vendor/Auction/Toss goes, or whether it goes.
- **The markup crop** would be `IconText` (5:59 = 0.078) unless an exact 8:92-on-100 form is added.
- **Drop counter:**
  - There are no counts in ForeverDB (qx holds bare ids), so progress must come from the quest log: C_QuestLog.GetQuestObjectives or GetQuestLogLeaderBoard.
  - Neither is used anywhere in Item Search today.
  - Forever behaviour is unprobed; IS-7 at docs/smoke-tests.md:222 is open.
  - Questie and the Retail native unit tooltip both already print objective progress, so there is a duplication risk. A detect-and-suppress setting is needed.
  - IS#12 (QuestieDB as a data source) is related.
- **Verdict panel return:** the owner must rule on:
  - whether it shows for un-held items (the "You have %d" note changes);
  - whether it shows in NPC mode, and on which item (the selected drop row?).
  - `columnTop()` (ItemSearchVerdictPanel.lua:71-73) hardcodes the left-column offsets, so the new left-pane tabs must update it.
- **Left-pane tabs:** there are three groups today (items, creatures, quests; ItemSearchBrowse.lua:33-35), and the owner said "item and npc". Ask whether Quests becomes a third tab, or where quests go.
- **File-size cap:** ItemSearchWindow.lua is 1383 of 1500 lines. The tabs, the panel changes and the column redesign need new files.
- **"Per kill" column** (NPCSearchTabs.lua:63) is chance × vendor price. Its sort is labelled "Value" (order `value`), and there are three names for one concept: Per kill, Worth per kill and "by value". The consistent-tabs redesign should settle one word, and decide whether Auction joins the value calculation.

## Cross-cutting conflicts with included issues

- **#141 (waypoints) and the pin/waypoint column.**
  - The pin column's visibility hangs on `canPin` in `tableOpts` (ItemSearchWindow.lua:994: the pins setting, the map and the waypoint method).
  - Adopting a shared `Resolve` and changing the vocabulary (IS auto/tomtom/arrow vs TC and CL) changes when the column draws.
  - Do the "pin last everywhere" reorder and the decision on which tabs get a pin in the same design as #141.
- **#142 (several rules, role table)** is used by the IS tooltip redesign.
  - IS uses one block Separator at the head (ItemSearchTip.lua:33-34, 811) and `block:Hang` for right-side widgets (:1033, :1076).
  - Section rules, item-icon rows and a progress sub-line would be the second consumer after CL. Settle the roles and tokens with the tooltip mockups, not separately.
- **#140 (title clear of controls)** changes the ItemSearch window title under Skin.Header. The fold's test-mode word (FF-3) is a marker consumer. Mockups should show the bounded title.
- **#156 and #157 (stepped name index, per-tab ItemSources)** depend on the left Items/NPC tabs (search only the active tab?) and the right-pane tab redesign (counts before rows?). Rule on the UX first.
- **The global 0.08 icon change** moves every IconBorder site in the collection from 0.07 to 0.08, a visible change in about 21 addons on re-vendor.
  - It overrides the existing README rule and moves tests/test_icon_rule.lua and test_skin_icon_border.lua.
  - The standard has no icon rule today, so a new section and anti-pattern #140 are needed.
  - Ask whether user zoom settings (LH feed 0.07, TC 7, CL 7, QC 0) are floored or only their defaults change.
- **Scope:** the "from #140" scope pulls in #156-#162 (perf follow-ups: L-size items #160, #161, #162). Confirm these with the owner rather than assuming them.