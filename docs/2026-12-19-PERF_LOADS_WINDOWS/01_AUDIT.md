# 01 — Consolidated audit (PL-AUD-SUM)

This file consolidates the 21 per-addon audits in `inputs/audit/<Addon>.md` (PL-AUD-*, 2026-12-19). It feeds
M4: each PL-R-<Addon> agent executes its addon's fix list below, in order, after the baseline steps every
addon shares. The per-addon audit stays the evidence. This file gives the ranking, the decisions and the
work order.

Budgets (owner, 2026-12-19): any frame after the first open is ≤ 16 ms; a window's first open is ≤ 50 ms; a
transition is ≤ 16 ms; one step of stepped work is ≤ 5 ms.

**How to read the figures.** "M" means measured offline: Lua 5.1 under the kit mocks, through `ka0s-bounded`.
"E" means estimated for the client. The mocks do no layout, texture or font work, so a frame-building row
costs more in game than offline, typically 2–4× for plain frames and 10–30× for AceGUI-heavy renders.
Pure-Lua walks (filter, sort, `date()`, string formatting) run at about client speed. "M-doc" means a
real-data or in-game figure recorded in the addon's own docs or an issue.

## 1. Collection table

Windows counts the surfaces the addon builds itself. Library windows (debug console, perf panel, sim panel,
skin picker, icon browser, copy window) are counted under LibKa0s, not here. "Over" lists the rows over
budget. Measured rows come first, then estimated rows in brackets.

