# PL-AUD-BankLedger — perf audit (read-only)

Repo `../BankLedger` at `master` a515686 (clean; nothing modified). Clients: Retail + Forever (`## Interface: 120107, 16001`), so the offline runs used the default kit client.

## Summary

- **Windows:** the Ledger window (`BankLedgerWindow`) has two top tabs, History and Insights, and a shared filter bar. There is also the Current Banking Session window, the Export modal plus the library CopyWindow, and the row context menu. The skin picker, sim panel and debug console are library windows and are not audited here.
- **Large loads:** none. There is no LoadOnDemand dependency, no ForeverDB, and no embedded data of any size (the largest data file is `modules/SampleItems.lua` at 8 KB). The cost driver is the **size of the `BankLedgerDB.global.ledger` array**. Retention defaults to 30 days (`defaults/Global.lua:32`), but "Always" lets it grow without bound. Every view re-walks that array, often several times in one click.
- **Rows are virtualised.** History and Session use pooled rows over a FauxScrollFrame (`modules/LedgerTable.lua:848-879`, `modules/SessionWindow.lua:798-824`), so the paint is cheap. The cost is the work done **before** the paint: filter, decorate-sort, group, `Database:Stats`, `StorageStats`, and six option-list walks. All of it runs synchronously, every time, with nothing cached.
- **Over budget (measured offline):** at a 5,000-row ledger, four transitions exceed 16 ms: Insights first switch (97 ms), filter change on Insights (75 ms), group by Day (44 ms) and History-tab return (21 ms). Reopen sits at 17.8 ms and Export at 109 ms. At 20,000 rows nearly every transition is over and the first open is 116 ms. At 1,000 rows only Insights is over (35 ms first switch, 19.5 ms per filter).
- **Two root causes:**
  1. `os.date` is called once or twice per row in `Database:Stats` (`core/DatabaseStats.lua:140,147`) and in the group-by-Day arm (`modules/LedgerTable.lua:279-281`). It costs about 2.5 to 3.4 µs a call.
  2. Work is duplicated per transition: two `Stats` passes on the first Insights switch, a hidden History re-query on every Insights filter change, and `StorageStats` plus `RefreshFilterOptions` on every open and tab switch.
- **Search box:** one `lib.SearchBox`, in the window's filter bar. It has no clear control of its own. The bar's "Clear" button resets the whole tab view, not just the search text.
- **No `tests/perf.lua`.** It is ratified absent under the `performance-§12` no-combat-path exemption (`docs/performance.md`, `docs/testing.md:214`). The new frame budgets are about window transitions, not combat, so that exemption no longer covers them.

## Windows and transitions

