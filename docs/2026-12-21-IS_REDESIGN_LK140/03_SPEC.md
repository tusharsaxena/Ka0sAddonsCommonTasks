# Spec

Rulings R1-R18 and the lead's calls are in `inputs/OWNER_DECISIONS.md`. Code facts with `file:line` are in `inputs/recon/`. The canvas boards T1-T3, W1-W3 and G1 are the visual reference. Where this spec and the canvas disagree, this spec wins.

## 1. Icon crop (LibKa0s, standard, every addon)

### 1.1 Library

- `lib.ICON_CROP = 0.08` sits in core, where every major can read it.
- `lib.IsIconArt(v)` is true for:
  - a numeric file id;
  - a path under `Interface\Icons\` (case-insensitive).

  It is false for:
  - `lib.IsGlyph(v)`, raid and world markers, and atlas names;
  - anything outside the cases above.

  It promotes `W.NativeEdge` (IconBrowserWindow.lua:195) and ItemSearchHeadIcons' `cropped()`.
- `lib.CropIcon(tex, z, coords)` sets `SetTexCoord` inset by `z or ICON_CROP` on each side.
  - With `coords = {l, r, t, b}`, the inset is taken inside that sub-rect, for class atlases.
  - Called on something that is not a texture, it does nothing.
- `lib.SetIcon(tex, icon, z)` calls `SetTexture(icon)`. It crops when `IsIconArt(icon)`, and otherwise resets to 0,1,0,1.
- `lib.IconFloor(z)` returns `math.max(z or 0, ICON_CROP)` and is used for player zoom settings (R11).
- `S.IconBorder` defaults to `ICON_CROP`. It still only tightens.
- `lib.IconText(icon, size, width, z)` builds exact markup on a 100 grid: `|T%s:%d:%d:0:0:100:100:8:92:8:92|t`. Passing `z` changes the inset.
- Every private 0.07 constant reads `lib.ICON_CROP`. They are:
  - FeedRow, FeedModel `ICON_ZOOM` (with a floor);
  - IconBrowserWindow, OptionsIconChooser, OptionsIdList, OptionsIdSuggest and WidgetsAutocomplete;
  - `S.SquareIcon`'s hard-coded 0.08.
- Tests to update: `test_icon_rule.lua`, `test_skin_icon_border.lua`, `docs/test-cases.md`.
- `docs/api/README.md` "Icon art: the rule" is rewritten to state 0.08 and the API.

### 1.2 Never cropped

- Ka0s media glyphs;
- atlases (`SetAtlas`, `|A`);
- round or framed UI art: ready check, favourites, raid and world markers, coins, quest bullets, the toast sheet;
- sprite-sheet pieces and ink-box crops, except class-atlas sub-rects, which crop inside the sub-rect through `coords`;
- nine-slice and seam pieces;
- WHITE8X8 swatches;
- user artwork (PanelMaster);
- mirrored Blizzard GlobalStrings (PrettyChat);
- the addon's own logo.

### 1.3 Standard

- **skinning-§11.** Game icon art (an item, spell, profession or class icon by file id or `Interface\Icons\` path) is drawn cropped by `lib.ICON_CROP` (0.08) through `lib.CropIcon`, `lib.SetIcon`, `S.IconBorder` or `lib.IconText`, never through a hand-written constant. A player zoom setting is floored at `lib.ICON_CROP` for game icon art. The exemption list is §1.2.
- **Anti-pattern #140.** Game icon art drawn uncropped, or cropped by a hand-written constant.
- Changelog, index blurb, anti-pattern range #1-#140, context pack, AUDIT and NEW_ADDON playbooks.

### 1.4 Addons

- Every site that `inputs/recon/icon-crop.md` §4 lists moves to the library call.
- Sites drawn uncropped today get verified, then cropped if they draw icon art:
  - CharacterLedger `Broker.lua:322` and `BrokerTooltip.lua:384`;
  - DropWatcher `RollCells.lua:112`;
  - MultiMeters `Schema_Compose.lua:238`;
  - ItemSearch `ItemSearchGrid.lua:787` and the window icons.
- Zoom settings:
  - defaults below 0.08 rise: LootHistory feed 0.07, TradeCraft `ZOOM` 7, CharacterLedger zoom 7, QuickComms 0;
  - draw time applies `lib.IconFloor`, so a stored value below 0.08 still draws at 0.08 for game icon art;
  - AuraMaster, CombatTrail and ConsumableMaster are already at 0.08;
  - DropWatcher and KickCD stay at 0.10.
- No SavedVariables migration is needed, because the floor is applied at draw time. The settings slider minimum shows 8% where the addon labels it.

## 2. Item Search tooltip (creature block)

Files: `modules/NPCSearchTip.lua`, `modules/NPCSearchModel.lua`, `modules/NPCSearch.lua`, `modules/ItemSearchTip.lua` (QUEST_MARK), `modules/TipMarks.lua`, `modules/NPCSearchTipCache.lua`.

### 2.1 Quest marks (R1)

- `questMarkOf` maps through the window's `NC.MARK`:

  | State | Mark | Right-side note |
  |---|---|---|
  | log | `?` | |
  | ready | green `?` | "turn in" |
  | done | check | |
  | available | `can` (yellow `!`) | |
  | later | `high` (grey `!`) | "from level N", where N = minLevel |

- The model's `available`/`later` split (`NPC.QuestStatus`) is passed through and no longer dropped.
- The `inLog` QUEST_MARK entry is removed or left unused. The orange name tone for in-log quests stays.
- `dropLine` gets the same mapping.
- `tests/test_npc_search_tip.lua:292-313` is rewritten to the new marks.

### 2.2 Right side (R2, R3)

- Verbs: `RELATION = {kill="kill", drop="loot", gives="starts", ends="ends"}`.
- **In log.** The objective progress for this creature is read from the quest log:
  - `C_QuestLog.GetQuestObjectives(questID)`, which gives `{text, type, finished, numFulfilled, numRequired}`;
  - else `GetQuestObjectiveInfo`;
  - else `GetNumQuestLeaderBoards` / `GetQuestLogLeaderBoard` text parsed as "Name: a/b".

  Matching:
  - a `drop` relation matches an objective of type `item` whose name equals the item name of one of `q.items`;
  - a `kill` relation matches type `monster` by name.

  Text: `"<verb> a/b"`, several joined by " · ". A finished objective is green. A ready quest shows "turn in" in green.
- **Not in log.** `"<verb> · level N"`. Too low: `"<verb> · from level N"`.
- A new Compat function `Compat.QuestObjectives(questID)` takes the guarded ladder and returns a normalised list. It is pcall- and IsSecret-guarded, with tests on both kit profiles.
- The objective reads are cached per quest-log generation, the existing `ItemSearchVerdict.Generation` key.
- Smoke rows record which rung answers on Forever, closing probe IS-7.
- No bottom Questie-style block.

### 2.3 Top drops, Still need (R4)

- Each drop row starts with the item icon: `Compat.ItemIcon(id)`, falling back to `gi:help`, memoised per id. It is drawn with `lib.IconText` at the line height (crop 0.08).
- **Verdict edge.**
  - The icon gets a 1-2 px edge in the verdict tone: Keep = good/green, Hold = yellow, Vendor = warn/amber, Auction = blue, Toss = bad/red. The tones are the existing `VERDICT_LOOK`, from `Constants.lua:178`.
  - Inline `|T` markup cannot draw a border. The edge is therefore a hung frame: TooltipBlock `Hang` holds a small icon frame with `S.IconBorder` at that line, sized to the line height. The text line keeps a fixed-width spacer where the icon sits.
  - When the `tooltip.badge` setting is off, the icon still shows, with a neutral edge.
  - The builder confirms the hang approach against `B:Hang` (TooltipBlock.lua:873). If hanging per row is over the tooltip budget, the fallback is a tinted 1 px square glyph after the name, and the deviation is recorded.
- Quest-drop rows (`forQuest`) keep the orange name and the "for <quest>" sub-line. The `!`/`?` prefix on drop rows is replaced by the icon, and the quest link is carried by the sub-line.
- "Still need" rows get item icons with the same edge (`newCollect` = Keep tone). No check mark.

### 2.4 Worth (R5)

- `perKill = chance × value`, where `value = max(vendor sell, auction price)` when the Auctionator price is known (`ItemSearchAuction`), else vendor.
- `NPC.Worth` is the sum over all static drops plus the average coin, as today. When an auction price was used, the tooltip's "in drops" sub-line becomes "in drops (best of vendor and auction)". The window's header tooltip lists "Drops (vendor)", "Drops (best)" and "Money".
- Static facts recompute when auction data changes: the generation key gains the auction scan stamp.

### 2.5 Roles (#142)

- The block uses the library's role table: heading, group, row, subrow, note, hint-key, hint-action.
- Section rules sit between sections. There are several, now that `Separator` supports more than one.
- Visual sizes and colours stay as today unless a role defines them. In that case the role wins, and smoke rows note it.

## 3. Item Search window

Files:
- `modules/ItemSearchWindow.lua`, which is at 1383 of 1500 lines, so the new work goes in new files;
- `ItemSearchWindowSearch.lua`, `ItemSearchBrowse.lua`, `ItemSearchGroups.lua`, `ItemSearchVerdictPanel.lua`;
- `ItemSearchTabs.lua`, `NPCSearchTabs.lua`, `NPCSearchCells.lua`, `ItemSearchCells.lua`, `NPCSearchPane.lua`, `ItemSearchGrid.lua`;
- `core/Constants.lua`.

### 3.1 Size (R9)

- `WINDOW = {WIDTH=1180, HEIGHT=680, MIN_W=900, MIN_H=520, LEFT_W=260}`.
- A saved size smaller than the new default is not grown. Only the minimum clamps.
- Tests at `test_item_search_window.lua:296` move with the change.

### 3.2 Search tabs (R6, #156)

- A tab strip under the search box: `Items n | NPCs n | Quests n`. It reuses `buildTab` / the Skin Tab primitives, and a library tab strip if one exists.
- **Groups.** The fold-away groups go, along with their carets and the double header. The list shows the open tab's rows. Each tab keeps its own sort mark.
- **Which tab.**
  - On a new query, the open tab stays when it has results. Otherwise the first tab with results opens, in the order Items, NPCs, Quests.
  - Tabs with no results are dimmed but stay clickable.
  - The tab choice is kept for the session.
- **Searching.**
  - Only the open tab's search runs on each keystroke (the per-group search, #156).
  - The other tabs' counts come from a cheap, bounded count, or from a deferred search in a later frame, so a keystroke frame stays within 16 ms.
  - While the item-name index is still building, the list shows "Indexing…" and re-runs when it is ready.
- **Enter** opens the first row of the open tab.
- **Code touched:**
  - `B.Grouped`, `GR.Paint`, `ISW.ShowFirst`, `ISW.Groups`, `ISW.SortMatches`;
  - the verdict panel's `columnTop()`, which adds the strip height;
  - `FOLD_BODY` and `leftStamp`.
- `tests/test_item_search_browse.lua` is rewritten to tabs.

### 3.3 Verdict box (R7)

- **Item mode.** The box shows for the item shown, held or not. The note reads "You have N", including 0.
- **NPC mode.** The box shows the verdict of the selected drop row. Clicking a Drops row selects it (row highlight) without leaving the creature. Until a row is clicked, it shows the top drop. The header reads "Verdict · <item name>".
- **Quest mode.** The box is hidden.
- Matches keeps `MIN_ROWS = 5`.
- Tests: `tests/test_item_search_panel.lua`, including "hidden when you hold none", now inverted.

### 3.4 NPC Drops (R8, R9)

- **Columns:** Item (icon + name, flex weight 3) · Chance 120 · Quest (flex weight 2) · Verdict 76 · Value 84 · pin 28, with the pin last.
- **Flex weights.** `TABS.Layout` supports weights (`col(..., "flex", {weight = 3})`), default 1. FLEX_MIN stays 72.
- **Value:**
  - Cell: per kill at max(vendor, auction).
  - Sort key: that value. The `value` sort order uses it too.
  - Hover: vendor price, auction price (when known), chance, and per kill.
- The Auction column and its `when` go. "Badge" is renamed **Verdict**.

### 3.5 Column grammar for every tab (R9, board W3)

- **Order:** the name with its icon first, then kind or type, level, zone, the number, **For you**, and the pin last.
- **Shared widths:** Level 64, Chance 120, money 84, For you 110, pin 28.
- Every item or spell name carries its icon at 0.08.
- Every level is a range coloured by difficulty.
- Creature names show Rare and Elite the same way everywhere.
- **Item mode tabs:**

  | Tab | Columns |
  |---|---|
  | Drops from | Source, Type, Level, Zone, Chance, pin |
  | Gathered from | Node, Profession, Skill, Zone, Chance, pin |
  | Sold by | Vendor, Level, Zone, Faction, Price, pin |
  | Quests | Quest (with its mark), Role, Level, Giver, For you, pin. Min folds into For you as "from level N". |
  | Crafting | Recipe, Profession, Makes, Skill, For you, pin to the nearest trainer when one is known, else no pin. Uses folds into the name's tooltip. |
  | Skinned from | Creature, Level, Zone, Skill, Chance, pin |

- **NPC mode tabs:**

  | Tab | Columns |
  |---|---|
  | Drops | as in §3.4 |
  | Quests | Quest, Need, Level, Given by, For you, pin to the giver's spawn. Need uses the tooltip's words: "loot 3/10", "kill · level 45". |
  | Where | Zone, Spawns, Nearest, pin |
  | Related | Creature, Level, Why, Detail, pin |
  | Sells | Item, Price, Stack, Stock, For you |
  | Trains | Spell, Level, Skill, Cost, For you |
  | Skinned into | Item, Skill, Chance, Verdict |

- **Quest mode tabs.** The same grammar applies: Start and end (Role after Name), Objectives (Name, Kind, Dropped by, Chance), Rewards (Reward, Kind, Verdict).
- **Tab labels** carry counts in both modes ("Drops 16"). Where #157 lets a count come before the rows, the count shows before the tab is built.
- **Header line.** Icon, name and one facts line. "Worth per kill" moves into the facts line. The buttons (Wowhead, Nearest spawn) sit alone on the right.
- **Pins.** A pin draws where the row has a place, under the existing `canPin` rules. The provider resolution comes from #141's shared Resolve.

### 3.6 Lazy tabs (#157)

- `ISC.Build` builds the open tab's rows only. The other tabs get their counts from `ItemSourceCounts` and are built when first opened.
- A cold show of an item with 300 sources stays within 16 ms. This is a perf scenario.

## 4. Library items (summary; detail in the recon and decisions)

| Issue | Shape |
|---|---|
| #140 | Header title bounding: LEFT/RIGHT get a second anchor; CENTER gets symmetric bounds and slides LEFT when the text does not fit; SetWordWrap(false) and an ellipsis; re-applied on relayout and skin switch; marker anchored after the text width; TitleBar `opts.place` bounded too. |
| #141 | WaypointArrow (a new file next to it): `TomTomLoaded()` by folder name, `AddTomTomWaypoint(spec, from)` under pcall, `Resolve(choice, tomtomLoaded, arrowAvailable)` over auto/tomtom/arrow/chat, a provider settings-row helper, `SetLine(spec, providerLabel)`, and a migration helper that maps each addon's old values. |
| #142 | `Separator`/`Rule` several per tooltip at given lines; a role table with tokens and size steps; an optional heading band. |
| #143 | Item 2: title-role font without colour. Item 3: mask textures in mock_paint, with a kit revision. |
| #153 | `LibKa0sForever.xml` (ForeverDB*, Recipes*, GatherNodes, and any other file only Forever consumers use). LibKa0s.xml stops listing them. `vendor_sync` honours `LibKa0s forever:`, prune tool support, and tests. |
| #154 | RunDiagnostics stepped through the D:Report machinery when stepReports is set; per-line tags; the queued chat line; the kit contract test drains the steps. |
| #155 | `WithdrawLoad(host)`; `FullStatus()` "failed"; tests. |
| #156 | `itemNames` joins INDEXES/INDEX_ORDER; SearchItems reads it; an index-ready status for "Indexing…". |
| #157 | `ItemSources(id, {kinds})`; `ItemSourceCounts(id)`. |
| #158 | Stepped `index()`; chunked generator only if measured over 5 ms. |
| #159 | A stepped export job (from BankLedger's CSVJob), Serialize in row slices with a two-pass text/table width, ExportWindow "Preparing…" and cancel. |
| #160 | Kept bodies across every switch, with refreshers; the first visit draws above the fold first. |
| #161 | A pooled, data-driven reorder list; `IsDragging()`. |
| #162 | `W.VirtualBand`: variable heights, row kinds, post-paint measure, over the host's scroll frame. |
