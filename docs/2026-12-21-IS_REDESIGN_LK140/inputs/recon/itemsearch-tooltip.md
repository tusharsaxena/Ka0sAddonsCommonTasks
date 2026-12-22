ItemSearch creature tooltip block: read-only recon (ItemSearch on master @3442497; nothing edited)

The block lives in `/mnt/d/Profile/Users/Tushar/Documents/GIT/ItemSearch/modules/NPCSearchTip.lua`. Its pure model is in `modules/NPCSearchModel.lua`. The live context (quest state, collect, badge) is built in `modules/NPCSearch.lua`, and the lines cache is `modules/NPCSearchTipCache.lua`. It paints through the item block's shared LibKa0s-TooltipBlock-1.0 block (`IST.Block`, `modules/ItemSearchTip.lua:192-195`) with a Unit `HookType` (`NPCSearchTip.lua:512-517`). The section order is fixed: `NT.ORDER = quests, drops, stillNeed, worth, vendor, trainer, skins` (`NPCSearchTip.lua:69`).

## 1. Quest icons today (and a real bug)

- **Mark choice.** `questMarkOf` (`NPCSearchTip.lua:128-132`) picks the mark:
  - In log: `IST.QuestMark("ready")` if `status=="ready"`, else `IST.QuestMark("inLog")`.
  - `done`: `"done"`.
  - Everything else: `IST.QuestMark("log")`.
- **Mark table.** `QUEST_MARK` is at `ItemSearchTip.lua:163-172`:
  - `can` = yellow `!` (GossipFrame AvailableQuestIcon).
  - `high` = dimmed `!`.
  - `log` = gray `?` (IncompleteQuestIcon).
  - `ready` = `?` (ActiveQuestIcon) tinted green.
  - `done` = `ph:check-fat` in green.
  - `inLog` = the Available `!` tinted with skin token `is.inLog` (orange). It was added just for the creature block (comment at lines 170-171).
- **The result is inverted against game convention and against the item block:**
  - A quest in your log shows an orange `!`.
  - A quest you have not picked up shows the gray `?`. That is the "log" state's icon, used here for available, level-gated and unknown alike.
  - Ready shows a green `?`; completed shows a green check.
  - The model already computes `available` vs `later` (level-gated) in `NPC.QuestStatus` (`NPCSearchModel.lua:316-322`), but the tooltip throws that away.
  - The item block does it right: `ISC.QuestStatus` (`ItemSearchCells.lua:480-485`) maps to can / high / log / ready / done, and the item tip uses it at `ItemSearchTip.lua:718`. The owner's ask (`?` in log, `!` to pick up, check for completed) is exactly the item block's mapping, with `high` (dim `!`) available for level-gated quests.
  - The test pins the current behaviour: `tests/test_npc_search_tip.lua:292-313` ("a quest in your log is orange with its `!`").
- **Line colour.** In log uses tone `inLog` (orange). Otherwise `ItemSearchCells.LevelTone(q.level, myLevel)` (`NPCSearchTip.lua:153`; `ItemSearchCells.lua:109-118`, quest-difficulty colours).
- **States knowable** (`NPC.QuestState`, `NPCSearch.lua:259-269`):
  - `done` comes from `Compat.QuestDone` → `C_QuestLog.IsQuestFlaggedCompleted` (`core/CompatSearch.lua:156-164`).
  - In log comes from `Compat.QuestLogIDs()` (`C_QuestLog.GetNumQuestLogEntries`/`GetInfo`, else 1.12-style `GetQuestLogTitle`, `CompatSearch.lua:207-245`), with `Compat.QuestInLog` (`GetLogIndexForQuestID`/`IsOnQuest`, `:135-150`) as a fallback.
  - `ready` comes from `Compat.QuestReady` (`ReadyForTurnIn` → `IsComplete` → `GetQuestLogTitle` complete flag, `:195-205`).
  - Otherwise `todo`, which the model turns into `available` or `later` by `minLevel`.
  - `NPC.QuestExcluded` (`NPCSearchModel.lua:302-309`) adds gone / unobtainable / other-faction-race-class, hidden unless `hideOther` is off.
