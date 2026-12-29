# L3: Search Master and TradeCraft

**Goal:** both Search Master keys open a quest, one lucky drop no longer doubles a creature's worth, the ForeverDB indexes stop costing time at login, and both addons read their source rows from LibKa0s.

## Lane constraints (beyond the spec)

- Build order: SM-20A, SM-20B, SM-19A, SM-19B, SM-21A, SM-21B, SM-144, TC-144. RV-SM and RV-TC come first. Search Master items run one after another: they share `core/ForeverDBSetup.lua`, `locales/enUS.lua`, `docs/smoke-tests.md` and `docs/test-cases.md`.
- Line numbers are from Search Master `64c78f8` and TradeCraft `1c0bdda`, before the re-vendor. Find the named function if a line has moved.
- Both addons ship for WoW Forever only. Every suite runs with `KA0S_KIT_CLIENT=forever`.
- **One suite alone.** The kit runs a suite as its own shard. Define this once per shell, in the repo root, then call `suite test_wowhead`:
  ```sh
  suite() { local l; l=$(awk '/suites *= *\{/{f=1;next} f&&/^    \},?/{exit} f' tests/run.lua | grep -v '^ *--' | grep -oE '"test_[a-z0-9_]+"'); KA0S_KIT_CLIENT=forever lua tests/run.lua --shard "$(printf '%s\n' "$l" | grep -nx "\"$1\"" | cut -d: -f1)/$(printf '%s\n' "$l" | wc -l | tr -d ' ')"; }
  ```
  Expected when green: the last line is `__KIT_SHARD passed=N failed=0 skipped=0`.
- **SM gate** (every SM item ends with it):
  ```sh
  KA0S_KIT_CLIENT=forever lua tests/run.lua                      # 0 failed
  KA0S_KIT_CLIENT=forever lua tests/run.lua --jobs auto          # 0 failed
  KA0S_KIT_CLIENT=forever lua tests/perf.lua                     # no ceiling passed
  ~/.claude/dev-copilot/bin/ka0s-bounded luacheck .              # 0 warnings / 0 errors
  ```
  **TC gate:** the same four, plus `python3 tools/seeds/test_matcats.py`.
- When a test is added or renamed, regenerate `docs/test-cases.md` in the same commit: `KA0S_KIT_CLIENT=forever lua tests/run.lua --list > docs/test-cases.md`.
- A new file lands with LF and the eol suite fails. After the commit: `rm <file> && git checkout -- <file>`, then run the gate again.
- `modules/ItemSearchTip.lua` has 1,497 lines and the cap is 1,500. No item here may add a net line to it.
- Every new player string is one key in `locales/enUS.lua`, in key order.
- New smoke rows have a blank `Result:` and a line in "Pending sign-off" (`docs/smoke-tests.md`), and the index table's range rises. The ids below are free today. If RV-SM or RV-TC took one, use the next free id.
- Every commit message ends with the session's attribution trailers.

**Library names assumed.** Check them against the vendored API pages before the first edit. If one differs, use the library's name and keep the behavior.

| Assumed | From |
|---|---|
| `ForeverDB.IndexStatus()[name].how` = `"built"`, `"kept"`, `"extended"`, `"saved"` or nil | LK-19C, LK-19D |
| `ForeverDB.UseIndexStore(store)`: a table the library fills and checks, or nil for none. Answers nothing. Library-absent: nil | LK-19D |
| `ItemSources` and `DropsOf` rows: optional `seen`, `looted` | LK-21 |
| `ForeverDB.DescribeSources(src, opts) -> rows, { unnamed, test }`, plus `MergeNamedObjects`, `IsTestSource`, `ChanceText`, `Readable` | LK-144A |
| `Recipes.GatherKind(name, item) -> prof, skill` | LK-144B |

### SM-20A: One quest resolver for both keys

**Files:**
- Modify `core/CompatSearch.lua:434-465` (`IsForbiddenFrame`, `logTitleQuest`, `Compat.QuestOfFrame`).
- Modify `modules/ItemSearchKey.lua:57-75` (add `IK.Hovered` after `IK.HoveredCreature`).
- Modify `modules/Wowhead.lua:1-30` (header) and `:326-339` (`WH.Hovered`).
- Modify `docs/compat-layer.md`, `docs/known-limitations.md:22-25`, `docs/smoke-tests.md`.
- Test `tests/test_wowhead.lua`, `tests/test_item_search_key.lua`.

**Interfaces:**
- Consumes `Compat.MouseFocus() -> frame|nil`, `Compat.TooltipQuestID(tip) -> id|nil`, `IK.HoveredItem()`, `IK.HoveredCreature()`, `WH.RowSubject(focus) -> kind, id`.
- Produces `Compat.QuestOfFrame(f) -> questID|nil` (same name, wider answer) and `IK.Hovered(focus) -> kind|nil, id|nil` with kind `"item"`, `"quest"` or `"npc"`.

**Steps:**
- [ ] In `tests/test_wowhead.lua` add a helper that builds frames with raw fields and `GetParent`, then `test("wowhead: a tracker line's quest is read from its own frame", ...)`. The four Blizzard modules are the globals `QuestObjectiveTracker`, `CampaignQuestObjectiveTracker`, `BonusObjectiveTracker` and `WorldQuestObjectiveTracker`.
  ```lua
  local block = frame(m, { id = 9001, parentModule = m.QuestObjectiveTracker })
  local line  = frame(m, { parentBlock = block }, block)
  assertEqual(Q(block), 9001); assertEqual(Q(line), 9001)
  assertEqual(Q(frame(m, {}, line)), 9001, "a child of the line")
  assertNil(Q(frame(m, { id = 9001, parentModule = {} })), "an achievement or recipe module's block")
  ```
