# PL-AUD-QuickComms: perf audit (read-only)

Repo: `../QuickComms` at `590c705` (master, clean). TOC `## Interface: 120107, 16001` (Retail and Forever), LibKa0s v1.135.0 vendored. Nothing in the repo was changed. Scratch harnesses: `/tmp/claude-1000/s/762094523420/scratchpad/audit-QuickComms/h.lua`, `h2.lua`, `h3.lua` and `h4.lua`. They load the addon through `tests/loader.lua` the way `tests/perf.lua` does and drive the editor pages through `tests/page_helpers.lua`.

All offline figures come from the headless mock, Lua 5.1, `os.clock`. The mock's catch-all methods allocate a closure on every call, so its KB figures run well above the client's. Its ms figures are for orientation only. "Measured" below means measured offline. "Est." means the in-client cost is an estimate.

## Summary

- **The surfaces are HUD, not windows.** The Comms Pad (`modules/Pad.lua`) and the Comms Dial (`modules/Dial.lua`) are always-on surfaces. Both are rebuilt from a plan by `Surfaces.ApplyAll` (`modules/Surfaces.lua:626`), which rebuilds **every** enabled pad and dial on every situation change, library write, test-mode toggle and profile change (`:648`, `:723-724`).
  - A rebuild costs 5.3–5.5 ms offline in the open world or a key (one pad, one dial).
  - In a battleground set (Arathi Basin, a 65-slot pad) it costs 8.5–11.5 ms.
  - The first build after login, which creates the frames, costs 31–38 ms.
- **The addon's own windows are small:**
  - the callout popup (`settings/CalloutPopup.lua`, 2.0 ms on first open, 1.2 ms on a reopen);
  - the Preview-as window (`modules/PreviewWindow.lua`, 0.2 ms);
  - the auto-thank toast.

  The icon browser, debug console, copy window and skin picker are LibKa0s windows.
- **The heaviest surface the addon builds itself is the Groups settings page** (`settings/Groups.lua`). It is a custom master-detail page with four tabs.
  - Its first show costs 20.5–24.6 ms offline, including the edit preview's rebuild of every surface in the same frame.
  - Its "What it sends" tab costs 19.3 ms on the first seeded group, a battleground set of 20 sections and 42 rows.
  - Its Callouts tab costs 14.5 ms on a 20-callout group.

  None of these lists is virtualised. In the client, these are the rows most likely over 16 ms (est.).
- **No large loads.** QuickComms has no LoadOnDemand dependency and does not use ForeverDB or QuestieDB. LibKa0s's `ForeverDB.lua` is vendored through `LibKa0s.xml:14` but never called. The seed data (`defaults/*.lua`) is 152 KB of Lua in total; the largest file is `BuiltIns_Battlegrounds.lua` at 32 KB. Seeding a fresh profile (104 groups, 454 callouts) costs 1.0–2.3 ms at `OnInitialize`.
- **No search box in addon code.** The only search box is in the library's icon browser. It is hand-rolled from an AceGUI EditBox with its own clear mark (`libs/LibKa0s/IconBrowser.lua:680`, `:693-698`), so it is a LibKa0s#148 item for the library and not for this addon.

## Windows and transitions

