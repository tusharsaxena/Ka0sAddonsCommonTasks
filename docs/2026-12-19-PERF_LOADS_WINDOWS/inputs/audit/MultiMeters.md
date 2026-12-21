# PL-AUD-MultiMeters: perf audit

Read-only audit of `../MultiMeters` at `master` `ca1d272` (Retail only, `## Interface: 120107`). Nothing in the repo was changed.
Offline figures come from `tests/perf.lua` (bounded, exit 0) and from a scratch harness,
`/tmp/claude-1000/s/762094523420/scratchpad/audit-MultiMeters/harness.lua` (20 members) and `h40.lua` (40 members). The harness loads the addon the way `tests/perf.lua:60-167` does.
Offline ms come from the mock client. Read them as orientation only: the client's `C_DamageMeter` and frame calls cost more than the mock's.

## Summary

- **No large loads.** There is no LoadOnDemand dependency, no ForeverDB and no embedded data table. The biggest Lua file is `locales/enUS.lua`, 97 KB. No SavedVariables walk scales with play history.
- **Windows.** The addon opens the meter windows (N per profile), the **Insights** window (`/mm insights`), the **Export** modal, its copy window, the drill-down sub-view, and cell, name and spell tooltips. The settings pages use LibKa0s Options and are not heavy.
- **Nothing measured is over budget.** The worst figures:
  - Insights first open: 8.7 ms at 20 players and 11-12 ms at 40.
  - Insights refresh: 3.8 ms at 20 players and 6-8 ms at 40.
  - Export first open: 2 ms at 20 players and 8-9 ms at 40.
  - A new meter window: 4-6 ms.
  - Every other transition is ≤ 1.7 ms.
- **The real risk is allocation in Insights.** Each refresh allocates 0.6 MB (20 players) to **2.0 MB** (40 players, a Current segment that also re-reads Overall). The view releases every chart and rebuilds it on every refresh, and with no virtualisation. On a long Overall segment, the deaths panel calls `GetRecap` once per death on every refresh. In the client, that GC debt and the per-death reads could push one refresh frame past 16 ms. This is an estimate, not a measurement.
- **Search boxes: none.** Nothing needs the "x" clear icon. There is no own clear control to remove.

## Windows and transitions

