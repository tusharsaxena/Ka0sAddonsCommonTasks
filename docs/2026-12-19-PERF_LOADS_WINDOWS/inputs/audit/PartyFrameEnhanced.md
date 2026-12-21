# PL-AUD-PartyFrameEnhanced: perf audit

Repo `../PartyFrameEnhanced` at `fc755d5` (master, 2.1.0). TOC `## Interface: 120107, 16001`, so it is
dual-client. Offline runs used the default (Retail) mocks and `KA0S_KIT_CLIENT=forever`. This audit is
read-only: nothing in the repo was changed, and `git status` is clean after the runs.

## Summary

- **The addon has no window of its own.** It draws party HUD elements: cast bars, target frames
  and pet frames per party unit. They are built at OnEnable (`modules/CastBars.lua:616`,
  `modules/Element.lua:69-76`, `modules/UnitButtons.lua:34`, `modules/Anchor.lua:289-311`,
  `modules/RangeFade.lua:139-158`, `modules/SecureFollow.lua:226`). It also has one small frame of its
  own, the **stand-in party frame** (`modules/StandIn.lua:179-200`). Unlock (preview) raises it when you
  are not in a party. Everything else that opens is a **LibKa0s window configured by the addon**, or
  one of its settings pages:
  - the debug console (`core/DebugLogSetup.lua:111`);
  - the perf panel (`core/PerfSetup.lua:25`);
  - the first-run skin picker (`core/SkinSetup.lua:364-381`, plus `/pfe skin` at `:305-312`).
- **No large loads.** There is no LoadOnDemand dependency and no ForeverDB or QuestieDB use: there is
  no `LoadAddOn` or `ForeverDB` anywhere in `core/`, `modules/` or `settings/`. There is no embedded data
  file either; `defaults/Profile.lua` is 12 KB and `locales/enUS.lua` is 17 KB. The SavedVariables are the
  small `PartyFrameEnhancedDB` profile and `PartyFrameEnhancedPerfDB`.
- **No search box** of any kind: no `lib.SearchBox`, no `SearchBoxTemplate` and no hand-rolled EditBox.
- **Nothing is measured over budget.** The worst offline figures are 3.8 ms for OnEnable at login and
  3.5 ms for the skin picker's first open. Every settings tab switch is at most 1.27 ms, and every page's
  first OnShow at most 1.14 ms. The mock does no layout and no font or texture work. Scaled by the
  10-30x factor the other audits use for AceGUI, the **Bar** and **Text** tabs of the three feature pages
  (1.1-1.3 ms offline) may sit near or above 16 ms in game. That is estimated, not measured; it is the
  only row worth watching. The HUD hot paths are all ≤ 0.15 ms/iter and allocate 0 bytes.

## Windows and transitions

Times are offline wall-clock as Retail / Forever. They come from the scratch harness
`/tmp/claude-1000/s/762094523420/scratchpad/audit-PartyFrameEnhanced/time.lua`, which loads the addon
through `tests/_kit/loader.lua` the way `tests/perf.lua` does. KB is the Lua heap allocated per call.
Read the figures as relative: the real client costs more.