| # | Window / transition | Trigger | What it does (file:line) | Pooled? | Repeated per open? |
|---|---|---|---|---|---|
| W1 | Ledger window, **first open** | `/bl`, launcher, keybind → `B:Show` (`modules/Browser.lua:1240`) | `EnsureFrame` (`:1004-1110`): title bar, tab strip, 2 panes, filter bar with 8 lib dropdowns, SearchBox and Autocomplete (`:888-909`), 4 buttons, 2 mode strips, footer, resize grip, skin. Then `RefreshFilterOptions` (6 full ledger walks, 4 sorts, `:629-638`), `ClearFilters`, and `UpdateDbSize` → `StorageStats` (a ledger walk that allocates a table per row, `core/Database.lua:713-740`). `BuildPane("History")` → `LT:Attach` (`modules/LedgerTable.lua:709-753`) → `Refresh`. Then `SelectTab(lastTab)` with prev==name repaints again (`:99-106`). **Counted:** 2× QueryList+sort, 2× RefreshFilterOptions, 2× StorageStats. | rows yes | frames built once |
| W2 | Ledger window, **reopen** | same | `SelectTab` same tab → `LT:Refresh` (QueryList + decorate-sort + group + bind), `RefreshFilterOptions`, `StorageStats`. No cache, even when the ledger has not changed since the last close. | yes | **yes, full** |
| T1 | Top tab → **Insights (first)** | tab click, `B:SelectTab` (`:108-129`) | `BuildPane` → `Insights:Attach` (`modules/Insights.lua:118-170`): scroll frame, cards, headers, dividers, strips, pools, then `Refresh` → `Database:Stats` + `Layout`. Then `SwapTabState` → `applyBaseline` → `ApplyFilterNow` → `ApplyFilter` (`:442-452`), which re-queries **hidden History** (`LT:SetFilter`) and runs **a second `Stats`**. Then `StorageStats`. **Counted:** Stats=2, QueryList=3, sort=1, StorageStats=1. | bars pooled (`W.NewPool`) | Attach once; Stats 2× |
| T2 | Top tab → **Insights (again)** | tab click | `ApplyView` → History re-query (hidden) + `Stats` + `Layout` + `StorageStats`. | — | yes |
| T3 | Top tab → **History** | tab click | `ApplyView` → `LT:Refresh`, then `RefreshFilterOptions` (6 walks) and `StorageStats`. | yes | yes |
| T4 | Filter dropdown (Date, Direction, Store, Quality, Type, Sub-type, Character) | menu pick → `ApplyFilterNow` (`Browser.lua:916-967`) | History tab: one `LT:Refresh`. Insights tab: `LT:Refresh` on the hidden table **and** `Stats` + `Layout`. Immediate by design ("C3", `:466-468`). | yes | — |
| T5 | Search keystroke | SearchBox `onChange` → `ScheduleApplyFilter`, 0.20 s debounce (`:479-488`) | Same as T4, once per burst. `searchClause` lowercases the text, and `textOK` runs per row (`core/Database.lua:588`). | yes | — |
| T6 | Autocomplete list | the same keystroke (library Autocomplete) | `B.SuggestNames` (`:576-590`): a full `QueryList` over the dataset with the text dropped, a dedupe, then a rank-sort of the top 8. **Not debounced.** It runs per keystroke if the library calls the provider per change. | lib | — |
| T7 | Group-by dropdown | `LT:SetGroupBy` (`LedgerTable.lua:348`) | Full `Refresh`. The **Day** arm calls `date()` twice per row (`:279-281`), `FormatDate` plus the ISO key. | yes | — |
| T8 | Column sort (header click) | `LT:SetSort` (`:328-346`) | Full `Refresh`: decorate-sort allocates a `{r,i,k}` per row (`:306-323`), and `GroupEntries` allocates a `{kind="row"}` per row (`:385-421`). The type/subtype/item keys call `:lower()` per row. | yes | — |
| T9 | Group fold/unfold (group header click) | `LT:ToggleCollapse` (`:353`) | Full `Refresh` (re-filter + re-sort), although only the collapsed set changed. | yes | — |
| T10 | Scroll | FauxScroll `OnVerticalScroll` → `LT:Bind` (`:848-879`) | Release all, acquire about 20 rows, and paint. `BuildHeaderCells` runs every scroll. | yes | — |
| T11 | Window fold/unfold (title bar) | `foldLayout` (`Browser.lua:739-752`) | Only shows and hides panes. On Insights, an unfold re-runs `Insights:Refresh` (full Stats). | — | — |
| T12 | Save / Reset / Clear view | bar buttons (`Browser_Views.lua:206-245`) | `ApplyView` → one `ApplyFilterNow` (T4 cost). | — | — |
| T13 | Ledger changed while window open | `LEDGER_CHANGED` → `B:OnLedgerChanged` (`Browser.lua:1270-1278`), and the `Insights:Enable` listener (`Insights.lua:727-740`) | History: `LT:Refresh`, `RefreshFilterOptions`, `StorageStats`. Insights: `Stats` + `RefreshFilterOptions` + `StorageStats`. `ENTRY_ADDED` is coalesced through a 0-s AceTimer (`:496-504`, `Insights.lua:706-717`), so while a bag is being emptied at the bank it costs one pass per frame of entries. | — | — |
| W3 | Session window | auto on bank open (`SessionChanged`), `/bl session` preview | `ensureFrame` (`SessionWindow.lua:638-790`). `Refresh` reverses the session list, which is session rows only, never the ledger (`:192-197`). `PruneMissing` walks the whole sink on each `LEDGER_CHANGED`, but only while the session has rows (`:173-188`). | yes | cheap |
| W4 | Export modal + CopyWindow | the bar's Export button (`Browser.lua:978-1001`, `Export.lua:476-490`) | Opening the modal is cheap. The **Copy** click builds the CSV (`Export.lua:66-86`) over `Database:Export` (a per-row copy, `Database.lua:626-638`) or over `OrderedFilteredEntries` (a full Refresh-equivalent), or `Stats` for Insights. Then the lib CopyWindow `SetText`s a string of several MB. | — | per click |
| W5 | Row context menu | right-click on a row (`LedgerTable.lua:1002-1050`) | Lazy frame and buttons, built once. Trivial. | — | — |
| S1 | Settings ▸ History tab (Blizzard panel) | panel render | `StorageStats` per render (`settings/Panel.lua:148-166`). Settings ▸ Filters: `IdList` candidates are memoised per ledger version (`Panel.lua:333-372`). | — | — |

