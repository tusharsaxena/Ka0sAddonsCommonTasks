# PL-AUD-KickCD: perf audit (read-only)

Repo: `../KickCD` at `f75e360` (master, clean). TOC `## Interface: 120107, 16001` (Retail and Forever). Nothing in the repo was changed. Scratch harness: `/tmp/claude-1000/s/762094523420/scratchpad/audit-KickCD/h.lua`.

## Summary

- **KickCD has no window of its own.** It draws a HUD (target/focus icon grids, cast bar, unit label) and a Blizzard settings panel. The launcher declares no primary window (`core/LauncherSetup.lua:156`, "no isWindowShown / toggleWindow").
- The only windows a player can open belong to LibKa0s and are hosted by it:
  - the sim step panel (`/kcd sim`, `modules/Sim.lua:499-516`);
  - the debug console and its copy window (`core/DebugLogSetup.lua:187`);
  - the first-run skin picker and `/kcd skin` (`core/SkinSetup.lua:471-488`, `:533-543`).
- **The one surface KickCD builds heavily itself is the Spells settings page.** It is a canvas panel with a hand-built AceGUI row list, a header band, the library `IdInput` add box and a reorder controller. It renders on every show, and every edit tears down and rebuilds the whole widget tree. Offline cost is about 0.45 ms and 130 KB of garbage per row. At about 20 rows the in-client cost is estimated to cross 16 ms per edit. It is the only row likely over budget, and it is a settings page.
- **No large loads.** KickCD has no LoadOnDemand dependency and no ForeverDB or QuestieDB use (LibKa0s's `ForeverDB.lua` is vendored but never called). Its data files are small, and its SavedVariables walks at login are tiny.
- **No search box.** The Spells page's add box is an id/name input, not a search box. It has no clear control and it sits on a settings page, so #148 does not apply.

## Windows and transitions

| Surface | Trigger | What it builds / scans | Pooled? | Repeated per open? |
|---|---|---|---|---|
| Sim step panel (LibKa0s `Sim`) | `/kcd sim start <name>`, the launcher | `NS.Sim:Start` builds the scenario timeline (`modules/SimScenario.lua:336-341`, `TIMELINES[name]()`) and resolves the stored spells (`modules/Sim.lua:102-146`). The panel frame is the library's. | Library | Timeline rebuilt per start (cheap, see below) |
| Debug console + copy window (LibKa0s `DebugLog`) | `/kcd debug`, `/kcd diag` | KickCD adds only report sections (`modules/Diagnostics.lua`). The window is the library's. | Library | Library-owned |
| Skin picker (LibKa0s `OptionsSkinPicker`) | First run after login (`core/KickCD.lua:130`), `/kcd skin` | Library window. KickCD passes a spec (`core/SkinSetup.lua:431`). | Library | Library-owned |
| Settings panel pages (General, Icons, Castbar, Label, Grid, Profiles) | Blizzard Settings | Schema pages, rendered by LibKa0s Options. Built at `PLAYER_LOGIN` (`core/KickCD.lua:105`, `NS.CreateOptionsPanel()`). | Library | Out of scope (library-rendered settings) |
| **Spells page** (`settings/Spells.lua`) | Settings > KickCD > Spells | On every show, `H.SetRenderer` (`:841`) calls `Spells:RefreshRows` (`:798`), which calls `renderRows` (`:731`). That path: cancels the reorder (`:554`); `releaseAceGUITree` (`:747`); rebuilds the header band through `H.PageHeader` and `Spells.BuildHeader` (the class/spec dropdown, the type dropdown, the `H.IdInput` add box, `settings/Spells_Header.lua:249`/`:260`); draws a one-tab strip (`H.TabStrip`); `NS.SpellRanks.Invalidate()` (`:789`); then `fillRows` (`:713`). Per row, `Spells.BuildRow` (`settings/Spells_Rows.lua:371`) acquires about 7 AceGUI widgets: an Icon and an edge frame (`:150`, an own frame pool), an InteractiveLabel, a CheckBox, a known glyph Icon, a spacer, a category Dropdown and a remove Icon. Each row is then added to a new `W.ReorderList`. | AceGUI widget pool (frames are reused after the first show), but **not virtualised**: every row is built | **Yes.** `OnHide` releases the whole tree (`:855-875`), so every show and tab-back rebuilds everything |
| Spells: edit (enable check, category, remove, reorder drop, add) | Row callbacks call `commitSoon` (`Util.Throttle(50, doCommit)`, `:319`), which fires `CONFIG_CHANGED` with section `"spells"` | The page's own subscriber (`:936-941`) runs a **full** `RefreshRows`: header band, add box, tab strip and every row. | as above | Every edit is a full rebuild |
| Spells: class/spec dropdown change | Header dropdown | Full `RefreshRows` for the new list | as above | yes |
| Spells: Spell/Item add-kind switch | Header type dropdown | Full `RefreshRows` (the header picks the `IdInput` kind, `settings/Spells_Header.lua:246-258`) | as above | yes |
| Spells: game events while shown | `SPELLS_CHANGED`, `TRAIT_CONFIG_UPDATED` (`:903-907`) and `PROFILE_CHANGED` | Full `RefreshRows`, with no coalescing (`refreshIfShown`, `:891`). `SPELLS_CHANGED` can fire several times in a burst (talent swap, login). | as above | yes |
| Spells: add-box typing | `IdInput` (library `OptionsIdSuggest.lua`) | The first keystroke walks the spellbook (`OptionsIdSuggest.lua:102-110`), or the bags in Item mode (`:67-78`), and caches the names. Later keystrokes are debounced (`:677`) and scan only the cache. | Library | The cache lives per render |
| HUD unlock / lock | `/kcd unlock` | Drag strips on the grids (`modules/IconGrid_Handle.lua`). Not a window. | n/a | Cheap |

## Large loads

| Load | Size | When | In combat? | Cost |
|---|---|---|---|---|
| LoadOnDemand dependencies | none | n/a | n/a | n/a. The TOC `OptionalDeps` are Ace3 and the usual libs only. |
| ForeverDB / ForeverDB_Full / Locales / QuestieDB | not used | n/a | n/a | n/a. `grep ForeverDB` over `core modules settings defaults` finds nothing. |
| `defaults/Profile.lua` | 28 KB | file load | n/a | negligible |
| `defaults/Spells.lua` | 24 KB | file load (seed tables) | n/a | negligible |
| `defaults/Spells_Forever.lua`, `defaults/SpellRanks_Forever.lua` | 8 KB each | file load | n/a | negligible |
| `locales/enUS.lua` | 64 KB | file load | n/a | negligible |
| `KickCDDB` walks at login | about 13 classes × specs × about 6–10 spells | `PLAYER_LOGIN` (`Database:Init`, `core/Database.lua:859`): migrations (`core/Database_Migrations.lua:181`, `:606`), `BuildSpells` (`core/Database.lua:294`), `_SeedAbsent` (`:341`) | Login only | Estimated well under 1 ms (a few hundred entries) |
| Icon-grid frame build | 1 button tree per watched spell (5 frames each, `modules/IconGrid_Render.lua:303-393`) | Module enable at login, and when the active list grows | Combat-safe (no secure frames) | Small (HUD, single digits of icons) |
| `KickCDPerfDB` | perf capture store | only while `/kcd perf` runs | n/a | n/a |

## Search boxes

- No `lib.SearchBox` use, no `SearchBoxTemplate`, no hand-rolled search EditBox.
- The one text input is the Spells page's **add box**, LibKa0s `H.IdInput` (`settings/Spells_Header.lua:249`, `:260`). It resolves a spell or item id or name and suggests as you type; it does not filter a list. It has no own clear control or keybind, and it is on a settings page (a canvas panel registered through `H.CreatePanel`, `settings/Spells.lua:816`). **#148: nothing to change in KickCD.**

## Perf coverage

`tests/perf.lua` exists (471 lines). Its seven scenarios cover the HUD's hot paths only:

| Scenario | What it measures |
|---|---|
| `spellPoll`, `spellPollRanks`/`Cold` (Forever) | `Cooldowns:Refresh` over the watched set |
| `spellState` | |
| `iconApply` | |
| `probeOverheadOff`/`On` | |
| `castStart` | |
| `cdText` | the cooldown text tick |

It covers **no window or transition**: no Spells page render, no edit rebuild, no sim start. Measured today (bounded, this machine):

```
retail : spellPoll 0.036 ms/iter 18 api 4992 B | castStart 0.021 ms 208 B | cdText 0.0035 ms 800 B
forever: spellPoll 0.020 | spellPollRanks 0.017 | spellPollRanksCold 0.036 (14 book calls) | castStart 0.023 | cdText 0.0041
```

Every one is far under 16 ms per frame.

Scratch harness (`h.lua`), mock AceGUI, Retail mock world:

```
spells RefreshRows first      n=1    2.092 ms   855 KB   (6 rows, HUNTER 253)
spells RefreshRows warm       n=50   2.297 ms   857 KB
spells RefreshRows 25 rows    n=50  11.076 ms  3196 KB
sim start+stop pull           n=20   0.115 ms     7 KB
sim start+stop boss / item    n=20   0.066 / 0.085 ms
```

The harness's Forever run reused the Retail world (no Forever mock applied), so it is indicative only: 24 rows took 10.4 ms and 3072 KB. Mock AceGUI widgets are much cheaper than real ones (no frame, texture or font object creation). The in-client cost is therefore higher than these figures, while the allocation figure includes mock bookkeeping.

## Over budget (ranked)

| # | Row | Budget | Measured / estimated | Basis |
|---|---|---|---|---|
| 1 | Spells page: edit → full rebuild (enable check, category, remove, reorder, add), with 15–25 rows | ≤ 16 ms transition | **Estimated 15–40 ms in client** (offline 11 ms at 25 rows, 0.45 ms/row plus 2 ms chrome, about 130 KB garbage/row) | Measured offline, client estimated |
| 2 | Spells page: `SPELLS_CHANGED` / `TRAIT_CONFIG_UPDATED` burst while shown → one full rebuild per event | ≤ 16 ms any frame | **Estimated** the same cost as row 1, repeated per event in a burst (talent loadout swap) | Estimated |
| 3 | Spells page: first show after `/reload` (AceGUI pool empty, so Dropdown and Icon frames are created) with 10–20 rows | ≤ 50 ms first open | **Estimated 20–50 ms, borderline**. About 70–140 widgets created fresh; real AceGUI Dropdown creation dominates | Estimated |
| 4 | Spells page: every later show or tab-back (`OnHide` released the tree) | ≤ 16 ms transition | **Estimated 8–25 ms** (pool warm, full rebuild) | Estimated from offline |
| 5 | Spells add box: first keystroke spellbook walk (library) | ≤ 16 ms | Estimated under 5 ms (one spellbook walk, then cached) | Estimated; library-owned, not a KickCD fix |
| none | Sim start/stop, HUD scenarios, login SV walks | | 0.01–0.12 ms offline | Measured |

The default lists are about 4–10 spells per spec, so most players sit at the low end. At default sizes, rows 1–4 are likely under budget (offline 2 ms). They cross it only with long custom lists. Severity is therefore low to medium, and all four rows are on a settings page.

## Fix list

1. **Patch an edit in place instead of rebuilding the whole page** (rows 1, 2). The edits that keep the row set:
   - enable checkbox: the icon desaturation is already applied in place (`settings/Spells_Rows.lua:221-227`);
   - category dropdown.

   These should write and fire `CONFIG_CHANGED` with a flag (or a section variant) that the page's own subscriber (`settings/Spells.lua:936-941`) skips. Only add, remove, move, class/spec change and add-kind change rebuild.
2. **Rebuild the rows, not the chrome** (rows 1, 4). Split `renderRows` so that a list change releases and rebuilds only the scroll's children (`fillRows`). The header band (dropdowns plus `IdInput`) and the tab strip stay up. They change only on a class/spec or kind switch.
3. **Coalesce game-event refreshes** (row 2). Route `refreshIfShown` (`settings/Spells.lua:891`) through the same `Util.Throttle(50, ...)` that `commitSoon` uses, or a next-frame debounce. A `SPELLS_CHANGED` burst then costs one rebuild. Better still, update only the known glyphs in place (`Spells.StatusGlyphMark`, `settings/Spells_Rows.lua:245`): that is the one thing the event changes.
4. **Keep the tree across a hide** (rows 3, 4), or measure first. The `OnHide` release (`:855-875`) exists to give the frames back to AceGUI. Keeping the tree, and marking it dirty only when the list or the selection moved, turns a tab-back into 0 ms. If the release stays, row 3 is the price; record it with an open timer.
5. **Add perf scenarios with ceilings** (coverage). The new kit frame-budget helpers should cover:
   - `spellsFirstRender` and `spellsRebuild` at 6 and 25 rows (bytes and widgets acquired as deterministic ceilings, ms against 50 / 16);
   - `spellsEditToggle` (after fix 1: zero widgets acquired);
   - `simStart` (ceiling, about 0.1 ms today).

   The harness pattern is in `h.lua`: show every panel through `H.__panels()`, then `SpellsPanel:SeedSelectionToPlayer()`, then `RefreshRows`.
6. **No ForeverDB scheduler adoption is needed.** No #148 change. The rollout only re-vendors v1.137.0 and adds the scenarios above, plus fixes 1–3 if the owner wants the settings-page rows fixed. This is a settings page, a lower priority than window rows elsewhere.