| Surface | Built where | What it builds or scans | Pooled/virtualised | Repeated per open | First open | Re-open |
|---|---|---|---|---|---|---|
| HUD elements (castbar, target, pet × 5 units; holders, fade frames, secure header) | the modules' OnEnable, listed above | the fixed set of frames; nothing on show | n/a, fixed set | no | OnEnable at login: 3.77 / 3.19 ms, 1.6 MB | hot paths, see Perf coverage |
| Stand-in party frame | `modules/StandIn.lua:179` (`build`), lazily via `StandIn.Frame()` `:258` | one BackdropTemplate frame and its bars, dressed per provider preset (`:117-152`) | n/a | dress on each raise and on every `GROUP_ROSTER_UPDATE` while previewing (`modules/Preview.lua:54-82`, `:92-96`) | 0.08 / 0.11 ms, 39 KB | 0.003 ms |
| Unlock / lock (preview toggle) | `modules/Preview.lua:104-119` via `NS.SetByPath("locked")` | stand-in raise or lower, VISIBILITY publish, then `RefreshOptionsPanel` | n/a | per toggle | unlock 0.98-1.70 ms; lock 1.17-1.28 ms | n/a |
| Debug console | LibKa0s DebugLog, `core/DebugLogSetup.lua:111` | the library's console frame and scroll | the library's | no | 0.83 / 0.86 ms, 282 KB | 0.02 ms |
| Perf panel | LibKa0s Perf, `core/PerfSetup.lua:25` | the panel frame | the library's | no | 1.01 / 0.54 ms, 289 KB | 0.04 ms |
| First-run skin picker | LibKa0s OptionsSkinPicker, `core/SkinSetup.lua:381`; scheduled at login `:430-434` | the skin list and preview | the library's | partly | 3.47 / 3.62 ms, 1.0 MB | 1.59 / 1.23 ms, 85 KB |
| Settings: General page | `settings/General.lua:473-476` (SetRenderer → ClearScroll + RenderTabbedSchema, plus the Skin tab) | the schema rows of the active tab | no; AceGUI rows are released and re-acquired | no (dirty flag; re-OnShow 0.002 ms) | 1.14 / 0.68 ms, 408 KB | 0.002 ms |
| General: tab switch | the library's selectTab → re-render | one tab's rows | no | per switch | Master controls 0.47, All elements 0.64, Window 0.28, **Skin tab 1.15 ms / 458 KB** | |
| Settings: Cast Bars / Target Frames / Pet Frames | `settings/ElementRows.lua:268-283` (BuildPage) | the banner (unit picker) plus one tab's rows | no | no (dirty flag) | 0.84 / 1.04 / 1.00 ms, 350-380 KB | 0.003 ms |
| Feature page: tab switch | selectTab → `ElementRows.lua:274-280` | full ClearScroll + re-render of the tab | no | per switch | General 0.30, Size and position 0.76-0.88, **Bar 1.17-1.27 ms / 450-560 KB**, **Text 0.79-1.11 ms**, Icon or Marker 0.38-0.64 | |
| Feature page: "Style for" banner (unit switch, Same as others) | `ElementRows.lua:236-240`, `:208-214` → `H.RefreshAllPanels()` | re-renders every **shown** page; hidden pages are only marked dirty (`libs/LibKa0s/Options.lua:1123-1137`) | no | per switch | 0.33-0.82 ms with one page shown | |
| Settings: main page (About) | `settings/About.lua:22` (BuildMainContent) | static text and the command table | no | no | not timed separately; refresh 0.50 ms | |
| Settings: Profiles | `settings/Profiles.lua:26-34` | AceDBOptions through AceConfigDialog; redrawn on a profile change (dirty) | no | on change only | not timed (AceConfigDialog is not mocked in depth) | |

There are no side tabs, folds, filter or sort repaints, or back/forward history. `H.RefreshAllPanels`
re-renders every **shown** page. In the harness all four pages were shown at once, which inflated it to
2.5-5.0 ms. In game only one settings page is visible at a time, so the one-page figure applies.

## Large loads

| Load | Size | Trigger | In combat? | Cost |
|---|---|---|---|---|
| LoadOnDemand dependencies | none. The TOC has only `OptionalDeps` (Ace3, LibStub, CallbackHandler, LSM, LDB, LibDBIcon, EllesmereUI, EllesmereUIRaidFrames), all loaded normally | n/a | n/a | n/a |
| ForeverDB / ForeverDB_Full / ForeverDB_Locales | not used | n/a | n/a | n/a |
| Embedded data | none. `media/` is 164 MB on disk, but 158 MB of it is `media/screenshots`, which `.pkgmeta:22` keeps out of the package. Logos are 6.8 MB on disk, and only the 128 px TGA is referenced (TOC `IconTexture`) | n/a | n/a | n/a |
| `PartyFrameEnhancedDB` (AceDB) | small: one profile, three feature sections plus per-unit style overrides | `OnInitialize`: InitDB and migrations (`core/Database.lua`, e.g. `:250`) | no (login) | 0.39 ms, 25 KB |
| File load (libs and addon) | the whole TOC | client load | no | 179 ms offline, 11.5 MB. That is the mock loader and the vendored libraries' parse, not addon work; it is not comparable with in-game load |
| OnEnable at login | every feature's frames, the first resolve, anchoring and the secure-follow header | `PLAYER_LOGIN` (`core/PartyFrameEnhanced.lua:237` also creates the options panel) | no | 3.77 / 3.19 ms, 1.6 MB |

## Search boxes

None. Nothing in `core/`, `modules/` or `settings/` uses `SearchBox`, `SearchBoxTemplate` or an EditBox
(`core/SkinSetup.lua:462` names `"EditBox"` only as a skin token). Nothing changes here for LibKa0s#148.

## Perf coverage

`tests/perf.lua` exists (441 lines, outside the green gate, exit 0 on both clients). It covers the
**HUD hot paths only**, with byte ceilings of 24 per iteration (`tests/perf.lua:366-378`):