## Large loads

| Load | When / trigger | In combat? | Size / cost |
|---|---|---|---|
| LoadOnDemand dependencies | none. The TOC has `OptionalDeps` only (Ace3, LSM, LDB, LibDBIcon, EllesmereUI). There is no `LoadAddOn` or ForeverDB anywhere outside libs and tests. | — | 0 |
| Embedded data | `modules/SampleItems.lua`: sample ids for test mode and the preview. | — | 8 KB |
| SavedVariables `BankLedgerDB.global.ledger` | the client parses it at login. About 192 B + strings per row (`Database.lua:712-724`), so ~300 B/row: 5k rows ≈ 1.5 MB, 20k rows ≈ 6 MB. | login (load screen) | client-side, unmeasured |
| Migrations `[2]` (one ledger walk, `core/Database.lua:109-116`) | once, on schema upgrade at `OnInitialize` | login | one walk (~1 ms at 20k, est.) |
| Login timer: `PruneOld` + `Backfill.Collect` | `ScheduleTimer(…, 5)` after the first `PLAYER_ENTERING_WORLD` (`core/BankLedger.lua:350-375`) | **yes**: an AceTimer that is not combat-gated, so a login into combat runs it mid-fight | **measured:** PruneOld 0.41 / 1.94 ms and Collect 0.67 / 2.88 ms at 5k / 20k. Both under the 5 ms step budget. |
| Bank-open snapshot / reconcile | `BANKFRAME_OPENED` and the guild vault hook → `L:Snapshot` (`modules/Ledger.lua:281-300`), with a debounced `L:Reconcile` (`:827`) | no (NPC interaction) | **estimated:** bags + bank + warband (~700 slots) 2-6 ms on Retail. It is out of window scope and there is no harness for it. |

## Search boxes

| Where | Kind | Own clear control | Settings page? |
|---|---|---|---|
| Ledger window filter bar, row 1, "Search items…" (`modules/Browser.lua:888-903`, seam `:203-209`) | `lib.SearchBox` (LibKa0s-Widgets), plus `lib.Autocomplete` (`:904-908`) | **None for the search text.** Escape and Enter only release focus (the library). The bar's **"Clear"** button (`:871-874`) is a *view reset*: filters, grouping, sort and search back to the saved view (`Browser_Views.lua:206`). It is not a search-box clear, so the "x" should be **added** and "Clear" **kept** as the view reset. That calls for a one-line owner confirmation that "Clear" is not an "own clear control" under the ruling. | no (window) |
| Settings ▸ Filters "Add an item by id, link or name" (`settings/Panel.lua:418`) | `O.IdList` add-box (library) | no | **yes**: it is an add box, not a search, and it gets no "x" |

No `SearchBoxTemplate`, and no hand-rolled EditBox used as a search box.

## Perf coverage

- **`tests/perf.lua` does not exist.** It is ratified absent under the `performance-§12` exemption: no combat path (`docs/performance.md` §"What the exemption means here", `docs/testing.md:211-217`). The runner records perf as a skip.
- The functional suites cover the behaviour of every transition (`test_browser.lua`, `test_browser_views.lua`, `test_ledgertable.lua`, `test_insights.lua`, `test_stats.lua`, `test_sessionwindow.lua`, `test_export.lua`), but **none of them asserts a cost or call count**.
- The §13 frame budgets are about window open and transition time, not combat, so the exemption does not cover them. A `tests/perf.lua` with kit budget helpers is owed. The scratch harness below is the template: it invents an N-row ledger and drives `B:Show`, `SelectTab`, `ApplyFilterNow`, `SetSort`, `SetGroupBy` and `Export:CSV`.

### Offline measurements

