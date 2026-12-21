# PL-AUD-TradeCraft: perf audit (read-only)

Repo: `../TradeCraft` at `f9552ac` (master, clean). TOC `## Interface: 16001` (Forever-only), so every run used `KA0S_KIT_CLIENT=forever`. Nothing in the repo was changed. Scratch harness: `/tmp/claude-1000/s/762094523420/scratchpad/audit-TradeCraft/h.lua`. It loads the addon through `tests/loader.lua` and `tests/tree_env.lua`, as `tests/perf.lua` does, on an invented fixture: a 5-deep chain recipe with one reagent used by 150 recipes, 11 tracked recipes and 200 held mats.

## Summary

- **The one serious row is the ForeverDB load moment.** The base ForeverDB loads in the same frame as the **first Professions window open of the session**: Blizzard's auto-selected recipe runs the reagent badges' `ensureSources`. The docked Recipe tree opens with that window (`tree.open` on, `tree.fullDB = "tree"` by default), so `TreeView.loadNow` then loads **ForeverDB_Full in the same call stack**. Two LoadOnDemand addons, 17.5 MB and 34 MB on disk, stack into one frame. The owner measured about 0.5 s and +128 MB for the base alone. The stacked hitch is estimated at **0.5–1.5 s**, against a 50 ms first-open budget. Both loads are combat-safe: they are refused in combat and deferred to `PLAYER_REGEN_ENABLED`. That deferral moves the hitch to the frame the fight ends in.
- **The windows themselves are within budget offline.** Measured:
  - Recipe tree: first open 2.5 ms (frame build plus root, ForeverDB mocked), reopen 1.6 ms; every transition is 0.2–3.5 ms.
  - Shopping list: first open 1.0 ms.
  - Profession chooser: first open 1.4 ms.
  - Mats bar: relayout over 200 items 2.3 ms.

  The tree rows and the card list are hand-pooled and paint visible rows only.
- **Borderline (estimated in client):**
  - the recipe index warm at login: 6.9 ms and 1.1 MB offline, in one frame;
  - the tracker's full relayout on every bag change: 5.9 ms and 720 KB offline with 11 tracked recipes;
  - recipe-list scrolling with the memo missing: about 0.13 ms a row offline.
- **No search box.** No `lib.SearchBox`, no `SearchBoxTemplate` and no hand-rolled search EditBox, so #148 changes nothing here.
- `tests/perf.lua` exists. It covers repaints and hot paths, but no window's first open, no transition and no ForeverDB load.

## Windows and transitions

