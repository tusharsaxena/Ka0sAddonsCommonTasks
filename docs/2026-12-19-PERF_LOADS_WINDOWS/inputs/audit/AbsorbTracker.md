# PL-AUD-AbsorbTracker: perf audit

Repo `../AbsorbTracker` at `556f6e8` (master, 2.1.0). TOC `## Interface: 120107, 16001`, so it is dual-client;
offline runs used the default (Retail) mocks and `KA0S_KIT_CLIENT=forever`. This audit is read-only: nothing
in the repo was changed, and `git status` is clean after the runs.

## Summary

- **The addon has no window of its own.** It draws HUD bars: six unit bars, three heal-absorb mirrors
  (`modules/Bar.lua:412`), built once at load. Everything else that opens is a **LibKa0s window
  configured by the addon**, plus its settings pages:
  - the debug console (`core/DebugLogSetup.lua:141`);
  - the perf panel (`core/PerfSetup.lua:108`);
  - the sim step panel (`modules/Sim.lua:296-330`);
  - the first-run skin picker (`core/SkinSetup.lua:334-351`);
  - the "Pick a frame" FramePick overlay (`modules/Attach.lua:240-247`).
- **No large loads.** There is no LoadOnDemand dependency, no ForeverDB use (no `LoadAddOn` or
  `ForeverDB` anywhere in the addon's code) and no embedded data file. The SavedVariables are the
  small `AbsorbTrackerDB` profile and `AbsorbTrackerPerfDB`, read at `OnInitialize`.
- **No search box** of any kind.
- **Nothing is measured over budget.** The worst offline figure is 1.8 ms: the skin picker's first
  open, and OnEnable on Forever. Two settings-page transitions are worth watching in game, because
  their real AceGUI cost is likely 10-30x the mock's. These are the Appearance page's unit switch and
  tab switch, and the General page's rebuild on every OnShow. They are estimated, not measured, and
  sit near the 16 ms line at worst.

## Windows and transitions

The ms figures are offline wall-clock, the first number Retail and the second Forever. They come from
the scratch harness `/tmp/claude-1000/s/762094523420/scratchpad/audit-AbsorbTracker/time.lua`, which
loads the addon through `tests/_kit/loader.lua` the way `tests/perf.lua` does. KB is Lua heap
allocated per call. The mocks do no layout and no texture or font work, so the real client costs more;
read the figures as relative.

| Surface | Built where | What it builds or scans | Pooled/virtualised | Repeated per open | First open | Re-open |
|---|---|---|---|---|---|---|
| HUD bars (6 units + 3 mirrors) | `modules/Bar.lua:412-520`, at file load | 4 frames per bar plus the sim strip; nothing on show | n/a, fixed set | no | n/a (load) | appearance pass 0.60 ms / 258 API calls (perf.lua) |
| Debug console | LibKa0s DebugLog, `core/DebugLogSetup.lua:141` | the library's console frame and scroll | library's | no | 0.71 ms, 142 KB | 0.01 ms |
| Perf panel | LibKa0s PerfPanel, `core/PerfSetup.lua:108` | the panel frame | library's | no | 0.50 / 0.36 ms, 105 KB | 0.03 ms |
| Sim step panel ("Absorb Tracker - SIM") | LibKa0s Sim, `modules/Sim.lua:318-326` | the step list for `Host.SCENARIOS`; `onShown` refreshes the open settings page (`Sim.lua:326`, `:288-292`) | library's | the step list repaints on show | 1.48 / 1.08 ms, 336 KB | 0.15 / 0.07 ms, 18 KB |
| First-run skin picker | LibKa0s OptionsSkinPicker, `core/SkinSetup.lua:334-351` | a skin list plus preview | library's | partly | 1.73 / 1.56 ms, 475 KB | 0.41 / 0.38 ms, 78 KB |
| FramePick ("Pick a frame") | LibKa0s Widgets FramePick, `modules/Attach.lua:240-247` | a hover highlight under the cursor (library OnUpdate) | n/a | n/a | not driven offline | n/a |
| Settings: General page | `settings/General.lua:597-632`, via `H.SetRenderer` | the full schema render (RenderTabbedSchema) plus the Defaults button | no; AceGUI rows are released and re-acquired | **yes: ClearScroll + full re-render on every OnShow** (`General.lua:610-614`) | 0.57 / 0.67 ms, 278 KB | **0.58 / 0.36 ms, 195 KB every time** |
| Settings: Appearance page | `settings/Appearance.lua:854-876`, `settings/UnitPanel.lua:340` | the unit picker, tab strip and one tab's rows | no | the dirty flag only (re-OnShow 0.002 ms) | 0.71 ms, 423 KB | 0.002 ms |
| Appearance: unit dropdown switch | `settings/UnitPanel.lua:222-226` | a full RenderUnitPanel (ClearScroll + rows) | no | yes, per switch | 0.65-1.18 ms, 356-384 KB | |
| Appearance: top tab switch | RenderTabbedSchema, `UnitPanel.lua:340` | a full re-render of the selected tab's rows | no | yes, per switch | Size and position 0.66, **Bar 1.0-1.15 ms / 538 KB**, Text 0.73-0.78 ms | |
| Settings: Profiles page | `settings/Profiles.lua:56-96` | AceDBOptions profile rows, re-rendered on profile change (dirty flag) | no | on change only | not timed (small) | |
| Settings: main page (About) | `settings/About.lua`, built on first OnShow (`OptionsSetup.lua:166`) | static text and the command table | no | no | not timed (small) | |

The addon has no side tabs, folds, filter or sort repaints, or back/forward history.

## Large loads

| Load | Size | Trigger | In combat? | Cost |
|---|---|---|---|---|
| LoadOnDemand dependencies | none (only `OptionalDeps` on Ace3/LSM/LDB/LibDBIcon/EllesmereUI, all loaded normally) | n/a | n/a | n/a |
| ForeverDB / ForeverDB_Full / ForeverDB_Locales | not used | n/a | n/a | n/a |
| Embedded data | none. `media/` is 167 MB, but 161 MB of it is `media/screenshots`, which `.pkgmeta:26` keeps out of the package and the client never loads. Logos are 6 MB on disk, and only the 128 px TGA is referenced (TOC `IconTexture`). | n/a | n/a | n/a |
| `AbsorbTrackerDB` (AceDB) | small: one profile with six unit tables | `OnInitialize`: InitDB and legacy backfill (`core/Database.lua:494-521`) | no (login) | negligible |
| OnEnable at login | builds the per-unit event frames (`core/AbsorbTracker.lua:190-224`) and the first appearance pass | `PLAYER_LOGIN` | no | 1.38 ms Retail / 1.83 ms Forever offline, 145 KB |
| `AbsorbTrackerPerfDB` | written only by a perf capture | `/at perf` | n/a | n/a |

## Search boxes

There are none: no `lib.SearchBox`, no `SearchBoxTemplate` and no hand-rolled search EditBox. The
addon's only EditBoxes are free-text settings rows on settings pages (`opts.panel`), none of which is a
search box:
- Attach to frame (`settings/Appearance.lua:466-471`);
- the skin font and texture overrides (`settings/General.lua:498-506`), which are `skipRender`, so the
  slash command reaches them but the page does not draw them.

There is no own clear control, so the LibKa0s#148 "x" clear icon changes nothing here.

## Perf coverage

`tests/perf.lua` exists (501 lines) and exits 0. Its latest run:

```
absorbEvent              1000      0.00037          0.0          0.0
paintBars                1000      0.03143         24.0         48.0
repaintPass              1000      0.04107         24.0          0.0
appearancePass            200      0.60472        258.0         62.6
settingsRead            10000      0.00034          0.0          0.0
bgClassSwap              1000      0.00218          0.0          0.6
probeOverheadOff         1000      0.03039         24.0          0.0
probeOverheadOn          1000      0.03785         24.0          0.5
1000 absorb events coalesced into 1 repaint
```

It covers the HUD hot paths only: the event, paint, coalesced repaint, appearance pass, settings read,
class-background swap and probe overhead. The ceilings it asserts are API calls (258 per appearance
pass) and bytes per pass (88), at `tests/perf.lua:340-358`. It covers **no window and no transition**:
- not the debug console, perf panel, sim panel or skin picker opens;
- not the settings page renders, the unit switch or the tab switch.

`tests/run.lua:225-255` opens all four library windows for skin checks, but it does not time them.

## Over budget (ranked)

No row is measured over budget. Ranked by risk, with the in-game figure estimated from a 10-30x
mock-to-client factor for AceGUI-heavy renders:

| # | Row | Budget | Offline (measured) | In game (estimated) | Verdict |
|---|---|---|---|---|---|
| 1 | Appearance > **Bar** tab switch (full re-render, 538 KB garbage) | 16 ms transition | 1.0-1.15 ms | ~10-30 ms | **possibly over**: the largest row set |
| 2 | Appearance unit dropdown switch (6 units) | 16 ms | 0.65-1.18 ms | ~7-30 ms | possibly over on target / targetheal |
| 3 | General page **re-OnShow** rebuild every time (195 KB each) | 16 ms (it is a re-open) | 0.36-0.58 ms | ~5-15 ms | borderline; repeated work |
| 4 | Skin picker first open | 50 ms first open | 1.56-1.73 ms | ~15-30 ms | under |
| 5 | Sim step panel first open | 50 ms | 1.08-1.48 ms | ~10-25 ms | under |
| 6 | Debug console / perf panel first open | 50 ms | 0.36-0.71 ms | < 15 ms | under |
| 7 | OnEnable at login | n/a (login) | 1.4-1.8 ms | < 20 ms | under |
| 8 | Steady-state HUD repaint (coalesced through `modules/Timer.lua:55-64`) | 16 ms | 0.04 ms/pass | < 1 ms | well under |

Rows 1-3 are settings pages, which the owner's scope covers only when the addon builds them heavily.
These are built through LibKa0s-Options, so most of each fix lands in the library, not the addon.

## Fix list

1. **Measure first (addon, cheap).** Add perf scenarios to `tests/perf.lua`, using the PL-LK-KIT
   budget helpers, with row-count and byte ceilings:
   - the window first-opens: debug console, perf panel, sim panel, skin picker;
   - the Appearance unit and tab switches;
   - General re-OnShow.

   Then wrap the same paths in the library's `OpenTimer` so `/at debug` prints [TIMING] lines in game
   and confirms or clears rows 1-3.
2. **Appearance tab and unit switch (rows 1-2), if confirmed over.** Fix it in LibKa0s-Options:
   - cache each tab's built AceGUI container per (unit, tab), invalidated on schema or profile change,
     so a switch only re-shows and refreshes values;
   - failing that, render the visible rows first and the rest on the next frame (a stepped build,
     ≤ 5 ms a step).

   Either removes about 0.5 MB of garbage per switch (GC avoidance).
3. **General page rebuild on every OnShow (row 3).** Let `SetRenderer`'s dirty flag gate the General
   page the way it already gates Appearance (re-OnShow 0.002 ms there). General's comment at
   `settings/General.lua:607-612` says the body re-renders for width. Re-render only when the
   container's width or the dirty flag changed, and run the refreshers otherwise (lazy build + cache
   with invalidation).
4. **Skin picker and sim panel (rows 4-5).** No change is needed beyond the perf scenarios. If the in-game
   timer shows the picker near 50 ms, build its preview swatches lazily (the first visible ones first).
5. **Large loads and search boxes.** Nothing to do. The PL-LK-KIT static check (no `LoadAddOn` outside the
   scheduler) passes trivially, and DEPENDENCIES.md needs a `Large data: none` row once §14 lands.