- **Both clients.** The vendored kit's API lists (`tests/_kit/client_globals_live.lua`; `client_globals_forever.lua` is a live-base diff with added/removed lists) put `C_QuestLog.IsQuestFlaggedCompleted`, `GetInfo`, `GetLogIndexForQuestID`, `IsOnQuest`, `ReadyForTurnIn` and `IsComplete` in live, and none is in Forever's removed list, so all exist on Forever too. The legacy `GetQuestLogTitle` / `GetQuestLogIndexByID` are in neither list, so those fallbacks are effectively dead. Which rung answers on Forever is still an open smoke probe (`docs/smoke-tests.md:222`, IS-7). Every read is pcall/IsSecret-guarded.

## 2. Right-hand text "its drop" vs "kill"

- `RELATION` (`NPCSearchTip.lua:79`): `kill`→"kill", `drop`→"its drop", `gives`→"gives", `ends`→"ends".
- Source is LibKa0s `ForeverDB.QuestsOf` (`libs/LibKa0s/ForeverDBCreatures.lua:888-922`):
  - `kill`: the creature is one of the quest's creature objectives (`qx` position 8).
  - `drop`: the creature drops an item that is one of the quest's item objectives (`qx` position 10). `items` holds `{id, chance}` for those items.
  - `gives` / `ends`: `qg` / `qe`, the quest giver and ender.
- `mergeQuests` (`NPCSearchModel.lua:330-348`) makes one row per quest. All relations are kept in `relations`, but only the first by `RELATION_ORDER` (kill < drop < gives < ends) is shown.
- `questRight` (`NPCSearchTip.lua:134-140`) builds the right side:
  - In log: "<why> · in your log".
  - Grouped repeatable: "repeatable (N)".
  - Otherwise "<why> · level N", where N is the quest's level `q.level`, not `minLevel`.
- **No counts in the data.** `qx` objectives are bare id lists (`QX` at `ForeverDB.lua:1368`). `QuestInfo` (`ForeverDBCreatures.lua:955-967`) gives `objectives = {creatures, objects, items}` as `{id, name}` plus rewards, and nothing else. Required counts and progress exist only in the client's quest log.

## 3. Reading in-log progress; Questie

- **Not read today.** There is no `GetQuestObjectives`, `GetQuestLogLeaderBoard` or `GetQuestObjectiveInfo` anywhere in addon code (grep). The cache key does move on quest-log updates via `ItemSearchVerdict.Generation` (`NPCSearchTipCache.lua:15-18, 77-84`), so progress lines would refresh.
- **APIs available on both clients** (per the kit lists; Forever behaviour needs a smoke probe):
  - `C_QuestLog.GetQuestObjectives(questID)` → `{text, type, finished, numFulfilled, numRequired}`.
  - `GetQuestObjectiveInfo(questID, i, false)`.
  - `GetNumQuestLeaderBoards` / `GetQuestLogLeaderBoard(i, logIndex)` → "Thick Yeti Fur: 0/10".
- **Mapping.** For a `drop` relation, match the objective to the item: the item name or `type=="item"`, with the item ids in `q.items`. For `kill`, match `type=="monster"`.
- **Questie.** Questie is never referenced in ItemSearch (grep). Its unit-tooltip lines ("[56] Are We There, Yeti?" then an indented "0/10 Thick Yeti Fur (33%)") come from Questie's own hook. Item Search's in-log quest rows, plus any progress counter it adds, would duplicate them whenever Questie is loaded.
- **Retail.** The client's own unit tooltip already carries quest title and objective lines for quest mobs, which is another duplication risk.
- Hook order relative to Questie is not controlled by ItemSearch (TooltipBlock post call, `libs/LibKa0s/TooltipBlock.lua:140-184`).
- Options to weigh:
  - Detect Questie and suppress or condense.
  - A setting to switch the progress lines off.
  - Put the counter on the right side (e.g. "3/10") instead of a separate line.

## 4. Top drops

- **Ranking.** `NPC.LiveDrops` (`NPCSearchModel.lua:491-528`):
  - Drops wanted by an in-log quest (`forQuest`) always come first.
  - Then `creatures.order`: chance (default), quality, value (perKill) or quests (`ORDER_KEY`, `:439-447`), with ties by id.
  - World drops are cut when `worldDrops` is off. A world drop is one with no quest and a chance that is nil or under `DROP_FLOOR` 0.001 (`:433-437`; `core/Constants.lua:273`).
  - Gray drops are cut with `hideGray` unless a quest wants them.
  - The heading's right side shows the order word (`NPCSearchTip.lua:80, 176`).