Scratch harness `/tmp/claude-1000/s/762094523420/scratchpad/audit-BankLedger/harness.lua` (plus `counts.lua` and `login.lua`). It loads the addon the way `tests/run.lua` does, with an invented ledger of N rows: 6 chars, 800 item ids, 60 days, 10% gold. Debounce timers are off so the work itself is timed. Lua 5.1.5 on WSL2. Mock frames are cheaper than real `CreateFrame`, so frame-creation rows **understate** in-game cost, while data rows are representative. Times are per call in ms.

| Row | N=1,000 | N=5,000 | N=20,000 |
|---|---:|---:|---:|
| W1 first open (History) | 9.8 | 34.0 | **116.4** |
| W2 close + reopen | 3.2 | **17.8** | **48.5** |
| ↳ `LT:Refresh` alone | 1.3 | 6.8 | **19.0** |
| ↳ `RefreshFilterOptions` | 0.6 | 3.1 | 9.0 |
| ↳ `StorageStats` | 0.8 | 3.7 | **16.2** |
| T4 Character → All (History) | 2.2 | 9.6 | **41.3** |
| T8 sort by item / by type | 2.1 / 1.9 | 11.8 / 8.3 | **42.0 / 44.5** |
| T7 group by Day | 8.8 | **43.7** | **173.9** |
| T7 group by Type & Sub | 2.5 | 12.7 | **46.8** |
| T10 scroll (one Bind) | 0.6 | 0.9 | 0.6 |
| T5 search apply ("inv") | 1.9 | 11.8 | **33.2** |
| T6 SuggestNames | 0.6 | 3.9 | 11.6 |
| T1 → Insights (first) | **35.2** | **97.1** | **284.5** |
| ↳ `Database:Stats({})` alone | 8.1 | **51.4** | **174.1** |
| ↳ `Insights:Layout` alone | 3.6 | 4.4 | 4.5 |
| T4 filter change on Insights | **19.5** | **75.0** | **233.8** |
| T3 → History | 6.3 | **20.5** | **63.6** |
| T2 → Insights (again) | 9.2 | **31.8** | **116.7** |
| T11 fold + unfold (History) | 0.3 | 0.4 | 0.3 |
| T13 LedgerChanged repaint (History) | 3.2 | 14.0 | **48.7** |
| W4 Export CSV, all rows (build only) | **19.2** | **109.1** | **425.5** |
| W3 Session window show | 0.9 | 1.7 | 1.8 |

Allocation is significant. T1 allocates 8 / 13.5 / 32.6 MB, an Insights filter 2.4 / 7.2 / 13.4 MB, and an Export at 20k 68.6 MB (all at N = 1k / 5k / 20k). GC pressure follows on the next frames.

`os.date` microbenchmark, 20k calls: `"%Y-%m-%d"` takes 49.6 ms and `"*t"` 67.1 ms, about 2.5 and 3.4 µs per call. `Stats` makes one of each per row (`DatabaseStats.lua:140,147`), and that alone is about 118 ms of the 174 ms at 20k.

## Over budget (ranked)

M = measured offline (harness); E = estimated. The budget is 50 ms for an open and 16 ms for a transition.

| Rank | Row | Cost | Budget | M/E | Cause |
|---|---|---|---|---|---|
| 1 | T1 Insights first switch | 35 / 97 / 284 ms | 16 | M | Attach + **2× Stats** + a hidden History re-query + StorageStats; `os.date` ×2 per row |
| 2 | T4/T5 filter or search on Insights | 19.5 / 75 / 234 ms | 16 | M | Stats (os.date per row) + hidden `LT:Refresh` + Layout, synchronous |
| 3 | W4 Export CSV (Copy click) | 19 / 109 / 426 ms, plus a multi-MB EditBox `SetText` | 16 | M (build) / E (SetText) | one-frame CSV build over every row; the decorate copy; the giant string into an EditBox |
| 4 | T7 group by Day | 8.8 / 44 / 174 ms | 16 | M | `date()` ×2 per row in the group arm |
| 5 | T2/T3 tab return (History ↔ Insights) | 21 / 64 ms (H), 32 / 117 ms (I) at 5k / 20k | 16 | M | full re-query + `RefreshFilterOptions` + StorageStats per switch; no cache by (filter, ledger version) |
| 6 | W1 first open | 34 ms @5k, **116 ms @20k** | 50 | M (data) / E (frames understate) | 2× Refresh/options/StorageStats; frame build of the filter bar |
| 7 | T13 live repaint while banking | 14 / 49 ms @5k/20k | 16 | M | full Refresh + options + StorageStats per coalesced burst |
| 8 | T8 sort, T4 History filter, T5 History search, T9 collapse | 8-12 ms @5k, 33-45 ms @20k | 16 | M | decorate-sort and per-row wrapper allocation; collapse re-filters and re-sorts |
| 9 | W2 reopen | 17.8 / 48.5 ms @5k/20k | 50 (open) / 16 (later frame) | M | repeats the full paint when the ledger version is unchanged |
| 10 | S1 settings StorageStats | 4.2 / 20.8 ms @5k/20k | 16 | M | per-row `strFields` table allocation (`Database.lua:715`) |

