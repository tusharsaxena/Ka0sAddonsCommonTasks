# PL-AUD-PremadeGroupsFilterExtension: perf audit (read-only)

Repo: `../PremadeGroupsFilterExtension` at `7fa3d60` (master, clean). The TOC is `## Interface: 120107`, so the addon is Retail-only and the kit ran on its default client. Nothing in the repo was changed. Scratch harness: `/tmp/claude-1000/s/762094523420/scratchpad/audit-PremadeGroupsFilterExtension/h.lua`. It loads the addon through `tests/loader.lua` and `tests/wow_mock.lua`, as `tests/perf.lua` does.

## Summary

- **One addon-built window: the filter panel** (`modules/Panel.lua`, rows in `modules/PanelRows.lua`). The panel is docked under Premade Groups Filter's dialog on the Dungeons category. In test mode (`/pgfe test`) it shows alone, centred on UIParent.
  - It is built once, lazily, the first time it is wanted (`Panel.Create`, `modules/Panel.lua:468`). After that it is only refreshed.
  - It holds a fixed set of about 16 widget rows (check boxes, three number/copy boxes, four dropdowns, five buttons). There is no list in it, so nothing needs virtualising.
- **Measured offline, nothing in the panel is near budget:**
  - first build 6.8 ms;
  - `Panel.Refresh` 0.064 ms and 8 KB;
  - collapse/expand and test-mode switches 0.05–0.09 ms.
- **In-client first open is estimated at 10–25 ms**, which is under 50 ms. Template frames, the skin shell and the pixel-edge pass cost more in the client than in the mock. This is unconfirmed and needs an in-game [TIMING] line.
- **The one surface that scales is the Blocked Leaders settings page** (`settings/Blocklist.lua`). It is an AceGUI canvas page that builds about 5 widgets per blocked leader, with no virtualisation, and it redraws in full on every add, remove or note edit. It is a settings page, and its size depends on the player. At about 50+ blocked leaders, one edit is estimated to cross 16 ms. This is the only row likely over budget.
- **No large loads.** There is no LoadOnDemand dependency and no ForeverDB/QuestieDB use. The one data file, `defaults/Realms.lua` (15 KB, about 510 realm names), is indexed lazily per portal on the first region lookup: 1.2 ms offline, once a session.
- **No search box.** #148 needs nothing in this addon.

## Windows and transitions

