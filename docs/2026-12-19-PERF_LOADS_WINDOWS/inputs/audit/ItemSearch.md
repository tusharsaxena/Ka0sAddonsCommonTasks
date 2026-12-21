# PL-AUD-ItemSearch: perf audit of Ka0s Item Search

Read-only audit of `../ItemSearch` at `master` 4129cdb (2026-12-19). The addon is Forever-only (`ItemSearch.toc:1`, `## Interface: 16001`), so every offline run used `KA0S_KIT_CLIENT=forever` under `ka0s-bounded`. Nothing in the repo was changed.

Sources of the figures:
- **M-perf:** `tests/perf.lua`, run on 2026-12-19, exit 0. All ceilings held.
- **M-harn:** a scratch harness at `/tmp/claude-1000/s/762094523420/scratchpad/audit-ItemSearch/harness.lua`. It uses `tests/loader.lua` over the kit's ForeverDB fake, plus perf.lua's invented 620-drop creature. Timing is `os.clock`, bytes are gross with the collector stopped, and "later" is the best of 5 to 20 runs.
- **M-doc:** real-data or in-game figures recorded in `ItemSearch/docs/performance.md` and ItemSearch#14.
- **E:** an estimate. Offline numbers are Item Search's own share on tiny fake tables; in game, expect 2 to 3 times more.

## Summary

The window is one standalone browser, `ItemSearchWindow`. It has:
- a left pane of search groups (Items, Creatures, Quests);
- a right pane showing an item (6 tabs), a creature (7 tabs) or a quest (3 tabs);
- back/forward history, fold, a verdict panel and a Wowhead copy window.

Rows are pooled and the tables are virtualised: perf.lua checks that 28 of 620 rows are painted. Tab rows are built lazily (IS13-8), and view-only repaints reuse the last build.

What goes over budget:
- **Large loads stacked in an input's frame.** The base ForeverDB load runs synchronously in the window's first-open or show frame. ForeverDB_Full loads the frame after and repaints the window inside that same frame. The first item or creature hover loads the base the next frame.
- **Cold creature transitions** (a creature show, Related, the World drops flip). Real-data offline figures are 10 to 29 ms, above the 16 ms transition budget.
- **Whole-frame index and name-search work** that is not stepped.
- **Badge-stepper budgets set above the 5 ms step rule.**

Everything else measured offline is 0.1 to 2 ms a transition, well inside budget. The one cost there is GC churn: about 200 KB per view change on a creature, because every view change repaints the whole window.

## Windows and transitions

