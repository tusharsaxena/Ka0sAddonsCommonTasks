# PL-AUD-LibKa0sSkinTester: perf audit of Ka0s Skin Tester

Read-only audit of `../LibKa0sSkinTester` at `fe72836` (master, clean tree, v2.1.0, LibKa0s v1.133-era payload),
2026-12-19. TOC `## Interface: 120107, 16001` (Retail + Forever), so the offline runs used both kit profiles.
Scratch harness: `/tmp/claude-1000/s/762094523420/scratchpad/audit-LibKa0sSkinTester/build.lua` (loads the addon
through `tests/loader.lua` the way `tests/perf.lua` does). Nothing in the repo was touched.

## Summary

- **One window:** the skin showroom (`LibKa0sSkinTesterShowroom`, 960 x 640, fixed size). It has no tabs, no
  side tabs and no history. Its body is a single scroll of 12 sample sections, and every one of them is built
  eagerly on first open.
- **Transitions:**
  - skin change, by a selector card or the Source dropdown (the heavy one);
  - fold/unfold;
  - Master scale and opacity;
  - scroll;
  - open/close through the fader.
- **No large loads:**
  - no LoadOnDemand dependency (EllesmereUI is an optional, non-LoD dep);
  - no `LoadAddOn`;
  - no ForeverDB or Questie use;
  - no embedded data file. `media/` is only logos (968 KB on disk, and only the 64 KB `.128.tga` is used, as
    the TOC icon).
- **First open:** measured offline at 11-25 ms. It builds 340 frames (345 under Forever) and allocates about
  10.6 MB, most of it mock overhead. **Estimated 25-60 ms in the client, so at or over the 50 ms budget.**
- **First-run picker path:** on a fresh profile, the first-run skin picker opens the showroom as its preview
  *inside `OnEnable`*. The whole build then stacks onto the login frame: 14-21 ms offline, 377 frames.
- **Skin change:** measured at 3.7-5.4 ms offline, with 1631 API calls (Retail) or 1656.5 (Forever) and
  266.7 KB allocated per change (339 KB through `Selector.Pick`). **Estimated 10-20 ms in the client, which is
  borderline over 16 ms.** The cost is mostly the library's `Skin:Repaint` walk over every recorded frame.
- **Within budget:** toggle, scale and opacity, and fold are all far under it, at 0.002-0.1 ms.
- **Search boxes:** one `lib.SearchBox` *sample* in the Controls section. It has no own clear control, so it
  gains the PL-LK-148 "x" icon automatically. There is no real search box and none on a settings page.

## Windows and transitions

### W1. Skin showroom: `modules/Showroom.lua`

**Opened by:**
- `/st show`;
- the launcher's Show window entry (`core/LauncherSetup.lua:66-67`);
- the key binding button (`modules/Showroom.lua:650-664`);
- the skin picker's preview (`settings/Panel.lua:180-186`).

All four go through `R.Toggle`/`R.Show` (`Showroom.lua:562-593`).

**First open: `build()` (`Showroom.lua:427-505`), run once per session and then cached in `frame`
(`:567`).**

Chrome:
- frame, title bar and marks (`W.HeaderButtons`, `:378-395`);
- footer (`W.Footer`, `:271-286`);
- fader (`:418-422`);
- body, scroll frame, scrollbar (`:322-345`) and fold (`buildFold`, `:157`).

Then the chrome paint calls: `Shell`, `TitleBar`, `Band`, `Header`, `CloseButton` and `ScrollBar`
(`:489-498`).

Selector (`NS.Selector.Build`, `modules/Selector.lua:98-124`):
- one card per skin in `lib:Skins()` (9 skins);
- a `W.Dropdown` for the source;
- `M.Refresh`.

`buildSections` (`Showroom.lua:347-376`) builds **all 12 sections eagerly**, each one `pcall`ed. Every
section creates its sample frames and paints each through `R.Paint`, and each paint is recorded by the
library for later repaints. The sections (where each `R.AddSection` is):

