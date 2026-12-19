# AuraMaster: perf audit (PL-AUD-AuraMaster, 2026-12-19)

Read-only audit of `../AuraMaster` at `master` (v2.1.0, TOC `## Interface: 120107, 16001`, dual-client).
Nothing in the repo was changed. The scratch harnesses are under
`/tmp/claude-1000/s/762094523420/scratchpad/audit-AuraMaster/` (`h.lua`, `login.lua`). They load the addon
the way `tests/perf.lua` does and drive the settings pages through `tests/page_helpers.lua`. All of it ran
through `ka0s-bounded` with the Retail client key.

**How to read the numbers.** "Measured" means wall-clock in the headless harness (os.clock, GC on). That
is a **lower bound**: frame, region and AceGUI widget creation are cheap Lua mocks there, and Blizzard's
AuraContainer engine is only a recorder. "Estimated" means scaled from the measured figure and the widget
or frame count. The rule of thumb is about 0.1 ms per AceGUI widget acquired and laid out in the real
client, and 2-4x the headless figure for frame-building work. No in-game capture covers a window or a
transition yet. The four `docs/perf-analysis/` bundles cover combat arms only.

## Summary

- **Windows the addon builds itself:** the first-run **Preset picker** (`settings/PresetPicker.lua`) and
  its preset confirm (a StaticPopup). The **settings panel** is addon-built and heavy: 3 pages, a nav rail
  of 5 sections and about 30 tabs, all AceGUI, all re-rendered whole on every tab or section switch.
  The skin picker, the debug console, the frame picker overlay and the font picker are LibKa0s's, so they
  are out of scope here.
- **The cost is in test mode and the presets, not in window chrome.** Test mode, preset previews, preset
  Apply and the all-container apply pass do all of their per-container work in **one frame**. Their cost
  scales with the container count. The Advanced preset makes 20 containers, and then those rows measure
  **21-58 ms headless**, over the 16 ms transition budget before the real client's frame cost is added.
- **Two settings tabs** draw 130-190 AceGUI widgets in one render: General → Spell categories and
  Filters → Categories. Estimated 13-35 ms in the client.
- **Large loads:** none on demand. There is no ForeverDB or QuestieDB dependency. The one LoadAddOn is
  `Blizzard_AuraContainer` (`core/Compat.lua:94-95`), at login. About 470 KB of Lua data and locale load
  at addon load, under the loading screen.
- **Search boxes:** none. No `lib.SearchBox`, no `SearchBoxTemplate`, no hand-rolled search EditBox and
  no clear control. LibKa0s#148 needs no work here.
- **`tests/perf.lua`** covers the combat engine paths only (14 scenarios). It covers no window, tab,
  test mode or preset path.

## Windows and transitions