- [ ] Add `test("wowhead: EllesmereUI's tracker rows answer only quests", ...)`. `T9` is the shown `EUI_CustomQuestTracker`.
  ```lua
  local row = frame(m, { kind = "quest", id = 9002 }, T9)
  assertEqual(Q(row), 9002)
  assertEqual(Q(frame(m, { kind = "obj", head = row }, T9)), 9002, "an objective line")
  assertEqual(Q(frame(m, { line = row }, m.UIParent)), 9002, "the click overlay")
  assertEqual(Q(frame(m, {}, row)), 9002, "the focus button and the arrow")
  assertNil(Q(frame(m, { kind = "zone", id = 9002 }, T9)), "a zone header")
  assertNil(Q(frame(m, { kind = "recipe", id = 9002 }, T9)))
  assertNil(Q(frame(m, { kind = "quest", id = 9002 }, m.UIParent)), "not under the tracker")
  row:Hide(); assertNil(Q(frame(m, { line = row }, m.UIParent)), "a leftover overlay")
  ```
- [ ] Add one case for the map log (a title row with `questID`; its checkbox, whose parent has it), one for a forbidden frame at each step, one for `T.secret(9001)` as `id` and as `questID` (both nil), and one with no `EUI_CustomQuestTracker`.
- [ ] In `tests/test_item_search_key.lua` add `test("item search key: the pointer reads item, frame quest, creature, tooltip quest, in that order", ...)`:
  ```lua
  assertEqual(kindOf(IK.Hovered(questFrame)), "item 25")       -- item tooltip up as well
  assertEqual(kindOf(IK.Hovered(questFrame)), "quest 9001")    -- creature tooltip up as well
  assertEqual(kindOf(IK.Hovered(plain)), "npc 40")             -- creature up, plain frame
  assertEqual(kindOf(IK.Hovered(plain)), "quest 9003")         -- quest tooltip data only
  ```
  Use the suite's own `IDS` in place of 25 and 40.