| scenario | Retail ms/iter | Forever ms/iter | bytes/iter |
|---|---|---|---|
| resolveUnchanged | 0.0120 | 0.0095 | 0.0 |
| anchorUnchanged | 0.0055 | 0.0058 | 0.0 |
| followSyncUnchanged | 0.0028 | 0.0032 | 0.0 |
| castStartStop (5 units) | 0.0727 | 0.0642 | 0.6 |
| castTick | 0.0053 | 0.0074 | 0.0 |
| targetTickUnchanged / Moving | 0.0047 / 0.0092 | 0.0074 / 0.0103 | 0.1 / 0.0 |
| settingsDrag (unasserted) | 0.1915 | 0.2105 | 1886 |
| probeOverheadOff / On | 0.0106 / 0.0149 | 0.0141 / 0.0155 | 0.6 / 1.2 |
| restackUnchanged | 0.1451 | 0.1681 | 0.1 |
| ownTickUnchanged / Moving (0.5 s ticker) | 0.0049 / 0.0086 | 0.0064 / 0.0086 | 0.0 |

It also asserts that 40 layout requests coalesce into 1 resolve, and that an unchanged pass makes
0 SetPoint calls. It covers **no window and no transition**: not the debug console, perf panel or skin
picker opens, not the settings pages' first OnShow or tab switches, not the banner switch, the
unlock/lock toggle or the stand-in raise.

## Over budget (ranked)

Nothing is measured over budget. The rows below are the closest to a budget once a real-client factor
is applied. All of them are **estimated**; the offline figure is the measured base.

| # | Row | Offline (measured) | In-game (estimated, 10-30x) | Budget | Risk |
|---|---|---|---|---|---|
| 1 | Feature page tab → **Bar** (Cast Bars, Target Frames, Pet Frames) | 1.17-1.27 ms, 450-560 KB | 12-38 ms | 16 ms transition | possibly over |
| 2 | Feature page tab → **Text** | 0.79-1.11 ms, 335-361 KB | 8-33 ms | 16 ms | borderline |
| 3 | General tab → **Skin** | 1.15 ms, 458 KB | 11-35 ms | 16 ms | borderline |
| 4 | Skin picker first open | 3.5-3.6 ms, 1.0 MB | 35-105 ms (library widget) | 50 ms first open | borderline; owned by LibKa0s |
| 5 | Settings page first OnShow (any) | 0.68-1.14 ms, 350-410 KB | 7-34 ms | 50 ms first open | under |
| 6 | Unlock/lock toggle (VISIBILITY + RefreshOptionsPanel) | 1.0-1.7 ms | under 16 ms unless a settings page is open, which adds one page re-render (row 1-3 cost) | 16 ms | low |
| 7 | OnEnable at login | 3.2-3.8 ms, 1.6 MB | login frame, not a window | n/a | none |

## Fix list

1. **Measure before fixing (PL-LK-KIT / PL-LK-149).** Add window and transition scenarios to
   `tests/perf.lua` with the kit's budget helpers:
   - first OnShow of each settings page;
   - every tab switch on General and the three feature pages;
   - the banner switch with one page shown;
   - the unlock/lock toggle;
   - the stand-in raise.

   Assert rows built and bytes; print ms against the 16/50 budgets. Wire the library's `OpenTimer`
   into the settings renderer, so `/pfe debug` shows real [TIMING] ms in game for rows 1-3.
2. **Bar/Text tabs (rows 1-2), if the in-game timer confirms > 16 ms.** These pages draw about 22
   rows each, many of them colour and texture pickers (`tests/test_settings_layout.lua:404-407` lists
   the Bar tab). Two fixes, both library-side, because the render is `H.RenderTabbedSchema`:
   - **lazy build and cache with invalidation:** keep each tab's built widget group, hide it on a
     switch instead of releasing it, and re-render only when the dirty flag says so;
   - **visible rows first:** build the rows above the fold in the click's frame, and the rest through
     `lib.Stepper` at ≤ 5 ms a step.

   Either belongs in LibKa0s Options, and every addon with tabbed pages benefits.
3. **Skin tab (row 3) and skin picker (row 4):** library-owned (OptionsSkinPicker). Cache the skin
   list and preview between opens (the re-open is already 1.2-1.6 ms against 3.5 ms first), and
   pre-warm at idle after login, alongside the picker's existing scheduler (`core/SkinSetup.lua:430`).
4. **Unlock with the settings panel open (row 6):** `setPreview` calls `RefreshOptionsPanel`
   (`modules/Preview.lua:114`, and `:134-146`), which is `Helpers.RefreshAllPanels` (`settings/OptionsSetup.lua:195`) and re-renders the visible page. That is a structural redraw for one
   checkbox's value. Use the scalar refresh (`RefreshScalars`, or the per-ctx refresh with
   `structural = false`) so only widget values update. That GC-avoidance fix saves about 200-560 KB a
   toggle.
5. **No large-load work.** The ForeverDB scheduler (PL-LK-150) does not apply, and LibKa0s#148 (the
   search-box "x") has no site in this addon.