Within budget: scroll (T10), window fold (T11), the Session window (W3), the row menu, the login timer (<3 ms at 20k), and every row at N ≤ 1,000 except ranks 1-3.

## Fix list

1. **Day-key cache in `Stats` and the group-by-Day arm.** Compute the local-midnight bucket once per distinct day, `floor((ts + tzOffset) / 86400)`, and memo `date("%Y-%m-%d")`, `FormatDate` and the hour/weekday. Hour = `(ts + tzOffset) % 86400 / 3600`; weekday comes from the day number. This removes about 2 `os.date` calls per row, roughly 70% of `Stats` and 90% of group-by-Day. Pure, testable, verdict-neutral. (GC avoidance.)
2. **Single Stats per transition.** In `SelectTab` (`Browser.lua:108-129`), skip the `Insights:Attach`→`Refresh` when `SwapTabState` will paint anyway, or let `Attach` not refresh. In `ApplyFilter` (`:442-452`), do not `LT:SetFilter`→`Refresh` the **hidden** History table: store the filter and mark it dirty, and repaint on show. This halves T1 and T4 on Insights. (Lazy build + invalidation.)
3. **Cache by (ledger version, filter key).** Hold a `ledgerVersion` counter, bumped on `Add`, `LEDGER_CHANGED`, a dataset swap and a profile change. Cache `StorageStats` (bytes accumulate incrementally on `Add`), the six option lists (`RefreshFilterOptions`), the last `Stats` result per filter key, and the last filtered+sorted list per (filter, sort). A reopen or tab return with nothing changed then costs a Bind. (Lazy build + cache with invalidation.)
4. **Time-slice Stats and large Refreshes** with `lib.Stepper` (PL-LK-149) when N exceeds a threshold (~3k rows): accumulate in ≤5 ms steps behind a loading state on the Insights pane, using the `partial data first` cards. Cancel on a new filter or a tab change. (Stepped work + loading state.)
5. **Cheaper sort and group.** Sort an index array or reuse the decorate array (pool it across Refreshes), and pre-lower the sort keys once per ledger version (cache `e._lname`-style keys in a side table keyed by entry, never written to SV). `ToggleCollapse` should rebuild only the display list from the cached sorted groups, with no re-filter or re-sort. (GC avoidance + cache.)
6. **Export off the click frame.** Build the CSV in stepped chunks (Stepper) with a "Preparing…" state. For large exports, cap the CopyWindow at a page or offer the "current view" default. (Time-slice + loading state.)
7. **Debounce or limit `SuggestNames`.** Reuse the already-filtered `LT` list when only the text differs, or debounce at the 0.2 s filter cadence. (Debounce input.)
8. **`StorageStats` without per-row tables.** Inline the eight string-field adds (`Database.lua:713-724`) and keep a running total updated on `Add`, `Delete` and `PruneOld`. (GC avoidance; fixes S1 too.)
9. **Login timer combat gate:** defer `PruneOld`/`Backfill` while `InCombatLockdown()` to `PLAYER_REGEN_ENABLED`. It is cheap today (<3 ms at 20k), so this is hygiene under §14, not a budget breach.
10. **Add `tests/perf.lua`** with the kit budget helpers (PL-LK-KIT). Use an invented 5k-row ledger and assert ceilings on the counts recorded above (`Stats` calls per transition, QueryList calls, rows bound, KB allocated) and on ms × the kit factor. Cover W1, W2, T1-T5, T7, T8, T13 and W4. Amend `docs/performance.md` and `docs/testing.md`: the §12 combat exemption stands, and the §13 window budgets are wired separately.
11. **Search box:** adopt the library "x" when re-vendoring (PL-LK-148). Keep the bar's "Clear" as the view reset, and confirm with the owner that it is not the "own clear control" the ruling removes.
