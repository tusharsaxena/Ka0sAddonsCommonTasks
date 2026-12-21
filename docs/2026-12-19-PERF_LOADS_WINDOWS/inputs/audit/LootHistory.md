# PL-AUD-LootHistory: perf audit (read-only)

Repo: `../LootHistory` on `master` (2.1.0, `## Interface: 120107, 16001`, so dual-client), audited 2026-12-19.
Nothing in the repo was changed. The scratch harnesses are `/tmp/claude-1000/s/762094523420/scratchpad/audit-LootHistory/h.lua`
(synthetic: the test-mode sample of 318 rows, replicated) and `h2.lua` (the owner's own Forever
SavedVariables, read into memory only). Both load the addon through `tests/_kit/loader.lua` + `tests/wow_mock.lua`
in the same way `tests/perf.lua` does. All ms are **offline Lua 5.1 under the mock client**: they give orientation, not in-game
truth. Frame API calls are near-free in the mock, so in-game numbers will be at least these.

## Summary

- **No large load.** LootHistory has no LoadOnDemand dependency, does not touch ForeverDB (removed in
  the Item Search run, `core/DatabaseMigrations.lua:269`), and has no embedded data file. Its largest TOC file
  is `settings/Schema.lua` (72 KB of code). The only large thing is the account-wide history in SavedVariables.
  The owner's Forever store has **19,585 rows** (12 MB file); Retail's is 0.4 MB.
- **One big window, the Loot History browser, with 6 tabs, is over budget at the owner's size.** Its cost is the
  History pipeline (filter, then a decorated stable sort, then group), which runs over the **whole** history:
  - it runs on **every** tab switch (not only History);
  - it runs **twice** on a History select or open;
  - it runs on every search keystroke, sort or group change, settings change, resize and coalesced loot burst.

  On the owner's data:
  - first open: 101 ms;
  - tab switches: 41 to 153 ms;
  - search keystroke: 23 ms, plus 22 ms of autocomplete;
  - sort: 44 ms;
  - group: 117 ms;
  - a live loot repaint: 82 ms.
- The **Insights** tab adds `Database:Stats` over every row: 47 to 61 ms on the owner's data.
- The Farm windows (panel, sessions, details, offer), the toast preset picker and the Export modal are small. Every list in them is virtualised (`FarmList`), and their data is capped (session log ≤ 2000 lines).
- **Search box:** there is one, the browser's shared filter-bar box (a `lib.SearchBox`). The bar's **Clear** button resets every filter, not the box alone.
- **`tests/perf.lua` covers no window.** It runs 14 combat-path scenarios and pins bytes and scans; there is no first-open, repaint or transition scenario.

## Windows and transitions

