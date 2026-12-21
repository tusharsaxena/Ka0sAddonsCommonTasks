# PanelMaster: perf audit (PL-AUD-PanelMaster)

Read-only audit of `../PanelMaster` at `fb3ac6a` (master, release 2.1.0). TOC `## Interface: 120107, 16001`
(Retail and Forever). Nothing in the repo was changed. Timings come from a scratch harness at
`/tmp/claude-1000/s/762094523420/scratchpad/audit-PanelMaster/bench.lua` (plus `count.lua`). It loads the addon
the way `tests/run.lua` does (kit loader, real `OnInitialize`/`OnEnable`, AceGUI **mock**) and ran
through `ka0s-bounded`. Mock timings cover the Lua logic only. Real AceGUI frame creation, skin paint
and layout are **estimated** from the widget counts measured below.

## Summary

- **The addon opens no standalone window of its own.** The windows the player sees are owned by LibKa0s:
  the first-run skin picker, the debug console and the launcher menu. Unlock mode adds overlays
  onto the panels; it is not a window. The one heavy surface PanelMaster builds itself is the
  **Panels settings page** (an AceGUI page with a picker band, a six-tab strip and a per-tab editor).
  The audit covers that page because the addon builds it heavily.
- **No LoadOnDemand dependency and no ForeverDB/QuestieDB use.** The largest Lua file is
  `core/Constants.lua` (52 KB). The art catalog is 103 inline rows. The bulk on disk is
  `media/artwork`: 103 TGAs, 160 MB. The client loads one only when a panel draws it.