| Surface | Trigger | What it builds / scans (file:line) | Pooled / virtualised? | Repeated per open? | Offline cost |
|---|---|---|---|---|---|
| Comms Pad (HUD window, header marks) | Login, then any `Surfaces.Request` | `Pad.build` (`modules/Pad.lua:364`) makes the root, header, band and hit frames once. `Pad.Apply` (`:546`) releases every button, title and title hit to `NS.Pool` (`:513-516`). It re-lays the pad from `PadLayout.Compute` (`:576`) and re-acquires the buttons (`:314-343`). Each slot is baked through Bake, Resolver and Variants (`Surfaces.BuildPlan`, `modules/Surfaces.lua:235`). | Pooled; not virtualised (every slot is drawn) | Every rebuild re-lays every pad | `padRebuild12` 0.58 / 0.71 ms (Retail / Forever, perf.lua); `BuildPlan` alone 0.6 ms |
| Every pad and dial (`ApplyAll`) | `SITUATION_CHANGED` (coalesced 0.1 s, `modules/Situation.lua:17`, `:154`), `LIBRARY_CHANGED` (every member write, `settings/SchemaMembers.lua:1082`, `modules/Library.lua:167`), test mode, profile change, stand-up | `modules/Surfaces.lua:626`: the plans for every pad and dial, then `Pad.Sync` and `Dial.Sync` (`modules/Dial.lua:447`), the dials re-bound, and one `SURFACE_REBUILT` per surface | Pooled | **Yes: all surfaces, whatever changed** | open world 5.5 ms / 780 KB; M+ 5.3 ms; Arathi Basin 8.5 ms (11.5 ms first) / 1.1 MB |
| First surfaces build after login | 0.1 s after `PLAYER_ENTERING_WORLD` (situation coalesce, then `Request`) | Creates the pad frames, dial rings and wedges, and the secure send, ring and cooldown buttons (`modules/SendEngine.lua:103`, `:187`, `:315-361`) | Pool fill | Once a session (again after a stand-up) | **31.4–37.7 ms / 12.5 MB** (h3) |
| Pad fold / unfold | Header minimize mark (`Pad.ToggleCollapsed` `:717`, `Pad.Refold` `:730`, through `RunOrQueue`) | Re-lays this pad alone from its last plan | Pooled | per click | 3.7 ms fold / 1.0 ms unfold |
| Pad tab wheel | `Pad.Wheel` (`:695`) | Switches the session tab and re-lays the pad | Pooled | per notch | not measured (est. ≤ fold) |
| Comms Dial open / close | Key or binding (secure snippet) | `DialSecure.Open`; the open and close animations capture the ring onto the ghost (`modules/Anim_Ghost.lua:70`, `:121`, `:533`) | Rings and wedges pooled (`modules/Dial.lua:148`, `:225`, `:272`, `:325`) | per open | `dialOpenClose` 0.28–0.35 ms / 46 KB; `dialOpenCloseRing` (12 slices) 1.0–1.3 ms / **187 KB per open and close** |
| Dial pointer | OnUpdate while open | `DialRender.PointerUpdate` | n/a | every frame | 0.003 ms / 224 B |
| Test mode on / off | `/qc test`, launcher (`modules/Preview.lua:50`) | `ApplyAll` with 4 test groups (4/8/12/16 slots, `Surfaces.TestPlan` `:353`) | Pooled | per toggle | on 8.7 ms / 1.6 MB; off 7.7 ms; rebuild while on 3.2 ms |
| Preview-as window | `/qc preview`, settings row, Groups edit preview (`PW.Sync` `modules/PreviewWindow.lua:275`) | `ensure()` (`:202`) builds the frame, dropdown and buttons once; `fill()` (`:252`) lists `P.Presets()` | Built once | Fill per sync | 0.18 ms |
| Callout popup (modal) | Groups > Callouts: Add callout / Edit (`Pop.Open` `settings/CalloutPopup.lua:873`) | `build()` (`:853`) runs once: a ModalWindow and catcher (`settings/ModalWindow.lua:145-215`). `render()` (`:770`) clears and redraws every field through AceGUI on each open (about 12 rows, two MultiLineEditBoxes, the icon chooser, the preview line). Draft writes refresh in place (`refresh` `:150`, `refreshLive` `:474`) and never re-render. | AceGUI pool | Body re-rendered per open | first 2.0 ms / 800 KB; reopen 1.2 ms; Cancel 0.06 ms |
| Popup emote menu | Emote dropdown button (`Pop.OpenEmoteMenu` `:683`) | `EmoteMenuRows` (`:673`) builds `Emotes.Tree()` (`modules/Emotes.lua:168`: a copy and sort of every emote) and one row table and closure per emote, **on every open** | Library menu | Yes | mock has 0 emotes: not measurable; est. 1–3 ms for about 500 Retail emotes |
| Icon browser (LibKa0s) | Choose icon… (Groups, Pad, Dial pages, the popup) through `settings/IconBrowser.lua:60` (the lease, built on first ask) | Library: window, tabs, virtualised grid, search | Library-virtualised | Built once | first open 6.0 ms / 2.1 MB; reopen 0.2 ms; search 0.1 ms; tab 0.01 ms (mock has no macro icons) |
| Auto-thank toast | Group end (`modules/AutoThank_Toast.lua:114`) | Library toast, a few buttons | Library | once | not measured (small) |
| Debug console, copy window, skin picker | `/qc debug`, `/qc skin`, first run | Library-owned | Library | Library | out of scope |
| **Groups page** (settings, addon-built) | Settings > Quick Comms > Groups; `G.Edit` from a pad's section title (`settings/Groups.lua:820`) | `render` (`:798`) runs `G.Entries()` (104 groups, 0.05 ms), the band picker and `Ed.Tabs` (`settings/Editors.lua:639`), then the active tab, then `G.SyncEditPreview` (`:657`). On show, `SetEditPreview` rebuilds every surface to the selected group in the **same frame**. | AceGUI pool; **no virtualisation** | Whole page re-rendered per tab click, group switch and structural refresh (coalesced to the next frame, `settings/Editors.lua:109`) | **first show 20.5–24.6 ms / 8 MB** |
| Groups tab: General | Tab click | `renderGeneral` (`:457`): RenderRows and the parent dropdown | AceGUI | per click | 1.8–1.9 ms |
| Groups tab: Callouts | Tab click | `renderCallouts` (`:556`): `reuseRow` (`:515`) calls `G.ReusableCallouts` (`:397`), which walks every group and every callout, sorts all 454 and labels them on every render. Then `Ed.ReorderRows` (`settings/Editors.lua:455`), one row (icon, label, edit and remove glyphs) per callout. | AceGUI pool, not virtualised | Yes | 4.4–5.8 ms (first group); **14.5 ms / 3 MB on a 20-callout group**; `ReusableCallouts` alone 2.4 ms |
| Groups tab: When | Tab click | `Settings.GroupsWhen.Render` (`settings/Groups_When.lua`) | AceGUI | per click | 1.8 ms |
| Groups tab: What it sends | Tab click | `renderPreview` (`:615`): `G.PreviewBlocks` (`:590`, 0.05 ms), then `Ed.TableRows` (`settings/Editors.lua:581`), one table row per callout per section. Each row's text calls `Callouts.PreviewLines` (a full bake, 0.6 ms for 42 rows). | AceGUI pool, not virtualised | Yes; live refresh re-bakes every row | **19.3 ms / 6 MB on the first seeded group** (a BG set, 20 sections, 42 rows); 6.0 ms on a 20-callout group |
| Groups: group switch | Band picker | Redraw the whole page and the edit preview's `ApplyAll`, in one frame | as above | Yes | 3.1–3.4 ms average; `SetEditPreview` onto the BG set **10.7 ms** |
| Pad page / Dial page | Settings | `Ed.RegisterPage` (`settings/Editors.lua:648`) schema pages with tabs; Dial "Ring map" tab | AceGUI | per show and tab | Pad first show 1.5 ms; Dial first show 0.9 ms; Ring map 1.6 ms |