| # | Window / transition | What it does (file:line) | Pooled / virtualised | Repeated per open? |
|---|---|---|---|---|
| W1 | **Browser first open** `B:Show` (`modules/Browser.lua:1283`) | `EnsureFrame` (`:891`) builds the frame, the title marks, the 6 tab buttons, the filter bar (two rows, ~10 dropdowns, the search box and autocomplete; `modules/BrowserFilterBar.lua:628`) and the footer. Then `BuildPane("History")` (`:270`) and `SelectTab(lastTab)` (`:325`); see T1 | History table: yes (FauxScroll + `rowPool`, `modules/BrowserTable.lua:967-1010`) | The frame is built once. The data work below runs on every open |
| T1 | **SelectTab** (any tab) `Browser.lua:325` | 1. `_restoreLive` → `ApplyView` (`modules/BrowserViews.lua:533`) → `SetCharSet` (`:400`) → `ApplyFilter` (`:221`) → `BrowserTable:SetFilter` → **History `Refresh`** (`modules/BrowserTableGroup.lua:217`: `QueryList` + `SortRecords` + `GroupRecords`, over the whole history, **on whichever tab is selected**)<br>2. `ApplyTabFilters` → `RefreshFilterOptions` (`Browser.lua:484`: 7 option builders, each over the whole dataset)<br>3. The tab's `refresh`<br>4. `UpdateFooter`<br>5. `UpdateDbSize` → `Database:StorageStats` (`core/Database.lua:840`: one byte-estimate pass over every row) | n/a | Yes, on every switch |
| T1a | → History | Step 3 is `BrowserTable:Refresh` + `RefreshFilterOptions` **again** (`Browser.lua:620`). In the client, `ApplyView`'s `SetText` on the search box (`BrowserViews.lua:543`) also fires `OnTextChanged`, which runs `onSearchText` and so `ApplyFilter`: a likely **third** rebuild (estimated; the mock does not fire it) | rows pooled, visible slice only | Yes |
| T1b | → History Insights | `Analytics:Refresh` (`modules/Analytics.lua:122`) runs `Database:Stats(filter)` (`core/Database.lua:710`, one pass with many accumulators), then `UpdateCards` + `Layout` → `LayoutCharts`. The 35 widget pools are released and re-acquired (`Analytics.lua:632`) | pooled (35 pools) | Yes |
| T1c | → Timeline | `TL:Refresh` (`modules/Timeline.lua:295`): `TM.Build` over the daily rollup for one thing, then `chart:SetData` (LibKa0s LineChart, LTTB) | pooled strip and legend | Yes |
| T1d | → Holdings | `HT:Refresh` (`modules/HoldingsTab.lua:711`): `BuildModel` over `db.global.holdings`. Then it binds **every** line, so it is pooled but **not virtualised** (`:720-735`) | pooled, not virtualised | Yes |
| T1e | → Farm / Farm Insights | `FT:Refresh` (`modules/FarmTab.lua:427`, FarmList, virtualised); `FV:Refresh` (`modules/FarmInsightsView.lua:420`) | virtualised | Yes |
| T2 | Search keystroke | `onSearchText` (`BrowserFilterBar.lua:663`) → `ApplyFilter`, which is the full History pipeline, **not debounced**. The Autocomplete hook then calls `B.SuggestNames` (`:124`), which re-filters the dataset with the text set aside and ranks names | n/a | Every key |
| T3 | Header sort / Group dropdown | `SetSort` / `SetGroupBy` (`BrowserTableGroup.lua:111,132`) run the full pipeline. `SortRecords` (`:88`) allocates one deco table per row | n/a | Every click |
| T4 | Scroll | `Bind` alone (`BrowserTable.lua:967`): only the visible slice | yes | Cheap (3 ms) |
| T5 | Resize stop | `onResizeStop` → `BrowserTable:Refresh` (`Browser.lua:1048-1051`): the full pipeline, although a `Bind` would do | n/a | Every resize |
| T6 | Fold / unfold | `onFold` / `foldChanged` (`Browser.lua:726-748`). An unfold refreshes the shown tab | n/a | Every unfold |
| T7 | Live: `RECORD_ADDED` (0.2 s coalesce) / `HISTORY_CHANGED` | `OnHistoryChanged` (`Browser.lua:1385`): the History `Refresh` (when History is shown), `RefreshFilterOptions` and `StorageStats`. Analytics has its own coalesced refresh (`Analytics.lua:271-284`). The window is non-secure and can be open **in combat**, through a boss kill | n/a | Every loot burst |
| T8 | Settings change while shown | `OnSettingsChanged` (`Browser.lua:1358-1382`) re-applies the quality floor, then `ApplyFilter`, which is the full History pipeline. A slider drag fires it on every tick | n/a | Every set |
| T9 | Save / Reset / Clear | `ApplyView` (T1 step 1): one or two pipeline runs | n/a | Every click |
| W2 | Export modal (`modules/Export.lua:434`) | Opens in under 1 ms. The data is built on the format click: "All data" CSV over every row | n/a | On click |
| W3 | Farm panel HUD (`modules/FarmPanel.lua:467`, `:781`) | A fixed set of numbers. Toggle: 2 to 3 ms | n/a | No |
| W4 | Farm sessions (`modules/FarmSessions.lua:368`, `:475`) | `SessionEntries` + `FarmList:SetData` (sorted) | virtualised (`modules/FarmList.lua:410-422`) | Per show |
| W5 | Farm details, 7 tabs (`modules/FarmDetails.lua:913`, `:1107`; `SelectTab` `:1077`) | `listFor` (`:872`) builds the tab's FarmList lazily on first select. `bindTab` (`:1027`): the Log tab reverses ≤ 2000 packed lines, the Kills tab is `FarmKillsView` | virtualised | Lists cached; the data is re-bound per select |
| W6 | Farm offer popup (`modules/FarmOffer.lua:201`); toast preset picker (`settings/ToastPresetPicker.lua:296`, first run) | Small fixed popups, built once | n/a | No |
| W7 | Row right-click menu (`BrowserTable.lua:1137`) | One frame, built once | n/a | No |
| W8 | Library windows: icon browser (`core/IconBrowserSetup.lua`; `IB:New` on the first icon pick in the Tooltip settings page, with `LibKa0s icons: all`), the sim panel, the perf step panel, the debug console | Owned by LibKa0s, so they belong to its audit | n/a | n/a |

## Large loads

