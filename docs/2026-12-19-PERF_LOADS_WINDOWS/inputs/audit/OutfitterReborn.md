# PL-AUD-OutfitterReborn: perf audit (read-only)

Repo `../OutfitterReborn` at `84dcf55` (master, clean). TOC `## Interface: 120107, 16001` (Retail and
Forever), so the default kit client was used. Nothing in the repo was changed. The scratch harness is
`/tmp/claude-1000/s/762094523420/scratchpad/audit-OutfitterReborn/windows.lua`. It loads the addon
the way `tests/perf.lua` does (the kit loader, the TOC list, `tests/perf_scenes.lua`'s `Scenes.world`).
It runs from the repo root because the mocks `dofile` relative paths, and it writes nothing there.

## Summary

- **Windows.** The addon has one window of its own, the outfit window: `OutfitterRebornWindow`,
  docked beside the character sheet. Its rows are virtualised: 14 pooled rows, built once. It also
  has four dialogs (new/rename, trigger, rebuild, progress), the outfit context menu, the broker hover
  menu, the outfit bar (a HUD), the equipment-flyout hooks, and a lease on the library's IconBrowser.
  There are no tabs, and no back/forward history.
- **Main finding.** Every repaint of the outfit window rebuilds the whole list model from scratch:
  - every scroll-wheel notch and slider step;
  - every fold and unfold;
  - every row click (`SELECTION_CHANGED`);
  - every inventory change while the window is open.

  The rebuild covers two full bag walks that build a fresh item info for every slot, the Odds 'n ends
  claim pass, a sort of the outfits and a sort of the items. Offline it costs **7.4 ms per scroll step
  with 40 outfits and 12.3 ms with 120** over 80 bag slots. That is mock Lua with no client C cost, so
  in the client it is likely over the 16 ms transition budget. Measured offline, the over-budget call
  is estimated.
- **The genetic optimizer.** It resumes on a **20 ms** budget, or **100 ms** in high speed, per frame.
  Both are over the 5 ms stepped budget by design.
- **The simple optimizer.** "Rebuild for <Pawn stat>" scores every candidate in one frame.
- **Large loads.** There are none:
  - no LoadOnDemand dependency;
  - no ForeverDB (it was removed in ISF-OR-01, `core/Database.lua:15`);
  - the largest embedded file is `defaults/Triggers.lua` at 26 KB;
  - the SavedVariables walks at login are tiny (EM sync over at most ~10 sets).
- **Search boxes.** OutfitterReborn has no search box of its own. The only one is inside the
  library's IconBrowser, which already has a clear mark, so it belongs to LibKa0s#148.

## Windows and transitions

| # | Surface / transition | What it builds, loads or scans (evidence) | Virtualised / repeated |
|---|---|---|---|
| W1 | Outfit window, first open: `Dock.Open` → `Dock.Refresh` → `Dock.build` → `Win.Build` | `Win.Build` (`modules/Window.lua:331`) builds the chrome, the footer and 14 rows. `Rows.Build` (`modules/Window_Rows.lua:519`) runs `newRow`, which builds the regions, the controls (slot CheckButtons, EM and menu buttons) and a `SecureActionButtonTemplate` child per row. Then `Refresh` runs `MarkDirty(true)` and `RenderIfDirty` (`modules/Dock.lua:574-575`), which is a full `LM.Build` (W2). | The rows are built once and pooled. The model is rebuilt on every open. |
| W2 | Window render: `Win.Render` (`modules/Window.lua:73`) → `LM.Build` (`modules/Window_ListModel.lua:121`) | <ul><li>Per category, `LM.SortedIds` (`:65`): a keyed copy and `table.sort` (`:73`).</li><li>`LM.Status` → `Outfits.Status` → `Inventory.Missing`: a `FindOrAlt` per slot, cached in `statusCache` until a wipe.</li><li>`Inventory.ItemSections()` (`modules/Inventory_Lists.lua:150`):<ul><li>`Inv.Unused`: a claim pass over every outfit's slots and the whole cache (`:77`);</li><li>`Inv.BoE` and `Inv.Warbound`: two separate `walkBags` (`:101`), each calling `ItemInfo.FromBag` for **every bag slot** (ParseLink, `GetItemInfo`, `GetItemInfoInstant`, `GetItemFamily`, azerite);</li><li>then `ItemInfo.Bind`, which on an uncached item or one with no `C_Item.IsBound` falls back to a `C_TooltipInfo` scan (`modules/ItemInfo.lua:175-186`);</li><li>each non-empty section is sorted (`:155`).</li></ul></li></ul> | The fresh infos are thrown away, so `info.bind` is never reused across renders. |
| W3 | Scroll: the wheel (`modules/Window.lua:264`) and the slider (`:278`) call `Win.SetOffset` (`:97`), which calls `Render` | A full W2 rebuild for an offset-only change. | Repeated every notch. |
| W4 | Fold/unfold a category: `Win.ToggleCollapsed` (`:106`) | `MarkDirty(false)` then a full W2. Statuses come from the cache, but the bag walks and the sorts run again. | Repeated. |
| W5 | Row click, wear, edit, inventory change: the bus `DIRTY_ON` list (`:51-52`, registered at `:356`) | `MarkDirty(true)` wipes the status cache. The next follow tick, at most 0.05 s later (`modules/Dock.lua:285`), runs a full W2 with every `Inventory.Missing` recomputed. `SELECTION_CHANGED` is on the list, so a plain row select repaints everything. | Repeated. |
| W6 | Dock follow tick (`modules/Dock.lua:277`) | On every frame it compares the corner. Every 0.05 s it runs `ApplyLayers` and `RenderIfDirty`. | Clean tick: 0.006 ms offline. |
| W7 | Test mode toggle (`modules/Window.lua` `SetTestMode`, `modules/Preview.lua:55/75`) | Strip built on first use; the list becomes the 7 sample rows. | Cheap. |
| D1 | New-outfit / rename dialog: `OD.OpenNew` (`modules/Dialog_Outfit.lua:284`) | Built once through `Dialogs.New`. It has two dropdowns over about 70 triggers (library dropdown). | Built once, reused. |
| D2 | Trigger dialog: `TD.Open` (`modules/Dialog_Trigger.lua:274`) | One editor per visible param from `Dialog_TriggerFields`. | Built once. |
| D3 | Rebuild dialog: `R.Open` (`modules/Dialog_Rebuild.lua:183`) | Rows from `NS.Pool`, acquired per render. | Pooled. |
| D4 | Progress dialog (`modules/Dialog_Progress.lua`) | Bus-driven bar. | Cheap. |
| M1 | Outfit context menu: `OM.Open` (`modules/OutfitMenu.lua:337`) | Builds the whole MenuUtil description on each open. `fillTitles` (`:139`) calls `Compat.KnownTitles()` (`core/Compat.lua:819`), which walks `GetNumTitles()` (capped at 2000, `:809`) with `IsTitleKnown` and `GetTitleName` each, then sorts. On Retail that is roughly 900+ title ids every open. | Rebuilt every open. |
| M2 | Broker hover menu: `onEnter` → `fill` (`modules/Broker.lua:194`, `:252`) | `listedIds` (`:184`) does a `SortedIds` per category, and `outfitLabel` (`:112`) does a `Status` (Missing) per outfit, with a fresh status cache every hover. | Rebuilt every hover. |
| B1 | Outfit bar: `Bar.Render` (`modules/Bar.lua`; buttons pooled per row, `modules/Bar_Buttons.lua`) | Releases and reacquires one button per shown outfit. | Pooled. |
| F1 | Equipment flyout hook: `arrangeFlyout` (`modules/QuickSlots.lua` with `QuickSlots_Sort.lua`) | Reads the shown buttons' locations, sorts one page, and re-anchors. | One page, at most about 23 buttons. |
| I1 | Change icon...: `IconBrowser.Open` (`modules/IconBrowserSetup.lua`; the library's browser) | Built on first ask by LibKa0s. The host tabs' `list()` (`:112`) builds its icon list from the outfit's items, every trigger and the inventory cache. `owns` (`:132`) rebuilds `list()` on every call. The library's Game icons tab reads `GetMacroIcons` and friends (`libs/LibKa0s/IconBrowserSources.lua:216`), roughly 20k ids on Retail, which is the library's own audit. | Built once, reopened. |

## Large loads

| Load | Trigger | In combat? | Size / cost |
|---|---|---|---|
| LoadOnDemand dependencies | None. `settings/OptionsSetup.lua:6` says "No LoadOnDemand split (H21)". The OptionalDeps are only Pawn, WeightsWatcher and EllesmereUI, none of them loaded by this addon. | n/a | n/a |
| ForeverDB / ForeverDB_* | Not used. The switch was removed in schema step 1→2 (`core/Database.lua:15-16`). | n/a | 0 |
| Embedded data | `defaults/Triggers.lua` 26 KB, `locales/enUS.lua` 30 KB, `defaults/Items.lua` 11 KB, `defaults/TriggerData.lua` 9 KB, `defaults/Zones.lua` 7 KB. Everything else is smaller, about 159 KB in all with the locales. | Parsed at load | Small; nothing indexed. |
| SavedVariables at login | AceDB init and migrations (`core/Database.lua:47`, `:65`), per profile. The modules' `Resume` runs bottom-up (`core/LifecycleSetup.lua:57-63`). The EM sync (`modules/EquipmentManager.lua:403`) walks the equipment sets (about 10 at most). The skin picker is deferred 2 s (`core/OutfitterReborn.lua:69`). | Login | Small, not measured; no row over budget. |
| Inventory cache | `Inv.Cache()` (`modules/Inventory.lua:195`) builds lazily, part by part. `GET_ITEM_INFO_RECEIVED` only nils it (`:466`, `:209`). Syncs are debounced, and per bag on `BAG_UPDATE` (header `:14-23`). | Can run in combat, which is normal. | `bagSync` is in the equipPlan scenario, about 0.9 ms per whole plan offline. |
| Pawn / WeightsWatcher scoring | `Optimize.Generate` → `candidates()` (`modules/Optimize.lua:117`), then the simple search scores every candidate in **one frame** (`:288`). Pawn values are read through `Compat.PawnItemValue`. | No: the outfit menu and dialogs are out of combat, but a trigger can start a rebuild. | Estimated: about 90 candidates × Pawn's first-read cost per item. A first Rebuild on a Pawn stat is likely tens of ms or more. |

## Search boxes

| Where | Kind | Own clear control | Settings page? |
|---|---|---|---|
| IconBrowser search (library-built; this addon only leases it) | Library EditBox with a magnifier | Yes, the library's own clear mark (`libs/LibKa0s/IconBrowser.lua:12`, `:437`) | No, a window. Covered by LibKa0s#148 upstream. |
| `D.Edit` (`modules/UIDialogs.lua:80`) used for outfit names (`Dialog_Outfit.lua:201`), trigger param values (`Dialog_TriggerFields.lua:82`) and stat values (`Dialog_Rebuild.lua:60`) | Hand-rolled EditBox, **not** a search box | None | No |

There is no `lib.SearchBox`, no `SearchBoxTemplate` and no search keybind in the addon's own code. For
#148 there is nothing to remove and nothing to add here; re-vendoring brings the IconBrowser change.

## Perf coverage

`tests/perf.lua` exists: an allocation-pinned offline runner over the `tests/perf_scenes.lua` drivers.
It covers:

- `equipPlan`, `zoneFlips`, `triggerFanout`, `tooltips` (and `tooltipsAbsent`) and `gaGeneration`;
- `dockIdle`, the docked window shown with nothing changing (one poll tick plus one follow tick, a
  192 B ceiling);
- in the harness suite only: `auraScan`, `dockFollow` and `barRender`.

It covers **no window open, no repaint and no transition**. Missing:

- the window's first open;
- a scroll step, a fold, a select and a dirty repaint;
- the menu and broker opens;
- the dialog opens.

Today's run (bounded, 2026-12-19; timings for orientation only):

```
equipPlanCaptureOff           500     0.88582       0.00    132279.9
zoneFlipsCaptureOff            50     1.18450       0.00    118017.0
triggerFanoutCaptureOff       100     1.04335       0.00     61715.2
tooltipsCaptureOff             50     0.91778       0.00    138493.6
gaGenerationCaptureOff        200     4.95907       0.00    468136.3
dockIdleCaptureOff           2000     0.00550       0.00       192.3
```

`gaGeneration` is 3 resumes of 100 children on a frozen clock, about 1.65 ms each. In the client, the
20 ms wall-clock budget governs each resume instead (G1).

**Scratch harness:** offline ms. The world is the `geared` set plus 5 bags × 16 slots of gear (80
slots, 93 cached items). Outfits are N clones of the worn set, every third one an accessory. 20 reps,
except first opens (1 rep) and dialog reopens (10 reps).

| Measure | N = 40 | N = 120 |
|---|---|---|
| Window first open (build + full render) | 7.2 | 14.2 |
| Close + reopen (status cache wiped) | 8.6 | 16.5 |
| Render, scroll step (offset-only change) | 7.4 | 12.3 |
| Render after `MarkDirty(true)` (select / inventory) | 8.1 | 17.2 |
| Fold/unfold a category | 8.1 | 11.7 |
| `Inventory.ItemSections()` alone | 5.9 | 10.9 |
| `Inv.BoE` / `Inv.Warbound` / `Inv.Unused` alone | 2.2 / 2.3 / 1.7 | 2.9 / 2.7 / 6.2 |
| Follow tick, clean | 0.006 | 0.006 |
| Outfit menu, first open / again (mock: no titles) | 3.4 / 0.9 | 7.4 / 0.6 |
| New-outfit dialog, first / reopen | 1.7 / 0.04 | 2.1 / 0.04 |
| Trigger dialog, first / reopen | 0.9 / 0.03 | 1.5 / 0.06 |
| Rebuild dialog, first / reopen | 1.3 / 0.02 | 1.6 / 0.02 |
| IconBrowser, first / reopen | 2.9 / 0.35 | 3.7 / 0.37 |
| Bar render (live) | 0.8 | 1.4 |

The mock answers item APIs from Lua tables and returns no tooltip data. In the client, each W2 adds
about 160 `FromBag` builds (link parse, `GetItemInfo`, `GetItemInfoInstant`, `GetItemFamily`, the
location bind flags). After login, or on Forever where the bind flag or `C_TooltipInfo` may differ
(assumed, not probed: `docs/forever-quirks.md:109`), it can also add a tooltip scan per gear slot.
Treat the client figure as at least 2× the offline one.

## Over budget (ranked)

| Rank | Row | Budget | Figure | M/E | Fix |
|---|---|---|---|---|---|
| 1 | W3 scroll step: a full model rebuild per wheel notch or slider step | ≤ 16 ms | 7.4–12.3 ms offline; client likely 15–35 ms | M offline, E client | Rebind from the cached `Win.entries` on an offset-only change; rebuild only when dirty (F1). |
| 2 | W5 dirty repaint (row select, wear, inventory) with the status cache wiped | ≤ 16 ms | 8.1–17.2 ms offline; client likely 20–40 ms | M offline, E client | Drop `SELECTION_CHANGED` and `STACK_CHANGED` from the full rebuild (rebind only, F2). Cache the item sections, invalidated per bag (F3). Keep statuses unless the inventory changed. |
| 3 | G1 genetic optimizer resume: 20 ms normal, 100 ms high speed (`modules/Optimize_Genetic.lua:217`, ticker at `:323`) | ≤ 5 ms a step | 20 / 100 ms by design | M (code) | Set the budget to about 4 ms, with more resumes. High speed becomes more steps a frame up to about 12 ms, never 100 ms. The high-speed cap is an **owner call**: 100 ms is a deliberate legacy speed mode (F5). |
| 4 | W4 fold/unfold | ≤ 16 ms | 8.1–11.7 ms offline; client likely > 16 ms | M offline, E client | Rebuild entries from the cached sections and sorted ids. No bag walk on a fold (F3). |
| 5 | O1 Rebuild / new outfit "Best for <Pawn or WW stat>", simple search in one frame (`modules/Optimize.lua:117`, `:288`) | ≤ 16 ms | ~90 candidate scores in one frame | E | Score candidates time-sliced, ≤ 5 ms a step, with a progress state (the progress dialog exists). Memoize per item link for the session. |
| 6 | W1/W2 first open and reopen (`Dock.Refresh` wipes the status cache, `modules/Dock.lua:574`) | ≤ 50 ms | 7.2–16.5 ms offline; client likely 20–45 ms at 120 outfits | M offline, E client | Under budget today but near it at scale. Keep the status cache across a reopen unless the inventory changed. Use cached sections (F3). |
| 7 | M1 outfit menu: `KnownTitles` walks about 900+ title ids every open (`modules/OutfitMenu.lua:145`) | ≤ 50 ms open | Estimated 1–5 ms | E | Likely under budget. Cache the sorted titles and invalidate on `KNOWN_TITLES_UPDATE` (F6). |
| 8 | M2 broker hover: a Missing per outfit and a sort per category, every hover | ≤ 16 ms | Estimated 2–8 ms at 120 outfits | E | Share the window's status cache and sorted ids (F2/F3). |

The rest is under budget, measured offline:

- the dialogs, built once;
- the follow tick;
- the bar render;
- the tooltip "Used by" line (about 0.02 ms an item);
- the flyout arrange;
- test mode.

## Fix list

- **F1: offset-only rebind.**
  - `Win.SetOffset` rebinds `Rows.rows` from `Win.entries` with no `LM.Build` when not dirty.
  - `Win.Render(full)` only when dirty.
  - Perf scenario: `windowScroll`, ceiling ≤ 1 ms offline, plus an assertion that a scroll step calls
    `LM.Build` 0 times.
- **F2: split the dirty kinds.**
  - `SELECTION_CHANGED`, `STACK_CHANGED`, `SETTINGS_CHANGED` and `PROFILE_CHANGED` for the marks →
    rebind or repaint the visible rows only.
  - The outfit set or inventory → model rebuild.
- **F3: cache the item sections.**
  - `ItemSections` result and the sorted outfit ids, cached in the list model.
  - Invalidated by `INVENTORY_CHANGED` (per bag where the payload names it) and by `OUTFIT_*`.
  - One bag walk for BoE and Warbound together, not two.
  - Keep the `FromBag` infos (and their settled `bind`) per slot link, so a rebuild re-reads only
    changed slots.
- **F4: stepped rebuild, if F1–F3 still leave a dirty repaint over 16 ms in game.**
  - Partial data first: the outfits draw at once.
  - The item sections fill in ≤ 5 ms steps, with a loading line in their header row.
- **F5: optimizer budget.**
  - Normal resume ≤ 4 ms.
  - High speed: an owner call (proposal: several resumes, ≤ 12 ms a frame).
  - Simple search time-sliced and memoized per link (O1).
- **F6: menu caches.** `KnownTitles` sorted list cached; invalidated on `KNOWN_TITLES_UPDATE` or
  `NEW_TITLE_EARNED`.
- **F7: perf scenarios to add** (each with a ceiling, per the new standard):
  - `windowFirstOpen` (≤ 50 ms);
  - `windowScroll`, `windowFold`, `windowSelect` and `windowDirtyInventory` (≤ 16 ms);
  - `outfitMenuOpen` and `brokerHover` (≤ 16 ms);
  - `optimizeResume` (≤ 5 ms);
  - `simpleRebuild` (≤ 16 ms a step).

  Use the 120-outfit, 80-slot world from the scratch harness as the stress fixture. Invented items
  only.
- **F8: #148.** Nothing to change in the addon. The IconBrowser's clear mark arrives with the
  re-vendor. Smoke row: the icon browser's search clears with its mark.
- **F9: #150.** There is no ForeverDB load, so no scheduler adoption. Record "no large loads" in the
  roster table.