## Large loads

| Load | Size | When / trigger | In combat? | Cost |
|---|---|---|---|---|
| LoadOnDemand dependencies | none (TOC has only `OptionalDeps`, no `LoadOnDemand`) | — | — | — |
| ForeverDB / QuestieDB | not used (`grep ForeverDB\|LoadAddOn\|QuestieDB` over core, modules, settings and defaults finds nothing) | — | — | — |
| Seed data `defaults/*.lua` (BuiltIns_*, GameIds_*, PadStyle, Icons) | 152 KB of source (`BuiltIns_Battlegrounds.lua` 32 KB, the largest) | File load | No (load) | Part of the file load (the whole TOC loads in about 160 ms offline, mostly the mock and the libs) |
| `Library.Prepare` and seeding (`core/QuickComms.lua:76`, `:134`; `modules/Library.lua`) | 104 groups, 454 callouts in a fresh profile | `OnInitialize` and each profile load; schema migrations (`core/Database.lua:53-85`) run once a version | No | `OnInitialize` 1.0–2.3 ms; Prepare on a seeded profile 0.8–1.6 ms |
| First surfaces build (see the windows table) | about 100+ frames, secure buttons | 0.1 s after PEW | Queued to combat end if in combat (`RunOrQueue`); the drain then runs in the `PLAYER_REGEN_ENABLED` frame | **31–38 ms offline** |
| Emote map (`modules/Emotes.lua:19`) | the client's `EMOTEn_TOKEN` globals | First read (popup, bake) | Yes (cheap) | once, cached |
| SavedVariables walks | `ReusableCallouts` walks every group and callout on each Callouts-tab render; `G.Entries` walks 104 groups per render | Settings only | No | 2.4 ms and 0.05 ms offline |