| Surface / transition | Trigger | What it builds, loads or scans | Pooled / virtualised | Per open? | Offline (measured) |
|---|---|---|---|---|---|
| **Recipe tree, first open** (`modules/RecipeTree.lua:370-405` build, `:454-469` Show) | Professions window show (docked, `tree.open`), side button (`modules/TreeReopen.lua`), `/tc show`, binding, Alt+click on a link, mats-bar slot click | Frame + `NS.TreeChrome.Build` + `NS.TreeView:Create` (`modules/TreeView.lua:616-636`: action bar, panes). Then `View:Refresh` (`:711-718`) → `TV.EnsureSources` (`:95-103`) → **`loadNow` (`:77-93`): `Classify:LoadSources()` (base ForeverDB) then `NS.ForeverDB.LoadFull()` in the same frame**. Then `TreeModel:Build` + `index` + roll-up (`:662-671`) + Paint. | Tree rows are built once by index (`paintRows`, `:139-158`) and only rows that fit are painted | Frame once; the model is rebuilt on every show | 2.50 ms / 964 KB (ForeverDB mocked) |
| Recipe tree reopen / hide | same | `place()`, fade, `RT.Refresh` → model rebuild | as above | yes | 1.61 ms show, 0.59 ms hide |
| Row select (reagent ↔ root) | row click (`View:Select`, `:778-787`) | Drops `srcCache`; `Card.Paint` (`modules/TreeCard.lua:468-475`) rebuilds the card: `ReagentCard.Sources` (`modules/ReagentCard.lua:108-124`, ForeverDB reads) + `UsedInCount` (a `ByReagent` walk, `:130-139`) or `RecipeCard.Recipe` | Card list pooled, visible rows only (`modules/TreeCardList.lua:635-660`) | per select | 1.07 ms avg, 1.35 ms first |
| Card tab Sources → Used in | tab click (`Card.SetTab`, `TreeCard.lua:488-496`) | First time per card build: `ReagentCard.UsedIn` (`:145-160`), a used-in `TreeModel:Build` over every recipe using the reagent, plus `Craft:Possible` each (`TreeCard.lua:444`) | rows pooled | cached in `cardModel` until the next select or rebuild | 2.37 ms / 742 KB at 150 recipes; 0.37 ms again |
| Node fold / unfold | chevron (`View:Toggle`, `:769-773`) | Paint only (flatten + visible rows + cached card) | yes | n/a | 0.51 ms |
| Quantity change | qty box (`View:SetQty`, `:789-792`) | Full model rebuild + roll-up + card | yes | n/a | 2.7–3.5 ms / 106–326 KB |
| Details fold (narrow window) | fold mark (`RT.Fold` / `ApplyFold`, `RecipeTree.lua:594-613`) | Re-place + `SetDetailShown` → Layout + Paint | yes | n/a | 0.68 / 0.73 ms |
| Float / dock | marks (`RT.Float` `:584`, `RT.Dock` `:639`) | Re-place + refresh (model rebuild) | yes | n/a | 1.47 / 1.44 ms, ~340 KB |
| Mat view (Used in, pinned) | mats-bar slot click, recipe Ctrl-click, menu (`RT.ShowUsedIn` `:523`) | New root: `{ itemID, usedIn }` tree over every user recipe | yes | per call | 1.5–1.8 ms at 150 users |
| Minimize (floating) | mark (`RT.Minimize` `:625`) | Re-place only | n/a | n/a | not timed (trivial) |
| Live rebuilds while open | `BAGS_CHANGED`, `KNOWN_CHANGED`, `HOLDINGS_CHANGED`, `FDB_LOADED` (`TreeView.lua:893-898`); one per `ITEM_DATA_LOAD_RESULT` next frame (`:827-835`) | Model rebuild + paint | yes | per event | 1.18 ms per bag change |
| History back / forward | n/a | The tree has no history (`modules/TreeNav.lua:10`) | n/a | n/a | n/a |
| **Shopping list window** (`modules/ShoppingWindow.lua:480` build, `:567-574` Show) | `MERCHANT_SHOW` auto-open, `/tc shop` | Chrome + rows from `Shopping:OnMerchantShow()` (a merchant slot match); `lay` builds rows | Rows are reused, released on Hide (`:587-591`); not virtualised, but the list is small | rows relaid per open | 1.04 ms first, 0.25 ms reopen |
| Shopping: add a recipe | card button / `SHOP_ADD` (`modules/Shopping.lua:151-170`) | **`Classify:LoadSources()` (`:153`)**, the base ForeverDB on first use; then a full-depth `TreeModel:Build` | n/a | per click | 0.29 ms (mocked) |
| **Tracker HUD** (`modules/Tracker.lua:317` build, `lay` `:291`) | track button, login with tracked recipes, `BAGS_CHANGED` / `KNOWN_CHANGED` recheck (`:480-489`) | Each recheck: `TR.Check` + `TR.Refresh`. That is a `TreeModel:Build` + `Leaves` per tracked recipe (`:137`), `Craft:Possible` each, then `lay` **releases both pools and relays every band and row** | Pools (`Pool.Acquire`, `:260-269`) but a full relayout each time | every bag change | 5.89 ms / 720 KB at 11 tracked; 2–3 ms per Add |
| Tracker band fold | band click | `lay` (full relayout) | pools | n/a | not timed (cheaper than a recheck) |
| Ready-to-craft toast (`modules/TrackerToast.lua`) | a tracked recipe turns craftable | LibKa0s Toast card | library | n/a | not timed (one card) |
| **Profession chooser** (`modules/ProfessionChooser.lua:205` build, `:249` Show) | once, on the first Professions open with EllesmereUI (`ProfessionChoice`) | Two cards, 8 sample rows painted through `RecipeList.PaintSample`, test strip | built once | once | 1.36 ms / 463 KB |
| **Mats bar HUD + flyout** (`modules/MatsBar.lua:445`, `MB.Refresh` `:576`; flyout `MatsBarBar.lua:218` `BL.Open`) | login, bag change, setting change; flyout on hover or click | Bag scan + group/sort (`MatsBar.lua:139-183`); relayout is skipped when the shape is unchanged (PF-TC-01) | 3 LibKa0s pools; flyout pool | per change | perf.lua `barRefresh200` 1.25 ms, `barRelayout200` 2.33 ms |
| Professions recipe list decoration (`modules/RecipeList.lua`) | the ScrollBox initializer per visible row; Have mats chip | Pips, profit, the owned hint per row; Have mats full pass **time-sliced at `SLICE_MS = 2`** (`RecipeList.lua:1041-1053`, `core/Constants.lua:241`) | Blizzard ScrollBox (visible rows only) | per scroll | perf.lua `rows*`: 200 rows in 8–25 ms, so 0.04–0.13 ms a row |
| Reagent badges + buttons on the schematic form (`modules/ReagentBadges.lua:347-362`) | `SchematicForm.Init` post-hook (`:440`), on every recipe shown | Badges per Basic slot; **first paint calls `ensureSources` (`:333-344`) → base ForeverDB load** | n/a | first paint of the session | not isolated |
| Recipe tree side button (`modules/TreeReopen.lua`) | Professions show | Edge-column scan (`Compat.EdgeColumn`) + one recheck timer | n/a | per show | not timed (small) |
| Library windows: sim panel, debug console, skin picker, settings pages | slash / launcher | Library-owned; settings pages are schema pages plus the Mats bar Items tab (AceGUI, `settings/PageMatsBarItems.lua`) | library | n/a | out of scope |