| Section | Where |
|---|---|
| chrome | `ShowroomChrome.lua:9` |
| controls | `ShowroomControls.lua:157` (Ace widgets, a Blizzard `DropdownButton`, checkboxes, a slider, the SearchBox sample) |
| text | `ShowroomText.lua:10` |
| lists | `ShowroomLists.lua:17` |
| panels | `ShowroomPanels.lua:22` |
| overlays | `ShowroomOverlays.lua:191` (incl. the named `LibKa0sSkinTesterSampleTooltip`, `:29`) |
| addon surfaces | `ShowroomOwner.lua:142` (a stock-template window, `:112`) |
| widgets | `ShowroomWidgets.lua:367` (drag handle, Autocomplete, Feed toast `PreviewRow`, header marks, context menu, ...) |
| values | `ShowroomValues.lua:265` (walks `lib.SCHEMA` and `ResolveSkin` keys, `:184-225`) |
| textures | `ShowroomTextures.lua:128` |
| fonts | `ShowroomFonts.lua:257` (one 3-string line per skin; `F.Rows()` measures 9 skins x 3 roles x 3 corpus strings on a hidden probe, `:105-138`) |
| hud | `ShowroomHud.lua:132` (per-skin HUD lines and a StatusBar) |

Nothing is pooled or virtualised, and nothing is built lazily per section. The 340 frames, plus their font
strings and textures, all exist after the first open.

**Measured offline** (harness, 5 runs per profile):

| Profile | First open | Allocated | Frames created |
|---|---|---|---|
| Retail | 11.3-25.2 ms | 10,652 KB | +340 |
| Forever | 10.9-11.1 ms | 10,815 KB | +345 |

The mock's frames are Lua tables, so the KB figure overstates what the client allocates. The ms figure
understates the client's cost, where it pays for real `CreateFrame`, template instantiation (Ace,
`DropdownButton`, `InputBoxTemplate`, `UICheckButtonTemplate`) and font loads. Font measuring is a no-op
offline, because the harness has no LibSharedMedia. A `Perf.Note("build")` bucket exists (`Showroom.lua:428`,
`:502`), but no in-game capture is stored (`docs/perf-analysis/` holds only its README).

**Repeated per open?** No. `R.Show` on a built window only does the following:
- runs a pending redraw if the skin changed while the window was hidden (`:568`);
- on the first show only, adds the window to `UISpecialFrames` (`:569-573`);
- runs `fader:Show()`;
- lays the fold only when it is owed (`owesLay`, `:135-141`);
- runs `syncBar()`.

The `showroomToggle` scenario measures this at 0.005 ms, with 2 API calls and 64 bytes, which is the mock's
own flip.

**Transitions:**

| # | Transition | Path | Work | Offline cost |
|---|---|---|---|---|
| T1 | Skin change: selector card click / Source dropdown / settings Skin row / picker | `Selector.lua:92,144-157` -> `NS.ApplySkinChoice` -> library `Skin:Repaint` (every frame recorded for this owner) -> `OnLooksChanged` -> `redrawShowroom` (`Showroom.lua:618-626`): `Selector.Refresh`, footer, 8 section redraws (`R.OnRedraw`) | ~1631 widget API calls (Retail) / 1656.5 (Forever), 266.7 KB/change; about 87% of the bytes are the library walk (`tests/perf.lua:206-207`), and the Feed toast row repaints whole with a fresh snapshot per paint (`perf.lua:247-251`) | **measured** `skinRepaint` 4.32 ms (R) / 4.23 ms (F); via `Selector.Pick` 3.7-5.4 ms, 339 KB |
| T2 | Skin changed while hidden, then open | `redrawPending` (`:640-643`) -> `R.Show` runs `redrawShowroom` (`:568`) | T1's section part only (the library repaint already ran) | ~1-4 ms est. inside the open frame |
| T3 | Fold / unfold (minimize mark, `/st set minimized`) | `toggleFold` (`:151`) -> `layFold` (`:126-133`): `SetHeight`, top-left pin, `W.Fold:Apply` | hides the body and footer, no rebuild | **measured** 0.03-0.10 ms |
| T4 | Master scale / opacity drag | `R.ApplyWindowSettings` (`:510-521`) | `SetScale`, `Windows.Restore`, fader resting alpha | **measured** 0.0024 ms, 2 calls, 0 bytes |
| T5 | Scroll (wheel, knob) | `onWheel`/`onBarValue`/`syncBar` (`:290-318`) | scroll offset and knob height | trivial (est. < 0.1 ms) |
| T6 | Sample tab click (Chrome section) | `ShowroomChrome.lua:12-24` | 3 `SetTabSelection` paints | trivial (est.) |
| T7 | `/st widths` (a report, not a window) | `F.PrintWidths` (`ShowroomFonts.lua:166-178`): `Invalidate` + full `Measure` | 27 `SetFont` + 81 `SetText`/width reads | est. 1-3 ms in the client; 0.02-0.03 ms offline (no LSM) |