- **No search box** anywhere, so there is no clear control to replace (#148: nothing to do).
- **No `tests/perf.lua`.** `docs/performance.md` records a ratified `performance-§1` deviation (no Perf
  harness). #149/#150 now ask every addon for perf tests, so this one needs a perf file.
- **Measured, nothing is over budget in the logic.** Every tab switch takes ≤ 1.4 ms mean on the mock
  with 40 panels. Rows marked "borderline (estimated)" are the in-client costs the mock cannot see:
  the first AceGUI build of the Panels page and of each editor tab, the first font-preload on the
  Label tab, and the profile switch or unlock toggle with many panels.

## Windows and transitions

| # | Surface / transition | What it builds, loads or scans | Pooled? | Repeated per open? | Evidence |
|---|---|---|---|---|---|
| W1 | **Panels settings page, first show** | Lazy, through `O.SetRenderer`. `E:BuildPage` draws the chrome band (a panel picker Dropdown and a "New panel" EditBox), then the rebuilder: the tab strip, `panelsByName()` (sorted), `refreshPicker` and `buildPanelEditor` for the active tab. 29 widgets for band + strip, then 23–47 for the tab. | AceGUI widget pool. Band built once a session (`PanelEditor.lua:556-565`) | Band once; rebuilder on every structural change | `settings/Panel.lua:416-450`, `settings/PanelEditor.lua:611-668` |
| W2 | **Editor tab switch** (General, Size and position, Background and border, Accent bar, Artwork, Label) | `onSelect`, then `runRebuilders`: `forgetDropdowns`, then `listGroup:ReleaseChildren()` and a **full rebuild** of strip and editor, then `ctx.scroll:DoLayout()`. Widgets built per tab: General 23, Size and position 45, Background and border 23, Accent bar 39, **Artwork 47** (6 dropdowns; `Artwork.List()` re-sorts the 102-row catalog plus Sunn rows), Label 33 (font picker) | AceGUI pool. Each tab's first visit creates frames cold | **Yes**, a full release and re-acquire per click | `PanelEditor.lua:453-469`, `PanelEditorTabs.lua:103-105, 798`, `Artwork.lua:665-692` |
| W3 | **Panel picker change** | `selectedID = id`, then `runRebuilders(ctx)`: the same full rebuild as W2 | as W2 | yes | `PanelEditor.lua:524-527` |
| W4 | **Structural change** (create, delete, rename, profile switch: `MSG.PANELS`) | `O.RefreshPanel(ctx, true)`: a rebuild if the page is shown, otherwise a dirty flag picked up on the next OnShow | as W2 | yes | `PanelEditor.lua:705-716` |
| W5 | **Scalar change** (`MSG.PANEL`: a slider commit, the CLI, a drag) | `RefreshPanel(ctx,false)` re-runs the refreshers in place and releases nothing. **0.02–0.03 ms measured** | n/a | no | `PanelEditor.lua:718-721` |
| W6 | Slider drag (geometry fields) | `Canvas:Preview` on each tick. The commit is debounced through `ScheduleTimer` and runs on mouse-up | n/a | per tick (cheap) | `PanelEditorTabs.lua:205-235` |
| W7 | Media pickers (Background and border, Accent bar, Label tabs) | `NS.CreateMediaPicker` (LibKa0s `OptionsMedia`). `SetList` runs over `Compat.MediaList` (LSM list plus None) on every build. **The font picker's acquire calls `loadFaces`, then `lib.__PreloadFonts`, which loads every LSM font face once a session across all Ka0s addons.** Opening the pullout dresses one row per media entry | LibKa0s item pool | list every build; preload once a session | `PanelEditor.lua:296-322`, `libs/LibKa0s/OptionsMedia.lua:339-360`, `OptionsScroll.lua:681-694` |
| W8 | General and Profiles settings pages | Schema-composed (LibKa0s) and AceConfigDialog. Light, built lazily | library | no | `settings/Panel.lua:357-378, 471-510` |
| W9 | **Unlock mode on/off** | Walks every panel: `ensureOverlay` (a `CreateFrame` on the **first** unlock per panel, cached after that), outline paint, drag arming | per-panel overlay cached | the walk repeats | `modules/Unlock.lua:108-146, 457-488` |
| W10 | First-run skin picker, debug console, launcher menu | LibKa0s-owned. The picker is armed 2 s after the first PEW and held in combat | library | n/a | `core/SkinSetup.lua:499-510`, `core/PanelMaster.lua:128` |

## Large loads

| Load | Size / cost | Trigger | In combat? | Evidence |
|---|---|---|---|---|
| LoadOnDemand addons | **none**. No `LoadAddOn`, no ForeverDB/ForeverDB_Full/ForeverDB_Locales, no QuestieDB | n/a | n/a | `grep LoadAddOn\|ForeverDB` over core/modules/settings: no hits |
| Embedded Lua data | `core/Constants.lua` 52 KB; `modules/Artwork.lua` inline catalog of 102 rows; `modules/SunnArtPacks.lua` 11 KB | TOC load (under the loading screen) | no | file sizes |
| Addon file parse, mock | 21 ms for the addon's own files and 113 ms for vendored LibKa0s in plain Lua (**measured**, mock). In-client it is part of the login loading screen | login | no | bench output |
| `OnInitialize` / `OnEnable` | 0.67 ms / 0.09 ms (**measured**, mock, 0 panels) | login | no | `core/PanelMaster.lua` |
| `SunnArt.Inject` at OnEnable | Walks `C_AddOns` (`Compat.AddOnFolders`, one `GetAddOnInfo` per installed addon) and merges the Sunn theme tables. 0.04 ms measured on the mock; a few hundred API calls in-client, estimated < 2 ms | login | no | `modules/SunnArt.lua:444-465`, `core/Compat.lua:134-150` |
| `Canvas:RenderAll` | One frame plus textures per panel. **Measured** (mock): 1 panel 0.05 ms, 10 panels 0.46 ms, 40 panels 2.1 ms. With artwork each panel loads a 1024² TGA (`media/artwork`, about 1.5 MB average on disk) | **every PLAYER_ENTERING_WORLD** (loading screen) and every profile switch | PEW: no. A profile switch is refused in combat by the settings guard | `core/PanelMaster.lua:120-129`, `modules/Canvas.lua:1044` |
| `Registry:ReloadProfile` (profile switch, copy or reset) | Walks `PanelMasterDB` panels, repairs records, fires `MSG.PANELS` → RenderAll + page rebuild. **Measured** (mock): 10 panels 1.05 ms, **40 panels 5.3 ms** | Profiles page / `/pm profile` | no | `modules/Registry.lua:692` |
| Artwork texture on pick | One TGA decode (up to 4 MB uncompressed) in the frame the Artwork dropdown commits | Artwork dropdown | no (settings) | `PanelEditorTabs.lua:798-801` |
| LSM font preload | Every registered LSM font loaded once a session, shared across Ka0s addons (LibKa0s) | first font picker acquire (Label tab) or any Ka0s settings scroll | no | `OptionsScroll.lua:681` |
| Mouseover fade driver | 10 Hz poll of tracked panels, every frame while a fade runs (≤ 0.3 s) | a panel with "Fade unless hovered" | **yes**, by design | `modules/Canvas.lua:745-797`, `docs/performance.md` |

SavedVariables: one global, `PanelMasterDB` (AceDB). Nothing indexes it beyond the per-profile panel
list. The panel count is set by the player and defaults to 0.

## Search boxes

None. There is no `lib.SearchBox`, no `SearchBoxTemplate` and no EditBox used as a filter. The only
EditBoxes are the "New panel" name box (`PanelEditor.lua:540`), the rename box on General, and the
Custom artwork path box on Artwork, all of them on the settings page. None has its own clear control.
**#148 needs no change here.**

## Perf coverage

- `tests/perf.lua`: **absent**. Every automated-tests bundle records `perf: skip`
  (`docs/performance.md`, "State" table).
- `core/PerfSetup.lua`, `PanelMasterPerfDB` and the `perf` verb are absent (the verb is reserved).
- The `performance-§1` deviation is ratified in `ARCHITECTURE.md` "Documented deviations". The
  deviation covers the in-game harness. The offline `tests/perf.lua` the #149/#150 guardrail asks for
  is a separate thing, and the deviation does not exempt it.
- No window or transition is covered offline today. `tests/test_panels_page.lua` drives the real
  `E:BuildPage`/`E:Rebuild` against the AceGUI mock for correctness only. It is the natural base for
  the perf scenarios below.

## Over budget (ranked)

Nothing was **measured** over budget. On the mock the worst transition is a tab switch at 1.4 ms mean,
and the worst bulk operation is the profile switch at 40 panels, 5.3 ms. The ranked rows are
**estimates** of in-client cost, where real AceGUI frame creation and the skin's `SkinPaintAce`
per widget dominate. As a rough guide, a cold AceGUI widget costs ~0.3–0.8 ms and a pooled
re-acquire with skin paint ~0.1–0.25 ms.

| Rank | Row | Budget | Estimate (in-client) | Measured (mock) | Basis |
|---|---|---|---|---|---|
| 1 | W7: first Label tab visit, LSM font preload in the same frame as the tab build | first open ≤ 50 ms | **20–150 ms** depending on how many SharedMedia fonts are installed (each face is a file load) | n/a (no fonts in mock) | estimated. Library-owned, but PanelMaster is a trigger |
| 2 | W1: Panels page first show (band, strip and the General tab, ~52 cold widgets plus DoLayout) | ≤ 50 ms | 20–45 ms, borderline | 0.64–1.41 ms | estimated from widget counts |
| 3 | W2: first visit to the Artwork tab (47 widgets, 6 dropdowns, catalog sort) and to Size and position (45 widgets, 10 sliders) | transition ≤ 16 ms | 15–35 ms on a cold visit | 0.7–1.4 ms | estimated. The first visit creates frames cold |
| 4 | W2/W3: a later tab switch or picker change (full release and re-acquire of 23–47 pooled widgets, skin repaint, DoLayout) | ≤ 16 ms | 6–15 ms, borderline on Artwork/Size | 0.3–1.4 ms | estimated |
| 5 | Profile switch with many panels (ReloadProfile, RenderAll, page rebuild in one frame, art TGA loads) | ≤ 16 ms | ~10 panels: < 10 ms. 40 panels with artwork: 20–60 ms | 5.3 ms at 40 panels (logic alone) | estimated. A rare player action |
| 6 | W9: unlock toggle, first time, many panels (one `CreateFrame` overlay per panel) | ≤ 16 ms | 40 panels: 15–30 ms; ≤ 10 panels: < 8 ms | 4.5 ms at 40 panels | estimated |
| 7 | Artwork dropdown commit (one 1024² TGA decode) | ≤ 16 ms | 5–20 ms, one hitch per pick | n/a | estimated |

RenderAll on PEW, `SunnArt.Inject`, scalar refresh, slider drag and the mouseover tick are within
budget, measured or by construction.

## Fix list

1. **Add `tests/perf.lua`** (`#149/#150` guardrail). Scenarios, with ceilings, built on the
   `test_panels_page.lua` page context: Panels page first build; each of the six tab switches;
   picker change; profile switch, unlock toggle and RenderAll at 1/10/40 panels; `Artwork.List`.
   Update `docs/performance.md` so the `§1` deviation covers only the in-game harness.
2. **Tab switches and picker changes rebuild only the editor**: no strip redraw when only the panel changed.
   **Cache each tab's widget tree** while the same panel stays selected. Hide or show instead of
   release and re-acquire, and invalidate on `MSG.PANELS` or a skin change. If a full cache is too
   invasive, keep the rebuild but **time-slice** the heavy tabs (Artwork, Size and position): first
   section this frame, the rest next frame, ≤ 5 ms a step.
3. **Cache `Artwork.List()`**: sort once, invalidate on `SunnArt.Inject`. Today it re-sorts on every
   Artwork-tab build.
4. **Font preload off the tab's frame**: call the shared LSM preload at idle after login, out of
   combat (the #150 scheduler, the same idle slot as the ForeverDB ruling), or at least on the frame
   *after* the Label tab draws. This is a LibKa0s-side fix (`OptionsMedia` acquire currently preloads
   synchronously when `lib.__mediaLazy` is unset). Record it as a library row, not an addon fix.
5. **Pre-warm the Panels page** on first settings open in idle time (build the band and the General
   tab), or show the band first and fill the editor on the next frame (partial first + loading state).
6. **Profile switch / unlock with many panels**: step `RenderAll` and the overlay creation ≤ 5 ms a
   step once the panel count passes a threshold (e.g. > 15). Below that, one frame is fine.
7. **Artwork pick**: accept it as one user-initiated hitch, or pre-touch the chosen art's texture
   when the dropdown row is hovered. Low priority.
8. **#148**: no change (no search box). **ForeverDB scheduler**: not applicable (no LoD data).