| # | Window / transition | What it builds, reads or scans | Rows | Repeated per open? | Offline cost |
|---|---|---|---|---|---|
| W1 | **Meter window build** (login `WM:Init`, `modules/WindowManager.lua:214-236`; `WM:Create` `:270`) | `Window.New`: frame, header, strips and body (`modules/Window_Frame.lua:162-235`), then fold (`modules/Window_Placement.lua:285`) | Pooled. Rows come 5 at a time from `Window_Render.lua:49-62` (`Acquire`) | Once per window. Built at login for every configured window | **3.9-6.1 ms** per window (measured, `newWindowCreate`) |
| W2 | Meter **refresh** (coalesced, `Window_Render.lua:218` onUpdate, `:308` Refresh) | 1 `GetColumn` per enabled column, GUID join, order, draw the visible slice | **Virtualised**: `drawSlice` binds only `maxRows` (`Window_Render.lua:414-438`) | Throttled to `inst.throttle` (0.25 s) | 1.10 ms, 20x7 (measured, perf `refresh20x7`); restricted 0.96 ms |
| W3 | Event burst (200 `METER_UPDATED` + ticks) | Bus fan-out only. Exactly one refresh | n/a | n/a | 16.95 ms for **200 events** in one iteration (perf `throttleBurst`), about 0.08 ms per event; the client spreads these over many frames |
| W4 | **Drill-down** enter/exit (`modules/DrillDown.lua:317`, `:347`, rows `:711`) | Spell or death list for one source, then a re-render | Virtualised via `drawSlice` | Per click | 0.03 ms enter/exit (perf `drillOpenClose`); **0.88 ms (20) / 1.50 ms (40)** with both refreshes (measured) |
| W5 | Lock/unlock (preview grid) `WM:SetLocked` (`WindowManager.lua:628`) | `BuildTestRows` preview on every window | Virtualised | Per toggle | 0.93-1.66 ms (measured) |
| W6 | Test mode on/off `WM:SetTestMode` (`:713`) | Test rows, then a strip repaint | Virtualised | Per toggle | 0.30-0.82 ms (measured) |
| W7 | Reskin / config apply (`WM:Reskin` `:553`, `MarkAllDirty` `:569`, `ApplyConfig` `Window_Frame.lua:487`) | Repaint of every window | n/a | Per setting change | 0.67-1.04 ms (measured; perf `applyConfig` 0.67) |
| W8 | Rerank animation (`modules/Row_Anim.lua`) | Slide, fade and pulse per row | Pooled | Per refresh | 0.70 ms (perf `rerank20`) |
| W9 | **Insights first open** (`modules/Insights_View.lua:575` Open → `ensureFrame` `:313-353`) | Frame, title bar, picker, scroll body, and **every chart card, header and list panel created up front** (`makeBody` `:270-301`), skin paint, then `View.Refresh` | **Not virtualised**: draws every section and every row into one scroll child | Frame built once. Model and draw on every open | **8.7 ms (20) / 10.9-12.2 ms (40)**, 2.5-4.0 MB alloc (measured) |
| W10 | Insights **refresh / reopen / segment pick** (`View.Refresh` `:536`, `RefreshSoon` `:545` with a 0.2 s debounce, `View.Pick` `:146`) | `Insights.Build` (`modules/Insights.lua:245-268`): `Aggregator.Build` over all 8 catalog stats, `GetSourceDetail` per player with avoidable damage (`:180-213`), `GetRecap` per death (`:216-232`), and a **second full `readSegment` of Overall** for a non-Overall target (`:262-265`). `draw` (`Insights_View.lua:510-533`) runs `ctx:ReleaseAll()` and rebuilds every section | Not virtualised | Every open, every pick, and every `METER_SESSION`/`METER_RESET`/`COMBAT_CHANGED`/restriction/test/sim message while shown (`:331-343`) | **3.8 ms (20), 6.2 ms (40 Overall), 7.9 ms (40 Current + Overall)**; 0.6-2.0 MB alloc per refresh (measured) |
| W11 | Insights scroll (`View.Scroll` `:559`) | `SetVerticalScroll` only | n/a | n/a | trivial (by reading) |
| W12 | **Export modal first open** (`modules/Export_Modal.lua:878` → `EnsureFrame` `:704`) | Title bar, three selectors, buttons, and a whisper `EditBox` (`:759`). Seeding the metric writes it, which fires a global `CONFIG_CHANGED`, so **every window re-applies** (`:918-920`) | n/a | Frame built once | **2.0 ms (20) / 7.8-9.5 ms (40)** (measured). The growth is the cascaded window re-apply and refresh |
| W13 | Export reopen | `refreshModal` (`:464`) only, unless the metric changes | n/a | Per open | 0.01-0.03 ms (measured) |
| W14 | Export CSV / print (`Export.Build` `modules/Export.lua:302`, `CSV` `:377`) | `Aggregator.Build` over the export columns | n/a | Per click | 1.3 ms (20) / 2.8 ms (40), 0.36-0.70 MB (measured) |
| W15 | Copy window (`Export_Modal.lua:337` `ensureCopyWindow`, `:378` `showCopy`) | One EditBox holding the CSV text | n/a | Built once | not measured; small (by reading) |
| W16 | Cell, name, deaths and spell tooltips (`modules/Tooltip_Builders.lua:751`, `:925`, `:992`; lines pooled in `Tooltip_Lines.lua`) | Source detail for one row | Pooled lines | Per hover | 0.05-0.20 ms; first 0.10 ms (measured) |
| W17 | Window fold/minimise (`Window_Placement.lua:326` ApplyMinimized; header marker `Window_Header.lua:524`) | Show or hide the body | n/a | Per click | not measured; trivial (by reading) |

There is no back/forward history. Drill-down exits to the grid; there is no stack.

## Large loads

| Load | Size | When / trigger | In combat? | Cost |
|---|---|---|---|---|
| LoadOnDemand dependencies | **None.** The TOC has only OptionalDeps on Ace3 and the usual libraries, and there is no `LoadAddOn` anywhere in `core/`, `modules/` or `settings/` | — | — | — |
| Embedded data | None of note. `locales/enUS.lua` is 97 KB, `settings/Schema_Compose.lua` 76 KB, `modules/Aggregator.lua` 69 KB (code). `media/` is 186 MB of textures and fonts, loaded only when a frame uses them | file load | n/a | normal addon load |
| SavedVariables | `MultiMetersDB` (profiles, windows) and `MultiMetersPerfDB` (perf arm, `core/PerfSetup.lua:86`). The migrations run once at login (`core/Database_Migrations.lua`). Nothing indexes a history that grows | login | no | small (by reading) |
| Login window build | `WM:Init` builds every configured window (W1) | login (`OnEnable`) | could be a `/reload` in combat; frames only | ~4-6 ms per window offline; 2-3 windows typical, so about 15 ms in the login frame. Not a budgeted "window open" |
| Insights model | `Insights.Build` reads 8 stats, plus Overall again, plus per-player details and per-death recaps | open or refresh of Insights | **No.** A restricted or in-combat Build returns nil with the reason and reads nothing (`Insights.lua:245-251`; view comment `Insights_View.lua:535`) | W9/W10 |

## Search boxes

- **None.** The addon has no `lib.SearchBox`, no `SearchBoxTemplate` and no hand-rolled search EditBox.
- Two EditBoxes exist, and neither is a search box:
  - the Export modal's whisper-recipient box (`modules/Export_Modal.lua:759`, window);
  - the "Window name" AceGUI box on the Windows settings page (`settings/Windows.lua:393`, settings page, commits on Enter).