## Large loads

| Load | Size | When / trigger | In combat? | Cost |
|---|---|---|---|---|
| **ForeverDB (base), LoadOnDemand** (`LibKa0s ForeverDB.lua` `Available()`, through `Classify:LoadSources`, `modules/Classify.lua:52-55`) | 17.5 MB on disk | The **first** of these, once a session: (1) the first recipe shown on the Professions schematic (`ReagentBadges.lua:333-344`, so in practice **the first Professions window open**); (2) the Recipe tree's first open with a root (`TreeView.lua:77-82`); (3) Shopping "add" (`Shopping.lua:153`). The `PLAYER_REGEN_ENABLED` deferral re-runs it (`TreeView.lua:844-852`, `ReagentBadges` `loadPending`) | **Refused in combat**, deferred to `PLAYER_REGEN_ENABLED` | Owner: about 0.5 s, +128 MB, in the open's frame (estimated, not measured offline) |
| **ForeverDB_Full, LoadOnDemand** (`NS.ForeverDB.LoadFull`, `TreeView.lua:84-90`) | 34 MB on disk | The Recipe tree's first open with a root, **in the same `loadNow` call right after the base**, while `tree.fullDB = "tree"` (the default, `defaults/Profile.lua:46`; the choice "tree" or "never" is at `settings/Pages.lua:90-93`) | Refused in combat (TreeView guard, and the library's `LoadFull` returns `"combat"`) | Estimated ≥ the base; the library measures `kb` and `ms` (`FullCost`) |
| ForeverDB_Locales | 50 MB on disk | Never loaded by TradeCraft | n/a | n/a |
| LibKa0s `RecipesForever.lua` (embedded recipe table) | 257 KB source | File load; the **index is built lazily, warmed by `Tooltip.warm()` on `ScheduleTimer(0)` after each stand-up** (`modules/Tooltip.lua:511-532`), so it lands the frame after login, out of combat | Skipped in combat (a combat hover then builds it) | Measured `recipeIndexBuild` **6.94 ms, 1.1 MB** offline in one frame |
| `defaults/MatCategories_Forever.lua` | 18 KB | File load | n/a | negligible |
| `locales/enUS.lua` | 35 KB | File load | n/a | negligible |
| `TradeCraftDB` | small: known recipes per skill line, tracked recipes, shopping list | Login (AceDB) and the Known / Counts scans on trade-skill events | n/a | small (not measured) |
| `TradeCraftPerfDB` | capture store | Only while `/tc perf` runs | n/a | n/a |