## Large loads

| Load | Size | When / trigger | In combat? | Cost |
|---|---|---|---|---|
| LoadOnDemand dependencies | none (`LibKa0sSkinTester.toc`: OptionalDeps are Ace3, LSM, LDB, LibDBIcon and EllesmereUI, none of them LoD) | n/a | n/a | n/a |
| `LoadAddOn` / ForeverDB / Questie | none (grep over `core/`, `modules/` and `settings/` finds nothing) | n/a | n/a | n/a |
| Embedded data | none. `media/logos/` totals 968 KB, and the client reads only the 64 KB `logo.128.tga` (TOC IconTexture). The `.jpg`, `.png` and 352 KB `.tga` are repo assets that are never loaded | n/a | n/a | n/a |
| SavedVariables walk | `LibKa0sSkinTesterDB`: migration step 2 walks every stored profile recursively (`core/Database.lua:15-35`), once, only when `schemaVersion` < 2 | login (`OnInitialize`) | no (login) | tiny: a handful of small profiles |
| **The showroom build on the first-run path** | 377 frames | `OnEnable` -> `NS.MaybeShowSkinPicker` (`core/LibKa0sSkinTester.lua:143`, `settings/Panel.lua:212-221`) -> picker `preview.enter` -> `R.Show` -> `build()`. Fires only while `skin.pickerSeen` is false (a fresh or reset profile) | skipped in combat (`Panel.lua:219`) | **measured** 13.9-21.2 ms offline, stacked into the login frame |

## Search boxes

| Where | Kind | Own clear control | Context |
|---|---|---|---|
| `modules/ShowroomControls.lua:38-47`, used `:215-217` | `W.SearchBox(cell, 180, {hint, owner})`, a **sample** of the library widget; when the library is absent, an `InputBoxTemplate` EditBox (`:43-46`) | none | in the window (Controls section), not `opts.panel`. With PL-LK-148 it shows the "x", which the showroom should display as a covered surface (see F5) |
| `modules/ShowroomWidgets.lua:119-125` | hand-rolled `InputBoxTemplate` EditBox hosting the `W.Autocomplete` sample | none | in the window. An autocomplete input, **not a search box**; leave it as it is |
| settings pages | none built by the addon (the panel is composed from LibKa0s-Options helpers, `settings/Panel.lua`) | n/a | n/a |

## Perf coverage

`tests/perf.lua` exists. It sits outside the green gate, and its file header (`:6-13`) says so. Runs are
bounded, with both profiles exiting 0:

```
scenario                iters     ms/iter  api/iter  bytes/iter
showroomToggle           2000     0.00479       2.0        64.0      (forever 0.00534)
skinRepaint               500     4.31875    1631.0    266677.6      (forever 4.22901 / 1656.5 / 266677.3)
applyScale               2000     0.00241       2.0         0.0
applyAlpha               2000     0.00236       2.0         0.0
```

**Covered:**
- open/close of the built window (T-open, repeat);
- skin change (T1), with API and byte ceilings keyed by profile (`perf.lua:299-317`);
- scale and opacity (T4).

**Not covered:**
- **the first open / build.** It is excluded on purpose (`perf.lua:12-13,43`), so the window's one
  over-budget candidate has no ceiling;
- the first-run picker path that builds the window inside `OnEnable`;
- fold/unfold (T3);
- pending-redraw-on-open (T2);
- the `Selector.Pick` click path (T1 is driven through `ApplySkinChoice`, which skips the SV write);
- `/st widths` (T7);
- any wall-clock budget assertion (ms are printed for orientation only).

## Over budget (ranked)