| Load | Size | When / trigger | In combat? | Cost |
|---|---|---|---|---|
| LoadOnDemand dependencies | **none** (the TOC has `OptionalDeps` only) | none | none | none |
| ForeverDB / QuestieDB | **not used** (removed: `core/DatabaseMigrations.lua:269`, the ForeverDB tooltip lines) | none | none | none |
| Embedded data | none. Code files only; the biggest is `settings/Schema.lua` at 72 KB | load | no | negligible |
| `LootHistoryDB.global.history` | owner Forever 19,585 rows (12 MB SV); Retail 0.4 MB | Walked in full by every browser transition (above) | **yes**, while the window is open (T7) | see the Over budget table |
| Login deferral (`core/LootHistory.lua:179-199`) | `PruneOld` (one pass, builds a kept array), `RepairBoundStates` (≤ 200 candidates per pass, `core/Database.lua:25`), `Rollup:SeedOnce/Prune` at +5 s; a second repair at +20 s; `Reconciler:LoginScan` at +3 s | `NS.After` timers, **not combat-gated** (the Reconciler's flush is gated) | could be | Measured: `PruneOld` 3.7 ms, a repair pass 3.1 ms, `Rollup:Prune` 0.0 ms. All under budget |
| Export "All data" | every row | click | yes (user action) | **Measured: 60 ms, 54 MB of garbage** |

## Search boxes

| Where | Kind | Own clear control | Settings page? |
|---|---|---|---|
| Browser filter bar, shared by all 6 tabs (`modules/BrowserFilterBar.lua:675`, through `NS.MakeSearchBox`, `core/WidgetsSetup.lua:152`) | `lib.SearchBox` with `owner`, plus `NS.MakeAutocomplete` hooked on it (`:684`) | **None that clears only the box.** The bar's **Clear** button (`:805`, `B:ClearFilters` → `BrowserViews.lua:603`) returns every filter, the group and the sort to the tab's saved view. It is a view reset, so keep it (ruling input for M4). Escape and Enter only clear focus | No: a window |
| Fallback `makePlainSearch` (`BrowserFilterBar.lua:497`) | A hand-rolled `EditBox`, used only when the Widgets shell has no `SearchBox` (degraded install) | none | No |
| Settings `EditBox` rows (`settings/SchemaGeneral.lua:344,349`, `settings/PanelToast*.lua`) | AceGUI text fields, not search boxes | none | Yes, so out of scope |
| Icon browser search | the library's own | the library's | n/a (LibKa0s) |

## Perf coverage

`tests/perf.lua` exists (318 lines; it runs outside the green gate). It ran green on both kit clients today: the 14
combat-path scenarios, each with a bytes ceiling and a scan pin (for example `reconcileCleanBags` 118120 B/iter at 0.20 ms, `tallyItemCold`
102920 B/iter at 0.46 ms, `tooltipBlockReplay` 0 B at 0.95 ms). **No scenario covers a window**: no browser open, no tab
switch, no sort, search, group, live repaint, Insights stats, Holdings refresh or Farm window. `tests/test_perf.lua`
is the bucket-wiring unit test. The Timeline double render on resize is an accepted cost (`docs/performance.md`).

## Over budget (ranked)

M is measured offline with the scratch harness. "own" is the owner's Forever data, 19,585 rows; "syn" is 20,000
synthetic rows, all on the current character. E is estimated.

| Rank | Row | Budget | Figure | M/E |
|---|---|---|---|---|
| 1 | Tab → Holdings (first) | 16 | own **153 ms**, 32 MB (History rebuild for all characters, plus the Holdings row builds) | M |
| 2 | Tab → History (from Insights / again) | 16 | own 101 to 124 ms, 18 MB; syn 141 to 155 ms (two rebuilds + 2× options + StorageStats) | M |
| 3 | Tab → Insights (all characters) | 16 | own 111 ms; syn first 260 to 270 ms, 26 MB | M |
| 4 | History Group by zone / none | 16 | own 117 ms, 18 MB; syn 76 to 106 ms | M |
| 5 | Browser first open (History) | 50 | own 101 ms (current char) and 115 ms on reopen; syn 226 to 240 ms, 24 MB | M |
| 6 | Live repaint, `OnHistoryChanged` (in combat possible) | 16 | own 82 ms; syn 78 to 85 ms. With Insights shown, add ~61 ms (`Analytics:Refresh`) | M |
| 7 | Tab → Timeline / Farm / Farm Insights | 16 | own 41 to 50 ms; syn 67 to 97 ms. Almost all of it is the History rebuild these tabs do not show | M |
| 8 | Insights scope or filter change | 16 | own 110 ms (`ApplyFilter` + `Stats` 47 to 61 ms) | M |
| 9 | Unfold (Insights shown) | 16 | syn 73 ms | M |
| 10 | Header sort | 16 | own 44 ms, 8.5 MB; syn 37 to 50 ms | M |
| 11 | Search keystroke + autocomplete | 16 | own 23 to 37 ms + 22 ms `SuggestNames` per key | M |
| 12 | Resize stop | 16 | ≈ one `Refresh` (own 30 to 57 ms) | E (from M) |
| 13 | Settings change while the window is open (`OnSettingsChanged`) | 16 | ≈ one `Refresh`, on every slider tick | E |
| 14 | Export "All data" | 16 | 60 ms, 54 MB | M |
| 15 | `StorageStats` / `RefreshFilterOptions` alone | 16 | 19 / 17 ms each (both run on every transition) | M |
| 16 | Holdings refresh at the owner's 177 lines | 16 | 10.7 ms. Under budget now, but it binds every line, so it grows with item count | M |
| — | Scroll `Bind`, Farm windows, Farm panel, Export open, prune, repair | | all ≤ 4 ms | M |

At 2,000 rows almost everything is under budget. Only Insights first (45 ms) and the first open (32 ms) come close. The
problem scales with the size of the history.

## Fix list

1. **Stop rebuilding the History table off the History tab** (ranks 1, 3, 7). `ApplyFilter`
   (`BrowserViews.lua:221`) should push to `BrowserTable` only when History is the active tab (or mark it dirty).
   The footer's "Showing X of Y" should come from the active tab's own count, or from a lazy count. Lazy build plus a dirty flag.
2. **One pipeline run per transition** (ranks 2, 5, 9). `SelectTab` should not refresh again after `ApplyView` has already
   refreshed. Collapse it to a single deferred refresh, guarded so that the client's `SetText` → `OnTextChanged` echo
   (`BrowserViews.lua:543`) is ignored. Call `RefreshFilterOptions` once, not twice.
3. **Cache the display list** keyed by (dataset revision, filter, sort, group): reopen, re-select and resize
   reuse it. Resize should call `Bind`, not `Refresh` (`Browser.lua:1051`). This is lazy build plus a cache with invalidation on
   `RECORD_ADDED` and `HISTORY_CHANGED`.
4. **Cheaper sort, less garbage** (ranks 4, 10): pack the keys instead of building one table per row.
   - Build a reused parallel key/index array.
   - Stock date-descending is the store order reversed: no sort at all.
   - Make the sort stable on the index with no closure per call.
   - Group by bucketing in one pass.

   GC avoidance.
5. **Incremental live update** (rank 6). On `RECORD_ADDED`, append the new rows that match the filter into the cached
   list where the sort allows it (date, the default), or mark it dirty and rebuild on the next idle or out-of-combat frame.
   Do not run `StorageStats` or option rebuilds per burst.
6. **Maintain `StorageStats` bytes and the filter-option sets incrementally** (rank 15). Bump them on `Database:Add`
   and recompute them only on delete, prune or blacklist (`HISTORY_CHANGED`). Each option builder then reads a
   set instead of walking 20k rows. Lazy build plus a cache.
7. **Insights `Database:Stats`** (ranks 3, 8). Cache per (revision, filter). For a cold build, time-slice it through
   `lib.Stepper` (≤ 5 ms a step), with a loading state on the cards, and paint the partial totals first.
8. **Debounce the search** (rank 11): ~150 ms for the filter. Autocomplete should reuse the filtered set of the
   previous keystroke, narrowing it when the text grows.
9. **Holdings virtualisation** (rank 16, preventive): bind only the visible slice, as History and FarmList already do.
10. **Idle pre-warm** (rank 5). After the login deferral, out of combat, build the History display list and the
    option sets with the stepper, so the first open is a `Bind` (≤ 50 ms).
11. **Export "All data"**: build the rows through the stepper behind a "Preparing…" state.
12. **`tests/perf.lua`**: add window scenarios through the PL-LK-KIT helpers over an invented 20k-row
    fixture (replicated test sample, as in this audit's `h.lua`):
    - first open;
    - each of the 6 tab switches;
    - sort, group and a search keystroke;
    - `OnHistoryChanged`;
    - Insights refresh;
    - Holdings refresh;
    - each with bytes and rows-built ceilings.
13. **Search clear icon** (PL-R): the box gets the library's "x" through `NS.MakeSearchBox`. The **Clear**
    button stays, because it resets the view, not the box. The lead should confirm this against the owner's ruling.
