# PL-AUD-RangeMaster: perf audit (read-only)

Repo: `../RangeMaster` at `7415cc1` (master, clean). TOC `## Interface: 120107, 16001` (Retail and Forever). LibKa0s v1.135.0 is vendored. Nothing in the repo was changed. Scratch harness: `/tmp/claude-1000/s/762094523420/scratchpad/audit-RangeMaster/h.lua`. It loads the addon as `tests/run.lua` does and reuses `tests/settings_env.lua` for the pages. It was run on both kit clients.

## Summary

- **RangeMaster has no primary window.** The launcher declares none (`core/LauncherSetup.lua:28`, "There is no Show window entry"). The addon is a HUD of range containers plus a settings panel. It builds two small windows of its own:
  - the **preset picker** (`settings/Presets.lua:520-557`, `/rm preset`, first run);
  - the **band set dialog** (`settings/BandSetDialogs.lua:124`, one window with three bodies, opened from the Band sets page).

  It also has a frame-pick overlay (`modules/FramePicker.lua:189`), which is not a window. The sim panel, debug console, perf panel and skin picker belong to LibKa0s.
- **Everything measured is well under budget offline.** The largest figure is 3.0 ms (preset picker dismiss, which restores the player's set and re-syncs the containers). Settings-page renders take 0.7–2.0 ms offline at 23–60 AceGUI widgets per render.
- The only rows that could approach a budget in the client are these:
  - the **Containers page's full re-render on every transition**: rail, tab, banner switch, and every structural write through `NS.RequestPanelRefresh`. It is estimated at 6–15 ms with real AceGUI widgets. Its first show is estimated at 10–25 ms. Both are on a settings page.
  - the **preset picker's preview pick**, which tears down and rebuilds the HUD containers. It is estimated at 3–10 ms.
- **Nothing is over budget on the evidence.** The ranked table below lists borderline rows only.
- **No large loads.** There is no LoadOnDemand dependency and no ForeverDB, ForeverDB_Full, Locales or QuestieDB use. LibKa0s's vendored `ForeverDB.lua` (47 KB) and `RecipesForever.lua` (251 KB, a lazy builder) are parsed at file load through the library XML, but RangeMaster never calls them. Its own data files total 36 KB. Its SavedVariables walks at login are small.
- **No search box.** There is no `lib.SearchBox`, no `SearchBoxTemplate` and no hand-rolled search EditBox. The two text inputs that suggest are `H.IdInput` add boxes on a settings page. **#148: nothing to change.**

## Windows and transitions

| Surface | Trigger | What it builds / loads / scans | Pooled / virtualised | Repeated per open? |
|---|---|---|---|---|
| **Preset picker** first open | `/rm preset` (`settings/Presets.lua:668`), first run per profile from `OnEnable` (`core/RangeMaster.lua:47` → `NS.MaybeShowPresetPicker`, `:645`; held to `PLAYER_REGEN_ENABLED` in combat) | `build()` (`:520`): one BackdropTemplate frame plus the following: a `KW.Dropdown` with 6 options (`:424`), `KW.HeaderButtons` (`:455`), `KW.Footer` (`:487`), about 6 `textButton`s and 4 font strings, all skinned. `show()` (`:623`) records the lock, unlocks, turns on test mode (`openUnlocked`, `:275`). On an empty profile it previews Simple at once (`pick`, `:321`). | Frame built once and kept (`Picker.frame or build()`) | No: only `refresh()` + `layout()` (`:588`, `:568`) per later open |
| Picker: pick a preset (dropdown) | `pick(key)` (`:321`), refused in combat | `Presets.BeginPreview` (`modules/Presets.lua:288`): `CM.Snapshot` (deep copy) at the first pick, `RestoreSnapshot` on later picks, then `build(key)` (`:249`): `CM.Clear` plus 4–8 `CM.Create`. `CM.RequestApply` (`modules/ContainerManager.lua:121`) coalesces to one `CONTAINERS_CHANGED` next frame, then `Container.Sync` (`modules/Container.lua:1043`) releases stale instances and acquires new ones from keyed pools, plus `Plates.SyncAll`. | Container instances are pooled (`Pool.NewKeyed`) | Every pick is a full HUD rebuild (2 frames: the pick's, then the sync's) |
| Picker: Apply / Not now / close / Escape | `apply` (`:375`), `dismiss` (`:352`) | `EndPreview(false)` → `RestoreSnapshot` + sync; `settle` (`:285`) writes lock and test mode | as above | yes |
| Picker: lock / test toggles | `toggleLock` (`:292`), `toggleTest` (`:298`) | one setting write plus `refresh()`; test-mode toggle can end a preview (restore + sync) | n/a | cheap |
| Picker: Apply confirm | `StaticPopup_Show("RANGEMASTER_APPLY_PRESET")` (`:381`) | Blizzard StaticPopup | n/a | cheap |
| **Band set dialog**: New / Copy bands / Restore preset | Band sets page buttons → `NS.ShowNewBandSetDialog` (`settings/BandSetDialogs.lua:448`), `NS.ShowCopyBandsDialog` (`:535`), restore (`:604`) | Window frame built once (`buildFrame`, `:124`). **Body rebuilt per open** (`open`, `:172`): one AceGUI SimpleGroup Flow with 9–10 widgets (EditBox, 1–3 Dropdowns, CheckBoxes, 2 Buttons). Restore builds a diff of up to 8 lines (`MAX_DIFF_LINES`). Released on every hide (`:137`). | AceGUI pool | Yes, cheap (10 widgets) |
| Frame picker overlay | Containers page > "Pick a frame" (`settings/Containers.lua:483`) | Overlay plus outline built once. `OnUpdate` (`modules/FramePicker.lua:189`) walks the mouse-focus parent chain to a named ancestor every frame while picking. Refused in combat. | n/a | Per frame while picking (a few parent hops, cheap) |
| Settings: **Containers page** (canvas, `H.SetRenderer`, `settings/Containers.lua:663`) | Settings > Range Master > Containers | `render` (`:618`) cancels the drag lists and style tiles, `H.ClearScroll`, then draws: the banner (`drawBanner`, `:568`, walks `CM.List`); the `NavRail`; `H.RenderTabbedSchema` for the entry's tab. The Display entry adds a `W.ReorderList` of elements (`settings/Containers_Display.lua:569`), the Dot tab's style tiles, the spell chip `ReorderList` (`settings/Containers_SpellChips.lua:297`) and an `H.IdInput` (`:355`). | AceGUI pool. **Not partial**: every render releases and rebuilds the whole scroll | **Yes**: every rail click (`:637-642`, `RefreshPanel(ctx, true)`), tab click (`sectionOpts.rerender`, `:607`), banner container switch (`NS.ShowContainer`, `:354`) and structural write |
| Containers: structural writes | `NS.RequestPanelRefresh` (`:343`): coalesced to one next-frame `Helpers.RefreshAllPanels` (`settings/OptionsSetup.lua:200`) | New, duplicate, delete, copy and frame-pick re-render every shown page. `BANDSETS_CHANGED` and `ANCHORS_CHANGED` (`settings/BandSets.lua:955-960`) do too. `ANCHORS_CHANGED` follows a spell or talent rebuild (`modules/Range.lua:580-600`, debounced 0.5 s, `:106`). | as above | yes (coalesced per frame) |
| Settings: **Band sets page** | Settings > Band sets | `render` (`settings/BandSets.lua:935`): `ClearScroll`, header (`drawHeader`, `:887`; a picker dropdown with own sets plus every preset, `pickerEntries`, `:670`), `RenderTabbedSchema` with the band rail and per-band items (`bandItems`, `:444`) | AceGUI pool; full re-render | yes: set switch, band select, every band edit |
| Settings: General (with the Presets tab), Profiles, About | Settings | Library schema render (`settings/General.lua:237`). The Presets tab draws 6 cards (`settings/Presets.lua:109-131`). | Library | Library-rendered |
| Sim panel, debug console, perf panel, skin picker | `/rm sim`, `/rm debug`, `/rm perf`, `/rm skin`, first-run skin picker after the preset picker | LibKa0s windows. RangeMaster adds only the sim source (`modules/Sim.lua:95`) and diagnostics sections. | Library | Library-owned |

## Large loads

| Load | Size | When / trigger | In combat? | Cost |
|---|---|---|---|---|
| LoadOnDemand dependencies | none | n/a | n/a | n/a. `OptionalDeps` are Ace3, LSM, LDB, LibDBIcon, LibRangeCheck-3.0 and EllesmereUI, all non-LoD. |
| ForeverDB / ForeverDB_Full / Locales / QuestieDB | not used | n/a | n/a | n/a. `grep ForeverDB core modules settings` finds nothing. |
| LibKa0s `ForeverDB.lua` and `RecipesForever.lua` (vendored, listed in `libs/LibKa0s/LibKa0s.xml:14,16`) | 47 KB + 251 KB source | file load | before login | Parse cost only. The recipes rows are a builder kept on Forever and dropped elsewhere. RangeMaster never calls either. This is a library-wide concern (LibKa0s), not a RangeMaster fix. |
| `libs/LibRangeCheck-3.0` | 179 KB | file load | n/a | Third-party estimator; checker tables built at load. |
| `defaults/BandSetPresets.lua`, `SpellSeeds.lua`, `Profile.lua` | 15 + 10 + 10 KB | file load | n/a | negligible |
| `locales/enUS.lua` | 60 KB | file load | n/a | negligible |
| `RangeMasterDB` at login | a handful of containers and band sets per profile | `OnInitialize` → InitDB, migrations, seed (`core/Database.lua`); `OnEnable` → one apply | Login only | **Measured offline: OnInitialize 1.3–1.6 ms. OnEnable 7.2–7.8 ms on a brand-new profile**, which includes the Simple seed, its container sync and the first-run picker build. A normal login skips the picker, so it costs less. |
| Forever range ladder (`Compat.RangeLadder`) | spellbook walk | lazy, first Forever walk (`modules/Range.lua:147`); dropped by `Range.Rebuild` (debounced 0.5 s) on spell or talent events (`core/RangeMaster.lua:185,237,242,246`) | Can run in combat (a tick) | Small (one spellbook pass); not isolated offline |
| `RangeMasterPerfDB` | perf capture | only while `/rm perf` runs | n/a | n/a |
| `media/` | 120 MB, of which 112 MB is `media/screenshots` | never loaded by the client (screenshots); textures load on use | n/a | n/a |

## Search boxes

- No `lib.SearchBox`, no `SearchBoxTemplate`, no hand-rolled search EditBox anywhere in `core modules settings`.
- Text inputs that are not search boxes:
  - `H.IdInput` for spell chips (`settings/Containers_SpellChips.lua:355`; the library's first keystroke walks the spellbook and caches the names);
  - schema EditBox rows for name, caption, spell IDs and labels (`settings/Containers.lua:195,284`; `settings/BandSets.lua:100,108,402,428`; `settings/Containers_Display.lua:260,376`; `settings/General.lua:168,173`);
  - the band set dialog's Name box (`settings/BandSetDialogs.lua:218`).

  All of them are on settings pages or the settings companion dialog. None filters a list, and none has an own clear control or keybind.
- **#148: nothing to change in RangeMaster.**

## Perf coverage

`tests/perf.lua` exists (407 lines). It sits outside the green gate and has 15 scenarios, all on HUD hot paths:
- `combatEdge`, `settingsRead`;
- `range.get` / `.hit`;
- `ticker.tick` / `.moving`;
- `render.quiet`, `container.render`;
- `render.plates` / `.quiet` / `.rules` / `.rules.quiet`;
- `cursor.follow`;
- `probeOverheadOff` / `On`.

It covers **no window and no transition**: no picker open or pick, no dialog, no settings render. Measured today (bounded, this machine):

```
retail : ticker.tick 0.023 ms | container.render 0.103 ms 962 B | render.plates 0.223 ms 1921 B | render.plates.rules 0.513 ms 7676 B
forever: ticker.tick 0.028 ms | container.render 0.211 ms 3839 B | render.plates 0.391 ms 7675 B | render.plates.rules 0.500 ms 7676 B
```

Every HUD scenario is far under 16 ms per frame (worst 0.5 ms for 20 plates with rule bands).

Scratch harness (`h.lua`), mock AceGUI. The Retail and Forever figures are within about 30% of each other; Retail is shown:

```
picker first open (build+preview simple+flush)  2.1-2.5 ms  584 KB   0 AceGUI
picker pick simple/text/numbers/advanced        0.8-1.9 ms  96-128 KB
picker pick expert / ka0s                       2.3-3.3 / 1.3-1.7 ms  526 / 154 KB
picker pick cycle warm (avg)                    1.1-1.6 ms  119 KB
picker dismiss (restore + flush)                2.3-3.0 ms  497 KB
picker reopen warm                              0.75-1.35 ms  98 KB
Containers page first show (5 containers)       1.0-1.5 ms  559 KB  51 AceGUI
Containers re-render / rail -> General          0.7-0.9 ms  478 KB  49 AceGUI
Containers rail -> Display                      1.7-2.0 ms  546 KB  32 AceGUI
Containers Display tab Dot/Number/Text          0.6-1.4 ms  290-607 KB  26/31/60 AceGUI
Containers banner switch container              1.3-1.6 ms  603 KB  60 AceGUI
Band sets page first show / re-render           1.1-1.4 ms  288-350 KB  23-25 AceGUI
Band sets switch set / select band              1.0-1.3 ms  290 KB  23 AceGUI
General page first show                         0.6-1.3 ms  297 KB  25 AceGUI
BandSet dialog New / Copy open                  0.6-0.8 / 0.8-1.4 ms  167 / 186 KB  10 / 9 AceGUI
```

Mock AceGUI widgets and mock frames are far cheaper than real ones (no frame, texture or font-object creation). Client figures are estimated at 5–10× for settings renders whose pool is warm, and more for first creation.

## Over budget (ranked)

No row is over budget on measured evidence. These are the borderline rows, most likely first:

| # | Row | Budget | Measured / estimated | Basis |
|---|---|---|---|---|
| 1 | Containers page first show after `/reload` (AceGUI pool cold: about 50 widgets, several Dropdowns, the rail and banner created fresh) | ≤ 50 ms first open | **Estimated 10–25 ms** (offline 1.0–1.5 ms) | Estimated; settings page |
| 2 | Containers page transition: Display > Text tab or banner container switch (60 widgets, full scroll rebuild) | ≤ 16 ms | **Estimated 6–15 ms, borderline** (offline 1.3–1.6 ms, 600 KB garbage per render) | Estimated; settings page |
| 3 | Structural write while the panel is open (`RequestPanelRefresh` → `RefreshAllPanels`) also re-renders every shown page, including on an `ANCHORS_CHANGED` after a talent swap | ≤ 16 ms | Estimated the same as row 2, once per coalesced frame | Estimated |
| 4 | Preset picker: pick Expert (8 containers including nameplate ones, a Healer band set create, the sound) or dismiss (restore + sync) | ≤ 16 ms | **Estimated 3–10 ms** in client (offline 2.3–3.3 ms, about 500 KB) | Measured offline, client estimated |
| 5 | Band sets page render (set switch, band select, every band edit) | ≤ 16 ms | Estimated 5–10 ms (offline 1.0–1.4 ms, 23 widgets) | Estimated |
| 6 | Picker first open after `/reload` | ≤ 50 ms | Estimated under 15 ms (offline 2.1–2.5 ms; 1 frame plus about 12 children, plus a Simple preview) | Estimated |
| none | HUD ticks and renders, band set dialog open, frame-pick `OnUpdate`, login | | 0.02–0.5 ms per tick; dialog under 1.5 ms; login 1.5 + 7.8 ms offline (first-ever profile only) | Measured |

Severity is low. All candidate rows are on settings surfaces or a first-run window; the in-combat HUD paths are 30× under budget.

## Fix list

1. **Add window and transition scenarios to `tests/perf.lua`** (coverage, the main deliverable for RangeMaster). Use the PL-LK-KIT frame-budget helpers. Ceilings should be on AceGUI widgets acquired and bytes, with ms against 50 / 16:
   - `pickerFirstOpen`, `pickerPick.<key>` (all 6), `pickerDismiss`;
   - `containersFirstShow`, `containersRail.display`, `containersTab.text`, `containersBannerSwitch`;
   - `bandSetsRender`, `bandSetDialog.new/copy`.

   The harness pattern is in `h.lua`: `OnInitialize` + `OnEnable`, `HidePresetPicker`, `CM.Clear`; then `settings_env.with` + `E.page(...)` and `NS.__renderContainersPage` / `NS.__renderBandSetsPage`.
2. **Wrap the picker and the dialog in the LibKa0s `OpenTimer`** (PL-LK-149), so `/rm debug` [TIMING] lines give real in-client ms for rows 1, 2, 4 and 6. Settle the "estimated" rows with that before changing code.
3. **Only if the timer shows rows 2 or 3 above 16 ms:**
   - render only the tab body on a tab switch and keep the banner and rail (split `render`, `settings/Containers.lua:618`);
   - debounce `ANCHORS_CHANGED` and `BANDSETS_CHANGED` page refreshes onto the existing `RequestPanelRefresh` coalescer (already one per frame), and re-render only the page on screen (`RefreshAllPanels` should mark hidden pages dirty).
4. **Only if row 4 measures above 16 ms:** let the picker's pick write the preset but defer the container sync's plate half (`Plates.SyncAll`) to the next frame. That is already two frames (pick, then the `CONTAINERS_CHANGED` flush), so the cost is split naturally. Or diff a preset swap instead of `CM.Clear` + rebuild.
5. **No ForeverDB scheduler adoption is needed and no #148 change.** Rollout for RangeMaster:
   - re-vendor v1.137.0 (which also carries the library's `ForeverDB.lua`/`RecipesForever.lua` parse; any change there is LibKa0s's);
   - add the scenarios in fix 1;
   - add the open timer in fix 2.