| Rank | Row | Budget | Figure | Measured / estimated | Why |
|---|---|---|---|---|---|
| 1 | First open of the showroom (`build()`, 340 frames, 12 sections at once) | 50 ms | 11-25 ms offline; **25-60 ms est. in client** | measured offline, client estimated | eager build of every section, ~340 frames and their regions, several heavy templates (Ace widgets, `DropdownButton`, a stock window, a named tooltip), and every paint recorded for the repaint walk |
| 2 | First-run picker opening the showroom inside `OnEnable` | no build in a load's frame; 50 ms | 14-21 ms offline, plus the picker; **30-70 ms est.** stacked on login | measured offline, client estimated | `MaybeShowSkinPicker` runs synchronously at the end of `OnEnable` (`core/LibKa0sSkinTester.lua:143`) |
| 3 | Skin change with the showroom open (T1) | 16 ms | 3.7-5.4 ms offline, 1631 calls, 267-339 KB; **10-20 ms est.** | measured offline, client estimated | the library repaints every recorded frame in all 12 sections, most of them scrolled out of view; the Feed toast row re-snapshots per paint; ~0.3 MB of garbage per click invites a GC step in the next frames |
| - | T2 pending redraw on open | 16 ms | ~1-4 ms est. | estimated | within budget |
| - | T3 fold, T4 scale/opacity, toggle, T5 scroll, T6 sample tabs | 16 ms | 0.002-0.1 ms | measured (T3, T4, toggle) | within budget |
| - | T7 `/st widths` | 16 ms | 1-3 ms est. | estimated | within budget |

There is no stepped work in this addon, so the 5 ms step budget does not apply today.

## Fix list

- **F1 (rank 1): lazy section build, visible rows first.** Build the chrome, the selector and the sections
  that fit the 640 px viewport in the first frame. Build the rest with the PL-LK-149 `lib.Stepper`, at ≤ 5 ms
  per step, in later frames (or on first scroll into view), each with the library's loading state in its
  holder.
  - `buildSections` already isolates each section (`Showroom.lua:347-376`). Its `content:SetHeight` needs
    the section heights, so either pre-declare each section's height or re-run the layout pass as each
    section lands.
  - Wrap the open with the PL-LK-149 `OpenTimer`, so `/st debug` [TIMING] shows the real ms.
- **F2 (rank 2): never build in the login frame.** Defer `NS.MaybeShowSkinPicker` out of `OnEnable`, to a
  `C_Timer.After` a few seconds after `PLAYER_ENTERING_WORLD`, out of combat, as with the ForeverDB idle
  moment. Alternatively, let the picker's `preview.enter` open the showroom on the next frame, so the picker
  draws first. Either way, F1 makes the deferred build cheap.
- **F3 (rank 3): a cheaper skin change.**
  1. Repaint only the built and visible sections now; mark the others dirty and repaint them as they scroll
     in. This needs a library hook, either a per-owner repaint scope or a "dirty until shown" flag on
     recorded frames, filed against LibKa0s rather than patched here.
  2. Stop the Feed `PreviewRow` re-snapshot per paint (library side, `perf.lua:247-251`: +146 calls,
     +19.7 KB).
  3. Cut garbage: the 267 KB per change is mostly the library walk, so pre-sized/reused tables in
     `Skin:Repaint` (GC avoidance).
  4. Debounce rapid Source/skin flips so only the last one repaints.
- **F4 (coverage): add the missing scenarios to `tests/perf.lua`** with PL-LK-KIT's budget helpers:
  - `firstOpen` (a fresh instance per iteration, frames-built and bytes ceilings, and a 50 ms wall check
    with the kit's factor);
  - `firstRunPickerEnable` (asserts no build inside `OnEnable` once F2 lands);
  - `foldToggle` (≤ 16 ms, 0 bytes);
  - `reopenPendingRedraw`;
  - `selectorPick` (the click path, including the SV write).

  Re-pin `skinRepaint` after F3.
- **F5 (search box, PL-LK-148):** once LibKa0s ships the "x" icon, re-vendor. The Controls sample
  (`ShowroomControls.lua:215`) then shows the icon. Add it to the showroom's coverage claim
  (`R.used` / `tests/test_showroom_coverage.lua`), and seed sample text so the icon is visible in the
  showroom. The sample has no own clear control, so there is nothing to remove. The Autocomplete input
  (`ShowroomWidgets.lua:121`) is not a search box; leave it.
- **No large-load work:** there is no LoD dependency, no ForeverDB and no big data or SV walk.
  `DEPENDENCIES.md` needs no `Large data` row.