- There is no own clear control. LibKa0s#148 needs nothing here.

## Perf coverage

`tests/perf.lua` exists (1044 lines, outside the green gate, exit 0). It covers the event-driven hot path well:
- `refresh20x7` and `refresh20x7Restricted`;
- `throttleBurst` and `throttleIdle`;
- `drillOpenClose` and `refreshWhileDrilled`;
- the roster set (`rosterRebuild`, `rosterBurst`, `rosterCached`, `rosterPartial`);
- `applyConfig`;
- probe overhead, on and off;
- `suspended`;
- the feign and spell-event guards;
- `rerank20` and `rerank20NoAnim`.

It asserts deterministic counts (column reads, refreshes, unit walks, bytes) and no wall clock.

**It does not cover:**
- any window's **first open**: meter window build, Insights, Export;
- the **Insights refresh** and segment pick;
- Export `Build`/CSV;
- lock/unlock and test mode toggles;
- tooltips;
- 40-player sizes.

## Over budget (ranked)

No row was measured over budget. These are ranked by headroom and risk.

| Rank | Row | Measured / estimated | Figure | Budget | Why it is a risk |
|---|---|---|---|---|---|
| 1 | W10 Insights refresh on a long Overall or Current segment, 40 players, many deaths | **Estimated** over 16 ms in the client. Measured 7.9 ms offline (40, Current + Overall, 12 spells per detail, few deaths) | 2.0 MB alloc per refresh | ≤ 16 ms transition | `GetRecap` per death on every refresh, `GetSourceDetail` per player, a full Overall re-read, a full chart release and rebuild, and 2 MB of garbage per pass. The client's API and frame calls cost more than the mock's |
| 2 | W9 Insights first open, 40 players | Measured 10.9-12.2 ms offline; **estimated** 25-45 ms in the client | 4.0 MB alloc | ≤ 50 ms first open | All chart chrome is built up front, then the full model and draw run in the same frame |
| 3 | Login build of N meter windows | Measured 4-6 ms per window offline | — | not a budgeted open; ≤ 16 ms per frame is the spirit | With 4 or more windows, the login frame stacks over 16 ms of frame creation |
| 4 | W12 Export first open, 40 players | Measured 7.8-9.5 ms offline | — | ≤ 50 ms | The metric seed cascades a `CONFIG_CHANGED` re-apply of every window into the open frame |
| — | Everything else (W2-W8, W13-W17) | Measured ≤ 1.7 ms | — | — | Within budget with a wide margin |

## Fix list

1. **Insights refresh (W10). Cache the model, with invalidation, and cut the garbage.**
   - Key the model on `(sessionType, sessionID, segment duration or last-update stamp)`. On `METER_SESSION`, rebuild only when the stamp moved. A reopen or a re-pick of the same segment reuses the model.
   - Cache the death recaps by recap id. A recap never changes, so `readDeaths` resolves only new ids.
   - Read the Overall totals once per stamp, not on every non-Overall refresh.
   - Reuse the row tables the view hands the renderers (`View.ShareRows` and the rest, `Insights_View.lua:389-466`) instead of allocating them per refresh.
2. **Insights draw (W9/W10). Show visible rows first, then the rest.**
   - The deaths and spell list panels (`placePanel`, `Insights_View.lua:477`) should draw a capped first page, or stay virtualised inside their panel, with "show more" or a scroll-bound slice. A raid night's Overall can hold hundreds of deaths.
   - Repaint only the sections whose data changed, instead of `ctx:ReleaseAll()` on every pass.
3. **Insights first open (W9). Build lazily.**
   - Build the cards, headers and panels on first draw of the section that needs them, not all of them in `makeBody`.
   - Or split the open: draw the frame and the cards in the open frame, then fill the bar sections and lists one `C_Timer.After(0)` later behind the library's loading state (PL-LK-149). That keeps the open frame well under 50 ms whatever the segment size.
4. **Login window build.** Never stack window builds in the login frame: build the first window in `OnEnable` and step the rest with `lib.Stepper` (≤ 5 ms a step), or build hidden windows lazily on their first show.
5. **Export open (W12).** Defer the metric-seed write, or make it a targeted update for the Export prefs only. A modal open should not re-apply every meter window in the same frame. Debounce the `CONFIG_CHANGED` fan-out to the next frame.
6. **Perf coverage.** Add `tests/perf.lua` scenarios, using the kit's frame-budget helpers (PL-LK-KIT):
   - meter window first build;
   - Insights first open and Insights refresh at 40 players, with a deaths-heavy Overall fixture (byte and `GetRecap`-count ceilings);
   - Export first open (assert no window re-apply cascade);
   - lock and test mode toggles;
   - a tooltip hover.
7. **Search box.** Nothing to do. There is no search box and no own clear control.