## Search boxes

- No `lib.SearchBox`, no `SearchBoxTemplate` and no hand-rolled search EditBox anywhere in `core`, `modules` or `settings`.
- The text inputs that exist are not search boxes:
  - the Mats bar Items page's "New category name" AceGUI EditBox with an Add button (`settings/PageMatsBarItems.lua:248-266`, a settings page);
  - the three library `H.IdList` add boxes on that page (`:134`, `:148`, `:207`, settings).
- `Compat.AuctionSearch` (`core/Compat.lua:818-833`) writes into Blizzard's AH search box. It is not ours.
- **#148: nothing to change in TradeCraft.**

## Perf coverage

`tests/perf.lua` (469 lines) exists, and a 1-iteration smoke runs in the gate (`tests/test_perf.lua`). Results from this run (ms/iter, bytes/iter, capture off):

```
treeRefreshOff     0.527   10096   (test-mode sample tree repaint)
barRefreshOff      0.224   15874
bagStormOff        1.470   38777   (20 BAG_UPDATE_DELAYED + every subscriber)
treeBuild4Off      0.569    2235   (4-deep tree rebuild)
barRefresh200Off   1.250  108739
barRelayout200Off  2.329   11872
tooltipRefillOff   0.080    1040
haveMatsPassOff    0.463   33037   (whole sliced pass, 200 recipes)
rowsOff           10.412  434959   (200 rows; the client paints only the visible ~15-20)
rowsHoldingsMissOff 25.178 440068
rowsFdbMissOff    19.565  482350
recipeIndexBuild   6.938 1137797
```

It covers repaints, the bag storm, the tooltip, the Have mats pass, the list rows and the index build. **Not covered:**