| # | Window / transition | Code | What it builds, loads or scans | Pooled / virtualised; repeated per open? | Cost |
|---|---|---|---|---|---|
| W1 | **Window first open** (`/is`, key, launcher, `/is search`) | `modules/ItemSearchWindow.lua:1394-1413` (`ISW.Open`), `build()` `:822-849` | Builds the frame once: title, nav, search box, Clear button, left pane, right pane, footer, resize, skin, fader, fold. Then `IS.WantFull()`, then `IS.Ask()`, which loads ForeverDB **in this frame** (`modules/ItemSearch.lua:355-358` → `:204-238`). Then `NPC.PrepareSoon` and `ISW.Refresh` | Frame built once (`ensureFrame` `:851`). The load happens once a session | M-doc: build "frame 12.0 ms" in game (`docs/performance.md:222`), **plus the base load, 500-530 ms and +110-130 MB** (`:141`). M-harn: 6.6 ms and 3.5 MB (fake load included) |
| W2 | Close + reopen | `:1416-1424`, `:1394` | `UnwantFull`, fade; the reopen repaints | Nothing rebuilt | M-harn: 0.08 ms. M-perf `windowRenderOff`: 0.035 ms, 3 KB |
| W3 | Show item / creature / quest (row click, link, Ctrl-Alt-S key, `/is npc`) | `show()` `:1273-1297` | Same ask path as W1 (base load if first). `IS.Get` → `ISC.Build` (`:1057-1061`); creature: `NP.CreatureFacts` → `NPC.Get` with ≤20 badges / 8 ms (`modules/NPCSearchPane.lua:449-455`), `buildFor` reads `NPC.RelatedOf` (`:401-419`) | History pushed. Facts cached per item/creature. Shown tab's rows only | M-harn: item cold 9.1 ms / 4.0 MB, later 0.65. Creature (620 drops) cold 43.6 ms / 11.5 MB, later 14.7; reopen 6.1-8.9. M-perf `npcWindowShowMany` 17.8 ms / 1.1 MB. M-doc real data: first show paint 17.8-29.4 ms, RelatedOf 11.5-18.0 ms cold (`performance.md:508-523`) |
| W4 | Search (typing; Enter runs it now) | `ISW.SetQuery` `:1149-1153` (0.25 s debounce, `Constants.lua:139`), `runSearch` `:1130-1145` | Three scans over the library's name indexes, each a linear `find` over every name plus a full `table.sort` of the hits: items (`libs/LibKa0s/ForeverDB.lua:926-958`), creatures and quests (`ForeverDBCreatures.lua:921-939`). Then a whole-window `Refresh` | 50 rows a group max; match rows pooled (`ItemSearchGroups.lua:222-262`) | M-harn on the fake: 0.9 ms (first 9.2 / 3.8 MB). **E real data:** a synthetic 30,000-name scan at q=`ar` (10,000 hits) takes **14.1 ms for one list**. Three lists for a 2-letter query: about 20-40 ms in one frame |
| W5 | Matches sort / group sort / group fold | `ISW.SortMatches` `:1239-1251`, `GR.SetFolded` `ItemSearchGroups.lua:58` | Whole-window `Refresh`. `ISW.Groups` copies and re-sorts every group on **every** paint (`:1227-1233`) | Pooled | M-harn: 0.48-0.69 ms, 58 KB |
| W6 | Clear button | `ISW.Clear` `:1211-1217` | Empties the matches; Refresh | — | M-harn: 0.06 ms |
| W7 | Item tabs (Drops, Gathered, Sold by, Quests, Crafting, Skinned) | `ISW.SelectTab` `:284-287` → `repaintView` `:227-230` | View-only repaint: `TABS.View` filter/sort of the kept rows, `ISG.PaintTable`. **But it also repaints** the verdict panel, the left groups (with re-sorts) and the footer (`paint` `:1086-1098`) | Virtualised table; rows reused | M-harn: 0.37-0.71 ms, 53-70 KB each |
| W8 | Item sort / filter / reset | `:240-262` | Same as W7 | Same | M-harn: 0.37-0.73 ms |
| W9 | Creature tabs (Drops, Quests, Where, Related, Sells, Trains, Skins) | `NP.SelectTab` `NPCSearchPane.lua:173-179`, `rowsOf` `:422-433` | The tab's rows built on first selection, then kept. Plus the whole-window repaint | Virtualised | M-harn: 1.5-3.1 ms, about 203 KB each. **Related, M-doc real data: 10.4-17.6 ms first, 2.6-4.2 kept** (`performance.md:527-533`). M-perf: Related 1500 select 10.9 ms, **7.1 MB** |
| W10 | Creature sort / filter (Quest only, Hide gray) | `NP.SortBy` / `NP.SetFilter` `:125-149` | View-only repaint | Virtualised | M-harn: 1.8-2.4 ms, 207-214 KB |
| W11 | **World drops filter flip** | `NP.SetFilter(...,"world")` → `NP.Kept` answers nil (`:672-680`) | Rebuilds the creature facts (`NPC.Get` with the other `worldDrops`) and every drop's static facts | Re-read | M-harn: 9.5 ms first, 6.4 later, 2.5 MB. M-perf: a fresh show 1.8 MB hidden against 4.3 MB shown. **E real data: about a creature first show, 18-29 ms** |
| W12 | Quest show + tabs | `ItemSearchSubject.lua:181-188`, `NT.ORDER.quest` | `NPC.Quest`, tab rows lazily | Virtualised | M-harn: 1.7 ms show, 0.5-0.8 ms per tab |
| W13 | Back / forward | `ISW.Back` / `Forward` `:1328-1340` → `show(...,false)` | A full `show` of the history subject. Its facts come from the cache, but the tab build is new if the subject changed | — | M-harn: forward to the 620-drop creature 16.3 ms, 2.5 MB (`buildFor` + `RelatedOf` again); back 0.76 ms |
| W14 | Fold / unfold | `onFold` `:755-780`, `ISW.ToggleFold` `:1475` | Unfold runs a **pending search** (`SearchNow`, a W4 scan) plus Refresh in the unfold frame (`:764-774`) | — | M-harn: 1.0 ms for both (no pending query) |
| W15 | Setting moved / skin switch | `ISW.ApplySettings` `:1462-1471`, `OnLooksChanged` `:1495` | Size, point, look, fold; whole repaint | — | M-harn: 0.6-0.8 ms |
| W16 | Badge passes after a creature show (rows in view; Badge-sort fill) | `modules/NPCSearchBadges.lua` (combat gate `:335`); budgets `core/Constants.lua:259-261` | Verdict per drop (`IVD.For`, LibKa0s Verdict `JudgeFacts`) | Stepped | M-perf: in view 4 badges, largest frame 0.8 ms; fill 596 badges in 311 frames, largest 2.7 ms. **M-doc in game: 4-19 ms a badge (Pawn, LibKa0s#152); slice 8, rate 6, show budget 8 are all above the 5 ms step rule** |
| W17 | Wowhead copy window | `modules/Wowhead.lua:97-160` (LibKa0s CopyWindow) | Made once; sets the text | Built once | Trivial (E) |
| W18 | Icon browser (Section icons rows, settings page) | `settings/ItemSearchPage.lua` via `O.IconChooser`; `core/IconBrowserSetup.lua:5-9` | The library's window over the whole catalog (`LibKa0s icons: all`, 28 MB of icons on disk), built on the first click | Library-owned | Not measured here: belongs to the LibKa0s audit |
| T1 | Tooltip: item hover (not a window, but the #14 frame) | `modules/ItemSearchTip.lua:1239-1242` | First hover: `IS.Ask(true)` loads ForeverDB **the next frame** | Lines cache (`ItemSearchTipCache.lua`) | M-perf: cold 0.38 ms / 26 KB, warm 0.22 ms. Ask 0.02 ms |
| T2 | Tooltip: creature hover | `modules/NPCSearchTip.lua:370-384` | `IS.Ask(true)` plus `NPC.PrepareSoon`; facts, then lines, then badge, then collect(Judge) | Lines cache per creature | M-perf: cold 0.42 / warm 0.21 ms. **M-doc in game (#14): cold 12.8-29.4 ms, +1.5-3.5 MB; an unattributed long frame of 179-251 ms once a session; warm lines rebuild 5.7-12.2 ms; `collect(Judge)` 7x 4.1 ms and up to 59x 65.3 ms** |

## Large loads

| Load | Size / cost | Trigger | In combat? | Code |
|---|---|---|---|---|
| **ForeverDB** (LoD, OptionalDeps `ItemSearch.toc:10`) | 12 MB on disk. **500-530 ms, +110-130 MB** in one frame (M-doc `performance.md:141`) | The first of: a window open or show (synchronous, **in the input's frame**: `ItemSearchWindow.lua:1288`, `:1403`), or an item/creature hover (deferred one frame: `ItemSearchTip.lua:1242`, `NPCSearchTip.lua:370`) | No. It waits for `PLAYER_REGEN_ENABLED` (`ItemSearch.lua:206-208`, `:568-569`) and then loads in that regen frame | `IS.TryLoad` `modules/ItemSearch.lua:204-238` |
| **ForeverDB_Full** (LoD) | 80 MB on disk. **780-840 ms, +210 MB** (`performance.md:142`). `onFull` then empties the caches and **repaints the window in the same frame** (`ItemSearch.lua:246-262`) | The window's first open of the session (`fullDB = "window"`): the frame after the base load (`:233`, `nextFrame("full")`). Never from a tooltip | No (`:284-287`) | `IS.TryFull` `:277-307` |
| Warm indexes | **E: 20-60 ms each**, in one frame each. Builds the item → quests index over `qx`, then the item-name index: a `pairs` over every item, plus a `sort`, plus `lower()` (`libs/LibKa0s/ForeverDB.lua:893-909`). Not stepped | The two frames after the base load | Not gated by combat itself (the load that triggers it is) | `warmIndexes` `ItemSearch.lua:193-200` |
| Creature indexes (drops, skins, vendors, quests, npcNames, questTitles) | Base: 27-28 steps × 5 ms. After Full: 159-166 steps, +85 MB transient, about 38 MB kept (packed) (`performance.md:143-144`). One step was measured at **10.1 ms** (#14). The debug warning fires only above **8** ms (`NPCSearch.lua:139`) | `NPC.PrepareSoon` from an open, show or creature hover; never in a load's frame (`:105-107`) | Paused in combat (`:126`) | `modules/NPCSearch.lua:120-160` |
| `NPC.RelatedOf` (per creature, kept for the session) | M-doc: 11.5-18.0 ms cold, real data | A creature's first show (`NPCSearchPane.lua:409`) | Yes (window use) | `modules/NPCSearch.lua:400` |
| LibKa0s-Recipes shipped table | `RecipesForever.lua` is 251 KB, parsed at login with the library. Its indexes are built on the first lookup (`core/RecipesSetup.lua`) | Login (parse). First hover or show (index) | Yes | Not measured; **E: under 16 ms** |
| SavedVariables | `db.global.learnedRecipes`: a pruning walk once a session on first `IS.Learned` (`ItemSearch.lua:391-416`). `db.global.prices`: at most 5,000 entries, a count walk per record and a sort only past the cap (`ItemSearchPrices.lua:65-100`, `Constants.lua:225`) | First use; MERCHANT_UPDATE (0.5 s debounce) | Yes | **E: under 2 ms**; not over budget |

## Search boxes

| Box | Code | Where | Own clear control |
|---|---|---|---|
| The window's search box: `lib.SearchBox` through `NS.MakeSearchBox` (`core/WidgetsSetup.lua:78-84`) | `modules/ItemSearchWindow.lua:453-468` | **Window** (no `opts.panel`) | **Yes: the "Clear" button** `f.clearButton` (`:460-467`). Its label is `L["Clear"]` (`locales/enUS.lua:141`), with tooltip strings "Empties" / "the search box and the matches". It is in `FOLD_BODY` (`:727`) and calls `ISW.Clear` (`:1211`). Per ruling 3, remove the button and its locale and tooltip strings and the `FOLD_BODY` entry. Keep `ISW.Clear`, because `ClearForTest` calls it at `:1207` |
| Fallback hand-rolled `EditBox` (`InputBoxTemplate`), used when LibKa0s Widgets is absent | `:444-451` | Window (degraded install) | None. The "x" icon would not exist here; leave it as is (degraded path) |
| Wowhead copy box (CopyWindow) | `modules/Wowhead.lua:97-110` | Copy window | Not a search box, so out of scope |

No settings page carries a search box (searched `settings/`). The icon browser's window has no SearchBox (`libs/LibKa0s/IconBrowserWindow.lua`).

## Perf coverage

`tests/perf.lua` exists (644 lines). Byte ceilings are at `:612-614`, and the run fails on a breach. It covers:
- `windowRenderOff` and `windowRenderOn`: a repaint of the open, empty window;
- the item tooltip: cold, warm, fill-only, and the first hover's ask;
- the creature tooltip: cold, warm, fill-only;
- `npcIndexBuild` and `npcIndexStep` (largest step 0.351 ms; the 5 ms budget is checked);
- `npcWindowShowMany`: a creature show with 620 drops; it checks virtualisation (28 of 620 painted) and ≤20 badges in the frame;
- badge passes in view and the Badge-sort fill (largest frame 2.66 ms, slice 8 ms);
- `npcWindowShowWorld` and `npcWindowShowWorldAll`;
- `npcWindowShowRelated`, plus a printed "selecting Related 10.9 ms, 7,138,057 bytes".

**Not covered:**
- the window's first open (frame build);
- item show, cold and warm;
- each item tab switch, sort, filter and reset;
- the search repaint (W4) and its scan over a realistic name count;
- the match and group sorts and fold;
- creature tab switches other than Related (printed only, with no ceiling);
- the World filter flip as a transition;
- back and forward;
- fold and unfold with a pending search;
- `warmIndexes`.

Load costs are documented in `docs/performance.md`, not measured offline. That is acceptable for the LoD addons, but the warm indexes could be timed against an invented large fixture.

## Over budget (ranked)

| Rank | Row | Budget broken | Figure | Measured? |
|---|---|---|---|---|
| 1 | Full load and repaint in one frame (frame after the base) | any frame ≤16 ms | 780-840 ms +210 MB, plus the repaint | M-doc |
| 2 | Base ForeverDB load in the window's first-open or show frame (W1, W3) | first open ≤50 ms | 12 ms build + 500-530 ms | M-doc |
| 3 | Base load the frame after the first item/creature hover (T1, T2) | any frame ≤16 ms | 500-530 ms | M-doc |
| 4 | Creature hover long frame after a `/reload` (#14) | any frame ≤16 ms | 179-251 ms (not attributed); cold hover 12.8-29.4 ms | M-doc (in game) |
| 5 | Badge or hover Judge collect with Pawn (LibKa0s#152), and badge budgets 8 / 6 / 8 ms | step ≤5 ms, frame ≤16 | 4-19 ms a badge; collect up to 65 ms | M-doc |
| 6 | Warm indexes (item→quests, item names), one frame each | any frame ≤16 ms | 20-60 ms each | E |
| 7 | Cold creature show from an open window (W3); forward or back to an unbuilt creature (W13) | transition ≤16 ms | 17.8-29.4 ms paint, real data offline (×2-3 in game); harness 43.6 ms / 11.5 MB | M-doc + M-harn |
| 8 | Name search, 2-letter query (W4), and the unfold that runs it (W14) | any frame ≤16 ms | 14 ms per 30k-name list, three lists | E (synthetic M) |
| 9 | Related tab, first selection (W9) | transition ≤16 ms | 10.4-17.6 ms real data offline, 7.1 MB | M-doc + M-perf |
| 10 | World drops filter flip (W11) | transition ≤16 ms | about a first show (18-29 ms real data) | E (M-harn shape: 9.5 ms / 2.5 MB) |
| 11 | Creature index step overrun | step ≤5 ms | a single step of 10.1 ms; the warning only fires above 8 ms | M-doc |
| 12 | Cold item show for an item with many sources (W3) | transition ≤16 ms | harness 9.1 ms / 4 MB on the fake; `ItemSources` builds and sorts every source | E |

Under budget (measured): close and reopen, item tabs, sort, filter and reset, the quest view, matches and group sort and fold, Clear, settings repaint, and the offline tooltip shares. Every view change still allocates 50-210 KB, which is GC pressure (see F8).

## Fix list

- **F1 (rows 1-3, LibKa0s#150).** Adopt the shared load scheduler:
  - ForeverDB loads at idle a few seconds after login, out of combat, once a session.
  - Remove the synchronous `IS.Ask()` from `ISW.Open` and `show()`. Never load in an input's frame. While the scheduler has not finished, the window shows its partial state and a "Reading ForeverDB..." loading state.
  - Hovers never trigger a load: `IS.Ask(true)` becomes a request to the scheduler.
  - Full keeps the window trigger, unless the owner rules that Full pre-warms too. Either way it goes through the scheduler, its own frame, out of combat.
  - Move `onFull`'s `W.Refresh()` to the next frame (`ItemSearch.lua:261`).
  - Never step or warm in the regen frame that a combat-deferred load lands in.
- **F2 (row 6).** Step `warmIndexes`: either through the LibKa0s frame stepper, or fold the item-name and quest indexes into the library's `PrepareIndexesStep` order, so they are built ≤5 ms a step. Add a perf scenario over an invented 30,000-item fixture.
- **F3 (rows 7, 9, 10).**
  - Defer `NPC.RelatedOf` out of the show's frame: paint the Related label as "Related ..." and fill the count when a stepped read lands.
  - Build the Related rows stepped, with a loading state on first selection.
  - Cache both World-hidden and World-shown facts per creature, so the flip is a view change; failing that, rebuild stepped with partial-first.
  - Add perf ceilings for the item and creature tab switches, the World flip and back/forward.
- **F4 (row 8).** Make the name search a bounded top-K:
  - Keep only `limit` best hits with a small heap or insertion, instead of sorting every hit.
  - Reuse the previous query's hit set when the new query extends it.
  - Run the three groups in successive frames, items first.
  - Never run a pending search inside the unfold frame; defer it one frame.
  - This is library code (`ForeverDB.lua:926`, `ForeverDBCreatures.lua:921`), so it is a LibKa0s item.
- **F5 (rows 4, 5; #14, #152).**
  - Pre-warm the creature tooltip block at idle after the indexes are built: fonts, textures, the glyph atlas, the first `GetItemInfo` burst.
  - Cache the lines per creature and verdict generation.
  - Lower `BADGE_STEP.SHOW_BUDGET`, `VIEW.RATE` and `FILL.SLICE` to 5 (`Constants.lua:259-260`).
  - Fix `JudgeFacts` upstream (#152).
- **F6 (row 11).** Tighten the library's step granularity (LibKa0s#147). Warn at more than 5 ms rather than 8 (`NPCSearch.lua:139`).
- **F7 (row 12).** Item show: on a cold `IS.Get`, paint the header and the shown tab first, and read the other tabs' sources lazily. Add an `itemShowCold` perf scenario with many invented sources.
- **F8 (GC).** A view-only change should repaint the right pane only. Skip the verdict panel, the left groups and the footer (`paint` `ItemSearchWindow.lua:1086-1098`). Memoise `ISW.Groups`' sorted copies until the matches or the sort change.
- **F9 (#148, ruling 3).** Remove the Clear button (`ItemSearchWindow.lua:460-467`, `:727`, its locale and tooltip strings). The re-vendored `lib.SearchBox` "x" replaces it.
- **F10 (perf coverage).** Add scenarios for:
  - the first open (the frame build);
  - item show, cold and warm;
  - each tab switch;
  - the search repaint at a realistic name count;
  - fold/unfold with a pending query;
  - back/forward;
  - the warm indexes on an invented large fixture.

  Each gets a largest-single-frame check against the 16, 50 and 5 ms budgets.