## Search boxes

| Where | Kind | Own clear control | Settings page or window |
|---|---|---|---|
| Icon browser search (`libs/LibKa0s/IconBrowser.lua:680`) | Library-built AceGUI EditBox with a magnifier and its own clear mark (`:693-698`); `OnTextChanged` filters on every keystroke, not debounced | Yes: the library's own "x" mark | Window (library-owned). For LibKa0s#148: move it onto `lib.SearchBox` in the library. Nothing to do in QuickComms. |
| Callout popup Name, Text and Macro boxes; Groups/Pad/Dial name boxes | Edit fields, not search | No | Settings pages and the modal; out of scope |

QuickComms has no `lib.SearchBox` call, no `SearchBoxTemplate` and no hand-rolled search box of its own.

## Perf coverage

`tests/perf.lua` exists (320 lines, outside the green gate). Both profiles exit 0 (bounded runs on 2026-12-19):

```
scenario (Retail)            iters     ms/iter notes/iter  bytes/iter
dialPointerCaptureOff         1000     0.00326       0.00       224.0
padRebuild12                   200     0.58335       3.00     78488.9
dialOpenClose                  200     0.35266       1.00     46244.9
dialOpenCloseRing              200     1.33331       1.00    186762.1
situationRefresh               500     0.03864       1.00      2016.0
(Forever) padRebuild12 0.71495 / 81736.1; dialOpenClose 0.27732; dialOpenCloseRing 1.01008 / 186762.1
```

- **Covered:** one 12-button pad rebuild, dial open and close (both ring shapes), the dial pointer frame, the situation read, and the zero-overhead bracket. The ceilings are bytes and notes only; there is no ms budget check.
- **Not covered:**
  - `Surfaces.ApplyAll` over every surface, and over a battleground-sized pad;
  - the first build after login;
  - test-mode toggle and pad fold;
  - the Groups page's first show and each tab (Callouts and What it sends on a large group);
  - group switch with the edit preview;
  - the callout popup's open;
  - the emote menu;
  - the icon browser's first open (the library's to cover).

## Over budget (ranked)