- **Badge glyphs.** `NT.BadgeGlyph` (`NPCSearchTip.lua:101-118`) draws the item verdict's look, a `ph:` media icon tinted via `TipMarks.Escape` at `GLYPH_SIZE` 14. The look key comes from `ItemSearchAuction.Look` (`ItemSearchAuction.lua:160-163`), and `VERDICT_LOOK` is at `ItemSearchTip.lua:378-382`:
  - lock = **Keep** (good / green)
  - hourglass = **Hold** (yellow)
  - coins = **Vendor** sell (warn / amber)
  - gavel (the "hammer") = **Auction** sell
  - trash = **Toss** (bad)

  Tones are at `Constants.lua:178`. The badge itself is the full verdict engine (`NPCSearchBadges.Badge`, `modules/NPCSearchBadges.lua:157`; header at `:7-12`), computed only for the first `tooltip.rows` drops (`NPCSearchModel.lua:516-526`).
- **Quest marks on drops.**
  - `forQuest`: `QuestMark("inLog")`, the orange `!`, with the row orange and a sub-line "for <quest> (in your log)".
  - A quest drop not in your log: the gray `?` "log" mark (`NPCSearchTip.lua:160-171`). Same inversion as in §1.
- **Using the item icon instead.**
  - It is cheap: `Compat.ItemIcon` → `C_Item.GetItemIconByID`, which needs no item cache (`core/Compat.lua:91-101`). It exists on both clients per the kit lists, and the window already uses it with a `gi:help` fallback (`ItemSearchGrid.lua:787`, `ItemSearchWindow.lua:922`).
  - The escape would be `|T<fileID>:14:14:0:0:64:64:5:59:5:59|t`, which gives a 0.08 crop.
  - Precedent for cropped escapes: `ItemSearchHeadIcons.lua:33, 130-132` (`CROP_IN = 4` of 64, i.e. 0.0625).
  - `TipMarks.Escape` (`TipMarks.lua:39-43`) crops nothing today.
  - Memoise per item id.
  - Trade-off: it drops the verdict glyph, so the Keep/Hold/Sell/Toss signal has to move somewhere else (a tint, a right-side word, or nothing).
  - Separately, the window's row icons apply no `SetTexCoord` (no crop) anywhere in `modules/`, which is relevant to the global 0.08 ask. LibKa0s already crops 0.07 in places: `FeedModel.ICON_ZOOM` (`LibKa0s/FeedModel.lua:152`), `IconBrowserWindow.NATIVE_CROP` (`:191`) and `OptionsIconChooser` `CROP` (`:91`). There is no shared helper.

## 5. "Still need"

- **Definition.** `NPC.StillNeed` (`NPCSearchModel.lua:555-561`) lists drops past the first `tooltip.rows` that are "collectible":
  - Classes: recipe = 9, misc = 15, or class unknown (`:422-424`).
  - For each, `me.collect(itemID)` must say true. That is `collect` in `NPCSearch.lua:287-302`: the verdict engine's `PeekJudge`, true only when `verdict == "newCollect"`, i.e. a recipe for a profession you have and don't know, or a pet, mount or toy you lack.
- **Why <0.1% rows show.**
  - The chance is ignored for Still need.
  - World-drop collectibles (under 0.1%) are kept aside and listed even with Show world drops off. That was the owner's ruling IS13-7 (`NPCSearchModel.lua:484-486, 497-503`).
  - `IS.Percent` prints "<0.1%" for anything under 0.1% (`ItemSearchModel.lua:186-193`).
- **Limits.**
  - At most `STILL_NEED_SCAN` = 12 collectibles are asked (`Constants.lua:263`).
  - An item the client hasn't cached answers false and is silently missed. A hover never loads items.
- **Mark collision.** The row mark is `QuestMark("done")`, the same green check (`NPCSearchTip.lua:189`). It would collide with "check = completed quest".

## 6. "Worth per kill"