| # | Surface / transition | What it builds, loads or scans | Pooled? | Repeated per open? | Cost (headless) |
|---|---|---|---|---|---|
| W1 | Preset picker, first open (`/am preset`, first-run at `core/AuraMaster.lua:134` from `OnEnterWorld`) | `build()` `settings/PresetPicker.lua:602` (frame, dropdown, 5 buttons, footer, marks), then `show()` `:734` → `openUnlocked()` `:311`, which **turns test mode on**: every container builds and dresses its placeholders (W5) | frame built once (`Picker.frame or build()`) | test-mode fill runs every open | **6.8-7.2 ms** with 4 containers; reopen 4.9-8.5 ms; with 20 containers ≈ W5 + 7 ms, est. 30-60 ms in the client |
| W2 | Picker: pick a preset or a style (dropdown/switch) | `preview()` `:353` → `Presets.BeginPreview` `modules/Presets.lua:233`: restore the snapshot, `write` the preset (create N containers, engines), `SetTestMode(true)` | placeholders pooled per style (`Preview.Show` `modules/Preview.lua:297`) | every pick restores, then rewrites | simple 2-7 ms, intermediate 4.5-5.5, healer 5.4-6.9, **advanced/bars 24.5-35.9 ms, advanced/icons 18.1-22.0 ms**, empty 1.3-1.5 |
| W3 | Picker: Apply | `Presets.EndPreview(true)` `:262`, or `Presets.Apply` `:153` when nothing is previewed | n/a | n/a | **Apply advanced/bars 20.6 ms** |
| W4 | Picker hide / refresh | fade out, restore lock, test mode off | n/a | n/a | 1.2 ms / 0.15 ms |
| W5 | Test mode on (`/am test`, the Master controls checkbox, the launcher; `Preview.SetTestMode` `modules/Preview.lua:72`) | `VISIBILITY_CHANGED` → `CM.ApplyVisibility` (`modules/ContainerManager.lua:376`, `:923`) → `Preview.Show` per container: compile plan, `Preview.Placeholders`, acquire, `Style.Element`, `FillPreview`, `SetPoint` per placeholder | yes (`NS.Pool`, one pool per style) | re-dress only when `previewDirty` | 4 containers 6.3-6.9 ms (1.3 MB); **20 containers 20.9-28.5 ms (2.2-5.6 MB)** |
| W6 | Test mode **FULL** (`/am test full`) | as W5, with every container filled to capacity (`Preview.FullSet` `:170`) | yes | yes | **20 containers 58.5 ms, 12.3 MB** |
| W7 | Test mode off | hide holders, release pools | n/a | n/a | 0.14 ms (4) / 1.1-1.4 ms (20) |
| S1 | Settings: General page first show | `Helpers.RenderPage` `settings/OptionsSetup.lua:647`: `ClearScroll` then a full `RenderTabbedSchema` | AceGUI pool | **every show re-renders** | 0.8 ms, 26 widgets |
| S2 | General → Spell categories tab (`renderSpells` `settings/GeneralSpells.lua:800`) | lead-in, picker, manage block, `H.IdList` `:847` over `entriesFor` `:224` (`sortedByName` runs spell-name lookups for every id), `candidates()` `:244`, which walks every category, every container's lists and `global.timedSpells` and sorts, and `overlapLine` `:683` per entry, which scans the other categories | AceGUI pool, not virtualised | every switch, and every category pick re-renders the tab | **4.3 ms, 192 widgets, 2.9 MB**; worst category (`defensives`) 5.9 ms; est. **20-35 ms** in the client |
| S3 | General → Presets / Dispel colors / Window / Appearance | schema rows, preset cards, skin rows | AceGUI pool | every switch | 0.25-0.64 ms, 7-48 widgets |
| S4 | Containers page first show + band + rail | `RenderContainerPage` `:719` | AceGUI pool | every show | 0.5 ms, 32 widgets (2.0 ms with 20 containers) |
| S5 | Filters → Categories tab (`renderCategories` `settings/Filters.lua:732`) | one row per HELPFUL/HARMFUL category with state dropdowns | AceGUI pool, not virtualised | every switch | **2.1 ms, 133 widgets, 1.3 MB**; est. **13-25 ms** |
| S6 | Filters → Overrides / Situations | 2 IdLists (`settings/Filters.lua:870`), situation rows | AceGUI pool | every switch | 0.4 ms, 18-19 widgets |
| S7 | Section switch via rail (Filters / Layout / Bars / Icons / Text) | full section render | AceGUI pool | every switch | Bars **1.6 ms, 81 widgets** (est. 8-12 ms); Text 1.7 ms, 64 widgets; others 0.4-0.8 ms |
| S8 | Style-section tabs (Bars, Icons, Text, Layout) | schema rows | AceGUI pool | every switch | 0.3-1.0 ms, 6-57 widgets |
| S9 | General → Presets tab: preview a preset (`settings/GeneralPresets.lua:74`) | same as W2, then `CONTAINERS_CHANGED` → `RequestPanelRefresh` (`settings/OptionsSetup.lua:452-465`) re-renders the panel on the next frame | as W2 | yes | W2 plus one page render on the following frame |
| D1 | Container drag (`modules/Anchors_Snap.lua:831-848`) | `Snap.Tick` every 0.03 s: candidate rects over every container | n/a | per drag | not measurable headless (needs a live drag); est. < 1 ms per tick at 20 containers |
| P1 | StaticPopups (delete container or category, reset all, attach, apply preset) | Blizzard StaticPopup | Blizzard | n/a | negligible |

There is no back/forward history, sort, or filter-as-you-type in this addon.

**Background in-world frames (not windows, but frames the player feels).** The all-container apply pass
`CM.RequestApply(nil, true)` (`modules/ContainerManager.lua:176`, run by `applyDirty` `:293`) measures
**21.3 ms and 7.8 MB per pass with 20 containers** (applyPass with 4 containers: 1.7 ms, 107 KB/iter in
perf.lua). It runs on:

- a skin change (`modules/ContainerManager.lua:997-1000`, `NS.Skin.OnLooksChanged`);
- the font primer's refresh **1.5 s after every loading screen** that primed a font
  (`modules/FontPrimer.lua:60`, `:180-192`), which is in the world;
- `TIMED_SPELLS_CHANGED` (`:927`), when a new timed buff is learned;
- `/am redraw full` (`:569`).

## Large loads

| Load | Size | When | In combat? | Cost |
|---|---|---|---|---|
| `Blizzard_AuraContainer` LoadAddOn (`core/Compat.lua:94-95`) | Blizzard's | `CM.Init`, at login | no (login) | not measurable offline; one-off |
| Embedded data, `defaults/*.lua` | CastToAura 56 KB, CastToAura_Forever 52 KB, Categories 48 KB, Categories_Retail 36 KB, Categories_Forever 32 KB, UserCategories 52 KB, Presets 60 KB, Profile 24 KB (≈360 KB) | addon load (loading screen) | no | all addon files parse in 45 ms headless. **Both clients' seed tables load on each client**: `CastToAura_Forever.lua:648` swaps after both are built, and `Categories.lua:525` picks one of two tables that are both built. That is ~88 KB of dead source a session, harmless under the loading screen |
| Locale `locales/enUS.lua` | 108 KB | addon load | no | in the 45 ms above |
| SavedVariables `AuraMasterDB`: restore stale preview snapshots and run the migration ladder (`core/Database.lua`, `core/Database_Migrations.lua`; `Presets.RestoreStaleSnapshots` `modules/Presets.lua:287` walks every profile) | per profile | `OnInitialize` | no | 1.4-2.2 ms headless |
| Container build at login (`CM.Init` `modules/ContainerManager.lua:978-985`) | n/a | `OnEnable`, under the loading screen | reload in combat: build only, no settings | 4 containers 3.5 ms; **20 containers 19.8 ms** `OnEnable` + 9.2 ms `OnEnterWorld` + timers (headless). Under the loading screen, so not a felt frame |
| `AuraMasterPerfDB` | capture only | `/am perf` | n/a | n/a |

There is no ForeverDB, ForeverDB_Full, ForeverDB_Locales or QuestieDB dependency, so the LibKa0s#150
scheduler does not apply here.

## Search boxes

None. Every EditBox in the addon is an input, not a search:

- the container name and frame name (`settings/Containers.lua:60`, `settings/Layout.lua:447`);
- the custom text template (`settings/Text.lua:134`, `:304`);
- the category create and rename boxes (`settings/GeneralUserCategories.lua:210`, `:385`);
- the IdList "Add a spell" lines (`settings/GeneralSpells.lua:847`, `settings/Filters.lua:870`, the
  library's IdList).

All of them are on settings pages, so per the ruling none gets an "x". The addon has no window search
box and no own clear control.

## Perf coverage

`tests/perf.lua` exists (399 lines; asserted by `tests/test_perf.lua`). It has 14 scenarios, all on the
combat engine path: compile, applyPass, restyle, restyleText, restyleTextGlow, visibilityPass, unitSwap,
viewSwap(Absent), probeOverhead{Off,On}, probeAbsent, unitAuraFiltered and emptyWatchAura. They run on
the 4-container starters fixture. This run:

```
applyPass                 200      1.71694         30.0     107059.0
restyle                   200      1.43783          0.0      50682.0
restyleTextGlow           200      3.25455          0.0     144963.6
visibilityPass           1000      0.02373          8.0        384.0
```

**Not covered:** the Preset picker's open, its picks and Apply; test mode on, off and FULL; any settings
page, tab or section render; the all-container apply pass at a large profile. Nothing runs at the
Advanced preset's 20 containers.

## Over budget (ranked)

| Rank | Row | Budget | Figure | Measured / estimated |
|---|---|---|---|---|
| 1 | W6 test mode FULL, 20 containers | transition 16 ms | 58.5 ms, 12.3 MB | measured (headless lower bound) |
| 2 | W1 Preset picker first open on a 20-container profile (`/am preset`) | first open 50 ms | ≈ W5 + 7 ms headless; est. 30-60 ms+ in the client | estimated (built from measured parts) |
| 3 | W2/S9 preview Advanced (bars 24.5-35.9, icons 18.1-22.0 ms) | transition 16 ms | 18-36 ms | measured |
| 4 | W5 test mode on, 20 containers | transition 16 ms | 20.9-28.5 ms | measured |
| 5 | All-container apply pass, 20 containers (skin change, post-loading-screen font refresh, timed-spell learned) | any frame 16 ms | 21.3 ms, **7.8 MB garbage** a pass | measured |
| 6 | W3 Presets.Apply Advanced | any frame 16 ms | 20.6 ms | measured |
| 7 | S2 General → Spell categories tab / category pick | transition 16 ms | 4.3-5.9 ms headless, 192 widgets → est. 20-35 ms | estimated |
| 8 | S5 Filters → Categories tab | transition 16 ms | 2.1 ms headless, 133 widgets → est. 13-25 ms | estimated |
| 9 | S7 Bars section switch | transition 16 ms | 1.6 ms headless, 81 widgets → est. 8-12 ms (borderline) | estimated |
| 10 | W1 first-run picker on the Simple seed (4 containers) | first open 50 ms | 6.8-7.2 ms headless → est. 15-30 ms | estimated, likely within budget |

Within budget: every other settings tab (≤ 57 widgets, ≤ 1 ms headless), test mode off, picker
hide/refresh, a single-container apply (1.0 ms, but 2.2 MB allocated), the combat paths in perf.lua, and
the drag tick. Login work (≈ 20-30 ms at 20 containers) runs under the loading screen.

## Fix list

1. **Step the test-mode fill (rows 1, 2, 4, and the fill half of 3).** Make `CM.ApplyVisibility`'s
   `Preview.Show` loop a LibKa0s stepper: one or a few containers a step, ≤ 5 ms a step. Hold the stepper
   in combat (test mode already refuses there) and cancel it on test mode off. Show the containers nearest
   the screen centre, or in registry order, first. FULL fills in the same steps.
2. **Pre-warm placeholder pools idle** (rows 1, 2, 4): after login, out of combat, warm each container's
   placeholder pool for its current style in time-sliced steps. Test mode on then only dresses frames.
3. **Preset preview and Apply (rows 3, 6):** split `write` into steps: registry write and snapshot in the
   first frame, then container creation and engine build one container a step, then the test-mode fill
   from fix 1. Hold the picker's buttons in a loading state (the LibKa0s loading-state piece) until the
   last step lands. Debounce dropdown picks (≈ 150 ms) so scrolling through presets does not build each
   one.
4. **Step the all-container apply pass and cut its garbage (row 5):** let `applyDirty(all)` take a few
   containers per frame when no lockdown is pending. Find the 7.8 MB per pass. The per-button closures
   and tables in the restyle and re-dress path are the likely source (`restyleTextGlow` alone is
   145 KB/iter). Reuse scratch tables as `unitSwap` does. Combat behaviour is unchanged: the pass is
   already held there.
5. **Spell categories tab (row 7):** cache `candidates()` and the per-entry `overlapLine` in one claim
   index keyed by category, and invalidate it on `categorySpells`, container-filter and timed-spell
   changes. Render only the visible part of the IdList (virtualise the two-column grid, or page it at
   about 40 entries with "+N more") so a category pick draws a fixed widget count.
6. **Filters → Categories tab (row 8):** draw only the categories that apply to the container's aura
   type, or split HELPFUL and HARMFUL into two sub-tabs. Alternatively, keep the tab's widgets across
   re-renders when only a value changed (refresh in place, not ClearScroll).
7. **Settings panel in general (rows 7-9):** `Helpers.RenderPage` (`settings/OptionsSetup.lua:647`)
   clears and rebuilds the whole tab on every switch. Have the library keep each rendered tab's widget
   group and re-show it when no structural change happened since. That is a LibKa0s Options candidate.
8. **Dead client data (not over budget):** load only the running client's CastToAura and Category seed
   tables (TOC-level, or a guard at the head of each file). That saves ~88 KB parse a session.
9. **Perf scenarios to add to `tests/perf.lua`, with ceilings:**
   - picker first open and reopen;
   - preview of each preset × style;
   - Apply Advanced;
   - test mode on, off and FULL at 4 and at 20 containers;
   - the all-container apply at 20 containers, with a bytes ceiling;
   - a render of each settings tab, with widget-count ceilings: Spell categories, Filters → Categories,
     Bars.

   Assert step counts and widget counts, which are deterministic, and leave wall-clock as orientation
   only.