- the Recipe tree's first open (frame build plus model);
- every tree transition (select, card tab / Used in, qty, fold, float/dock, mat view);
- the tracker recheck with N tracked;
- the shopping window open;
- the chooser;
- the flyout open;
- the ForeverDB load moment (no scenario asserts that a load never runs in an open's frame);
- any largest-frame or ceiling assertion.

## Over budget (ranked)

| # | Row | Budget | Cost | M/E | Fix |
|---|---|---|---|---|---|
| 1 | First Professions open of the session: base ForeverDB in the schematic `Init` frame **plus** ForeverDB_Full in the docked tree's first `Refresh`, stacked | open ≤ 50 ms | about 0.5 s base (owner) plus Full; est. 0.5–1.5 s, +128 MB or more | E | Move both loads to the LibKa0s #150 scheduler. `moment = "idle"` loads the base a few seconds after login, out of combat, once a session across addons. Remove every direct `LoadSources()` call from `ensureSources`, `loadNow` and `Shopping:Add`: they read `IsLoaded()` and show a loading or partial state ("~" rates, a "Loading sources…" card line) until `FDB_LOADED`. ForeverDB_Full goes through the same gate on its own policy: never stacked in the base's frame, and at least one frame after it, out of combat. |
| 2 | Deferred load at `PLAYER_REGEN_ENABLED` (`TreeView.lua:844-852`, badges `loadPending`) | any frame ≤ 16 ms | same as row 1, in the frame combat ends | E | Same scheduler: on regen, queue the load (idle gate) instead of loading in the event handler. |
| 3 | Shopping "add" on first use (`Shopping.lua:153`) | any frame ≤ 16 ms | base load in the click's frame | E | Use the scheduler. The add waits for `FDB_LOADED` (a queued add, with a chat line saying it is pending) or reads the idle-loaded base. |
| 4 | Recipe index warm at login (`Tooltip.lua:511-532`) | any frame ≤ 16 ms | 6.9 ms / 1.1 MB offline; est. 10–20 ms in client | M (offline) / E (client) | Build it as stepped work (`lib.Stepper`, ≤ 5 ms a step) in LibKa0s Recipes (#147's `PrepareIndexes`), idle after login. Keep the combat-hover fallback. |
| 5 | Tracker recheck on every `BAGS_CHANGED` (`Tracker.lua:480-483`, `lay` `:291`) | any frame ≤ 16 ms | 5.9 ms / 720 KB at 11 tracked; grows linearly | M (offline) | Skip `lay` when no leaf's have/need changed (rewrite the bars in place, as the mats bar's PF-TC-01 does). Memo `TreeModel:Build` per (recipe, qty, bag generation), shared by `Check` and `Refresh`. |
| 6 | Used in tab / mat view on a very common reagent (`ReagentCard.UsedIn`, `RT.ShowUsedIn`) | transition ≤ 16 ms | 2.4 ms / 742 KB at 150 users offline; scales with users | M | Within budget today. If a 300+ user reagent shows it: build only the visible rows' `Craft:Possible` first and fill the rest lazily; cache per (itemID, known version, bag generation). |
| 7 | Recipe list scroll with a missed memo (`rowsHoldingsMiss`, `rowsFdbMiss`) | any frame ≤ 16 ms | 0.10–0.13 ms a row; about 2–3 ms for about 20 visible rows offline | M | Within budget. Keep the memos, and add a perf ceiling on bytes per row. |

Nothing else is over budget. Every window first open measured 1–2.5 ms offline, and every transition 0.2–3.5 ms.

## Fix list

1. **Adopt the LibKa0s #150 ForeverDB scheduler (idle default).** Remove the three direct load sites:
   - `ReagentBadges.lua:333-344`;
   - `TreeView.lua:77-103` (with its regen path at `:844-852`);
   - `Shopping.lua:153`.

   Consumers read `IsLoaded()`, paint a partial or loading state, and repaint on `FDB_LOADED` (already wired: `TreeView.lua:897`, the ReagentBadges repaint, `RecipeCard` and `Tooltip` forget).
2. **ForeverDB_Full under the same gate.** Keep `tree.fullDB` ("tree" or "never"), but the "tree" moment only *requests* Full. The scheduler loads it out of combat, never in the base's frame or an open's frame. The Full `kb`/`ms` (`FullCost`) goes in diagnostics beside the base's.
3. **Recipe index warm as stepped idle work** (with LibKa0s #147). Replace `Tooltip.warm()`'s one-frame `NS.Recipes.Count()` with the library's stepped `PrepareIndexes`.
4. **Tracker: no relayout when nothing moved, and one model build per recipe per bag generation** (`Tracker.lua:291-310`, `:476-483`).
5. **perf.lua additions with budget ceilings** (PL-LK-KIT helpers), with ForeverDB as the kit's mock and invented fixtures only:
   - `treeFirstOpen` (≤ 50 ms);
   - `treeSelect`, `treeUsedInTab`, `treeQty`, `treeFloatDock`, `treeMatView` (≤ 16 ms each);
   - `trackerRecheck11`;
   - `shopWindowOpen`;
   - `chooserOpen`;
   - `flyoutOpen`;
   - a static assertion that no open path calls `Classify:LoadSources` or `LoadFull` directly.
6. In-game, add an `OpenTimer` (PL-LK-149) on the Recipe tree, Shopping and Tracker shows, so `/tc debug` [TIMING] gives real first-open ms.