- **Formula.** `NPC.Worth` (`NPCSearchModel.lua:143-149`): `drops = round(Σ perKill)` and `total = drops + money.average`.
- **perKill.** `chance × sell` (`dropRows`, `:199-217`). It is nil, i.e. counts 0, for quest-class items (12), an unknown chance, or no price.
- **Sell price.** The client's `GetItemInfo` `sellPrice` if the item is cached, else ForeverDB `iprice[item].sell` (`sellOf`, `:163-169`; `ForeverDBCreatures.lua:746-754`). It is the vendor price only; there is no auction value.
- **Money.** ForeverDB `gold[npc] = {average, smallest, largest, kills}` via `Money` (`ForeverDBCreatures.lua:728-744`).
- **Scope.** It is computed once in `StaticFacts` over **all** drops, world drops included (`NPCSearchModel.lua:285`; settings text at `settings/CreatureRows.lua` says "Worth per kill counts every drop either way"). Because the static facts are kept for the session, the figure depends on whether items were cached at first compute.
- **Tooltip.** The "Worth per kill" heading line carries the total. The "in drops" and "money (average)" sub-lines show only when both parts are > 0 (`NPCSearchTip.lua:195-204`).
- **Window.** The Drops tab's "Per kill" column (`NPCSearchTabs.lua:63`, tip "chance x vendor price: what it adds to a kill on average") is that same per-drop `perKill` (`NPCSearchCells.lua:249-251`). Sorting by "value" uses it (`NPCSearchPane.lua:86`). The header figure is `NC.WorthText`, with a tooltip of parts plus the money range (`NPCSearchCells.lua:186-215`; `NPCSearchPane.lua:283, 675-680`).

## 7. "Skinned into"

- Rows come from `ForeverDB.SkinsInto` (reversed `skin` table: `{id, chance, name, quality}`, `ForeverDBCreatures.lua:596-602`).
- The heading's right side is "Skinning <need>" plus " (you N)", in red when your rank is below `need` or you have no skinning (`NPCSearchTip.lua:236-252`).
- `need = NPC.SkinSkill(minLevel)`, the classic rule: level ≤ 20 → (L−10)×10, minimum 1; otherwise L×5 (`NPCSearchModel.lua:111-120`). `needMax` is computed but not shown (`:653-658`).
- Your rank is `Compat.SkillLineRanks()[393]`.
- Rows are plain, not quality-coloured, with the chance on the right.

## 8. Caps, "and N more", options

- `P.capped` caps each section at `IS.ClampRows(tooltip.rows)`: default 3, range 1–20 (`ItemSearchTip.lua:568-571`; `ItemSearchModel.lua:85, 1220-1223`).
- `P.more` adds a muted "· and N more" (`ItemSearchTip.lua:561-563`).
- Rows per section is shared with the item block; there is no creature-specific cap.
- Settings:
  - `tooltip.*`, from `IST.Options`, `ItemSearchTip.lua:927-941`: enabled, shiftOnly, header, hint, comparison, hideCompleted (default true, which hides done quests from the creature block too, `NPCSearchTip.lua:145`), craftSkill, badge, reasons, rows, label/heading/body sizes, sections, order, icons.
  - `creatures.*`, from `NT.Options`, `NPCSearchTip.lua:326-341`; defaults at `defaults/Profile.lua:95-100`:
    - `enabled`, default true.
    - `modifier`: always / shift / ctrl / alt.
    - `order`: chance / quality / value / quests.
    - `hideGray`, default false.
    - `hideOther`, default true.
    - `groupRepeat`, default true.
    - `worldDrops`, default false.
    - `sections`: quests, drops, stillNeed, worth, vendor, trainer, skins, rare.
  - Settings UI with each section's tooltip text: `settings/CreatureRows.lua:39-56, 104-153`.
- Footer: "<key>: open in Item Search" when bound and `tooltip.hint` is on (`NPCSearchTip.lua:303`).
- Label line: "Level a-b · <rank> · N spawns" (`NT.Facts`, `:263-274`). Spawns come from Spots, else `rarenpc` zones (`NPCSearchModel.lua:265-271`).

## Tests covering the tooltip

In `/mnt/d/Profile/Users/Tushar/Documents/GIT/ItemSearch/tests/`:
- `test_npc_search_tip.lua`: gates, order, the in-log `!` at `:292`, badge glyph at `:315`, rows cap at `:282`, cache, vendor and trainer.
- `test_npc_search_model.lua`: worth at `:47`, quest status and order at `:142-181`, drops order at `:200-224`, still need at `:235`, skinning at `:292`, QuestLogIDs at `:345, 414`.
- `test_npc_search_world.lua`: world drops, Still need IS13-7, tooltip lines at `:463, 477`.
- Also:
  - `test_npc_search_badges.lua`
  - `test_npc_search_uncached.lua`
  - `test_npc_test_mode.lua` (sample tooltip at `:122, 185`)
  - `test_npc_search_settings.lua`
  - `test_tip_marks.lua` (pins the uncropped escape at `:20`)
  - `test_item_search_tip.lua` and `test_item_search_tip_block.lua` (the shared block and `QuestMark`)
  - `test_item_search_header_marks.lua`
  - `test_row_tooltip.lua`
  - `mock_tooltip_data.lua`