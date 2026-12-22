ItemSearch window recon (read-only, ItemSearch master at 3442497, clean). Paths are relative to /mnt/d/Profile/Users/Tushar/Documents/GIT/ItemSearch unless stated otherwise.

## 1. Tabs, columns, widths, sorts, filters, empty states

**How a tab is defined.** Each tab is a pure entry in `TABS.DEF`, built with `col(key, title, w|"flex", opts)` (modules/ItemSearchTabs.lua:43-49).
- Any column with a title sorts by default (line 47). The pin column is `PIN = col("pin", nil, 28, {kind="pin", sort=false})` (ItemSearchTabs.lua:51; a second copy at NPCSearchTabs.lua:48).
- The default sort is `"best"` (the ranking): `TABS.DefaultState` (:251-256). Clicking a column sorts by it, and clicking again flips it (`TABS.NextSort` :292-297).
- Nil values sort last and ties fall back to the ranking (:335-347). The World drop row is always last (:356-377).

**Item mode.** The order is `TABS.ORDER = drops, gathered, vendors, quests, crafting, skinned` (ItemSearchTabs.lua:38). A tab appears only when it has rows (`TABS.Tabs` :209-224). A Drops tab holding only the World drop row still shows.

| Tab | Columns | Filters |
|---|---|---|
| Drops from (:57-74) | Source flex · Type 80 · Level 64 · Zone flex · Chance 150 (bar, desc first) · PIN 28 | Creatures / Objects / Containers (on); Only my zone, Only my level band (off) |
| Gathered from (:75-92) | Node flex · Profession 90 · Skill 64 · Zone flex · Chance 150 · PIN | Herbalism / Mining / Fishing; Only my professions; Only my zone |
| Sold by (:93-106) | Vendor flex · Level 56 · Zone flex · Faction 90 · Price 110 · PIN | Only my faction (default from a setting) |
| Quests (:107-122) | mark 24 (not sortable) · Quest flex · Role 110 · Level 56 · Min 56 · Status 130 · Giver flex · PIN | Hide completed |
| Crafting (:123-138) | glyph 24 · Recipe flex · Profession 120 · Uses 56 · Makes flex · Skill 130 (parts) · Status flex | Only my professions (from a setting), Only known. **No PIN.** It has a "mine" chip. |
| Skinned from (:139-152) | Creature flex · Level 64 · Skill 64 · Zone flex · Chance 150 · PIN | Only my zone |

- Sort keys per row: ItemSearchCells.lua:273 (drops), :355 (gathered), :447 (vendors), :574 (quests; mark uses STATUS_ORDER from :470), :805 (crafting), :863 (skinned).