| Surface | Trigger | What it builds / loads / scans | Pooled / virtualised? | Repeated per open? |
|---|---|---|---|---|
| **Filter panel, first open** | PGF dialog `OnShow`/`OnHide`/`SwitchToPanel` hooks (`core/PGFBridge.lua:266-272`, installed at `modules/Panel.lua:708`), which call `Panel.UpdateVisibility` (`:619`). That calls `Panel.Create` (`:468`) the first time the panel is wanted. Also `PLAYER_ENTERING_WORLD` (`:670`) and test mode (`:559`). | `buildFrame` (`:420`) does the following: <br>• builds a `PortraitFrameTemplateMinimizable` frame, a pixel stop, the border and the title; <br>• runs every `Rows.BUILDERS` entry (`:438`): `UICheckButtonTemplate` checks (`PanelRows.lua:267`, `:336`), `InputBoxTemplate` boxes (`:299`, `:741`), four dropdowns through `NS.MakeDropdown` (`PanelRows.lua:381`) or `WowStyle1DropdownTemplate` (`:393`), and five `UIPanelButtonTemplate` buttons (`:176`); <br>• adds the title-bar marks (`:261`), the header click strip (`:280`) and the skin paint (`paint`, `:353`), which walks every font string of the frame and body (`paintTexts`, `:336`); <br>• defines the Save-as popup (`PanelRows.lua:663`); <br>• registers one `OnLooksChanged` listener. <br>Then `Panel.Refresh` runs. | Fixed widget set, no list | **No.** Built once a session; later opens run `Refresh` only |
| Filter panel, every show (re-open, PGF panel switch) | The same hooks, then `UpdateVisibility` (`:619`) | The fader show (`NS.FadeSetShown`), a scale compare (`relayPixels`, `:612`, which re-lays pixels only when the scale moved), then `Panel.Refresh` (`:483`): <br>• re-reads filters into each check and box; <br>• refreshes three dropdown summaries (`:493-495`) and the preset dropdown (`:500`); <br>• rebuilds the season readout (`updateReadout`, `PanelRows.lua:219`: one season read plus about 8 string formats and a concat); <br>• rebuilds the range text, `applyLayout` (`:212`) and the accent sync. | n/a | Yes, but cheap (measured 0.056 ms for `UpdateVisibility` plus `Refresh`) |
| Collapse / expand (title chevron or header strip) | `toggleCollapsed` (`modules/Panel.lua:237`) calls `setCollapsed` (`:229`), then `applyLayout` | Height, marker, chevron art (written only on a change, `:86`) and body show/hide. It does not run `Refresh`. | n/a | Cheap (below the measured 0.054 ms, which included `Refresh`) |
| Test mode on/off (alone ↔ docked) | `/pgfe test`, the Master controls box, the launcher and the skin picker preview, which call `Panel.SetTestMode` (`:559`) | Builds the panel if needed, then `standAlone` (`:409`) re-parents, sets the scale and builds the library test strip once (`buildStrip`, `:192`). Then the fader, `UpdateVisibility` and `Refresh`. Refused in combat. | n/a | Strip built once; measured 0.091 ms per switch |
| Filter edits (a check, the Active box, a number box commit, a dropdown pick) | Check `OnClick` (`PanelRows.lua:270-274`); number box Enter (`:306-312`); the dropdown `respond` (`:485`) | `NS.Filters.Set`, then a full `Panel.Refresh`, which is the same cost as above. A dropdown pick also runs PGF's re-filter (PGF's own work, through the env hook measured below). | n/a | Each edit about 0.06 ms of addon work |
| Preset select / save / delete | `Panel.SelectPreset` (`:637`); Save-as through a StaticPopup (`PanelRows.lua:663-678`) | `Presets.Load`, then `Refresh` | n/a | Cheap |
| Dropdown menus (regions, playstyle, composition, presets) | Click on a dropdown | The LibKa0s Widgets menu, built from the spec's keys on open (`flatMulti`, `PanelRows.lua:435`): about 10 entries at most. Or Blizzard's `SetupMenu` (`:458`). | Library pooled | Rebuilt per open (tiny) |
| Season data events while shown | `CHALLENGE_MODE_MAPS_UPDATE`, `CHALLENGE_MODE_COMPLETED`, `MYTHIC_PLUS_CURRENT_AFFIX_UPDATE` (`:654`) | One season read, the Smart level, the readout. A hidden panel returns early. | n/a | Pinned in perf at 17 API calls |
| Group Finder rows (Blizzard's search and applicant rows) | `LFGListSearchEntry_Update` and the applicant painter post-hooks (`modules/RegionTags.lua`) | One region tag per row paint | Blizzard's | Measured 0.003 ms per paint |
| Right-click "Block leader" menu and the search-entry tooltip line | `Menu.ModifyMenu` and the tooltip post-hook (`modules/Blocklist.lua:241-247`) | One divider and one button; one tooltip line | n/a | Cheap |
| **Blocked Leaders settings page** (a canvas page the addon builds) | Settings > PGFE > Blocked Leaders. `OnShow` calls `Helpers.RefreshPanel` (`settings/Blocklist.lua:166`). Every list change calls `Settings.RefreshBlocklistPage` (`:172`), reached from `Blocklist.changed` (`modules/Blocklist.lua:95-100`). | Clear the scroll, then the tabbed schema (`:162-165`). The list tab (`RenderBlocklistTab`, `:112`): <br>• one add line (two AceGUI EditBoxes and a Button, `:77`); <br>• `Blocklist.Entries()` (a full copy plus sort by lower-cased name, `modules/Blocklist.lua:147-155`); <br>• per entry, a SimpleGroup, a Label, an EditBox and a Button (`:95-107`), plus the date text and a skin escape. | AceGUI widget pool (frames reused), **not virtualised**: every entry is built | **Yes.** Every show, add, remove and note Enter rebuilds every row. Each change also calls PGF's `FilterSearchResults` (`core/PGFBridge.lua:241`). |
| General settings pages (schema) | Blizzard Settings | LibKa0s Options schema pages (`settings/Panel.lua`), plus one read-only link EditBox (`settings/Panel.lua:279`) | Library | Out of scope (library-rendered) |
| Library windows (debug console, skin picker, sim/test strip) | `/pgfe debug`, `/pgfe skin`, the test strip | LibKa0s-owned | Library | Library-owned |

## Large loads

| Load | Size | When / trigger | In combat? | Cost |
|---|---|---|---|---|
| LoadOnDemand dependencies | none | n/a | n/a | `## Dependencies: PremadeGroupsFilter` (always loaded). The OptionalDeps (PremadeRegions, EllesmereUI, Ace3 and libs) are not LoadOnDemand loads made by PGFE. No `LoadAddOn` call in `core/ modules/ settings/`. |
| ForeverDB / ForeverDB_Full / Locales / QuestieDB | not used | n/a | n/a | Retail-only; `grep ForeverDB` finds nothing outside the vendored lib |
| `defaults/Realms.lua` (realm lists per region key) | 15.2 KB, about 510 names | File load (a static table); indexed by `Regions.Lookup(portal)` (`modules/Regions.lua:35-45`) on the first region lookup, in the first PGF filter pass or the first row paint | Possible, if a search result is painted in combat. It is once a session. | **Measured 1.19 ms, 32 KB** cold, once a session. Cached in `lookups[portal]`. |
| `locales/enUS.lua` | 26.8 KB | File load | n/a | negligible |
| `defaults/Profile.lua` | 4.5 KB | File load | n/a | negligible |
| `PremadeGroupsFilterExtensionDB` walks | profile filters, presets, blocklist | `OnInitialize` migrations (`core/Database.lua`). The blocklist is walked by `Blocklist.Count` / `Entries` only on a change or on the page render, never at login. | Login only | Tiny (a handful of keys) |
| Panel frame tree | about 40 frames and regions | First Group Finder Dungeons view, or test mode | Can build in combat, docked (plain frames, no secure templates). Test mode is refused in combat. | Measured 6.8 ms offline (mock). Estimated 10–25 ms in client. |

## Search boxes

- No `lib.SearchBox`, no `SearchBoxTemplate`, and no hand-rolled box that filters a list.
- The addon's text inputs are not search boxes:
  - the key-level and max-age number boxes (`modules/PanelRows.lua:298-318`);
  - the **copy box** (`:740-764`): read-only and re-fills itself. Its Enter moves focus to Blizzard's Group Finder `SearchPanel.SearchBox` (`:727-731`) and never writes it;
  - the Save-as popup name box (`:663-678`);
  - the Blocked Leaders add-line Name/Note boxes and the per-entry Note boxes (`settings/Blocklist.lua:50`, `:80-82`, `:102`; settings page);
  - the read-only PGF-skin link box (`settings/Panel.lua:279`; settings page).
- There is no own clear control (the panel's **Clear** button clears the filter options and is not tied to a text box). **#148: nothing to change in PGFE.**

## Perf coverage

`tests/perf.lua` exists (444 lines) and exits 0 (bounded run, 2026-12-19). It covers the Group Finder hot paths and the in-combat events only:

| Scenario | ms/iter | api/iter | bytes/iter | Covers |
|---|---|---|---|---|
| envNoPR | 0.00268 | 1.00 | 80.1 | PGF env hook, region lookup per result |
| envWithPR | 0.00182 | 0.00 | 0.0 | the same with PremadeRegions |
| envStoodDown | 0.00051 | 0.00 | 0.0 | stood-down early return |
| searchRowPaint | 0.00315 | 4.00 | 81.3 | search row region tag |
| applicantRowPaint | 0.00257 | 4.00 | 81.1 | applicant row region tag |
| combatEvents | 0.13918 | 92.00 | 18097.1 | every feature event in combat (PEW runs a full `Panel.Refresh`) |

**Not covered:**
- the panel's first build;
- `Panel.Refresh` as a scenario (only inside `combatEvents`);
- collapse and test-mode transitions;
- the cold `Regions.Lookup`;
- the Blocked Leaders page render at size.

Scratch harness results (offline, mock, Lua 5.1, orientation only):

```
Panel.Create (cold, once)    n=1       6.8350 ms/iter     3311.9 KB/iter
Panel.Refresh                n=1000    0.0644 ms/iter        8.0 KB/iter
Panel.UpdateVisibility       n=1000    0.0562 ms/iter        8.2 KB/iter
collapse toggle (Refresh)    n=1000    0.0539 ms/iter        8.0 KB/iter
test mode on/off             n=500     0.0907 ms/iter        8.2 KB/iter
Regions.Lookup US (cold)     n=1       1.1870 ms/iter       32.2 KB/iter
Blocklist.Entries (500)      n=100     1.0952 ms/iter      117.5 KB/iter
```

The 3.3 MB on the first build is mostly the mock's and the library's first-use allocation (template stand-ins, skin and pixel registries), not a steady cost. The ceilings belong in the M4 scenarios.

## Over budget (ranked)

| # | Row | Budget | Measured / estimated | Likely over? |
|---|---|---|---|---|
| 1 | Blocked Leaders page: full redraw on show and on every add, remove or note Enter (`settings/Blocklist.lua:112-123`, `:166`, `:172`) | 16 ms per edit; 50 ms first show | **Estimated.** The data step was measured: `Entries()` at 500 entries costs 1.1 ms and 118 KB. The AceGUI cost is estimated at about 0.3–0.5 ms per entry in client (4 widgets plus a flow layout), which is about 16 ms near 40–50 entries and over 50 ms first show near 120+. Typical lists are small. | **Only with a large blocklist** (settings page) |
| 2 | Filter panel first open (`modules/Panel.lua:420-452`, `:468-479`) | 50 ms | Measured 6.8 ms offline; estimated 10–25 ms in client | No (confirm in game) |
| 3 | Cold `Regions.Lookup` on the first result/row (`modules/Regions.lua:35-45`) | 16 ms frame | Measured 1.2 ms, once a session | No |
| 4 | `Panel.Refresh` on every filter edit and show; collapse; test mode | 16 ms | Measured 0.05–0.09 ms | No |
| 5 | `combatEvents` (PEW full refresh) | 16 ms | Measured 0.14 ms for all events | No |

**Nothing measured is over budget.** Row 1 is the only conditional risk, and it is on a settings page.

## Fix list

1. **Blocked Leaders page (row 1). Lazy build, cache with invalidation, and visible-rows-first virtualisation:**
   - on an add, remove or note edit, update just the one affected row instead of calling `RefreshPanel(page, true)` (`settings/Blocklist.lua:172`); for example, keep a key-to-widget map and release or insert one line;
   - or render entries through a pooled, virtualised list (a fixed number of visible lines over a scroll offset) when the count is above, say, 30;
   - keep `Entries()` sorted and cached until the store changes, so a redraw does not re-copy and re-sort;
   - debounce PGF's `Refilter` after a burst of edits.

   Add an offline perf scenario: render at 0, 50 and 200 entries, with ceilings on widgets built per edit.
2. **Filter panel (row 2). Measure, and do not change yet:**
   - add `tests/perf.lua` scenarios through the kit's budget helpers (PL-LK-KIT): `panelFirstOpen` (once, a frame and region count ceiling), `panelRefresh`, `panelCollapse` and `testModeToggle`, each with byte and api ceilings;
   - wire the LibKa0s `OpenTimer` (PL-LK-149) around `Panel.Create` and `Panel.UpdateVisibility`, so `/pgfe debug` prints the real first-open ms.

   If the in-game figure exceeds 50 ms, idle pre-warm the build after login (out of combat, when PGF's dialog exists) rather than on the dialog's first show.
3. **Regions.Lookup (row 3).** Optional: pre-warm `Regions.Lookup(GetPortal())` in idle time after login, out of combat. Add a `regionsLookupCold` perf scenario with a ceiling.
4. **Search boxes:** none. Record a "no search box" note for #148.
5. **§14 Large data:** a `Large data: none` row in DEPENDENCIES.md (Realms.lua 15 KB is embedded and indexed lazily). No scheduler adoption is needed.