| Addon | Clients | Own windows | Transitions audited | Large loads | Search boxes | Perf coverage today | Rows over budget: measured / (estimated) |
|---|---|---|---|---|---|---|---|
| AbsorbTracker | R·F | none (HUD); settings pages | Appearance unit/tab switch, General re-OnShow | none | none | `perf.lua`: HUD only | 0 / (2 settings rows, ~10–30 ms) |
| AuraMaster | R·F | Preset picker; heavy settings panel (3 pages, ~30 tabs) | picker pick/apply, test mode on/off/FULL, settings tab/section switch | none on demand (`Blizzard_AuraContainer` at login); 470 KB data at load | none | `perf.lua`: combat engine only | 5 (test FULL 58.5, preview Advanced 18–36, test on @20 21–28, apply-all 21.3 + 7.8 MB, Apply Advanced 20.6) / (picker open @20, Spell categories tab, Filters → Categories, Bars section) |
| BankLedger | R·F | Ledger window (History, Insights), Session window, Export | 13 transitions (tabs, 7 filters, search, sort, group, fold, scroll, live repaint) | none; `ledger` SV grows unbounded under "Always" | 1 `lib.SearchBox` + Autocomplete; bar "Clear" is a view reset | **no `perf.lua`** (§12 exemption) | 10 at 5k rows (Insights 97, filter on Insights 75, Export 109, group by Day 44, tab return 21–32, open 34; 116 @20k) / — |
| CharacterLedger | F | 6 family windows, Journal (Log, Alts), trainer popup, LDB panel | fold/collapse fan-out, Statistics unfold, Journal tab/chip/wheel | none; 170 KB data | none | `perf.lua`: data reads, same-sig render | 6 (Statistics unfold-all 474–563, fold 95, relayout 96–120, repaint 20–36; fan-out 16; Journal → Alts 17–21) / (test mode on, LDB hover at scale) |
| CombatTrail | R·F | Results (Fights, Insights, detail, 3 modals), Combat Sequence, Race, HUD | filter, group, sort, tab, select, ShowFight, Timeline, test mode | none LoD; SV up to 1000 fights | none | `perf.lua`: capture + HUD drawer | 11 (History page `EstimateBytes` 129–152, test mode 73–103 + 20 MB, filter 28–80, open 30–76, re-open 31–77, ShowFight 18–54, tabs 19–52, Insights filter 24–46, group 15–46, Timeline 24–30 first, first select 11.6–19) / — |
| ConsumableMaster | R·F | none (HUD macro bar); heavy Macros settings page (16 tabs) | Macros tab switch, repaint storms | none; 176 KB seeds | none | `perf.lua`: recompute etc.; **fails on Forever today** (305388 > 299100 B) | 1 (ELIXIR repaint 11–20 Forever) + perf ceiling fail / (ELIXIR first visit 50–100, big-tab switches, repaint storms) |
| DropWatcher | R·F | Main window (Drops, History, Insights), detail cards, Offer, Rolls | repaint, search, tab, Expand all, full ↔ compact, detail, Insights | none LoD; History log ≤ 5,000 | 1 `lib.SearchBox`, no own clear | `perf.lua`: empty-feed repaint, Insights compute | 8 (Expand all 300–800, Drops repaint @200 37–67, search 13–69, History repaint 37–64, Insights pick 26–61 / first 50–90, compact switch 61, detail toggle 78–96) / (Forever+Pawn re-judge ~1 s, reload restore 0.6–4 s, per-drop judge) |
| ItemSearch | F | Item Search window (items, creatures, quests), Wowhead copy | 18 rows incl. tabs, search, back/forward, World flip, badges | **ForeverDB 500–530 ms +110–130 MB; Full 780–840 ms +210 MB**; warm indexes; creature indexes | 1 `lib.SearchBox` **+ own "Clear" button** | `perf.lua`: broad (tooltips, NPC window, badges) | 7 M-doc (Full + repaint one frame, base load in open/show frame, base load after hover, #14 long frame 179–251, badge/judge 4–19 a badge, index step 10.1, Related 10–18) / (warm indexes 20–60, name search 20–40, cold creature show 18–29, World flip, cold item show) |
| KickCD | R·F | none (HUD); Spells settings page | edit rebuild, event bursts, show | none | none (IdInput on settings) | `perf.lua`: HUD only | 0 / (Spells edit at 15–25 rows 15–40, event burst, first show 20–50, re-show 8–25) |
| LibKa0sSkinTester | R·F | Skin showroom | skin change, fold, scale, scroll | none | 1 sample `lib.SearchBox` | `perf.lua`: toggle, repaint, scale | 0 / (first open 25–60, first-run picker build in `OnEnable` 30–70, skin change 10–20) |
| LootHistory | R·F | Browser (6 tabs), Farm panel/sessions/details/offer, Export | 9 transition kinds + every tab | none LoD; history 19,585 rows on the owner's Forever (12 MB SV) | 1 `lib.SearchBox` + Autocomplete; bar "Clear" is a view reset | `perf.lua`: combat paths only | 15 at owner data (Holdings 153, History 101–124, Insights 111–270, group 117, open 101, live 82, other tabs 41–97, Insights filter 110, unfold 73, sort 44, search 23–37 + 22, Export 60 + 54 MB, StorageStats 19, options 17) / (resize, settings change) |
| MultiMeters | R | meter windows, Insights, Export, drill-down | refresh, drill, lock, test, Insights pick | none | none | `perf.lua`: hot paths, counts | 0 / (Insights refresh @40 with many deaths, Insights first open 25–45, login build of ≥ 4 windows, Export open cascade) |
| OutfitterReborn | R·F | Outfit window, 4 dialogs, menus | scroll, fold, select/dirty, menus | none | none (library IconBrowser only) | `perf.lua`: no window | 1 (GA resume 20 / 100 ms by design) / (scroll 15–35, dirty repaint 20–40, fold, simple Rebuild ~90 scores in one frame, first open at 120 outfits) |
| PanelMaster | R·F | none (panels HUD); Panels settings page | 6 editor tabs, picker, profile switch, unlock | none; 160 MB art loaded per use | none | **no `perf.lua`** (§1 deviation) | 0 / (Label tab font preload 20–150, page first show, cold Artwork/Size tabs, profile switch at 40 panels, unlock at 40) |
| PartyFrameEnhanced | R·F | stand-in frame; settings pages | settings tabs, banner, unlock | none | none | `perf.lua`: HUD only | 0 / (Bar/Text/Skin tabs 8–38) |
| PremadeGroupsFilterExtension | R | Filter panel | refresh, collapse, test mode | none (Realms 15 KB, lazy) | none | `perf.lua`: Group Finder hot paths | 0 / (Blocked Leaders page at ≥ 40–50 entries) |
| PrettyChat | R·F | none; Categories settings page | tab, select, enable | none (GlobalStrings not shipped) | none | **no `perf.lua`** (§12 exemption) | 0 / (Test report: 394 console lines in one frame, 15–40) |
| QuickComms | R·F | Pad and Dial (HUD), callout popup, Preview-as; Groups settings page | ApplyAll, fold, dial open, test mode, Groups tabs | none; 152 KB seeds | none (library IconBrowser only) | `perf.lua`: pad/dial hot paths | 3 (first surfaces build 31–38 after PEW, What it sends 19.3, Groups first show 20.5–24.6) / (Callouts tab, ApplyAll in BG, group switch, library-write rebuild, test mode) |
| RangeMaster | R·F | Preset picker, band set dialog | picker picks, Containers/Band sets renders | none | none | `perf.lua`: HUD only | 0 / (Containers first show and transitions, structural write refresh, picker pick Expert, Band sets render; all borderline) |
| TradeCraft | F | Recipe tree, Shopping, Tracker HUD, chooser, Mats bar | select, Used in, qty, fold, float/dock, live rebuild | **ForeverDB + ForeverDB_Full stacked in the first Professions open; base again on Shopping add; recipe index warm 6.9 ms** | none | `perf.lua`: repaints, rows, index build | 0 measured windows / (stacked loads 0.5–1.5 s, regen-frame load, Shopping add load, index warm 10–20, tracker recheck) |
| WhatGroup | R | Group-info popup | re-show, combat gate, cooldown tick | none | none | `perf.lua`: re-show etc. | 0 / 0 |

**Totals.**
- Measured over budget: 10 of 21 addons have at least one row measured, or recorded in game (M-doc), over budget: AuraMaster, BankLedger, CharacterLedger, CombatTrail, ConsumableMaster, DropWatcher, ItemSearch, LootHistory, OutfitterReborn (its optimizer budget, read from the code) and QuickComms.
- Estimated only: 10 addons (AbsorbTracker, KickCD, SkinTester, MultiMeters, PanelMaster, PFE, PGFE, PrettyChat, RangeMaster, TradeCraft). TradeCraft's rows rest on the owner's measured ForeverDB load cost, so they are the most certain of these.
- Clean: WhatGroup.
- Large LoD loads: only ItemSearch and TradeCraft (both ForeverDB consumers). Large own data: BankLedger, CombatTrail, DropWatcher and LootHistory SavedVariables.
- Search boxes in addon windows: BankLedger, DropWatcher, ItemSearch, LootHistory and the SkinTester sample, all `lib.SearchBox`. Only ItemSearch has an own clear control to remove.
- No `perf.lua`: BankLedger, PanelMaster, PrettyChat.
- Windows or transitions covered by any perf scenario today: almost none. ItemSearch's NPC window and DropWatcher's empty repaint are the exceptions.

## 2. Spot checks against the code

Ten over-budget claims were checked against the repos at their current `master` heads (each tree clean).

| # | Claim (audit) | Code checked | Result |
|---|---|---|---|
| 1 | BankLedger `Stats` calls `os.date` twice per row (`core/DatabaseStats.lua:140,147`) | `../BankLedger/core/DatabaseStats.lua:140` `date("%Y-%m-%d", e.ts)`, `:147` `date("*t", e.ts)` inside `accumulateTime`, called per row | **Confirmed** |
| 2 | CombatTrail History page serialises the whole store on every build (`Retention.lua:233-280`, `settings/History.lua:232`) | `../CombatTrail/modules/Retention.lua:275-280` `EstimateBytes` = recursive `SizeOf` over fights, order, loadouts and gear sets, with `("%q"):format` per string (`:240`); `settings/History.lua:232` calls it in `StoredLine`, which `afterRetention` draws on render (`:269`) | **Confirmed** |
| 3 | ItemSearch loads the base ForeverDB synchronously in the window's open frame | `../ItemSearch/modules/ItemSearchWindow.lua:1403` `IS.Ask()` with no `defer`, so `modules/ItemSearch.lua:358` runs `IS.TryLoad()` now | **Confirmed** |
| 4 | ItemSearch repaints the window inside the Full load's frame (`ItemSearch.lua:246-262`) | `../ItemSearch/modules/ItemSearch.lua:261` `W.Refresh()` at the end of `onFull` | **Confirmed** |
| 5 | ItemSearch badge budgets are above the 5 ms step rule, and the index step warns only above 8 ms | `../ItemSearch/core/Constants.lua:259-260` `SHOW_BUDGET = 8`, `VIEW.RATE = 6`, `FILL.SLICE = 8`; `modules/NPCSearch.lua:139` `if ms > 8` while the message prints the 5 ms `INDEX_STEP.BUDGET` | **Confirmed** (the warning text and threshold disagree) |
| 6 | TradeCraft loads ForeverDB and ForeverDB_Full in one call stack (`TreeView.lua:77-93`) | `../TradeCraft/modules/TreeView.lua:82` `Classify:LoadSources()` then `:86` `NS.ForeverDB.LoadFull()` in the same `loadNow`; other load sites `ReagentBadges.lua:341`, `Shopping.lua:153` | **Confirmed** |
| 7 | OutfitterReborn rebuilds the whole list model on a scroll step; GA resumes at 20 / 100 ms | `../OutfitterReborn/modules/Window.lua:97-102` `SetOffset` → `Render`, and `:73-76` `Render` always runs `WindowListModel.Build`; `modules/Optimize_Genetic.lua:217` `highSpeed and 0.1 or 0.02` s | **Confirmed** |
| 8 | DropWatcher repaints on every search keystroke with no debounce | `../DropWatcher/modules/WindowFilterBar.lua:702` `onChange` → `FB.Set` (`:290-302`) → `Window.OnFilterChanged` → `repaint()` (`modules/Window.lua:728-730`); no timer on the path | **Confirmed** |
| 9 | LootHistory pushes the filter into the History table on any tab, and resize runs a full `Refresh` | `../LootHistory/modules/BrowserViews.lua` `ApplyFilter`: `BrowserTable:SetFilter` runs before the tab check; `modules/Browser.lua:1051` `BrowserTable:Refresh()` in `onResizeStop` | **Confirmed** |
| 10 | ConsumableMaster's perf suite fails on Forever | `KA0S_KIT_CLIENT=forever ka0s-bounded lua tests/perf.lua` in `../ConsumableMaster`, re-run 2026-12-19: "a recompute pass allocated 305388.1 bytes/iter, over the 299100-byte forever ceiling" | **Confirmed** (reproduced) |

Also read while checking: CharacterLedger's `relayout()` refreshes every window plus every detached frame
(`../CharacterLedger/modules/Blocks.lua:927-930`), confirmed. QuickComms' `LIBRARY_CHANGED` handler calls
`S.Request`, which runs `ApplyAll` at once out of combat (`../QuickComms/modules/Surfaces.lua:648-650`, handler
`:723`), confirmed. The audit cites `:723-724` for the handler.

**Not re-timed.** The ms figures are the audits' own. They were not re-measured here, and the machine was
loaded (CharacterLedger's audit saw 1.7× run-to-run spread). The code paths behind them are confirmed. The
estimated rows stay estimates until the in-game `OpenTimer` lines (PL-LK-149) settle them.

## 3. Techniques (the #149 / #150 menu)

The fix lists below tag each item with one of these. They name the LibKa0s piece each one needs.

| Tag | Technique | LibKa0s piece |
|---|---|---|
| STEP | Time-slice the work, ≤ 5 ms a step, cancelable, combat-paused, cancelled at stand-down | `lib.Stepper` (PL-LK-149) |
| NOSTACK | Never run heavy work in a large load's frame, the login/PEW frame or the regen frame; defer at least one frame | scheduler / Stepper |
| PARTIAL | Paint what is known first, show a loading state, repaint once when the rest lands | loading state (PL-LK-149) |
| CACHE | Lazy build plus a cache keyed by a revision or generation, with explicit invalidation (dirty flag) | — |
| VIRT | Visible rows first: a fixed pool sized to the viewport, bound on scroll | — (see X-6) |
| IDLE | Pre-warm in idle time after login, out of combat | scheduler idle slot (PL-LK-150) |
| GC | Reuse tables, no per-row closures or per-row wrapper tables, pack keys | — |
| DEBOUNCE | Debounce input or coalesce events to one pass a frame | `lib.SearchBox` (see X-2) |
| SCHED | Load a large dependency through the shared ForeverDB scheduler (`moment = "idle"`) | PL-LK-150 |
| MEASURE | A `tests/perf.lua` scenario through the kit's budget helpers, plus an `OpenTimer` for in-game [TIMING] | PL-LK-KIT, PL-LK-149 |

## 4. Baseline: every PL-R-<Addon>

Each rollout does these steps, in this order, before its own list (04_EXECUTION_PLAN.md, M4 steps 1–3 and 6):

1. Re-vendor LibKa0s v1.137.0 and the standards reference v2.136.0.
2. Search boxes: the library "x" arrives through `lib.SearchBox`. Add a smoke row where the addon has a window
   search box. Remove an own clear control only where one exists (ItemSearch alone).
3. `tests/perf.lua`: one scenario per own window (first open) and per audited transition, with deterministic
   ceilings (rows built, widgets acquired, API calls, bytes) through the kit helpers, and ms against the
   budget with the kit's factor. Each fix below adds its own scenario first, red where it can be.
4. `OpenTimer` on every own window's open and on the heavy transitions, so `/x debug` prints [TIMING] lines.
5. DEPENDENCIES.md `Large data` row per §14 (`none` where none), diagnostics load lines where the addon loads
   ForeverDB, and smoke rows with blank Results.

**Lead decisions recorded here** (taken under the owner's run guidelines; the owner may overrule):
- **Settings pages are in scope for the frame budgets.** Ruling 1 says "any single frame an addon causes".
  Their fixes rank after window rows, and most belong in LibKa0s Options (X-1).
- **BankLedger's and LootHistory's bar "Clear" button stays.** It resets the whole view (filters, group, sort,
  search), not the search box, so it is not the "own clear control" ruling 3 removes. The "x" is added beside
  it. PGFE's "Clear" (filter options, no text box) stays for the same reason. ItemSearch's "Clear" button
  empties only the box and its matches, so it goes.
- **The §12 no-combat-path exemption (BankLedger, PrettyChat) and PanelMaster's §1 deviation do not exempt
  the §13 window budgets.** Each of the three gets a `tests/perf.lua` for its windows or settings surfaces, and
  its `docs/performance.md` records that the exemption covers only the combat path or the in-game harness.
- **OutfitterReborn's genetic optimizer:** the normal resume drops to ≤ 4 ms. High speed runs several ≤ 4 ms
  resumes a frame, capped at about 12 ms a frame, instead of one 100 ms resume. That is a visible speed
  change, so it gets a smoke row and a line in 99_REPORT for the owner.
- **ConsumableMaster's Forever recompute ceiling:** fix the allocation if the cause is small and found;
  otherwise re-pin the ceiling with the history line the file requires, and say which in the commit.

## 5. Per-addon fix lists

Ordered by severity within each addon. "Row" points at the audit's "Over budget (ranked)" row (or its
windows-table id). Line numbers are the audit's, at the heads it names.

### ItemSearch (Forever) — run first among the ForeverDB consumers

Also carries PL-IS-14 (#14) and the IconSpec title follow-up.

1. **SCHED + NOSTACK** (rows 1–3). Adopt the scheduler and remove the synchronous `IS.Ask()` from `ISW.Open`
   (`ItemSearchWindow.lua:1403`) and `show()` (`:1288`). A hover's `IS.Ask(true)` becomes a scheduler request.
   The window shows its partial state and "Reading ForeverDB..." until the load lands. Full goes through the
   same gate on the `fullDB` policy, never in the base's frame. Move `onFull`'s `W.Refresh()`
   (`ItemSearch.lua:261`) to the next frame. Never step or warm in the regen frame of a deferred load.
2. **STEP** (row 6). Step `warmIndexes` (`ItemSearch.lua:193-200`): fold the item→quests and item-name
   indexes into the library's stepped index order (X-4) or the Stepper. Perf scenario over an invented
   30,000-item fixture.
3. **PL-IS-14** (row 4). Name the long frame ([TIMING] marks around the first tooltip block's Show and layout
   and the first item-info burst), pre-warm the block in idle time after the indexes (IDLE), cache the lines
   per creature and verdict generation (CACHE, GC), and add the A/B smoke row. A cold-hover perf scenario.
4. **STEP** (rows 5, 11). Lower `BADGE_STEP.SHOW_BUDGET`, `VIEW.RATE` and `FILL.SLICE` to 5
   (`Constants.lua:259-260`). Warn at > 5 ms, not > 8 (`NPCSearch.lua:139`). Adopt the #152 Verdict caches
   with the re-vendor.
5. **PARTIAL + STEP + CACHE** (rows 7, 9, 10). Defer `NPC.RelatedOf` out of the show's frame ("Related ..."
   label, count filled by a stepped read). Build the Related rows stepped with a loading state. Cache the
   World-hidden and World-shown facts per creature, so the flip is a view change.
6. **CACHE + DEBOUNCE** (row 8). Never run a pending search in the unfold frame (`:764-774`); defer one frame.
   Run the three groups in successive frames, items first. The bounded top-K scan itself is library work (X-5).
7. **PARTIAL** (row 12). A cold item show paints the header and the shown tab first and reads the other tabs'
   sources lazily.
8. **GC** (under-budget churn). A view-only change repaints the right pane only (`paint`, `:1086-1098`);
   memoise `ISW.Groups`' sorted copies until the matches or the sort change.
9. **Clear button** (ruling 3). Remove `f.clearButton` (`:460-467`), its `FOLD_BODY` entry (`:727`) and its
   locale and tooltip strings. Keep `ISW.Clear` (used by `ClearForTest`, `:1207`).
10. **MEASURE.** First open, item show cold and warm, each tab switch, search repaint at a realistic name
    count, fold with a pending query, back and forward, warm indexes. Largest-frame checks at 16 / 50 / 5.

### TradeCraft (Forever)

Also carries PL-TC-146.

1. **SCHED** (rows 1–3). Remove the three direct load sites: `ReagentBadges.lua:333-344`, `TreeView.lua:77-103`
   with its regen path (`:844-852`), and `Shopping.lua:153`. Consumers read `IsLoaded()`, paint a partial or
   "Loading sources…" state and repaint on `FDB_LOADED` (already wired). `tree.fullDB = "tree"` only
   requests Full; the scheduler loads it out of combat, never in the base's or an open's frame. A Shopping add
   before the load is queued with a chat line. Diagnostics carry Full's `FullCost` beside the base's.
2. **PL-TC-146.** `unlimitedVendor` (`modules/Classify.lua`) on the corrected `vendorInfo`, with tests.
3. **STEP + IDLE** (row 4). Replace `Tooltip.warm()`'s one-frame `NS.Recipes.Count()` (`Tooltip.lua:511-532`)
   with the library's stepped index build (X-4), idle after login. Keep the combat-hover fallback.
4. **CACHE** (row 5). Tracker: skip `lay` when no leaf's have/need changed, and memo `TreeModel:Build` per
   (recipe, qty, bag generation), shared by `Check` and `Refresh` (`Tracker.lua:291-310`, `:476-483`).
5. **MEASURE.** `treeFirstOpen`, `treeSelect`, `treeUsedInTab`, `treeQty`, `treeFloatDock`, `treeMatView`,
   `trackerRecheck11`, `shopWindowOpen`, `chooserOpen`, `flyoutOpen`, and a static assertion that no open path
   calls `Classify:LoadSources` or `LoadFull` directly (this overlaps the kit's static check).

### LootHistory (R·F)

1. **CACHE** (ranks 1, 3, 7). `ApplyFilter` (`BrowserViews.lua:221`) pushes to `BrowserTable` only when
   History is active; otherwise it marks the table dirty. The footer count comes from the active tab.
2. **CACHE** (ranks 2, 5, 9). One pipeline run per transition: `SelectTab` does not refresh again after
   `ApplyView`; `RefreshFilterOptions` runs once; the client's `SetText` → `OnTextChanged` echo
   (`BrowserViews.lua:543`) is ignored.
3. **CACHE** (ranks 5, 12). Cache the display list per (dataset revision, filter, sort, group); resize calls
   `Bind`, not `Refresh` (`Browser.lua:1051`).
4. **CACHE** (rank 15). Maintain `StorageStats` bytes and the filter-option sets incrementally on
   `Database:Add`; recompute only on delete, prune or blacklist.
5. **GC** (ranks 4, 10). Packed sort keys in a reused index array; date-descending is the store order
   reversed (no sort); group by bucketing in one pass.
6. **CACHE + STEP + PARTIAL** (ranks 3, 8). Insights `Database:Stats` cached per (revision, filter); a cold
   build steps behind a loading state on the cards, partial totals first.
7. **CACHE** (rank 6). On `RECORD_ADDED`, append matching rows into the cached list where the sort allows;
   no `StorageStats` or option rebuild per burst. While in combat, mark dirty and rebuild out of combat.
8. **DEBOUNCE** (rank 11). ~150 ms on the search filter; Autocomplete narrows the previous keystroke's set.
9. **IDLE + STEP** (rank 5). Build the display list and option sets stepped after the login deferral, out of
   combat, so the first open is a `Bind`.
10. **STEP + PARTIAL** (rank 14). Export "All data" built stepped behind "Preparing…".
11. **VIRT** (rank 16). Holdings binds only the visible slice.
12. Login timers (`core/LootHistory.lua:179-199`): defer while in combat (§14 hygiene).
13. **MEASURE.** Invented 20k-row fixture: first open, each tab switch, sort, group, search keystroke,
    `OnHistoryChanged`, Insights refresh, Holdings refresh.

### BankLedger (R·F)

1. **CACHE + GC** (ranks 1, 2, 4). Day-key cache in `Stats` and the group-by-Day arm: one `date()` per
   distinct day, hour and weekday from arithmetic (`DatabaseStats.lua:140,147`, `LedgerTable.lua:279-281`).
2. **CACHE** (ranks 1, 2). One `Stats` per transition: `SelectTab` (`Browser.lua:108-129`) does not
   refresh in `Insights:Attach` when `SwapTabState` paints anyway; `ApplyFilter` (`:442-452`) does not refresh
   the hidden History table (store and mark dirty).
3. **CACHE** (ranks 5, 6, 7, 9). A `ledgerVersion` counter; cache `StorageStats`, the six option lists, the
   last `Stats` per filter key and the last filtered+sorted list per (filter, sort).
4. **STEP + PARTIAL** (ranks 1, 2 at > ~3k rows). `Stats` and large refreshes step behind an Insights loading
   state; cancel on a new filter or tab.
5. **GC + CACHE** (rank 8). Pool the decorate array; pre-lowered keys per ledger version in a side table (never
   in SV); `ToggleCollapse` rebuilds only the display list.
6. **STEP + PARTIAL** (rank 3). Export CSV built stepped behind "Preparing…"; cap or page the CopyWindow text.
7. **DEBOUNCE** (T6). `SuggestNames` reuses the filtered list or runs at the 0.2 s filter cadence.
8. **GC** (rank 10). `StorageStats` with no per-row table, as a running total on `Add`/`Delete`/`PruneOld`.
9. Login timer (`core/BankLedger.lua:350-375`): defer while in combat (§14 hygiene).
10. **MEASURE.** New `tests/perf.lua` over an invented 5k-row ledger: W1, W2, T1–T5, T7, T8, T13, W4; amend
    `docs/performance.md` and `docs/testing.md` (§12 stands for combat, §13 wired separately).

### CombatTrail (R·F)

1. **CACHE + STEP** (row 1). Per-record byte counts cached at save or on first ask, a running total
   invalidated on FIGHT_SAVED, FIGHTS_CHANGED and purge; a cold count steps with "counting…" on the page.
   `/ct diag` reads the cache.
2. **CACHE or STEP** (row 2). `MockFights.Dataset()` built once a session and copied on `Use`, or stepped
   with a loading state; a state-word switch reuses it.
3. **CACHE** (rows 3, 4). One-pass faceted options (`Results_Fights.lua:442-462`), cached per (source
   sequence, filters).
4. **CACHE** (rows 3, 9, 12). Memoise group and bar keys per record (day key by record id; `spec.of` once per
   grouping), dropped on skin, class colour or FIGHTS_CHANGED.
5. **CACHE** (rows 3, 4, 9). Keep the filtered and sorted list between redraws; a sort click re-sorts only.
6. **CACHE + NOSTACK** (rows 5, 6, 7). Dirty flag on the Results shell: re-open and tab-back skip the refresh
   when nothing moved; a FIGHT_SAVED redraw while shown waits one frame past `PLAYER_REGEN_ENABLED`.
7. **CACHE** (rows 7, 8). Insights `Compute` and `Normalize` cached per (source sequence, filters).
8. **CACHE + VIRT + GC** (row 10). Timeline `D.Build` cached per (record, other, showPet); lay out only the
   visible zoomed span.
9. **CACHE** (row 11). `Compare.Default` uses the cached board instead of two `Bests.Compute(all)`;
   `Results_Detail.lua:133-140` indexes fights by board key once per source sequence.
10. **MEASURE.** Rows 1–12 plus the Combat Sequence and Race opens, over cloned `MockFights` histories at 500
    and 1000 fights.

### CharacterLedger (Forever)

1. **VIRT** (ranks 1–4, 8, 10). Lay only the rows in the family window's viewport plus a margin; the plan
   already knows every `layY` (`Blocks.lua:822-841`, `Window.lua:705-727`). At least the tree blocks
   (Statistics, Reputations). Fixes the LDB panel too (shared `LayRows`).
2. **STEP + PARTIAL** (rank 1). Statistics unfold and Expand all read categories through the Stepper, with a
   loading row per pending category (`StatisticsData.lua:296-319`).
3. **CACHE** (ranks 2, 5). Scoped relayout: a fold re-lays only the window or detached frame holding the block,
   coalesced to one pass a frame (`Blocks.lua:927-940`).
4. **CACHE** (ranks 3, 4). A model generation per provider: skip `plan()` and the signature concat when only
   values moved; reuse the `Blocks.Lookup` index; re-open does not force `lastSig = nil` unless dirty.
5. **GC** (rank 6). Journal Alts builds 5 cells per row, not `MAX_COLS` = 12 (`Journal.lua:915-924`).
6. **NOSTACK** (rank 7). Test mode on spreads the surfaces over frames (`core/CharacterLedger.lua:25-32`).
7. **CACHE** (rank 9). Journal Log: cache the filtered list and ETA rows per (range, filters, log length);
   compute every key's ETA in one pass (`Journal.lua:430-447`).
8. **CACHE** (rank 10). LDB panel hover: no rebuild when nothing changed.
9. **MEASURE.** Per the audit's list (family first opens, re-open, Statistics at 1000 rows, fan-out, Journal,
   trainer popup, broker hover, test mode).

### DropWatcher (R·F)

1. **VIRT** (ranks 1, 4, 6, 9, 11). Virtualise the Drops and History tables and the compact cards; on
   `DropUpdated(id)` paint only that row.
2. **CACHE** (rank 4). History `AsDrop` records and per-group counts keyed by the log revision
   (`History.lua:614-616`) and the filter signature; rebuild only the touched group.
3. **DEBOUNCE** (rank 5). ~150 ms on the search box's `onChange` before `FB.Set`
   (`WindowFilterBar.lua:702`); dropdown picks stay immediate. (Use the library option if X-2 lands.)
4. **CACHE + GC + IDLE** (ranks 7, 8). Insights caches `IF.Rows` per log revision; a pick runs Filter + Stats
   only; pack rows to cut the 4.96 MB a pass; idle pre-warm after login.
5. **STEP + PARTIAL** (ranks 2, 3, 10). Stepped judging for `OnGearChanged` (`FeedRejudge.lua:242`),
   `FR.Run` (unjudged rows first with a judging state, never in the PEW frame) and loot bursts; adopt the
   #152 caches.
6. History retention prune (`HistoryRetention.lua:196-215`): defer while in combat (§14 hygiene).
7. **MEASURE.** Per the audit's list, including `OnGearChanged` and `FR.Run` with a ~20 ms-per-gear stand-in
   scorer.

### AuraMaster (R·F)

1. **STEP** (ranks 1, 2, 4). `CM.ApplyVisibility`'s `Preview.Show` loop becomes a Stepper, a few containers a
   step; cancelled on test mode off; FULL fills in the same steps.
2. **IDLE** (ranks 1, 2, 4). Pre-warm each container's placeholder pool in steps after login, out of combat.
3. **STEP + PARTIAL + DEBOUNCE** (ranks 3, 6). Split preset `write`: registry and snapshot first, containers
   one a step, then the stepped fill; picker buttons in a loading state; ~150 ms debounce on dropdown picks.
4. **STEP + GC** (rank 5). `applyDirty(all)` takes a few containers a frame; find and cut the 7.8 MB a pass
   (closures and tables in restyle and re-dress; reuse scratch tables as `unitSwap` does).
5. **CACHE + VIRT** (rank 7). Spell categories: one claim index for `candidates()` and `overlapLine`; page or
   virtualise the IdList so a pick draws a fixed widget count.
6. **CACHE** (rank 8). Filters → Categories draws only the aura type's categories, or refreshes in place.
7. Dead client data (not over budget): load only the running client's seed tables (~88 KB).
8. **MEASURE.** Picker open, each preset × style, Apply Advanced, test on/off/FULL at 4 and 20 containers,
   apply-all at 20 with a bytes ceiling, the three heavy settings tabs with widget-count ceilings.
   Rank 9 (Bars section) waits on the Options cache (X-1).

### ConsumableMaster (R·F)

1. **Perf gate.** Fix or re-pin the Forever recompute ceiling (lead decision above) before any other commit,
   so the suite is green.
2. **VIRT** (ranks 1, 2). The Macros priority list becomes a fixed plain-frame row pool sized to the viewport,
   as Stat Priority's row attic does (`StatPriority.lua:512-590`).
3. **CACHE** (ranks 2, 3). Repaint in place when the candidate id list is unchanged (refreshers tier); keep
   the structural rebuild for a changed list.
4. **CACHE** (rank 3). Drop the double paint after a mutation ("painted at pass N" stamp).
5. **CACHE** (rank 2). Memoise `Ranker.Explain`, `scoreDescriptor` and `isOwned` per (category, spec, score
   generation).
6. **GC** (ranks 2, 3). Row-bound handlers instead of per-row closures (`Category.lua:470-488`, `:722-737`).
7. **STEP + IDLE** (rank 1, only if 2 is not taken). First screenful now, the rest stepped; pre-warm the
   AceGUI pool idle.
8. **MEASURE.** Macros first open, the largest tab per client, a repaint (widgets ≤ visible rows × 7),
   `MacroBar.Update` first build, Stat Priority first open.

### OutfitterReborn (R·F)

1. **CACHE** (rank 1). `Win.SetOffset` rebinds from `Win.entries` with no `LM.Build` unless dirty
   (`Window.lua:97-102`, `:73-76`). Scenario `windowScroll`: 0 `LM.Build` calls per step.
2. **CACHE** (rank 2). Split the dirty kinds: selection, stack, settings and profile marks rebind visible rows;
   only the outfit set or inventory rebuild the model.
3. **CACHE + GC** (ranks 2, 4, 6). Cache `ItemSections` and sorted ids, invalidated per bag and on `OUTFIT_*`;
   one bag walk for BoE and Warbound; keep `FromBag` infos per slot link.
4. **STEP** (rank 3). GA normal resume ≤ 4 ms; high speed as decided above (`Optimize_Genetic.lua:217`).
5. **STEP + CACHE** (rank 5). Simple Rebuild scores time-sliced with the progress dialog; memoise per item
   link for the session (`Optimize.lua:117`, `:288`).
6. **CACHE** (rank 7). `KnownTitles` sorted list cached, invalidated on `KNOWN_TITLES_UPDATE`.
7. **CACHE** (rank 8). Broker hover shares the window's status cache and sorted ids.
8. **STEP + PARTIAL** (only if 1–3 leave a dirty repaint over 16 ms in game). Outfits draw at once; item
   sections fill stepped.
9. **MEASURE.** The audit's F7 list over the 120-outfit, 80-slot invented world.

### QuickComms (R·F)

1. **STEP + NOSTACK + CACHE** (ranks 1, 5, 7, 8). `ApplyAll` rebuilds one surface a step, only surfaces whose
   plan signature moved; `Request("library")` debounced to the next frame; the first build after PEW and the
   combat-end drain go through the same stepper, pads first.
2. **NOSTACK** (ranks 3, 6). Defer `G.SyncEditPreview` (`settings/Groups.lua:657`) one frame after the
   Groups page show or redraw.
3. **PARTIAL + STEP + CACHE** (ranks 2, 4). Groups lists draw the first screen, the rest stepped with the
   loading state; cache `ReusableCallouts` and each row's preview line until `LIBRARY_CHANGED`,
   `SITUATION_CHANGED` or `PROFILE_CHANGED`; build the Reuse dropdown list on first open.
4. **GC** (rank 9, low). Dial ghost capture tables reused; check `/qc perf` in game first.
5. **MEASURE.** `applyAllBattleground`, `firstBuild`, `groupsFirstShow`, `groupsCalloutsTab20`,
   `groupsSendsTabBG`, `popupOpen`.

### LibKa0sSkinTester (R·F)

1. **STEP + PARTIAL** (rank 1). Build the chrome, selector and the sections in the first viewport now; the
   rest through the Stepper or on first scroll, each with a loading state (`Showroom.lua:347-376`).
2. **NOSTACK** (rank 2). `NS.MaybeShowSkinPicker` leaves `OnEnable` (`core/LibKa0sSkinTester.lua:143`):
   a timer a few seconds after PEW, out of combat.
3. **DEBOUNCE** (rank 3). Rapid Source or skin flips repaint only the last one. The scoped repaint and the Feed
   row re-snapshot are library work (X-3).
4. Showroom coverage: show the SearchBox sample with text, so the "x" is a covered surface.
5. **MEASURE.** `firstOpen`, `firstRunPickerEnable`, `foldToggle`, `reopenPendingRedraw`, `selectorPick`.

### MultiMeters (Retail)

1. **CACHE + GC** (rank 1). Insights model keyed on the segment stamp; death recaps cached by id; Overall read
   once per stamp; renderer row tables reused.
2. **VIRT + CACHE** (ranks 1, 2). Deaths and spell panels draw a capped first page or a scroll-bound slice;
   repaint only changed sections instead of `ReleaseAll`.
3. **PARTIAL** (rank 2). Insights first open: frame and cards now, sections a frame later behind the loading
   state, or cards built on their section's first draw.
4. **STEP + NOSTACK** (rank 3). Login builds the first meter window in `OnEnable`, the rest stepped.
5. **DEBOUNCE** (rank 4). Export open: no `CONFIG_CHANGED` re-apply of every window in the open frame.
6. **MEASURE.** Meter window build, Insights open and refresh at 40 players with a deaths-heavy fixture
   (`GetRecap`-count ceiling), Export open (no cascade), lock and test toggles, a tooltip.

### KickCD (R·F, settings page only)

1. **CACHE** (rows 1, 2). Enable check and category edits patch in place; only add, remove, move and
   class/spec/kind changes rebuild (`settings/Spells.lua:936-941`).
2. **CACHE** (rows 1, 4). Rebuild the rows, not the chrome: `renderRows` releases only the scroll's children.
3. **DEBOUNCE** (row 2). `refreshIfShown` (`:891`) through the 50 ms throttle; better, update the known glyphs
   in place.
4. **CACHE** (rows 3, 4). Keep the tree across a hide with a dirty flag, or record the cost with an
   `OpenTimer` if the release must stay.
5. **MEASURE.** `spellsFirstRender` and `spellsRebuild` at 6 and 25 rows, `spellsEditToggle` (0 widgets
   after fix 1), `simStart`.

### PanelMaster (R·F, settings page only)

1. **MEASURE.** New `tests/perf.lua` on the `test_panels_page.lua` context: page first build, the six tab
   switches, picker change, profile switch / unlock / RenderAll at 1, 10 and 40 panels, `Artwork.List`.
   `docs/performance.md`: §1 covers only the in-game harness.
2. **CACHE** (ranks 3, 4). Tab and picker changes rebuild only the editor; cache each tab's tree while the
   panel stays selected (or wait for X-1); else step Artwork and Size and position.
3. **CACHE** (rank 3). `Artwork.List()` sorted once, invalidated on `SunnArt.Inject`.
4. **PARTIAL / IDLE** (rank 2). Band first, editor next frame; or pre-warm on first settings open.
5. **STEP** (ranks 5, 6). `RenderAll` and overlay creation step above ~15 panels.
6. Rank 1 (font preload) is library work (X-7). Rank 7 (artwork pick) is accepted as a one-off hitch.

### PartyFrameEnhanced (R·F, settings pages only)

1. **MEASURE.** Settings first OnShow, every tab switch, the banner switch, unlock/lock, stand-in raise;
   `OpenTimer` in the settings renderer.
2. **GC** (row 6). Unlock uses the scalar refresh, not `RefreshAllPanels` (`modules/Preview.lua:114`).
3. Rows 1–3 (Bar, Text, Skin tabs) wait on the Options cache (X-1); row 4 is the library's skin picker (X-8).

### AbsorbTracker (R·F, settings pages only)

1. **MEASURE.** Library window first opens, the Appearance unit and tab switches, General re-OnShow; an
   `OpenTimer` to confirm rows 1–3 in game.
2. **CACHE** (row 3). General re-renders only when the container width or the dirty flag changed
   (`settings/General.lua:607-614`); refreshers otherwise.
3. Rows 1–2 wait on the Options cache (X-1).

### RangeMaster (R·F, settings pages only)

1. **MEASURE.** The audit's fix-1 list; `OpenTimer` on the picker and the dialog.
2. Only if the timer shows rows 2–3 over 16 ms: render only the tab body on a tab switch; re-render only the
   page on screen. Only if row 4 measures over: split `Plates.SyncAll` to the next frame or diff the preset.

### PremadeGroupsFilterExtension (Retail)

1. **CACHE / VIRT** (row 1). Blocked Leaders: update the one row an edit touches, or virtualise past ~30
   entries; cache sorted `Entries()`; debounce PGF's refilter after a burst.
2. **MEASURE.** `panelFirstOpen`, `panelRefresh`, `panelCollapse`, `testModeToggle`, `regionsLookupCold`, the
   Blocked Leaders page at 0, 50 and 200 entries; `OpenTimer` around `Panel.Create`.
3. **IDLE** (row 3, optional). Pre-warm `Regions.Lookup(GetPortal())` after login.

### PrettyChat (R·F)

1. **STEP** (row 1). The Test report appends to the console in steps (X-9), or one message per category;
   the skin picker's eye uses the same path, so the login frame does not carry the sample.
2. **CACHE + GC** (row 2, optional). A string select rebuilds only the editor pane; a tab click re-feeds the
   existing TreeGroup.
3. **MEASURE.** Minimal `tests/perf.lua`: Categories first show, a tab or select transition, the Test report
   (lines per step). `docs/performance.md`: §12 does not cover §13.

### WhatGroup (Retail)

1. **MEASURE only.** A first-open scenario on a fresh instance (`tests/perf.lua:78` pre-builds the popup
   today), `showFrameRepeat` through the transition helper, and an `OpenTimer` around `preparePopup`.

## 6. Cross-cutting findings (LibKa0s or the standard, not an addon)

Each is a repeated pattern or a library-owned cost. The "Where" column says whether an M2 item already covers
it or it is new library work. The lead decides whether new items join M2 or are filed as issues. M4 agents
must not patch any of these in `libs/`.

| # | Finding | Seen in | Where |
|---|---|---|---|
| X-1 | **Options tab and section switches release and re-render the whole tab** (`ClearScroll` + `RenderTabbedSchema` / `RenderPage`). Keep each built tab's widget group and re-show it unless the schema, profile or skin moved; or render the rows above the fold first and step the rest. | AuraMaster (S7, rank 7–9), AbsorbTracker, PFE, PanelMaster, RangeMaster, KickCD | **New** LibKa0s Options work; not in M2 |
| X-2 | **No debounce in `lib.SearchBox`.** DropWatcher repaints per keystroke; LootHistory too; BankLedger rolls its own 0.2 s. An `opts.debounce` (default ~150 ms, Enter fires at once) would fix every host the same way. The Autocomplete provider has the same problem (BankLedger `SuggestNames`, LootHistory). | DW, LH, BL | Fits PL-LK-148 (same widget); else new |
| X-3 | **`Skin:Repaint` walks every recorded frame**, scrolled out of view or not (~1,630 calls, 267 KB a change in the showroom). A per-owner scope or "dirty until shown" flag; the Feed `PreviewRow` re-snapshots per paint. | SkinTester (rank 3); every addon on a skin change | **New** |
| X-4 | **Stepped index builds for ForeverDB and Recipes.** Item Search's `warmIndexes` (item→quests, item names) and TradeCraft's recipe index warm are one-frame builds over library data; they belong in the library's stepped `PrepareIndexes` order, idle after the scheduler's load. | ItemSearch (row 6), TradeCraft (row 4) | PL-LK-147 / PL-LK-150 |
| X-5 | **Name search sorts every hit.** `ForeverDB.lua:926-958` and `ForeverDBCreatures.lua:921-939` do a linear `find` over every name and a full `table.sort` of the hits; a bounded top-K, reusing the previous query's hits when the new one extends it. | ItemSearch (row 8) | **New** |
| X-6 | **No virtualised list helper.** Seven addons hand-roll or lack visible-rows-first lists: CharacterLedger family windows, DropWatcher tables, ConsumableMaster Macros, LootHistory Holdings, PGFE Blocked Leaders, QuickComms Groups lists, MultiMeters Insights panels. A shared fixed-pool virtual list (and an AceGUI-page variant) would pay for itself. | CL, DW, CM, LH, PGFE, QC, MM | **New**; M4 fixes stay per addon meanwhile |
| X-7 | **The LSM font preload runs in a settings tab's frame** (`OptionsMedia` acquire → `lib.__PreloadFonts`, 20–150 ms est.). Move it to the scheduler's idle slot. | PanelMaster (rank 1); any Ka0s font picker | Fits PL-LK-150 (idle slot) |
| X-8 | **Skin picker first open** is estimated near or over 50 ms in the client (3.5 ms offline, 1 MB); cache the skin list and preview, pre-warm idle. | PFE (row 4), AbsorbTracker, KickCD | **New** (small) |
| X-9 | **Long `DebugLog:Report` writes land in one frame** (394 lines). A stepped append in the library console helps every addon's long report and diagnostics. | PrettyChat (row 1) | Fits PL-LK-149 (Stepper consumer) |
| X-10 | **IconBrowser's search box is hand-rolled** with its own clear mark and an undebounced `OnTextChanged` over tens of thousands of icon ids (`IconBrowser.lua:680`, `:693-698`). Move it onto `lib.SearchBox` (one "x", per ruling 3) with the debounce; give the first open a perf scenario. | QuickComms, OutfitterReborn, ConsumableMaster, ItemSearch, LootHistory | PL-LK-148 (+ #147/#149 for the scenario) |
| X-11 | **Verdict judge cost** (~20 ms a gear item on Forever with Pawn). | DropWatcher (ranks 2, 3, 10), ItemSearch (row 5) | PL-LK-152 |
| X-12 | **`ForeverDB.lua` (47 KB) and `RecipesForever.lua` (251 KB) parse in every addon on every client**, including Retail-only and non-consumer addons, through `LibKa0s.xml:14,16`. Parse cost only, under the loading screen. | RangeMaster, QuickComms, KickCD (noted) | **New**, low priority (consider client-gated XML or lazy members) |
| X-13 | **`RefreshAllPanels` scope.** PFE reads that hidden pages are only marked dirty (`Options.lua:1123-1137`); RangeMaster's audit asks for exactly that. Confirm the behaviour and document it in docs/api, so addons stop working around it. | RangeMaster, PFE | Check during PL-LK-149; doc only if already true |
| S-1 | **Standard §13: settings pages and report verbs are in scope** for "any frame ≤ 16 ms"; a window's §13 perf scenario is owed even under the §12 no-combat-path exemption or the §1 harness deviation. | BankLedger, PrettyChat, PanelMaster, every settings-heavy addon | PL-STD |
| S-2 | **Standard §13/§14: never stack work in the login, PEW or regen frame.** Observed: QuickComms' first surfaces build (31–38 ms), SkinTester's showroom in `OnEnable`, MultiMeters' window builds, PrettyChat's sample through the first-run picker, AuraMaster's font-primer apply-all after every loading screen, TradeCraft's and Item Search's regen-frame loads. | QC, ST, MM, PC, AM, TC, IS | PL-STD |
| S-3 | **Standard §14: login timers that walk SavedVariables are combat-gated.** BankLedger, DropWatcher and LootHistory run their prune/backfill timers without a combat check (cheap today, < 4 ms). | BL, DW, LH | PL-STD (and the addon hygiene items above) |
| S-4 | **Standard §13: test and sim mode starts are transitions.** CombatTrail's sample history (73–103 ms, 20 MB) and AuraMaster's test FULL (58.5 ms) are the two worst measured single frames outside the ForeverDB loads. | CT, AM | PL-STD |
| S-5 | **Kit: the mock understates frame and AceGUI cost by 2–30×.** The budget helpers should assert deterministic ceilings (widgets acquired, frames created, rows bound, API calls, bytes) and treat ms as a factor-scaled check, as 04_EXECUTION_PLAN.md says; the audits' widget counts are ready-made ceilings. | all | PL-LK-KIT |
| S-6 | **Kit static check scope.** Only ItemSearch and TradeCraft call `LoadAddOn`-class loads today (TradeCraft through `Classify:LoadSources` and `NS.ForeverDB.LoadFull`, not a bare `LoadAddOn`); the check must catch calls into the library's load functions, not only `LoadAddOn`/`C_AddOns.LoadAddOn`. AuraMaster's `Blizzard_AuraContainer` load at login is a legitimate exception. | IS, TC, AM | PL-LK-KIT |

## 7. Suggested M4 order

The repos are independent, so the order only matters for the lead's attention and for the library pieces each
needs:

1. **ItemSearch, TradeCraft** (scheduler consumers, the biggest felt hitches; need PL-LK-150).
2. **LootHistory, BankLedger, CombatTrail, CharacterLedger, DropWatcher** (measured 50–800 ms transitions over
   the player's own data; mostly CACHE work that needs no new library piece).
3. **AuraMaster, ConsumableMaster, OutfitterReborn, QuickComms, SkinTester, MultiMeters** (measured 16–60 ms
   rows; STEP work needs PL-LK-149).
4. **KickCD, PanelMaster, PFE, AbsorbTracker, RangeMaster, PGFE, PrettyChat, WhatGroup** (estimated or
   settings-only rows; mostly MEASURE, with fixes gated on the in-game timer or on X-1).