- [ ] Run `suite test_wowhead` and `suite test_item_search_key`. Expected: the new cases fail, the old ones pass.
- [ ] Implement `Compat.QuestOfFrame` as one local function per rule. Order: `questID` on the frame, then on its direct parent; Blizzard's block; EllesmereUI's row; `logTitleQuest`. The two tracker rules walk up at most 6 frames and stop at a forbidden one (call). Read every field with `rawget` and check it with `plainId` or `plainTable`. The EllesmereUI rule needs the global tracker shown, `kind == "quest"`, the row's `IsVisible()`, and the tracker among the row's ancestors. For a row of kind `"obj"` use `row.head`.
- [ ] Add a comment naming what was read: Blizzard's `Blizzard_ObjectiveTracker` in the Forever 1.60.1 (71619) source, and EllesmereUI 10.2.5. Its fields are private, so an update can break them; the answer is then nil.
- [ ] `WH.Hovered`: the row subject, then `return IK().Hovered(focus)`. This changes one order on Ctrl-Alt-W: a quest frame now beats a creature tooltip.
- [ ] Docs: `compat-layer.md` lists the four rules. `known-limitations.md:22-25` now says a zone header, recipe or achievement line answers nothing.
- [ ] Smoke row:
  > **WH-11. A tracked quest and the map's quest list (SearchMaster#20).** Track two quests. Press Ctrl-Alt-W over a quest's title and over one of its objective lines, in EllesmereUI's tracker, then in Blizzard's (turn EllesmereUI's off and `/reload`). Open the map and press it over a quest's title, its objective text and its checkbox → each shows that quest's Wowhead link. Move quickly from a creature onto a tracked quest and press → the quest, not the creature. Over a zone header, a tracked recipe and an empty part of the tracker nothing happens. Failure: another quest's link, a creature's link, or a Lua error. Result:
- [ ] SM gate. Commit `SM-20A: one quest resolver for the map log and both trackers`.

### SM-20B: Ctrl-Alt-S opens the quest

**Files:**
- Modify `modules/ItemSearchKey.lua:1-37` (header), `:77-129` (`IK.Decide`, `doAct`, `IK.Press`).
- Modify `core/CompatSearch.lua` after `Compat.QuestInLog` (add `Compat.QuestTitle`).
- Modify `modules/ItemSearchSubject.lua:182-189` (`quest`).
- Modify the words in `locales/enUS.lua:469` and `:643`, `modules/Window.lua:107`, `settings/General.lua:173`, `Bindings.xml` (second comment), `README.md:81-82`, `docs/module-map.md:73`, `docs/debug.md:53`, `docs/compat-layer.md`, `docs/smoke-tests.md`.
- Test `tests/test_item_search_key.lua`, `tests/test_npc_search_view.lua`.

**Interfaces:**
- Consumes `IK.Hovered(focus)`, `ISW.ShowQuest(questID)` (`modules/ItemSearchWindow.lua:1247`), `ISW.Subject()`.
- Produces `IK.Decide(open, shown, hovered, creature, quest) -> "show"|"quest"|"creature"|"close"|"open"`; `IK.Press()` may answer `"quest"`; `Compat.QuestTitle(questID) -> string|nil`.

**Steps:**
- [ ] Extend the pure decision test. The calls with three and four arguments must hold unchanged.
  ```lua
  assertEqual(D(false, nil, nil, nil, 9001), "quest")
  assertEqual(D(true, 7, nil, nil, 9001), "quest", "open on an item: switch, never close")
  assertEqual(D(false, nil, 7, nil, 9001), "show", "an item tooltip wins")
  ```
- [ ] Add `test("item search key: over a tracked quest the press opens it; the same quest twice repaints nothing", ...)`. Wrap `W.ShowQuest` with a counter. First press: `"quest"`, `W.Subject()` is `{ kind = "quest", id = IDS.fangs }`, count 1. Second press: `"quest"`, count still 1, window still shown.
- [ ] Add `test("item search key: a creature tooltip left up loses to the quest under the mouse", ...)`: `W.ShowCreature` is never called.
- [ ] In `tests/test_npc_search_view.lua` add `test("npc view: a quest ForeverDB does not know opens with the game's title and empty tabs", ...)` for id 999901.
  ```lua
  m.C_QuestLog.GetTitleForQuestID = function(id) return id == 999901 and "Invented Errand" or nil end
  -- header "Invented Errand"; every quest tab has 0 rows; no error
  m.C_QuestLog.GetTitleForQuestID = function() return T.secret("x") end   -- header "Quest 999901"
  m.C_QuestLog.GetTitleForQuestID = nil                                   -- header "Quest 999901"
  ```
- [ ] Run `suite test_item_search_key` and `suite test_npc_search_view`. Expected: the new cases fail.
- [ ] Implement. `IK.Press` calls `IK.Hovered(Compat.MouseFocus())` once and passes the id into its own argument of `Decide`. The timing line gains ` quest=<id>`. `Compat.QuestTitle` calls the client in `pcall` and answers a plain, non-empty string or nil. The header reads ForeverDB's title, then the client's, then `L["Quest %d"]`.
- [ ] Replace the two locale keys and every use:
  - `Opens Search Master on the item, creature or quest under the pointer; with none under it, shows or hides the window.`
  - `The Search Master key opens Search Master on the item, creature or quest under the pointer; with none under it, it shows or hides the window. Ctrl-Alt-S is set for you once, only when that key runs nothing else.`
- [ ] README line 81 becomes: "Point at an item, a creature or a quest (in the map's quest list or the quest tracker) and press **Ctrl-Alt-S** to open the Search Master window on it; with nothing under the pointer the key opens or closes the window."
- [ ] Smoke row:
  > **IS-75. Ctrl-Alt-S on a quest (SearchMaster#20).** Press Ctrl-Alt-S over a tracked quest's title and over an objective line, in EllesmereUI's tracker and in Blizzard's, in and out of combat → the window opens on that quest. Press again without moving → it stays open and nothing flickers. Open the map in its window and then maximized, and press it over a quest in the list → write down whether the key works while the map has focus, and whether the window opens in front of the map or behind it. Press over a zone header and a tracked recipe → the window only opens or closes. Press over an item in a bag → the item. Afterwards open the map, click a tracked quest and use an action bar. Failure: the wrong quest, a window that closes over a quest, a "blocked action" message, or a Lua error. Result:
- [ ] SM gate. Commit `SM-20B: Ctrl-Alt-S opens the quest under the pointer`.

### SM-19A: Retire the item-name warm; diagnostics say built, kept or saved

**Files:**
- Modify `modules/ItemSearch.lua`: comments at `:15` and `:272`, the call at `:288`, the block at `:311-337` (delete), `OnItemSearchRegen` `:762-766`, the stand-down at `:775-785`.
- Modify `modules/NPCSearch.lua:213-221` (delete `NPC.Stepping`: its only caller is `IS.WarmNames`).
- Modify `modules/Diagnostics.lua:106-142`.
- Modify `docs/performance.md:580`, `:969`, `:1189`, `:1207-1213`, `docs/known-limitations.md:14`, `DEPENDENCIES.md:45`, `docs/debug.md`, `docs/smoke-tests.md:504-508` and `:540-545`, comments in `tests/perf_budgets.lua:22`, `:70`, `:498-504`.
- Test `tests/test_item_search.lua:633-722`, `tests/test_diagnostics.lua`.

**Interfaces:**
- Consumes `ForeverDB.IndexReady("itemNames") -> true | false, reason`, `IndexStatus()[name].how`.
- Produces the report line `creature index <name>: built=… ms=… kb=… rows=… origin=… steps=… how=…`. `IS.WarmNames` and `NPC.Stepping` are gone.

**Steps:**
- [ ] Rewrite the three warm tests. The first becomes `test("item search: after the load the creature steps build the item names too; no search runs for them", ...)`:
  ```lua
  assertEqual(#names, 0, "no SearchItems call after the load")
  assertTrue(lastStep > loadedIn, "the steps run after the load's frame")
  assertTrue(F.IndexReady("itemNames"), "ready once the steps end")
  assertNil(NS.ItemSearch.WarmNames)
  ```
  In the switched-off and stood-down cases `n.names` is 0 before and after, and `IndexReady("itemNames")` is true at the end.
- [ ] In `tests/test_diagnostics.lua` add ` how=nil` to the unbuilt line and ` how=built` to the built one. Add a case with a stubbed `IndexStatus` that answers `how = "kept"` for `skins` and `how = "saved"` for `drops`, and check both lines.
- [ ] Run `suite test_item_search` and `suite test_diagnostics`. Expected: the changed cases fail.
- [ ] Delete the warm, `named`, `warmWait`, `cancel("warm")` and `NPC.Stepping`. `OnItemSearchRegen` keeps its two other lines. Print `how` last, so a script that reads the old fields still works.
- [ ] Docs: delete the "Deviation: the item-name index" paragraph and the *Closed* note above it that says the warm still runs. Write one line in its place: "The item-name index is part of the stepped build. Nothing warms it." `known-limitations.md:14` loses its name-index clause.
- [ ] Reword two smoke rows, clear their Results and list them in Pending sign-off:
  > **IS-52. No separate item-name build (SM-19A).** `/sm debug on`, `/reload`, wait 20 s → one `index build:` line and no `item-name index:` line. Type `li` in the window's box → the matches list without a stall. Failure: an `item-name index:` line, a stall on the first search, or a Lua error. Result:

  In IS-59 drop both mentions of `item-name index:`; the rest stands.
- [ ] Smoke row:
  > **DIAG-8. How each index came to be (SearchMaster#19).** `/reload`, wait 20 s, `/sm diagnostics` → each `creature index` line ends `how=built`, `how=kept` or `how=saved`. Open the window so ForeverDB (Full) loads, wait 20 s and run it again → `skins` and `vendors` say `kept`, and `drops` says `built` with `origin=full`. Failure: `how=nil` on a built index, or a Lua error. Result:
- [ ] SM gate. Commit `SM-19A: drop the item-name warm and report how each index was made`.

### SM-19B: Saved indexes, their setting and the login cost

**Files:**
- Create `core/IndexStore.lua`.
- Modify `SearchMaster.toc:9` and its file list (after `core/Database.lua`), `.luacheckrc:10` and `:42`, `tests/degraded_env.lua:11`, `tests/loader.lua:68`, `tests/test_loadorder.lua:46`.
- Modify `defaults/Profile.lua:156` (`global`), `core/SearchMaster.lua:196-199` (`OnInitialize`), `core/ForeverDBSetup.lua` (stub), `settings/ItemSearchRows.lua:320-332` (after `fullDB`), `modules/Diagnostics.lua` (`creatures`).
- Modify `docs/schema.md:5-8` and its shape, `docs/performance.md`, `docs/settings-panel.md`, `docs/module-map.md`, `docs/debug.md`, `docs/smoke-tests.md`.
- Test: create `tests/test_index_store.lua`, listed in `tests/run.lua` after `test_database`; modify `tests/test_surface_parity.lua`, `tests/test_item_search_settings.lua`.

**Interfaces:**
- Consumes `ForeverDB.UseIndexStore(store|nil)`.
- Produces `NS.IndexStore.Apply()` (reads the setting, hands the table over or empties it, answers `"on"` or `"off"`), `NS.IndexStore.State() -> { on = boolean, entries = number }`, the setting `global.keepIndexes` (default true), and the SavedVariables table `SearchMasterIndexDB`.

**Steps:**
- [ ] **Precondition.** savedvariables-§4 allows one top-level table beside `<Addon>DB`, the perf ring, and says another "needs a change to this standard, not a local decision". The amendment (`<Addon>IndexDB`, WS-01's savedvariables step in `L1_LIBKA0S_UI.md`) must be in the standard's branch first. If it is missing, stop and report; do not write a register row instead.
- [ ] The setting is account-wide, `global.keepIndexes`, not per profile (call): the table is shared by every character, so a per-profile switch would let one character empty another's copy.
- [ ] Write `tests/test_index_store.lua`. Replace `NS.ForeverDB.UseIndexStore` with a recorder.
  ```lua
  -- "index store: on by default, the saved table is handed over before any lookup"
  assertEqual(NS.db.global.keepIndexes, true)
  assertTrue(given[1] == _G.SearchMasterIndexDB); assertEqual(fake.loads, 0)
  -- "index store: a table saved earlier is handed over untouched"
  _G.SearchMasterIndexDB = { any = { 1, 2 } }  -- same reference, any[2] == 2 after OnInitialize
  -- "index store: switching off empties the table and takes the store away"
  NS.SchemaRuntime.Set("global.keepIndexes", false)
  assertNil(given[#given]); assertNil(next(_G.SearchMasterIndexDB))
  -- "index store: switching on again hands over an empty table"
  -- "index store: a reshaped saved value (a string) is replaced by a table"
  -- "index store: a library without UseIndexStore changes nothing and raises nothing"
  ```
- [ ] Add a case to `tests/test_item_search_settings.lua`: the row comes right after `fullDB`, and is dimmed while neither the tooltip block nor the window is on.
- [ ] Run `suite test_index_store`. Expected: fails, no `NS.IndexStore`.
- [ ] Implement. The addon never interprets the table: its shape, key and discard rules are the library's. `State().entries` is only a count of its top-level keys, 0 when off. `Apply()` creates the table when the saved value is nil or not a table. Switching on starts no build: the copy is written at the next stepped build, normally the next login. `Apply()` runs in `OnInitialize` right after `NS:RunMigrations()`, and from the row's `onChange`. Switching off calls `UseIndexStore(nil)` first and then wipes the table in place. No schema step: the default covers old installs.
- [ ] The stub in `ForeverDBSetup.lua` gains `UseIndexStore = none`.
- [ ] Settings row, `Items > Search Master window > Opening and data`. Label: `Keep the search indexes`. Tooltip, with `<MB>` and `<ms>` taken from LK-19D's record: `Save the indexes Search Master builds from ForeverDB, so the next login reads them instead of building them again. The file adds about <MB> MB to your saved data and about <ms> ms to each login. A new ForeverDB version builds them afresh. Off, the saved copy is deleted and they are built after each login. Default: on.` Type the default: `M.bool` rows are written by hand, and LK-168 stamps only the rows the library composes.
- [ ] Diagnostics: `index store: keep=<true|false> entries=<n>` above the index lines.
- [ ] `docs/performance.md`, new section "The saved indexes (SearchMaster#19)": LK-19D's table (size, login parse, decode, for each format it measured), the chosen format, the baseline of about 4.1 MB and 90 ms, and "client figures: NS-PERF-23, not yet run". Copy the figures; do not measure them again.
- [ ] Smoke rows:
  > **NS-PERF-23. What the saved indexes cost and save (SearchMaster#19).** With Keep the search indexes on, `/reload` twice, wait 20 s after the second and run `/sm diagnostics` → the base indexes say `how=saved`. Write down the `index build:` time and how long the loading screen took. Switch it off, `/reload` twice and write down the same two → `how=built`. Then exit the game and note the size of `SearchMaster.lua` in SavedVariables with it on and off. Failure: `how=built` on the second reload with it on, a search that finds different rows on and off, or a Lua error. Result:

  > **NS-SET-10. Keep the search indexes (SearchMaster#19).** Settings → Items → Search Master window → Opening and data shows the box ticked, after Load ForeverDB (Full), and its tooltip gives the cost and the default. Untick it → `/sm diagnostics` says `keep=false entries=0`. Log in another character → it is unticked there too. Failure: entries left after unticking, or a Lua error. Result:
- [ ] SM gate. Commit `SM-19B: save the base indexes between sessions, on by default`. Then the CRLF step for the two new files.

### SM-21A: The thin-drop rule in the model

**Files:**
- Modify `core/Constants.lua:286` (after `DROP_FLOOR`).
- Modify `modules/ItemSearchModel.lua:182-195` (add the helpers beside `IS.Percent`), `:211-225` (`IS.MergeSources`), `:264-283` (`IS.MergeNamedObjects`), and `chanceKey` as `Rank.drops` uses it (`:1055-1070`).
- Modify `modules/NPCSearchModel.lua:173-206` (`NPC.AtAuction`, `NPC.Worth`), `:278-305` (`dropRows`), `:670` and `:696-701` (`chanceKey`, `ORDER_KEY`).
- Modify `docs/data-flow.md`, `docs/ARCHITECTURE.md` (the fixed-by-design list).
- Test `tests/test_item_search.lua`, `tests/test_npc_search_model.lua`, `tests/perf_budgets.lua:266-314`.

**Interfaces:**
- Consumes optional `seen` and `looted` on `DropsOf` and `ItemSources` rows.
- Produces:
  - `C.ITEM_SEARCH.THIN_CORPSES = 20`, `C.ITEM_SEARCH.THIN_RATE = { GEAR = 0.02, OTHER = 0.05 }`.
  - `IS.IsThin(row) -> boolean`, from `chance`, `seen` and `looted` alone.
  - `IS.CountedRate(row, classID) -> number|nil`: the pulled rate for a thin row, else `row.chance`.
  - `IS.ChanceKey(row) -> number`: `chance`; `chance - 1` when thin; `-1` when unknown.
  - Static and live drop rows: `seen`, `looted` and `rate` on thin rows only.
  - `NPC.Worth(drops, money)` adds, only when they apply: `rough` and `roughVendor` (the thin share, 0 to 1, of the total with auction and of the vendor total, set when over 0.5) and `thinTop` (`{ id, name, quality, seen, looted, rate, share }`, the thin drop that adds most; its `share` is of the same figure as `rough`, or as `roughVendor` when only that is set).

**Steps:**
- [ ] `tests/test_item_search.lua`, `test("item search: a drop is thin under 20 corpses, and only when its chance is that sample", ...)`:
  ```lua
  assertTrue(S.IsThin({ chance = 1, seen = 1, looted = 1 }))
  assertTrue(S.IsThin({ chance = 0.6316, seen = 12, looted = 19 }))
  assertFalse(S.IsThin({ chance = 0.5, seen = 10, looted = 20 }), "20 corpses are enough")
  assertFalse(S.IsThin({ chance = 0.4, seen = 1, looted = 1 }), "the chance is not this sample's")
  assertFalse(S.IsThin({ chance = 1 })); assertFalse(S.IsThin({ seen = 1, looted = 1 }))
  close(S.CountedRate({ chance = 1, seen = 1, looted = 1 }, 4), 0.066667)       -- armor
  close(S.CountedRate({ chance = 1, seen = 1, looted = 1 }, 2), 0.066667)       -- weapon
  close(S.CountedRate({ chance = 1, seen = 1, looted = 1 }, 7), 0.095238)
  close(S.CountedRate({ chance = 0.6316, seen = 12, looted = 19 }, 4), 0.317949)
  assertEqual(S.CountedRate({ chance = 0.34 }, 4), 0.34)
  ```
  `close` compares within 0.00001. Gear is item class 2 or 4 (call).
- [ ] Same file: `MergeSources` carries `seen` and `looted` for a thin source, and leaves them nil for another. `MergeNamedObjects` keeps the sample of the part whose chance won, so a merged row never pairs one part's chance with another's sample.
- [ ] `tests/test_npc_search_model.lua`, `test("npc model: worth counts a thin drop at its pulled rate and says how much rests on it", ...)`:
  ```lua
  local thin = { id = 1, name = "Invented Staff", chance = 1, seen = 1, looted = 1, rate = 2 / 21, sell = 1000, perKill = (2 / 21) * 1000 }
  local w = NPC.Worth({ thin, { id = 2, chance = 0.5, sell = 20, perKill = 10 } }, nil)
  assertEqual(w.drops, 105); close(w.rough, 0.90498); assertEqual(w.thinTop.id, 1)
  w = NPC.Worth({ thin }, { average = 200 })
  assertEqual(w.total, 295); assertNil(w.rough, "coins carry most of it"); assertNil(w.thinTop)
  assertNil(NPC.Worth({ { chance = 0.5, sell = 20, perKill = 10 } }, nil).rough)
  assertFalse(NPC.AtAuction({ perKill = (2 / 21) * 1000, chance = 1, rate = 2 / 21, sell = 1000, auction = 900 }))
  ```
  Keep `(2 / 21) * 1000`: as a double, `2000 / 21` is larger than it, so `AtAuction` would answer true. For the same reason the model computes `perKill` as rate times value, in that order.
- [ ] Same file, on the kit's fake with an invented sample on the tonic (`seen = 1, looted = 1`, chance 1): `perKill` is `CountedRate * sell`, a quest item with a sample still has no `perKill`, and a drop row that is not thin has no `seen`, `looted` or `rate` key.
- [ ] Order: chance order gives known, then thin, then unknown; `forQuest` still leads. The "value" order follows the pulled `perKill`.
- [ ] Run `suite test_item_search` and `suite test_npc_search_model`. Expected: the new cases fail; every existing worth case still passes.
- [ ] Implement. `NPC.AtAuction` and the vendor sum read `num(d.rate) or num(d.chance) or 0`. `rough` is computed from unrounded sums. `NPC.IsWorldDrop` keeps reading `chance`.
- [ ] Register the 20 corpses and the 2% and 5% rates as fixed by design: "They follow the data's quality, not a player's taste."
- [ ] Run `KA0S_KIT_CLIENT=forever lua tests/perf.lua`. The fields are on thin rows only, so the fake's budgets should not move. If a bytes ceiling does, raise it to the measured figure and say why in the budget's comment.
- [ ] SM gate. Commit `SM-21A: count thinly recorded drops closer to a typical rate`.

### SM-21B: "1 of 1", "about" and the rough line

**Files:**
- Modify `modules/ItemSearchModel.lua` (add `IS.ChanceWord`), `modules/ItemSearchTip.lua:683-687` (net zero lines), `modules/ItemSearchCells.lua:228-233`, `:271`, `:283-300`.
- Modify `modules/NPCSearchTip.lua:331-336` (`itemRow`), `:376-386` (`worthLines`).
- Modify `modules/NPCSearchCells.lua:92-106` (`chanceCell`, `topChance`), `:206-233` (`NC.WorthText`, `NC.WorthRows`), `:262-277` (`NC.ValueTip`), `:293` (`dropRow`).
- Modify `modules/NPCSearchPane.lua:285-297` (`worthTip`).
- Modify `modules/TestMode.lua:231` (one source), `settings/CreatureRows.lua:53-54`, `locales/enUS.lua`, `README.md`, `docs/known-limitations.md:79-90`, `docs/data-flow.md`, `docs/smoke-tests.md`.
- Test `tests/test_npc_search_tip.lua`, `tests/test_npc_search_pane.lua`, `tests/test_item_search_tip.lua`, `tests/test_item_search_sources.lua`, `tests/test_npc_test_mode.lua`.

**Interfaces:**
- Consumes SM-21A's fields and helpers.
- Produces `IS.ChanceWord(row, unknown) -> text, tone`: `"1 of 1", "muted"` when thin, the percent and `"plain"` when known, `unknown, "muted"` otherwise. `NC.RoughText(worth) -> string|nil`, used by the tooltip and the window.

**Steps:**
- [ ] Test the words first (`tests/test_npc_search_pane.lua`):
  ```lua
  local top = { seen = 1, looted = 1, share = 0.89 }
  assertEqual(NC.RoughText({ rough = 0.89, thinTop = top }), "Rough: 89% is one drop seen on 1 corpse")
  assertEqual(NC.RoughText({ rough = 0.7, thinTop = { seen = 12, looted = 19, share = 0.7 } }),
      "Rough: 70% is one drop, seen on 12 of 19 corpses")
  assertEqual(NC.RoughText({ rough = 0.55, thinTop = { seen = 1, looted = 2, share = 0.3 } }),
      "Rough: about 55% rests on thin drops")
  assertNil(NC.RoughText({ drops = 5 }))
  ```
  One drop is named only when it alone is over half of the figure (call).
- [ ] `tests/test_npc_search_tip.lua`, a creature with one thin, dear drop and one common one, no Auctionator:
  - Top drops: the well-recorded drop first, then `Invented Staff | 1 of 1` in the muted tone.
  - Worth per kill: `  Vendor worth | about 105c` with "about" muted, `  Auction worth | –`, then the rough line, muted and indented.
  - `roughVendor` puts "about" on the vendor line, `rough` on the auction line, each by its own share. With only `roughVendor` set (a well-recorded drop counts at auction) the rough line speaks of the vendor figure, so `NC.RoughText` reads `rough or roughVendor`.
  - A thin in-log quest drop still leads the list.
  - The stalker fixture's block is unchanged: `  Vendor worth | 905c`.
- [ ] `tests/test_npc_search_pane.lua`: a thin row's chance cell is `{ pct = "1 of 1", fraction = 0, known = false }`, so its bar is hidden. `topChance` skips thin rows, so the best well-recorded drop fills its bar. The header reads `Worth per kill: about 1s 5c`. The hover's title is "Worth per kill" with "rough" on the right, and its rows are, in order: `Drops`, `Mostly from` (the item in its quality color), `Seen` (`1 of 1 corpse`, `12 of 19 corpses`), `Counted as` (`9.5%, not 100%`), a separator, then the muted sentence `Drops seen on few corpses are counted closer to a typical rate, until more kills are recorded.` The money and kills rows stay after `Counted as` when there are any (call: the mockup's creature had none).
- [ ] The Value hover's Chance row says `1 of 1`, with a row `Counted as` under it.
- [ ] `tests/test_item_search_tip.lua` and `tests/test_item_search_sources.lua`: "Drops from" and the window's item Drops tab say `1 of 1`, muted, and sort it below a known chance in the same zone or level tier.
- [ ] Run the four suites. Expected: the new cases fail.
- [ ] Implement. In `ItemSearchTip.lua` replace the two chance arguments with `IS.ChanceWord(s, UNKNOWN_RATE)` as the last argument of `add`, so the file does not grow.
- [ ] Scope (call): In your log ("3/10 Okra (48%)"), Skinned into and Related keep the percent. "1 of 1" beside a quest count would read as progress.
- [ ] Test mode: add `{ id = 990005, chance = 1, seen = 1, looted = 1 }` to `[10978]`'s creatures. Sample Quarry Overseer then has a rough worth of 27 copper (19 from the shard, 8 from Tigerseye), share 0.70. Pin that in `tests/test_npc_test_mode.lua`, and fix the counts of tests that list the shard's sources.
- [ ] Docs: `known-limitations.md:79-90` gives the rule with its three numbers and says that a sample can come from an older game version. README, one sentence after the worth sentence: "A drop seen on only a few corpses shows its count, such as 1 of 1, and counts for less until more kills are recorded." The Worth switch's tooltip gains the same sentence.
- [ ] Hand check, not a suite: in the client compare four creatures with the spec's figures (SearchMaster#21), Vendor worth without coins. They are in NS-TIP-37.
- [ ] Smoke rows:
  > **NS-TIP-37. A thin drop and a rough worth (SearchMaster#21).** Hover a Cobalt Mageweaver → a drop recorded on a few corpses reads "1 of 1" in gray, below the drops with a percent; Vendor worth says "about", near 37s 66c for its drops instead of about 5g; a gray line under it says why. Ravasaur Matriarch → drops near 51s 42c. Ashen Acolyte → near 9s 23c. Skeletal Warrior → 92c with no "about". Hover the 1-of-1 item itself → Drops from says "1 of 1" too. Failure: 100% on such a drop, "about" on a well-recorded creature, or a Lua error. Result:

  > **NS-WIN-28. The rough worth in the window (SearchMaster#21).** Open a Cobalt Mageweaver → the header says "Worth per kill: about …"; hover it → "rough", the drop it mostly comes from, "Seen 1 of 1 corpse" and "Counted as 6.7%, not 100%". In the Drops tab the thin row says "1 of 1" with no bar, the text fits its column (try a "12 of 19" row too), and the other rows' bars fill as before. Sort by chance both ways. Failure: a cut-off text, a bar on the thin row, or a Lua error. Result:

  > **NS-TM-8. Test mode's thin drop.** `/sm test`, click Sample Quarry Overseer → its tooltip shows Small Glimmering Shard as "1 of 1" and a worth with "about 27c" and "Rough: 70% is one drop seen on 1 corpse". Failure: a plain percent, no rough line, or a Lua error. Result:
- [ ] SM gate; check `wc -l modules/ItemSearchTip.lua` is at most 1,497. Commit `SM-21B: show thin drops as counts and mark a rough worth`.

### SM-144: Source rules forwarded to LibKa0s

**Files:**
- Modify `modules/ItemSearchModel.lua:100-170` (`IsTestSource`, the fishing names, `isHerbItem`, `gatherNode`, `isFishing`, `GatherKind`, `GatherSkill`), `:182-283` (`Percent`, `before`, `MergeSources`, `objectName`, `describe`, `MergeNamedObjects`), `:688-729` (`gatherOf`, `splitGathered`, `describedDrops`).
- Modify `core/ForeverDBSetup.lua`, `core/RecipesSetup.lua` (stubs).
- Modify `docs/ARCHITECTURE.md`, `docs/module-map.md`, `docs/smoke-tests.md`.
- Test `tests/test_item_search.lua:64-74` and `:926-940`, `tests/test_item_search_sources.lua:32-39` and `:183-210`, `tests/test_recipes_seam.lua:64-65`, `tests/test_item_search_tip.lua:149`, `:966`, `tests/test_surface_parity.lua:79-80`.

**Interfaces:**
- Consumes the LK-144A and LK-144B names in the lane table, with `opts.reader` set to `IS.Reader()`'s answer.
- Produces, unchanged for callers: `IS.IsTestSource(name)`, `IS.GatherKind(name, item) -> kind`, `IS.GatherSkill(name, kind) -> skill|nil`, `IS.Percent(chance) -> string|nil`. `IS.MergeSources` and `IS.MergeNamedObjects` go: their only callers are in `describedDrops`.

**Steps:**
- [ ] **Characterization first, on the old code.** Add `test("item search: the described sources of every fixture item", ...)`. For each item of the kit fake and of test mode, write the drop and gathered rows as `kind:id:name:named:min-max:rank:ids:gather:skill` lines plus the two counts, and compare them with strings pinned from today's run. Leave the chance out. It must pass before the edit and after it, unedited.
- [ ] Two rules it must cover, because the library could settle them differently: a **container** with a test name is kept today (`describedDrops` skips the test rule for `kind == "item"`), and a merged object row keeps `ids` in list order while a lone object has none. If the library drops a test-named container, that is a finding for LK-144A, not something to patch here.
- [ ] Change the chance assertions to the shared text: `Percent(0.25)` `"25%"`, `Percent(0.05)` `"5%"`, `Percent(0.126)` `"12.6%"`, `Percent(0.0002)` `"0.02%"`, `Percent(0.001)` `"0.1%"`, `Percent(0)` nil. In the tooltip suite `Fixture Coffer | 5.0%` becomes `5%`.
- [ ] Run the suites. Expected: the characterization passes, the chance cases fail.
- [ ] Implement. `describedDrops` becomes:
  ```lua
  local rows, n = NS.ForeverDB.DescribeSources(src, { reader = db, mergeObjects = true, dropTest = true })
  ```
  then adds `n.unnamed` and `n.test` to `out`, and gives a row with `named == false` its words (`L["Creature %d"]`, `L["Item %d"]`). Library rows carry `seen` and `looted` on **every** sampled source, thin or not, so the views' words, sort keys and bars ask `IS.IsThin(row)` and never test `row.seen`. `IS.GatherKind` answers the first value of `Recipes.GatherKind(name, item)`; `IS.GatherSkill` answers its second when the kind matches. SM-21A's `IS.IsThin`, `CountedRate`, `ChanceKey` and `ChanceWord` stay here.
- [ ] Delete the old bodies, their locals and the tests that only tested them (`MergeSources`, `MergeNamedObjects`): the library's suite holds those now.
- [ ] Stubs, matching the API pages' Degradation values: `Readable` answers false; `DescribeSources` answers `{}, { unnamed = 0, test = 0 }`; `MergeNamedObjects` answers `{}`; `IsTestSource` answers false; `ChanceText` answers nil; `GatherKind` answers nil. If RV-SM already added them for the kit's stub check, only confirm the parity test.
- [ ] Smoke row:
  > **IS-76. Source rows from the shared library (LibKa0s#144).** Hover an herb, an ore, a fish, a cloth and a chest item, and open each in the window → the same sources, order, merged chests and gathering skills as before. Chances now read 5% instead of 5.0%, 12.6% instead of 13%, and 0.02% instead of <0.1%. Failure: a missing or doubled source, a node under Drops from, a wrong skill, or a Lua error. Result:
- [ ] SM gate and perf: the item hover's ceilings must hold. Commit `SM-144: read source rows, gathering kinds and chance text from LibKa0s`.

### TC-144: TradeCraft's source rows from LibKa0s

**Files:**
- Modify `modules/Classify.lua:44-54` (`NODE_SUB`, `sourcesReady`), `:178-187` (`nodeSub`), `:315-357` (`add`, `addRows`, `Classify:Sources`).
- Modify `core/WaypointSetup.lua:83-104` (`spotsOf`).
- Modify `modules/RecipeCard.lua:139-165` (`detail`, `kept`).
- Modify `core/Format.lua:50-61` (`Format.Percent`).
- Modify `core/ForeverDBSetup.lua:20-84`, `core/RecipesSetup.lua:24-37` (stubs).
- Modify `docs/data-flow.md:209`, `:258`, `:312`, `docs/known-limitations.md`, `docs/smoke-tests.md`.
- Test `tests/test_classify.lua`, `tests/test_waypoint.lua`, `tests/test_recipe_card.lua`, `tests/test_reagent_badges.lua:427-436`, `tests/test_surface_parity.lua:85-102`.

**Interfaces:**
- Consumes `DescribeSources(src, { mergeObjects = true, dropTest = true })`, `ChanceText(chance)`, `Recipes.GatherKind(name, item) -> prof, skill`.
- Produces `Classify:Sources(itemID)` rows as today plus `ids` (a list) on a merged object. `W:Pick(src)` and the zone cache read `src.ids or { src.id }`.

**Steps:**
- [ ] `tests/test_classify.lua`, `test("classify: same-named nodes are one row that carries every id", ...)`. Give `F.ore` three objects, two named "Invented Vein" and one "Invented Crate":
  ```lua
  assertEqual(#by.object, 2)
  assertEqual(table.concat(by.object[1].ids, ","), "990701,990702")
  assertEqual(by.object[1].chance, 0.8, "the best of its parts"); assertNil(by.object[2].ids)
  ```
- [ ] The order of kinds stays: creatures, objects, containers, vendors, skinning. Within a kind the library's order stands, most likely first. The existing "lists every source" case passes unedited. A creature ForeverDB cannot name keeps `name = nil`, as today.
- [ ] `test("classify: a vein the curated table lacks is a mining node; a fishing pool is not a node", ...)`: an object "Invented Vein" gives `gathered/mining`; "Invented School" gives today's answer for that item; an herb still comes from `GatherNode`. An herb item whose node only shares its name does not become a new herb badge (call: the spec says mining only).
- [ ] `test("classify: a source with a test name is left out", ...)` for a creature named "Invented Test Dummy".
- [ ] `tests/test_waypoint.lua`: a source `{ kind = "object", id = 990701, ids = { 990701, 990702 } }` picks the second id's spot when that is nearer. A source without `ids` behaves as today.
- [ ] `tests/test_recipe_card.lua`: two sources with the same first id but different `ids` do not share a cached zone. One `Pick` per source until the zone changes, as before.
- [ ] `tests/test_reagent_badges.lua:427`: the case becomes "a rare drop reads its small percent, never 0%"; 0.0003 reads `0.03%`.
- [ ] Run `suite test_classify`, `suite test_waypoint`, `suite test_recipe_card`, `suite test_reagent_badges`. Expected: the new cases fail.
- [ ] Implement:
  - `nodeSub`: `GatherNode` first, as today; then `GatherKind(obj.name, item)`, accepting only `"mining"`.
  - `detail`: the skill from `GatherNode`, so a vein outside the table shows no skill.
  - `spotsOf`: collect over every id, maps ascending, ids in list order within a map.
  - `kept`: the key is `kind .. ":" .. table.concat(ids, ",")`.
  - `sourcesReady` becomes `return NS.ForeverDB.Readable()`, read at call time, and still loads nothing. Search Master's `notice()` needs the reason too, so it stays as it is.
  - `Format.Percent(c)`: nil for a value that is no number or is 0 or less, else `NS.ForeverDB.ChanceText(c)`, else the fallback in the Stubs step. `modules/ReagentBadges.lua:95` captures it at load, so keep the function's identity.
  - Keep `W`'s own nearest-spot code (call): it also returns the first far spot and probes a foreign map once, which its tests pin. A shared version would not replace it, so none is built.
- [ ] Stubs. `ChanceText` answers the library's Degradation value. `modules/TrackerToast.lua:75` uses `Format.Percent` for the skill-up chance, which needs no ForeverDB: if that value is nil for a **positive** chance, `Format.Percent` falls back to `("%d%%"):format(floor(c * 100 + 0.5))`, tested with the library absent (0.75 gives `75%`; nil and 0 give nil, never `0%`). Add `Readable`, `DescribeSources`, `MergeNamedObjects`, `IsTestSource`, `UseIndexStore` and `GatherKind` with Search Master's stub values. Bring three old stubs in line: `LoadMoment(full)` answers `full and "never" or "use"`; `LoadStats()` answers `{ requests = {}, fullRequests = {}, loaded = false, fullLoaded = false }`; `IndexStatus()` answers `{}, { pending = false, stepping = false }`. Skip what RV-TC already did.
- [ ] Docs: `data-flow.md` names the library calls and the merged nodes. `known-limitations.md`: a mining vein is recognized by its name (Vein, Deposit, Obsidian Chunk), so another object with such a name would read as one.
- [ ] Smoke rows:
  > **CARD-21. One row per kind of node (LibKa0s#144).** In the Recipe tree select a mat mined from a common vein → Gathering nodes lists each vein name once, not once per spawn type, with a chance such as 80% or 12.6%. The zone beside it is the nearest one with that vein. Failure: the same vein twice, a farther zone, or a Lua error. Result:

  > **BADGES-10. Mining veins (LibKa0s#144).** With ForeverDB installed, open Blacksmithing or Engineering and look at the badges of ores, stones and gems → an ore from any vein reads as mined. Fish keep the badge they had. Failure: an ore badged as a drop, a fish badged as mined, or a Lua error. Result:

  > **WAY-8. The nearest of all its spawns (LibKa0s#144).** Click a merged vein's arrow while standing near one → the waypoint leads to the nearest vein of that name. Failure: a farther one, or none. Result:

  > **TOOLTIP-7. Chances in one wording (LibKa0s#144).** Hold Shift over a mat with a rare drop → a small chance reads as a number such as 0.03%, not <0.1%, and none reads 0%. Failure: 0%, 5.0%, or a Lua error. Result:
- [ ] TC gate. Commit `TC-144: read source rows, mining veins and chance text from LibKa0s`.

## Closing SM#12

Post this at finalize, after the owner's go-ahead for GitHub writes, and close the issue as not planned (`gh issue close 12 -R tusharsaxena/SearchMaster --reason "not planned" --comment-file <file>`). No code or docs change goes with it.

> Closing this without adding QuestieDB.
>
> I compared the two databases as installed on WoW Forever: QuestieDB 1.1.17 against ForeverDB 2026.12.27.348 with ForeverDB (Full). With both loaded, QuestieDB would add:
>
> - **Items:** 0 new.
> - **Drops:** 128 items would gain drop sources. QuestieDB's lists give no drop chances.
> - **Vendors:** 286 items would gain a vendor, mostly old PvP rank gear.
> - **Quests:** 3 more. One is marked not yet implemented, and ForeverDB marks another as gone.
> - **Map spots:** 24 creatures and 8 objects.
>
> ForeverDB already merges QuestieDB when it is built, so a second reader would load, index and label a second database for very little. The other reason was to work without ForeverDB, but CurseForge installs ForeverDB with Search Master as a required dependency.
>
> If a later QuestieDB build moves well ahead of ForeverDB, this can be opened again with new counts.