| # | Row | Offline | In-client | Budget | Measured / est. | Fix |
|---|---|---|---|---|---|---|
| 1 | First surfaces build, 0.1 s after PEW (and the combat-end drain when the reload was in combat) | 31–38 ms, 12 MB | est. 15–40 ms in one frame | 16 ms (post-load frame) | measured offline / est. | Stepped build: one surface per frame through `lib.Stepper`, pads first; idle pre-warm of the pools; never stack the build in the `PLAYER_REGEN_ENABLED` frame |
| 2 | Groups page, "What it sends" tab on a battleground set (42 rows, 20 sections) | 19.3 ms, 6 MB | est. 20–40 ms | 16 ms | measured / est. | Visible-rows-first: draw the first sections, fill the rest stepped; cache each row's `PreviewLines` until `LIBRARY_CHANGED` or `SITUATION_CHANGED`; fold blocks by default |
| 3 | Groups page, first show (render and the edit preview's `ApplyAll` in one frame) | 20.5–24.6 ms, 8 MB | est. 30–60 ms | 50 ms (first open) | measured / est. | Never stack the edit preview in the page's show frame: defer `SyncEditPreview` a frame; partial data first (band and tab strip, then the tab body) |
| 4 | Groups page, Callouts tab on a large group (20 callouts) | 14.5 ms, 3 MB | est. 15–30 ms | 16 ms | measured / est. | Cache `ReusableCallouts` (454 sorted entries) with invalidation on `LIBRARY_CHANGED`, and build the Reuse dropdown's list on its first open; pool the reorder rows across renders; stepped row fill past the first screen |
| 5 | `ApplyAll` on entering a battleground (65-slot pad, one dial); also each library write in a battleground or test mode | 8.5–11.5 ms | est. 10–25 ms | 16 ms | measured / est. | Rebuild only the surfaces whose plan signature moved; diff plans and keep unchanged buttons; one surface per frame |
| 6 | Group switch on the Groups page onto a large set (redraw and `SetEditPreview` → `ApplyAll`) | 10.7 ms (preview alone) and redraw 3 ms or more | est. 15–30 ms | 16 ms | measured / est. | Defer the edit preview a frame after the redraw (as #3); rebuild only the surfaces the preview shows |
| 7 | Every member write → immediate `ApplyAll` of every surface (`modules/Surfaces.lua:724`), with the page redraw the next frame | 5.3–11.5 ms | est. 8–20 ms in a battleground | 16 ms | measured / est. | Debounce `Request("library")` to the next frame (one rebuild per burst); rebuild only the touched surface when the write names a pad or a dial |
| 8 | Test mode on / off | 7.7–8.7 ms, 1.6 MB | est. 8–16 ms | 16 ms | measured / est. | Borderline; covered by #5's per-surface stepping |
| 9 | Dial open and close on a 12-slice ring: ghost capture | 1.0–1.3 ms, 187 KB per open and close | under budget in ms; GC pressure in a key | 16 ms | measured | GC avoidance: reuse the ghost's capture tables and anchor points (mostly the mock's closures; check in game with `/qc perf`) |

Under budget:

| Surface | Offline cost |
|---|---|
| Callout popup | 2.0 ms first open, 1.2 ms reopen |
| Preview-as window | 0.2 ms |
| Pad page | 1.5 ms |
| Dial page | 0.9 ms (Ring map tab 1.6 ms) |
| Groups General and When tabs | about 1.9 ms each |
| Pad fold | 3.7 ms |
| Pad unfold | 1.0 ms |
| Situation read | 0.04 ms |
| Icon browser reopen | 0.2 ms |
| Icon browser first open | 6 ms offline; library-owned |
| Emote menu | est. 1–3 ms |

## Fix list

1. **QC-PL-1** (rows 1 and 5–8): make the surfaces' rebuild stepped and selective.
   - `Surfaces.ApplyAll` rebuilds one surface per step (`lib.Stepper`, at most 5 ms a step), and only the surfaces whose plan signature changed.
   - `Request("library")` is debounced to the next frame.
   - The first build after login runs through the same stepper, off the PEW frame, with pads before dials.
   - The combat-end drain steps too.
2. **QC-PL-2** (rows 3 and 6): the Groups page never stacks the edit preview in its show or redraw frame. Defer `G.SyncEditPreview` (`settings/Groups.lua:657`) one frame.
3. **QC-PL-3** (rows 2 and 4): the Groups page's long lists are drawn visible-rows-first.
   - Draw the first screen of Callouts rows and What-it-sends blocks, then the rest stepped, with the library's loading state.
   - Cache `ReusableCallouts` and each row's preview line until `LIBRARY_CHANGED`, `SITUATION_CHANGED` or `PROFILE_CHANGED`.
   - Build the Reuse dropdown's list lazily on its first open.
4. **QC-PL-4** (coverage): add perf.lua scenarios with ms checks at the kit's budget factor and byte ceilings:
   - `applyAllBattleground`;
   - `firstBuild`;
   - `groupsFirstShow`;
   - `groupsCalloutsTab20`;
   - `groupsSendsTabBG`;
   - `popupOpen`.
5. **QC-PL-5** (row 9, low): GC avoidance in the dial's ghost capture. Check the client's real allocation with `/qc perf` before changing anything.
6. **Library (not QuickComms):**
   - The icon browser's search box moves onto `lib.SearchBox` (LibKa0s#148).
   - Its `OnTextChanged` filter is debounced over the full macro-icon list (Retail has tens of thousands of ids).
   - Its first open (6 ms offline) gets a perf scenario in LibKa0s (#147/#149).
