# PL-AUD-DropWatcher: perf audit (read-only)

Repo `../DropWatcher` @ `master` (clean, v2.1.0, LibKa0s vendored). TOC `## Interface: 120107, 16001`, so it is dual-client and the runs used the default (Retail) kit client. Nothing in the repo was changed. The scratch harnesses are `/tmp/claude-1000/s/762094523420/scratchpad/audit-DropWatcher/h.lua` and `h2.lua`. They load the addon through `tests/loader.lua` the same way `tests/perf.lua` does and time with `os.clock()`.

**How to read the numbers.** Every "measured" figure is offline Lua 5.1 against `tests/wow_mock.lua`. In the mock, frame calls are Lua functions, so painting (SetText, SetPoint, pool acquire) probably costs more offline than in the client. Pure Lua walks (entries, Insights compute) should be roughly the same in game. Runs were noisy (±30%), so ranges are quoted.

## Summary

- **Windows:** one main window (`DropWatcherFrame`) with three top tabs: Drops, History and Insights. It has two layouts (full and compact), a fold, and a docked Rolls panel and Offer panel. There is also an inline detail card per row, a History card, a message editor popover, a roll-popup side card, the upgrade toast, LibKa0s's sim panel and the debug console.
- **Large loads:** none. There is no LoadOnDemand dependency and no ForeverDB use (the DetailCard ForeverDB hook is retired, `modules/DetailCard.lua:34`). There is no embedded data file over 72 KB (`modules/TestData.lua`). The one large SavedVariables structure is the History log: up to 5,000 drops (`modules/History.lua:127-128`).
- **Over budget, all in transitions and repaints, not in first open:**
  - Neither row table is virtualised: Drops repaints every row of every open group, and History walks the whole kept log.
  - Every bus message, search keystroke or filter pick repaints the active tab synchronously.
  - Insights recomputes from the whole log on each filter pick.
  - Gear-change and reload re-judges run in one frame. They become severe on Forever with Pawn (LibKa0s#152).
- **First open is within budget:** an empty build plus paint measured 10–14 ms.

## Windows and transitions

| # | Window / transition | What it builds, loads or scans | Rows pooled / virtualised | Repeated per open? |
|---|---|---|---|---|
| W1 | Main window, first `NS.ShowWindow()` | `build()` `modules/Window.lua:502-535`: the frame, title bar, body, tab strip, one pane per tab (placeholder only, `modules/WindowTabs.lua:165-176`), the filter bar (5 dropdowns and the search box, `modules/WindowFilterBar.lua:722-731`), footer, test and sim strips, resize grip and fold; then `SelectTab(activeTab)` builds the active tab's body only (lazy, `WT.BuildPane`, `modules/Window.lua:697`). **Measured 10–14 ms** (empty feed). | n/a | No: built once (`ensureFrame`). A re-show measured 0.2–0.5 ms. |
| W2 | Drops tab repaint (`WG refresh`, `modules/WindowGroup.lua:1131-1144`) | `WC.Entries` over the feed groups (`modules/WindowCells.lua:1179`; measured **1.3 ms** for 200 drops), then `ReleaseAll` and re-acquire plus a full paint of **every** row of every open group (`drawEntries` `modules/WindowGroup.lua:1079-1100`), glow stop, compact cards, drops strip. Feed cap is 200 drops (`modules/LootFeed.lua:92`). **Measured 37–67 ms at 200 rows in one open group** (paint ≈ 0.2+ ms/row in the mock). Typical: only the newest group is open by default, so 5–50 rows. | Pooled, **not virtualised**: all rows painted, off-screen too | Yes, every repaint. |
| W3 | Repaint triggers | `DropAdded`, `DropUpdated`, `GearChanged`, `TradeTimerExpiring` and `AskStateChanged` coalesce to one `Window.Refresh` on the next frame (`scheduleRepaint` `modules/Window.lua:649-652`, listeners `:1054-1075`). Player clicks repaint at once (`repaint` `:637`). The footer ticker (5 s) and the countdown ticker (1 s) repaint only the footer and the countdown cells (`:313-321`, `:674-679`, `WG.TickCountdowns`). | | Whole-tab repaint per burst frame; loot bursts can fall in combat. |
| W4 | Search keystroke / filter pick | `NS.MakeSearchBox` `onChange` calls `FB.Set` (`modules/WindowFilterBar.lua:700-703`, `:292-302`), which calls `Window.OnFilterChanged`, which repaints synchronously (`modules/Window.lua:728-730`) on **every keystroke**, with no debounce. **Measured on Drops (200): 13–44 ms per keystroke; on History (5,000): 69 ms.** | | Yes. |
| W5 | Top tab switch (`Window.SelectTab`, `modules/Window.lua:687-701`) | Shows the pane, builds its body on first show, then runs a full `Window.Refresh`. **Measured: to Drops (200) 35–54 ms; to History first 85–110 ms, then 42–48 ms; to Insights first 50–90 ms, then 0.1–0.3 ms (cached).** | | The body is built once; the refresh is repeated. |
| W6 | History tab repaint (`modules/WindowHistory.lua:649-663`) | `WH.Entries` (`:293-315`) walks **all** kept groups and turns **every** entry into a drop record (`WH.AsDrop`), filters it and sorts each group (`visibleDrops` `:260-272`), even under collapsed headers (for the header counts). Then it paints a pooled frame for every header and every row in an open group (`drawEntries` `:603-622`). **Measured 37–48 ms per repaint at 5,000 kept** (one group open). Compact layout: **56–64 ms**. Repaints on `HistoryChanged` (next frame, `:686-693`), which fires on every recorded drop. | Pooled, **not virtualised** | Yes, every repaint. |
| W7 | History: Expand all (`WH.FoldAll`, footer mark) | Opens every group, so every kept entry becomes a row frame. **Measured 300–800 ms for 500 rows** (frame creation), then 50–63 ms per repaint. At the 5,000 ceiling the mock ran out of its 2 GB bound: expect several seconds and roughly 5,000 row frames held for the session. | Not virtualised | Frames are created once and kept in the pool. |
| W8 | Insights tab (`modules/WindowInsights.lua:316-337`) | Compares a cache key (good: a re-show or tab return is 0.1–0.3 ms). On a key miss, `compute` (`:202-217`) does `IF.Rows` over **every** kept drop, then Normalize, Filter, Period and `InsightsStats.Compute`, then a chart layout (`:294-314`, ReleaseAll plus a re-layout of the cards and sections). **perf.lua `insightsCompute`: 32.9 ms per pass, 4.96 MB allocated per pass** at 5,000 drops. **Measured filter pick 26–31 ms, Reset filters 52–61 ms, first open 50–90 ms.** `HistoryChanged` while on screen is settled by a 1.5 s timer (`:376-388`, `C.INSIGHTS_SETTLE`). | Charts pooled (`ctx:ReleaseAll`) | Only on a key change (cached). |
| W9 | Full ↔ compact layout (`NS.SetWindowMode`) | Re-anchors the chrome and repaints the active tab as cards (`modules/CompactGroup.lua:829`, `:902-961`). **Measured 61 ms switching with Drops at 200; compact repaint 30–50 ms.** | Cards pooled, not virtualised | Yes. |
| W10 | Fold / unfold | `paintMinimized` → `fold:Apply()` (`modules/Window.lua:589-604`), then a repaint. Folded, the body is skipped. | | Cheap folded; unfold pays one repaint (W2/W6). |
| W11 | Drops row detail card (`WG.ToggleExpand`, `modules/WindowGroup.lua:218`; `modules/DetailCard.lua:123-230`) | Builds the card frame once, then paints its chips, boxes and reasons, then a full Drops repaint. **Measured 78–96 ms per toggle with 200 rows** (most of it the W2 repaint). The History card (`modules/HistoryCard.lua`) works the same way on W6. | | Card built once; repaint repeated. |
| W12 | Offer panel ("Who could use this?", `OP.Open` `modules/OfferPanel.lua:481`, build `:284`) | A docked frame, scroll and rows, one per group member, from inspected gear. **Measured first open 48.5 ms** (mostly the shared window repaint); refresh 0.13 ms. | Pooled rows | Built once. |
| W13 | Rolls panel (`modules/RollsPanel.lua:541`, `RP.Refresh` `:849`) | A docked panel, one block per watched roll, rows from pools; it keeps rows while a roll reads the same. **perf.lua `rollsPanelRaid`: 1.28 ms, 79 KB per refresh** (6 rolls × 40 players). | Pooled, rows kept | Fine. |
| W14 | Roll popup side card (`modules/RollPopup.lua:271`) | A small card per GroupLootFrame. `NS.LootFeed.JudgeMe(facts)` runs once per rollID (cached, `:49`, `:230`). | | On Forever with Pawn, each new gear roll is one ~20 ms judge (LibKa0s#152). |
| W15 | Message editor popover (`modules/DetailCard.lua:700-740`) | A multi-line EditBox for the whisper text. Not a search box. Built on first use. | | Cheap. |
| W16 | Upgrade toast, sim panel (LibKa0s), debug console / diagnostics, the settings panel (LibKa0s schema) | Small, library-built or event-driven. Nothing found walking big data on open. | | Not measured. |

## Large loads

| Load | When / trigger | In combat? | Size / cost |
|---|---|---|---|
| LoadOnDemand addons | none. OptionalDeps are only Pawn, CanIMogIt, Ace3 and libs, EllesmereUI (`DropWatcher.toc`). No `LoadAddOn` call and no ForeverDB. | n/a | n/a |
| Addon code at load | Loading screen | no | Measured 190–235 ms offline to compile and run every file, libs included. Largest data-like file `modules/TestData.lua` 72 KB; locales 60 + 44 KB. `media/screenshots` is 282 MB on disk but never loaded by the client (packaging only). |
| `OnInitialize` / `OnEnable` | PLAYER_LOGIN | no | Measured 0.9 ms and 2.4 ms. |
| History retention prune (`R.LoginPrune`, `modules/HistoryRetention.lua:196-215`) | A timer `CLEANUP_DELAY` = 5 s after the first PLAYER_ENTERING_WORLD (`:48`) | **can** (no combat guard) | One walk over ≤5,000 entries; estimated ≤3 ms. |
| Feed restore after `/reload` (`FR.Run`, `modules/FeedRestore.lua:123-136`) | First PLAYER_ENTERING_WORLD with isReloadingUi | possible (a reload in combat) | Walks the log for this session's groups, then **re-judges up to 200 drops in one frame** through `LF.Restore`. Offline measured 47 ms for 200 adds (`LF.Add`, mock scorer). **On Forever with Pawn, estimated ~20 ms per gear drop:** 30 drops ≈ 0.6 s, 200 ≈ 4 s. |
| Gear-change re-judge (`LF.OnGearChanged`, `modules/FeedRejudge.lua:242-252`) | `GEAR_CHANGED` from the Verdict onChange (`core/VerdictSetup.lua:179`): equip, spec or scale changes | **yes** (weapon or trinket swaps) | Re-judges every live drop in one frame. Offline measured 4.5–5.5 ms for 200 (mock scorer). **On Forever with Pawn, estimated N_gear × ~20 ms:** 50 drops ≈ 1 s. |
| Inspect re-judge (`LF.OnInspectDone`, `:165-178`) | Each INSPECT_DONE | yes | The looter's drops only: small. On Forever with Pawn, ~20 ms per gear drop. |
| Per drop judge (`LF.Receive` → FeedJudge, `modules/FeedJudge.lua:38`) | Each loot line | yes | Offline about 0.23 ms per drop. On Forever with Pawn, about 20 ms per gear drop, so a boss's 5–6 drops in one frame ≈ 100+ ms. |
| Insights compute garbage | Each Insights key miss | yes | 4.96 MB allocated per pass (perf.lua): GC pressure after every filter pick. |

## Search boxes

| Where | Kind | Own clear control | Panel or window |
|---|---|---|---|
| Main window filter bar, `buildSearch` `modules/WindowFilterBar.lua:699-713` | `lib.SearchBox` through `NS.MakeSearchBox` (`core/WidgetsSetup.lua:66-72`, `W.SearchBox` with `owner`); hint "Filter looter or item…"; hooks OnEditFocusLost for a debug line | **None.** No Clear button or keybind next to it, so #148's "x" adds the control with nothing to remove. Compact layout: the box sits behind the Filters button (`modules/CompactChrome.lua`). | Window (Drops and History; the Insights tab has its own bar and no search). |
| `modules/DetailCard.lua:713` | Hand-rolled multi-line `EditBox`, the whisper editor | n/a (not a search) | Window popover. |
| `settings/SchemaRows.lua:235` | AceConfig `EditBox` row | n/a (not a search) | Settings page: never gets the "x". |

## Perf coverage (`tests/perf.lua`, exists, 347 lines)

The latest run passed with no failures (bounded):
```
refreshCaptureOff            1000     0.09948       0.00     11216.0
refreshCompactCaptureOff     1000     0.10619       0.00      6864.0
showDecisionStoodDown        1000     0.00035       0.00         0.0
parseCaptureOff              1000     0.01218       0.00       664.0
insightsCompute                20    32.94365       0.00   4957904.0
rollsPanelRaid                200     1.27542       0.00     79488.0
```
- **Covered:** the main window's repaint with an **empty** feed (full and compact), byte ceilings and zero-overhead pairs only; the stood-down show decision; the loot parser; the Insights pure compute at the ceiling; the Rolls panel raid refresh. These are byte ceilings, not time ceilings.
- **Not covered:** first open (build); Drops with a populated feed; the History tab; Expand all; tab switches; full ↔ compact; detail card expand; Offer panel open; search keystroke; Insights first open, filter pick and layout; gear and inspect re-judge; feed restore; retention prune.

## Over budget (ranked)

M = measured offline (mock), E = estimated.

| Rank | Row | Cost | Budget broken | Fix |
|---|---|---|---|---|
| 1 | History **Expand all** at the ceiling (W7) | M 300–800 ms for 500 rows; E several s and ~5,000 frames at 5,000 | transition 16 | Visible-rows-first virtualisation (a fixed row pool over a scroll offset), so frames ∝ viewport. |
| 2 | **Gear-change re-judge** on Forever with Pawn (FeedRejudge `:242`) | E N_gear × 20 ms in one frame (≈1 s at 50) | frame 16, can be in combat | After LibKa0s#152 caching, a time-slice at ≤5 ms a step through the LibKa0s stepper; repaint after each step or at the end. |
| 3 | **Feed restore** after `/reload` on Forever (FeedRestore `:130`) | E 0.6–4 s; M 47 ms offline at 200 | load / frame | Restore the records unjudged first (partial data plus a "judging…" state), then judge in stepped slices ≤5 ms; never in the PEW frame. |
| 4 | History tab repaint (W6) on `HistoryChanged`, a tab switch or a filter | M 37–48 ms (compact 56–64) at 5,000 | transition / any frame 16 | Cache the AsDrop records and per-group counts, keyed by a log revision plus the filter signature. On a change, rebuild only the changed group. Virtualise rows. |
| 5 | Search keystroke (W4) | M 13–44 ms Drops 200; 69 ms History | frame 16 | Debounce `onChange` (~150 ms) before `FB.Set`, plus the virtualisation from rows 4 and 6. |
| 6 | Drops tab repaint at a big open group (W2, W3, W5, W11) | M 37–67 ms at 200 rows | any frame 16 | Virtualise: paint only the visible rows (pool ≈ viewport/row height). Also repaint only the changed row on `DropUpdated(id)` instead of the whole tab. |
| 7 | Insights filter pick / Reset (W8) | M 26–31 ms / 52–61 ms; 4.96 MB garbage | transition 16 | Cache `IF.Rows(groups)` by log revision (only the filter moved), so a pick runs Filter + Stats only. Pack row fields to cut the garbage. Also measure layout. |
| 8 | Insights first open (W8) | M 50–90 ms | first open 50 | Idle pre-warm of Rows + compute after login (out of combat), or a stepped compute with a loading state. |
| 9 | Full ↔ compact switch (W9) | M 61 ms; compact repaint 30–50 ms | transition 16 | Same as rank 6 (virtualised cards). |
| 10 | Per-drop judge on Forever with Pawn (FeedJudge; W14 roll popup) | E ~20 ms per gear drop; boss loot ≈ 100+ ms | frame 16, in combat | LibKa0s#152 (worn-score and scorer cache); queue judges at ≤5 ms a step. |
| 11 | Offer panel first open (W12) | M 48.5 ms (mostly the shared repaint) | at limit | Resolves with rank 6. |

First window open (W1, 10–14 ms), Rolls panel (1.3 ms), retention prune (est. ≤3 ms) and the footer and countdown tickers are within budget.

## Fix list

1. **Virtualise the Drops and History tables, and their compact cards.** Paint only visible rows from a fixed pool; this also bounds Expand all's frame count. On `DropUpdated(id, cause)`, paint only that row (ranks 1, 4, 6, 9, 11).
2. **Cache History entries.** Keep AsDrop records and per-group counts keyed by a log revision (bumped by `changed()` in `modules/History.lua:614-616`) plus the filter signature. Rebuild only the group a record touched (rank 4).
3. **Debounce the search box's `onChange`** before `FB.Set`, about 150 ms. A dropdown pick still repaints at once (rank 5).
4. **Insights:** cache `IF.Rows` per log revision and run only Filter + Stats on a filter pick. Pack rows to cut 4.96 MB per pass. Add an idle pre-warm after login, out of combat (ranks 7, 8).
5. **Stepped judging** through the LibKa0s stepper (≤5 ms a step) for `OnGearChanged`, `FR.Run` (reload restore, partial rows first with a judging state) and loot bursts. Adopt LibKa0s#152's caches when they land (ranks 2, 3, 10).
6. **Perf scenarios with time and byte ceilings:**
   - first open (build);
   - Drops at 200;
   - History at 5,000 (repaint, Expand all);
   - each tab switch;
   - full ↔ compact;
   - detail card;
   - Offer panel open;
   - search keystroke;
   - Insights first open, pick and Reset;
   - OnGearChanged and FR.Run with a slow stand-in scorer (~20 ms per gear item) to model Forever with Pawn.
7. **#148:** the filter-bar `NS.MakeSearchBox` gets the library "x" with no extra code. There is no own clear control to remove.
8. **Scheduler (#150):** nothing to adopt. DropWatcher loads no ForeverDB and no LoadOnDemand addon.