**NPC (creature) mode.** The order is `NT.ORDER.npc = npcDrops, npcQuests, npcWhere, npcRelated, npcSells, npcTrains, npcSkins` (modules/NPCSearchTabs.lua:35-38). These definitions are merged into `TABS.DEF` (:177), so both modes share one view engine. A tab appears only with rows, or when a build left rows out (Drops' world drops) (`NT.Tabs` :207-217).

| Tab | Columns | Sorts and filters |
|---|---|---|
| Drops (:52-80) | **PIN first** · Item flex · Chance 130 · Quest flex · Badge 80 · Vendor 80 · Auction 80 (`when` Auctionator loaded and `window.auctionColumn`, set at NPCSearchPane.lua:403) · Per kill 80 | `bestLabel` "Chance"; extra sorts Quality, Quests first (:65-68). Filters: Quest drops only, Hide gray, World drops (`builtOut`, default `creatures.worldDrops=false`). Sort keys at NPCSearchCells.lua:250. |
| Quests (:81-95) | mark 24 · Quest flex · Level 56 · Why this creature 150 · Given by flex · For you 130 | Filter: Other faction's quests. **No PIN.** |
| Where (:96-105) | Zone flex · Spawns 80 · Nearest 130 · PIN last | No filters |
| Related (:106-115) | Why 160 · Creature flex · Level 64 · Detail flex | No PIN, no filters |
| Sells (:116-126) | Item flex · Price 110 · Stack 56 · Stock 110 · For you flex | No PIN, no filters |
| Trains (:127-137) | Spell flex · Level 56 · Skill 64 · Cost 110 · Status 120 | No PIN, no filters |
| Skinned into (:138-146) | Item flex · Chance 150 · Skill 110 | No PIN, no filters |

**Quest mode.**

| Tab | Columns | Pin |
|---|---|---|
| Start and end (:147-156) | Role 110 · Name flex · Zone flex · PIN last | last |
| Objectives (:157-166) | Kind 80 · Name flex · Dropped by flex · Chance 130 | none |
| Rewards (:167-174) | Kind 110 · Reward flex | none |

**Empty states.**
- A filtered-empty table in both modes says "No rows match these filters." (ItemSearchWindow.lua:998, NPCSearchPane.lua:649). The grid draws it at ItemSearchGrid.lua:523-525 and :635-636.
- An item ForeverDB knows nothing about shows "Nothing is known about this item: no drop, vendor, quest, recipe or skinning source." and no tab strip (ItemSearchWindow.lua:537-541, :1015).
- With no subject shown: "Type an item's name or id on the left." (:542-544).
- The Drops section note appends " · N world drops hidden" (NPCSearchPane.lua:589-598). It reads "Reading badges: %d left" while badges fill, and Related reads "Reading ForeverDB..." while it loads.

The three modes are inconsistent today:
- The pin column is first in NPC Drops and last everywhere else.
- Many tabs have no pin at all.
- Similar data has different widths: Chance is 130 or 150, Level is 56 or 64.
- The status-like column has three names: "Status", "For you" and "Why".

## 2. Window size and column widths

- **Window constants:** `C.ITEM_SEARCH.WINDOW = { WIDTH=980, HEIGHT=600, MIN_W=760, MIN_H=440, LEFT_W=250, ... }` (core/Constants.lua:274-277). Body inset 6 and scroll gutter 22 come from `C.WINDOW` (:48-60). The saved size is clamped to the minimum (ItemSearchWindow.lua:334-340), and the resize minimum is set at :657.
- **Table width:** `window width - (LEFT_W + 2*INSET) - INSET - SCROLL_W` (ItemSearchWindow.lua:498, :1021; NPCSearchPane.lua:72-77). At 980 that is 690 px.
- **Layout rule:** `TABS.Layout` (ItemSearchTabs.lua:409-427) subtracts 2×INSET (6), giving 678 px usable. Fixed columns keep their px, the flex columns split the remainder equally with gaps of 6, and the flex floor is `FLEX_MIN=72` (:41). If the flex columns would fall below 72, the fixed columns are scaled down (to 0.5 at least).

**Why NPC Drops' Item column is cut off.**
- At 980 wide with Auctionator loaded (8 columns), fixed = 28+130+80+80+80+80 = 478 and gaps = 42. The remaining 158 px is split between the two flex columns (Item and Quest), so **Item gets 79 px**.
- Without Auctionator: 7 columns, 122 px each.
- At the 760 minimum, Item drops to the 72 px floor and the fixed columns are scaled to about 0.57.

For comparison, item-mode Drops from at 980 gives Source and Zone 163 px each. The cause is that most width is spent on four 80 px money/badge columns plus a 130 px chance bar, and Item shares what is left equally with Quest. Neither the left pane (250) nor the window default has changed since the creature tabs were added.

## 3. The "verdict box"

It was never removed. It is the **verdict panel**, modules/ItemSearchVerdictPanel.lua, under the Matches list in the left column.
- It was added in DropWatcher commit **8c99ebd** ("R4-DW-11: the Item Search window shows the verdict badge and the score's breakdown under Matches while you hold the item (bags or bank)").
- It was ported into ItemSearch in 2d18b9a (IS-C3.1). Its last behaviour change was aba7762 (TS-1: test mode holds canned items).
- `git log -i --grep=verdict` and the panel's file history show no commit that removes or hides it. I checked in-tree history, not just commit messages.

**What it shows.** A "Verdict · You have N" header, the tooltip's badge pill with a (?) explaining the score, then "Why this word" (per-part points: quests, recipes, gear, dampers, caps; green for +, red for −), the verdict line, Sell/Toss prices, and "How sure" (score parts, Data known, Score, a fix hint) (header comment :11-26).

**Why the owner doesn't see it.** It is gated on holding the item:
- `IVP.Paint` hides it when `itemID` is nil or when bags+bank count is 0 (ItemSearchVerdictPanel.lua:337-356; hide at :322-328).
- The window passes `shownItem` (ItemSearchWindow.lua:1086), and `shownItem` is nil for any creature or quest subject (:1164).
- So it **never shows in NPC mode**, and in item mode only for items you carry. A Poor junk item you don't hold shows nothing.

**Sizing.** Matches keeps `PANEL.MIN_ROWS=5` rows and the panel takes the rest of the height (Constants.lua:186; `IVP.Height` :244-248). The panel hardcodes the left column's top offset as `TITLE_H+8+CONTROL_H+8+HEADER_H+2` (:71-73).

**Tests:** tests/test_item_search_panel.lua (15 tests; "hidden when you hold none" at :91). Restoring it for un-held items, or in NPC mode, means changing the gate at :341-343 and the "You have %d" note.

## 4. Search grouping (the "drilldown boxes") and moving to tabs

- **Groups:** `B.GROUPS = items, creatures, quests` with titles Items / Creatures / Quests (modules/ItemSearchBrowse.lua:33-35). Each group's sort labels are at :38-42.
- **Search run:** `runSearch` runs items (`ISV.Matches`), creatures (`BR.Creatures`) and quests (`BR.Quests`), each gated by `window.searchItems` / `searchNPCs` / `searchQuests` (modules/ItemSearchWindowSearch.lua:100-116; defaults at defaults/Profile.lua:53).
- **The drilldowns:** `GR.Paint` (modules/ItemSearchGroups.lua:222-266) gives each non-empty group its own header with a caret. Clicking the title folds the group for the session (`GR.SetFolded` :58, caret icons :30, fold button :185-197), and each group has its own Sort mark (:166-175).
- **When grouping applies:** only while creatures or quests have rows (`B.Grouped` ItemSearchBrowse.lua:116-118). Otherwise it is the flat item list.
- **Double header:** the outer "Matches · n" header (`buildLeft` ItemSearchWindow.lua:467-493, painted in `paintLeft` :895-907) still sits above the group headers.
- **Enter:** opens the first item, else the first creature, else the first quest (`ISW.ShowFirst` WindowSearch.lua:151-160).

**What switching to Items | NPCs (| Quests?) tabs under the search box would touch:**
- `buildLeft` anchors (matchHead at :477).
- `GR.Paint`: one group per tab, with the fold logic and carets dropped.
- `B.Grouped`.
- The `paintLeft` note logic (:900).
- `ISW.ShowFirst`: which tab Enter uses.
- The memo in `ISW.Groups` (:204-219).
- `ISW.SortMatches`' per-group sorts (:222+).
- The verdict panel's `columnTop()` constant (ItemSearchVerdictPanel.lua:71-73), which must add the tab row height.
- `FOLD_BODY` (ItemSearchWindow.lua:718-720), which must include the new strip.
- The left `leftStamp` repaint key (:1069-1079), which must include the selected tab.
- Tests: tests/test_item_search_browse.lua (:123 "each under its own header", :151, :169 "a group folds away and back", :190 Enter order).
- Open question for the owner: does Quests become a third tab? Today there are three groups, not two.

**Tab widget.** LibKa0s has **no tab-strip widget**. It offers only the skin primitives `NS.Skin.Tab(tab, opts)` and `NS.Skin.SetTabSelection(tab, on)` (LibKa0s docs/api/Skin/*-docs.md "Tab"/"SetTabSelection" rows; proxied in core/SkinSetup.lua:285).
- ItemSearch hand-builds its strips: `buildTab` in ItemSearchWindow.lua:549-566 (with a no-skin underline fallback), selection at :943, and a near-duplicate in NPCSearchPane.lua:195 and :212.
- A left-pane strip could reuse `buildTab`, or this could be lifted into LibKa0s as a candidate new widget.

## 5. The "Per kill" column

- **Formula:** `perKill = chance × sell`, where chance is a fraction (0..1; `IS.Percent` multiplies by 100, ItemSearchModel.lua:186-193). It is set only when the item is not a quest item (class `CLASS.quest`), the chance is known and a sell price is known (modules/NPCSearchModel.lua:203-215).
- **Sell price:** the client's cached `sellPrice` first, else ForeverDB `ItemPrice().sell` (`sellOf` :160-165).
- **Display:** coin text (NPCSearchCells.lua:249) with a numeric sort key (:251). The header tip reads "chance x vendor price: what it adds to a kill on average" (NPCSearchTabs.lua:63). The "Value" sort = perKill (NPCSearchPane.lua:86; NPCSearchModel.lua:442).

**Header "Worth per kill"** = Σ perKill over all of the creature's static drops, rounded, plus ForeverDB `Money(npc).average` copper (`NPC.Worth` NPCSearchModel.lua:137-148, called at :285).
- It is computed on the static drops, so it **includes world drops even while they are hidden** (only drops with a known chance contribute).
- Text: NPCSearchCells.lua:190-194. Its tooltip shows Drops, Money, Money range and Kills recorded (:201-211; NPCSearchPane.lua:283-291).
- The tooltip uses the same figure (NPCSearchTip.lua:41, :195-198).
- Spec: CommonTasks docs/2026-12-18-NPC_SEARCH/03_SPEC.md §4 item 5 and §8 (the average, not the range).
- Test: tests/test_npc_search_model.lua:47.

## 6. Pin column position

Set purely by where `PIN` sits in each tab's `columns` list:
- **Last** in item tabs: ItemSearchTabs.lua:65, :83, :101, :117, :147. Crafting has none.
- **Last** in NPC Where (NPCSearchTabs.lua:102) and quest Start and end (:153).
- **First only in NPC Drops** (NPCSearchTabs.lua:55). This follows the spec, which says "columns pin, Item, Chance, ..." (03_SPEC.md §5).
- **No pin** in npcQuests, npcRelated, npcSells, npcTrains, npcSkins, questObjectives and questRewards.
- Whether a pin draws: `canPin` in `tableOpts` (ItemSearchWindow.lua:994: the `window.pins` setting, the spot's map and the waypoint method). Pin art: ItemSearchGrid.lua:247-262.
- Moving NPC Drops' pin to last is a one-line reorder. Check tests/test_npc_search_pane.lua:150 and :240 for column-order assertions.

## 7. Specs, plans, issues

- Window specs live in the CommonTasks bundles:
  - docs/2026-11-25-ITEM_SEARCH, docs/2026-11-25-ITEM_SEARCH_FEEDBACK (spec §5: the window, tabs and columns), docs/2026-11-25-ITEM_SEARCH_ROUND3.
  - docs/2026-11-26-OWNER_FEEDBACK_ROUND4 (A1: the verdict panel), rounds 5-7 (R5/R6/R7-DW panel items).
  - docs/2026-12-18-NPC_SEARCH (03_SPEC.md §4 tooltip, §5 window; inputs/OWNER_DECISIONS.md).
  - docs/2026-12-19-PERF_LOADS_WINDOWS.
- In-repo docs/superpowers has only three plans (2026-11-28 second-pass-fixes, tooltip-polish; 2026-11-29 settings-reorg) and no specs.
- **Open IS issues:** #12 (QuestieDB as an optional data source; relevant to the Questie-style quest marks), #11 (rename the addon, split from #10), #1 (Retail data source). None cover the window redesign.

**Tooltip facts relevant to the owner's tooltip questions:**
- Quest marks are `QUEST_MARK` in modules/ItemSearchTip.lua:164-172: `can` = yellow `!`, `high` = dim `!`, `log` = `?`, `ready` = green `?`, `done` = `ph:check-fat`. But the **creature block's in-log quest uses `inLog` = an orange `!`** (:170-171, per spec §4.2).
- "its drop · in your log" is the creature block's relation word: you need an item that this creature drops for a quest in your log (spec §4 item 2).
- "Still need" = collectible drops you lack (an unknown recipe for your professions, or a pet/mount/toy) at any chance, past the row cap (spec §4 item 4; scan cap `STILL_NEED_SCAN=12`, Constants.lua:260). It lists world recipes even when world drops are hidden.
- The tooltip section order is `NT.ORDER` in NPCSearchTip.lua:69.

## 8. Tests covering the window

- **tests/test_item_search_window.lua** (52 tests). Size 980×600 and minimum 760×440 at :296; flex columns widening at :320; tabs at :493; section header at :542; column sort at :566; Crafting at :656; view-only re-lay at :780; pins at :824-891.
- **tests/test_item_search_tabs.lua** (20). Spec columns at :56; layout and fixed-scaling at :74; inset at :90; filters at :154; cells at :211+.
- **tests/test_npc_search_pane.lua** (13). npc tabs and `when` at :54; creature rows at :150; tabs and sorts at :240; Auction column at :268; header worth and Nearest at :340.
- **tests/test_npc_search_view.lua** (14): virtualized Drops rendering and the badge fill.
- **tests/test_item_search_browse.lua** (13): grouping, fold, Enter, history.
- **tests/test_item_search_panel.lua** (15): the verdict panel.
- Others: tests/test_npc_search_world.lua (world drops), test_item_search_fold.lua, test_item_search_header_marks.lua, test_item_search_head_icons.lua, test_window.lua, and perf scenarios in tests/perf.lua and perf_budgets.lua.

Largest files: ItemSearchWindow.lua is 1383 lines against the 1500-line cap, so it has little headroom. ItemSearchTip.lua is 1314 and test_item_search_window.lua is 1323.