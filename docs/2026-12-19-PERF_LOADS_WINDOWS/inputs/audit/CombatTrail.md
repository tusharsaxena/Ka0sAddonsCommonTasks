# Perf audit: CombatTrail (PL-AUD-CombatTrail)

Read-only audit of `../CombatTrail` at `903a6b5` (master, clean, TOC `## Interface: 120107, 16001`, so Retail and
Forever; the kit's default Retail profile was used). Nothing in the repo was changed.

**How it was measured.** `tests/perf.lua` ran bounded. A scratch harness at
`/tmp/claude-1000/s/762094523420/scratchpad/audit-CombatTrail/h.lua` loads the addon the way `tests/perf.lua` does
(the `tests/_kit` loader, TOC-derived file list, `wow_mock.lua`, AceAddon init and enable). It then puts a sample
history of N fights in place through `NS.ResultsSource.Use`. Those fights are `MockFights.Dataset()`'s 56 sample
fights (logs, casts, usage and targets included) cloned with fresh ids and times. N is 500 (the `history.maxFights`
default) and 1000 (the settings maximum, `settings/History.lua:126`). Each figure is offline Lua 5.1 `os.clock` ms
with mock widgets, so absolute values are for orientation only. The heavy rows are pure-Lua walks (filter, group
keys, `date()`, string formatting), and those run at about client speed. Widget calls cost the client more than
the mock does, so the real numbers should come out the same or higher. "M" means measured, "E" means estimated.

## Summary

- **Windows:** the Results window (Fights and Insights tabs, a detail pane, three modal follower windows), the
  Combat Sequence window, the Race window and the DPS HUD (a display, not a browser).
- **Large loads:** none from LoadOnDemand. No ForeverDB or QuestieDB use and no embedded data files: the largest
  file is `locales/enUS.lua` at 102 KB, loaded at login. The large data is SavedVariables: up to 1000 fight records,
  up to 100 of them with a Combat Sequence log.
- **Search boxes:** none. No `lib.SearchBox`, no `SearchBoxTemplate` and no hand-rolled search EditBox. The #148
  clear icon does not apply.
- **Perf coverage:** `tests/perf.lua` covers only the Combat Sequence capture path and the HUD drawer's paint. No
  window open or transition is covered.
- **Over budget (measured):**
  - the History settings page's size estimate, 130 to 150 ms in one frame;
  - the Results window's open and re-open (30 to 38 ms at 500 fights, about 76 ms at 1000);
  - every Fights filter or group change (15 to 35 ms at 500, 40 to 80 ms at 1000);
  - Fights and Insights tab switches (20 to 22 ms at 500, 43 to 52 ms at 1000);
  - Insights filter changes (24 to 46 ms);
  - `ShowFight` from the HUD (18 to 54 ms);
  - test mode or sim start (`MockFights.Dataset`, 73 to 103 ms and 20 MB);
  - Timeline re-open, at the edge (12 to 15 ms).
- **Root cause:** the Fights list recomputes everything on every redraw. It builds 7 faceted option lists, each a
  full filter pass. It computes each record's group key 3 to 4 times per redraw, and under the default `datechar`
  grouping each key costs a `date("*t")`, a `strftime` and a colour-escape format. Nothing is cached between
  redraws, and a re-open or a tab switch back always redraws in full.

## Windows and transitions

| Window / transition | Where | What it builds or walks | Pooled / virtual | Repeated per open? | M @500 / @1000 |
|---|---|---|---|---|---|
| **Results** first open | `modules/Results.lua:326` ensureWindow, `:842` Refresh, `:583` render | Frame, chrome, tabs, footer (once). Then `Fights.Build` (`Results_Fights.lua:887`): filter bar and table. Then `View:Refresh` (`Results_Fights.lua:1099`): `Source.All()` copy, `Fights.Options` (7 facets, each `Fights.Filter` over all records, `:442`), `Fights.Filter`, `Table:SetGroup` (`Results_Table.lua:939`: `measure` plus sort plus `group` plus `Bind`), then the detail's `RefreshDelta` | Rows pooled and virtual (`Results_Table.lua:7-10`, `:706`); only visible rows bind (1.4 ms) | Yes. Every `Results.Refresh` re-runs `render` (`Results.lua:842-850`) | 30-38 / 76 |
| Results re-open (Hide, Show) | `Results.lua:852` | Same full `View:Refresh`; no dirty check | — | Yes | 31-33 / 77 |
| Fights filter change (any dropdown, check) | `Results_Fights.lua:1125` SetFilter → `:1099` | Full Refresh: options, filter, measure, group, sort, bind | — | — | 28-35 / 80 |
| Group by change | same | Full Refresh; `datechar` default (group key per record: `date("*t")` + `Tbl.Date` + `Fights.Colored`, `:506-521`) | — | — | 15-21 / 39-46 |
| Sort header click | `Results_Table.lua:863` SetSort | Sort + group + bind | — | — | 1.7-5 / 2.3-11.6 |
| Group fold (collapse) | `Results_Table.lua:947` | Re-sort + re-group | — | — | E: same as sort |
| Scroll | `Results_Table.lua:731,808` | Re-bind visible rows | Virtual | — | 1.4 / 1.6 |
| Select fight (detail) | `Results.lua:155-169`, `:564` renderDetail; `Results_Detail.lua:133-140` walks all fights for the board; followers' `DetailChanged` | Detail sections (figures, chart, spells, usage, targets, log section, loadout) | Log section pooled (LogTable_View) | First select builds the sections | first 11.6-19; later 4.5-10 |
| `ShowFight(id)` (HUD chart control, `Results.lua:879`) | Full Refresh plus reveal plus detail | — | — | — | 18 / 54 |
| View arrow (expand/collapse) | `Results.lua:528` → `:479` SetView | Relayout plus re-render | — | — | 5.8 / 11.3 |
| Fold / unfold (W.Fold) | `Results.lua:507` | Hide/show body; unfold relayouts | — | — | 0.1 / 1.5-2.1 |
| Tab → **Insights** (first) | `Results.lua:898` ShowTab, `:387` buildInsights | Builds the Insights view (`Results_Insights.lua:802`), then `View:Refresh` (`:1062`): `Normalize` (faceted options), `Filter`, `InsightsData.Compute` (one pass over the fights plus finalizers: sorted lists, boards, gap days) | Widgets from the chart pools (`Results_Insights.lua` header "POOLED") | Yes. `render` calls `buildInsights():Refresh()` every time (`Results.lua:588-589`) | 22 / 52 |
| Tab → Insights (again) | same | Full Refresh again, no dirty check | — | Yes | 22 / 52 |
| Tab → Fights | `Results.lua:898` → render → `ui.list:Refresh()` (`:594`) | Full Fights Refresh again | — | Yes | 19-22 / 43-46 |
| Insights filter change | `Results_Insights.lua:1081` → Redraw | Refresh plus a full relayout of the cards and charts | Pools | — | 24 / 46 |
| Insights scroll | `Results_Insights.lua:1030` | SetVerticalScroll | — | — | E < 1 |
| **Timeline** (modal) first open | `Results_Timeline.lua:422` ensureWindow, `:928` Open, `:907` draw | `D.Build(record, other)` decodes both fights' casts and lays out every cast icon, axis tick and grid line (not just the visible span: `:563-582`, `:719-730`) | Pooled (`NS.Pool`); not virtual over the zoomed span | `draw` rebuilds on every open and every detail change | 24-30 (15 MB alloc) |
| Timeline re-open | same | Same `D.Build` plus full layout | — | Yes | 12-15 (2.1 MB) |
| **Compare** (modal) | `Results_Compare.lua:551`, `:838` | Head, KPIs, spells, gear, usage; `Compare.Default` runs `Bests.Compute(all)` twice (`:111-113`) on every draw | MAX_ROWS rows, wheel-scrolled | Yes | first 6.2-8.5, re-open 3.3-8.2 |
| **Gear** (modal) | `Results_Gear.lua:419`, `:687` | Gear slots plus the stats column | — | Yes | first 5.1-9.4, re-open 3.2-7.2 |
| Results dim cover | `Results.lua:767` | One frame | — | — | E < 1 |
| **Combat Sequence** window (detached) | `modules/LogWindow.lua:318` ensureWindow, `:585` Refresh | Header, chips, the shared LogTable view over the capture ring (fixed `RING` lines) | Pooled rows, one pool per text size (`LogTable_View.lua` header) | Refresh repaints once (`dirty`) | first 2.9-4.5, Refresh 0.3-0.4 |
| **Race** window (Retail) | `modules/RaceWindow.lua:352`, `:956` Refresh, `:1015` ShowSample; bodies `RaceWindow_States.lua` | State bodies built on demand | — | — | first 1.7-2.7, Refresh 0.1 |
| DPS HUD (display) | `modules/Hud.lua` (Hud.Sync at enable, `core/CombatTrail.lua:76`) | Built at enable | Breakdown rows pooled | — | Show 0.6-0.8 |
| HUD drawer (docked Combat Sequence) | `modules/Hud_Log.lua` | Paint ticks | Pooled | — | covered by perf.lua (`logPaint` 0.10 ms) |
| Popups | Note (`Results.lua:1042-1070`), Share (`modules/Share.lua:250-290`), Purge confirm (`settings/History.lua:243`), first-run skin picker (`core/SkinSetup.lua:585`, 2 s after login, `core/CombatTrail.lua:38`) | StaticPopups; the skin picker is the library's | — | — | E < 2 |
| Test mode / sim start (transition) | `modules/Preview.lua:443` and `:475` (state word) → `MockFights.Dataset()` (`MockFights.lua:695`) → `Source.Use` → shown Results redraws | Builds 56 sample fights with plans, logs and usage in one frame, then the full Results Refresh if shown | — | Every start and every state-word switch | 73-103 ms, 20 MB (plus the Results Refresh if open) |
| Store change while shown | `Results.lua:1170` onStoreChanged (FIGHT_SAVED at combat end, FIGHTS_CHANGED) | Full render | — | Each saved fight | same as re-open: 31 / 77 |

## Large loads

- **LoadOnDemand:** none. The TOC has no `## Dependencies` or LoD use; `OptionalDeps` lists only Ace3 and the
  other libs, plus EllesmereUI (`CombatTrail.toc:9`). No `LoadAddOn`, ForeverDB or QuestieDB call anywhere
  (grep). `MockFights.lua:126` only cites ForeverDB as the source of invented sample ids.
- **Embedded data:** no data files. The largest load-time Lua is `locales/enUS.lua` (102 KB), then `Hud.lua`
  (71 KB) and `RaceWindow.lua` (63 KB). The whole non-lib payload is parsed at login, which is normal.
- **SavedVariables** `CombatTrailDB` holds up to `history.maxFights` records (default 500, max 1000), each with
  spells, casts, usage and targets, and up to `sequence.store.fights` (default 100) Combat Sequence logs
  (`core/Constants.lua:75-78`). Its walks:
  - `Retention.Purge` at login and every stand-up (`core/CombatTrail.lua:74`, `modules/Retention.lua:195`), out of
    combat by construction (`busy()` defers, `:178`), then a daily timer. It costs 8 to 9.5 ms (M, 500 to 1000
    fights; `HoldingIDs` computes two `Bests.Compute` boards). That is in the login frame, under 16 ms.
  - `Bests.Board()` is built on first ask (2.9 to 4.2 ms M) and cached until it is invalidated (`Bests.lua:134`).
  - `Recorder.List()` copies the order array on every `Source.All()` (0.3 to 0.8 ms M). Fine.
  - **`Retention.EstimateBytes()` serialises the whole store in Lua** (`Retention.lua:233-280`: `("%q"):format` of
    every string, recursive). It costs **129 to 152 ms M** at 500 to 1000 sample fights. It runs:
    - on every build of the History settings page (`settings/History.lua:230-232`, `:269` `afterRetention`), which
      the addon builds itself;
    - in `/ct diag` (`modules/Diagnostics.lua:52-53`).

    The trigger is a click. It can run in combat if the player opens the page.
- **Test-mode sample history:** `MockFights.Dataset()` costs 73 to 103 ms and 20 MB in one frame (see above).

## Search boxes

None. The only EditBoxes are not search boxes:
- the Race window's Custom length box: `RaceWindow_States.lua:512`, numeric, Enter to accept, in a window;
- the Note popup's box: `Results.lua:1042-1070`, a StaticPopup;
- the Share popup's box: `Share.lua:250-290`, a StaticPopup.

No own clear control exists. LibKa0s#148's icon has nothing to replace here, and there is no settings-page search
box either.

## Perf coverage

`tests/perf.lua` exists (330 lines, outside the green gate). It runs 9 scenarios, all of them the in-combat Combat
Sequence capture and the HUD's docked drawer. It asserts byte ceilings and notes per iteration only, with no time
ceilings. Bounded run today (Lua 5.1.5, v2.1.0):

```
logAuraCaptureOff 0.01047 ms 0.2 B | logAuraCaptureOn 0.01054 | logAuraDiffCaptureOff 0.00406 | logAuraDiffCaptureOn 0.00519
logCast 0.00157 0.0 B | busyFight 0.02307 0.2 B | logPaint 0.09955 3928.2 B | logPaintIdle 0.00252 | logPlaceIdle 0.01094
```

**No window or transition is covered:** no Results open, filter, group, tab, detail, Timeline, Compare or Gear
scenario; no Combat Sequence window or Race window open; no History page build; no test-mode start. The rollout
should add a scenario for every row in the table above, run over a 500-fight and a 1000-fight cloned sample
history, with the budgets as ceilings.

## Over budget (ranked)

Budgets: first open ≤ 50 ms, any later frame or transition ≤ 16 ms, stepped step ≤ 5 ms.

| # | Row | Cost | M/E | Budget | Fix (see Fix list) |
|---|---|---|---|---|---|
| 1 | History settings page build: `Retention.EstimateBytes` (`Retention.lua:275`, `settings/History.lua:232`) | 129-152 ms, one frame | M | 16 (page open) | F1 |
| 2 | Test mode / sim start or state switch: `MockFights.Dataset()` (`Preview.lua:443,475`) | 73-103 ms + 20 MB; + Results Refresh if shown | M | 16 | F6 |
| 3 | Fights filter change (`Results_Fights.lua:1125`) | 28-35 @500, 80 @1000 | M | 16 | F2, F3, F4 |
| 4 | Results first open (`Results.lua:842`) | 30-38 @500, 76 @1000 | M | 50 (fails at 1000) | F2, F3, F4 |
| 5 | Results re-open, and redraw on FIGHT_SAVED while shown (`Results.lua:852`, `:1170`) | 31 @500, 77 @1000 | M | 16 later frame | F5 (+F2-F4) |
| 6 | `ShowFight` from the HUD (`Results.lua:879`) | 18 @500, 54 @1000 | M | 16 (50 if it is the open) | F5, F2-F4 |
| 7 | Tab switch Insights ↔ Fights (`Results.lua:898`, `:583-594`) | 19-22 @500, 43-52 @1000 | M | 16 | F5, F7 |
| 8 | Insights filter change (`Results_Insights.lua:1081`) | 24 @500, 46 @1000 | M | 16 | F7 |
| 9 | Group by change (`datechar` / `character` / `none`) | 15-21 @500, 39-46 @1000 | M | 16 | F3, F4 |
| 10 | Timeline re-open / redraw on detail change (`Results_Timeline.lua:907`) | 12-15 (2 MB); first open 24-30 (15 MB) | M | 16 / 50 | F8 |
| 11 | First fight select (detail build) | 11.6 @500, 19 @1000 | M | 16 | F9 |
| 12 | Sort click at 1000 fights | 11.6 | M | 16 (under, with no headroom on a client) | F3 |
| — | Compare / Gear open, Combat Sequence window, Race window, HUD, fold, scroll, login purge | all < 10 | M | ok | — |

Everything in rows 3 to 9 scales linearly with stored fights. At the 500 default most of these rows are already
over 16 ms.

## Fix list

- **F1: cache the size estimate (row 1).**
  - Keep a per-record byte count: compute it once when the record is saved (`Recorder.Save`) or on first ask, and
    store it in a weak-keyed session cache by record.
  - Keep the total as a running sum, invalidated on FIGHT_SAVED, FIGHTS_CHANGED and purge.
  - If it has to be computed cold, time-slice it with the library stepper (≤ 5 ms a step). The page shows
    "Stored now: N fights, counting…" and updates the row when the count finishes.
  - `/ct diag` reads the cached figure.
- **F2: one-pass faceted options (`Results_Fights.lua:442-462`).** Today each facet re-filters every record, 7 full
  passes. Instead, do one pass: for each record, find the set of filters it fails. It feeds facet k when it fails
  none, or only k. Cache the option lists keyed by (source sequence, filters) so a re-open reuses them.
- **F3: memoise group and bar keys per redraw (`Results_Table.lua:891-923`, `:939-975`, `Results_Fights.lua:506-521`).**
  - Compute `spec.of(record)` once per record per grouping. Today it runs for each bar column (2), the delta scan
    and `group()`.
  - Cache the day key and label by record id, since `r.t` never changes (`date("*t")` and `Tbl.Date` once per
    record per session).
  - Drop the cache on a skin or class-colour change and on FIGHTS_CHANGED.
  - `SetGroup` and `SetSort` reuse the keys.
- **F4: keep the filtered and sorted list between redraws.** A sort click re-sorts only; a group change regroups
  the already-sorted list without re-measuring unchanged bar ranges.
- **F5: dirty flag on the Results shell (`Results.lua:583-599`, `:842-850`, `:898-905`).**
  - Re-open and tab-back skip `View:Refresh` and Insights `Refresh` when neither the source's change sequence nor
    the filters moved since the last paint. A FIGHT_SAVED marks the view dirty.
  - On FIGHT_SAVED while shown, defer the redraw one frame after PLAYER_REGEN_ENABLED, so it never stacks with the
    combat-end save frame.
  - With F2 to F4 in place, aim for ≤ 16 ms at 1000 fights. If that still fails, paint partial data first:
    visible rows from the previous sorted list, then the facets and counts on a later step.
- **F6: test-mode sample history (`MockFights.Dataset`, `Preview.lua:443,475`).**
  - Build it once per session. Keep the pristine plans, and copy records on `Use` (a sample note or delete changes
    them in memory).
  - Or build it stepped, a few records a step at ≤ 5 ms, with the Results window showing a loading state until it
    is done.
  - A state-word switch (`releaseHeld`, `:475`) reuses the cached dataset rather than rebuilding it.
- **F7: Insights (`Results_Insights.lua:1062-1081`).**
  - Cache `InsightsData.Compute` and `Normalize` by (source sequence, filters), so a tab switch back costs a
    layout only.
  - On a filter change, compute in one pass as F2 does.
  - Time-slice the chart sections' layout if Compute alone is still over 16 ms at 1000 fights.
- **F8: Timeline (`Results_Timeline.lua:907-922`, `:531-582`, `:719-760`).**
  - Cache `D.Build` by (record id, other id, showPet), so a re-open or the same detail redraw only lays out.
  - Lay out only the cast icons and grid lines inside the visible zoomed span (visible-first virtualisation over
    the sorted cast times), since the pools are already there.
  - This cuts the 15 MB first-open allocation and GC.
- **F9: detail render.**
  - `Compare.Default` (`Results_Compare.lua:111-113`) calls `Bests.Compute(all)` twice per draw. Use the cached
    `Bests.Board()` or `Source` board (`Results_Source.lua:128,141`). The runner-up takes one pass over that
    board's key only.
  - `Results_Detail.lua:133-140` walks all fights for the board on each render. Index fights by board key once per
    source sequence.
- **Perf guardrails.** Add `tests/perf.lua` scenarios for rows 1 to 12, plus the Combat Sequence and Race window
  opens, with time ceilings at the budgets. Use a cloned sample history at 500 and 1000 fights, built from the
  addon's own invented `MockFights`, never game DB data.
