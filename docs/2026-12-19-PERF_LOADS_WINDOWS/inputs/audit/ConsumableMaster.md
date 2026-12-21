# PL-AUD-ConsumableMaster: perf audit

Read-only audit of `../ConsumableMaster` at `master` (v2.1.0, `## Interface: 120107, 16001`, so dual-client; both kit profiles run). Nothing in the repo was changed. The scratch harness is at `/tmp/claude-1000/s/762094523420/scratchpad/audit-ConsumableMaster/harness.lua`. It loads the addon through `tests/_kit/loader.lua` exactly as `tests/perf.lua` does, with the mock AceGUI and mock frames.

## Summary

- **No standalone window of its own.** The addon draws a HUD (the optional macro bar and its secure hover flyouts) and five Blizzard Settings canvas pages that it builds itself with AceGUI. The Macros page is the heavy one: a 16-tab strip (Retail) or 16 tabs (Forever), each tab a priority list that is **rebuilt from nothing on every render**. Every other window is library-owned (the debug console, the IconBrowser behind Empty macro icon, the first-run skin picker) or a StaticPopup.
- **No LoadOnDemand dependency and no ForeverDB use** (ForeverDB is cited only as evidence in seed comments). Embedded data totals 176 KB of seed tables in `defaults/`, all loaded at login.
- **Over budget, measured offline (Lua only, mock frames):** on Forever, opening the ELIXIR tab takes 16.8–22.2 ms for 48 rows and 317 AceGUI widgets, and a repaint takes 11.2–20.4 ms and ~1 MB of garbage. STAT_FOOD (41 rows, 275 widgets) is 10–14 ms, and Retail STAT_FOOD (30 rows, 209 widgets) is 8–11.5 ms. In game, real frame creation, textures and AceGUI Flow layout sit on top of these figures, so the big tabs are estimated over 16 ms per switch or repaint and over 50 ms on the first visit.
- **Repaint storms:** every mutation, every recompute pass (bag change), every item-info arrival and every spec change publishes `PANEL_REFRESH`. That is a structural rebuild of the visible tab, debounced 1 s and capped at 3 s. A drag reorder repaints twice (immediately, then again after the pipeline runs).
- **`tests/perf.lua` fails on Forever today:** the recompute pass allocates 305388.1 bytes/iter against the 299100 ceiling. Retail passes at 145052.4 against 147300.
- **Search boxes: none.** There is no `lib.SearchBox`, no `SearchBoxTemplate` and no hand-rolled search EditBox. The only EditBox is the Add-by-ID line (library `IdInput`), which is not a search box.

## Windows and transitions

| # | Surface | Opened by | What it builds / scans | Pooled? | Repeated per open? |
|---|---|---|---|---|---|
| W1 | **Macros page** (`settings/Category.lua:1218` Build → `H.CreatePanel`, `settings/Panel.lua:432`) | Settings sidebar, `/cm` → `O.Open` (`settings/OptionsShim.lua:197`); refused in combat by the library's combat lock | First OnShow runs `renderMacros` (`Category.lua:1167`): the Empty-icon band (`renderEmptyIconBand`, `:1135`, library `PageHeader` + `IconChooser`), the TabStrip (`:1180`) and the active tab body (`renderMacrosBody`, `:1155`) | Widgets go through AceGUI's own pool (`KCM.SkinAcquire`, `:461-517`). **Rows are not virtualised**: every candidate gets a row | Yes: `H.ResetScroll` (`Panel.lua:498`, the library's `ClearScroll`) releases every child, and each render re-acquires them all |
| W1a | Macros → **single-category tab** (`renderSingle`, `Category.lua:954`) | tab click (`onSelect`, `:1182-1194`) | Header, Add-by-ID line (`CategoryAddByID.lua`), legend, then `renderPriorityList` (`:896`): `Selector.GetEffectivePriority` (sort + `Ranker.BuildContext`), `PickBestForCategory`, then **per row** (`renderPriorityRow`, `:761`) `Ranker.Explain`, `isOwned` and ~6 widgets (SimpleGroup row, reorder handle, `KCMItemRow` (`modules/KCMItemRow.lua:346`: 2 frames, textures, `GetItemInfoInstant` + `Compat.GetItemInfo` + crafting-quality atlas), score button, remove button, spacer), plus a `ReorderList` controller (`:854`), `scroll:DoLayout()` and a scroll restore | AceGUI pool only | Full rebuild on every switch |
| W1b | Macros → **composite tab** HP_AIO / MP_AIO (`settings/CategoryComposite.lua:181`) | tab click | Two ordered sections of member rows (`:143`, `:81`) | AceGUI pool | Full rebuild. Small (34–39 widgets) |
| W1c | Macros → **Poison tab** (`settings/CategoryPoison.lua:231` on Retail; `renderHands` `:157` above the list on Forever) | tab click | Spell lists (`allSpellTokens`, `:103`); Forever also draws the 20-row item list | AceGUI pool | Full rebuild |
| W1d | Macros **repaint** (same tab) | Remove (`renderRowButtons`, `:722`), drag drop (`Selector.MoveTo`, `:876`), Reset category, Add-by-ID, a spec change, `PANEL_REFRESH` after every recompute (`core/ConsumableMaster.lua:272-290`), and every `GET_ITEM_INFO_RECEIVED` burst | `RefreshAllPanels` is structural (`Panel.lua:740-760`). It is debounced 1.0 s and capped at 3.0 s (`OptionsShim.lua:87-88`, `:176`) | AceGUI pool | Yes. A mutation paints once, and the pipeline's PANEL_REFRESH paints a second time ~1 s later (`Category.lua:921-929` says so). Only the page on screen rebuilds; hidden pages are flagged dirty and rebuild on their next OnShow |
| W1e | First open, item hydration | the first render of a tab with uncached items | `KCM.HydrateItem` (`core/ItemSetup.lua:72`): one `Item.LoadItem` per uncached id. About 150 arrivals each publish `PANEL_REFRESH` (`tests/perf.lua:224-230`), coalesced by the debounce into one or two more full rebuilds within 1–3 s | n/a | Once a session |
| W2 | **Stat Priority page** (`settings/StatPriority.lua:902`, `render` `:827`) | Settings sidebar | Spec selector values (`specSelectorValues`, `:242`), secondaries and ranked list | **Yes**: own row attic (`attic`/`releaseRows`/`acquireRow`, `:512-590`) | Rows are reused |
| W3 | **General page** (`settings/General.lua:586-600`) | Settings sidebar | ~20 schema widgets | AceGUI pool | Rendered on first show; scalar refresh after that |
| W4 | **Macro Bar page** (`settings/MacroBar.lua:840-851`) | Settings sidebar | ~18 schema widgets | AceGUI pool | Same as W3 |
| W5 | **Profiles page** (`settings/Profiles.lua:130-165`) | Settings sidebar | AceConfigDialog over AceDBOptions | Ace | Ace's own |
| W6 | **Macro bar** HUD (`modules/MacroBar.lua:645` `MB.Update`) | `PLAYER_ENTERING_WORLD` (`core/ConsumableMaster.lua:845`), a setting change, `MACROBAR_REFRESH` | `ensure()` creates every slot for every category (perf.lua:80-82); layout, backdrop, flyout content (`FO.Apply`, `modules/MacroBarFlyout.lua:551`, `layoutEntries` `:528`) | Flyout entries are pooled (`createEntry` `:197`, the pool grows out of combat only) | Deferred in combat (`MB.Update` `:651`). Off by default |
| W7 | **Flyout** open/close | hover on the indicator | Secure `_onenter`/`_onleave` snippets show and hide pre-built frames; no Lua build on open (`MacroBarFlyout.lua:1-35`, `FO.Create` `:250`) | Yes | No |
| W8 | Library-owned: the debug console (`core/DebugLogSetup.lua:348`), the IconBrowser lease (Empty macro icon, `Category.lua:1100-1150`), the skin picker (`core/ConsumableMaster.lua:854`, 2 s after PEW), StaticPopups `KCM_CONFIRM_RESET` (`core/SlashCommands.lua:56`), `KCM_RESET_PRIORITIES` (`settings/General.lua:149`), `KCM_RESET_CATEGORY` / `KCM_RESET_MACROS_PAGE` (`settings/Category.lua:352`, `:447`) | — | Audited under LibKa0s, not here | — | — |

There is no back/forward history, no fold/unfold and no sort or filter control on any of these surfaces. The only transitions are the Macros tab switch (W1a–c) and the repaint (W1d).

## Large loads

| Load | Size | When / trigger | In combat? | Cost |
|---|---|---|---|---|
| LoadOnDemand dependencies | none | — | — | — |
| `defaults/*.lua` seed tables (TOC-loaded) | 176 KB on disk: `Profile.lua` 23.8 KB, `Defaults_StatPriority.lua` 19.6 KB, `Categories.lua` 11.9 KB, `Defaults_StatFood.lua` 10.4 KB, the rest 0.7–8.7 KB | Login (file load) | n/a | Small; part of the addon's normal load |
| `ConsumableMasterDB` (AceDB: per-category buckets, per-spec added/blocked/pins/discovered) | grows with discovered items | `OnInitialize` (AceDB + schema) | n/a | Not walked as a whole at login |
| PEW discover + sweep + recompute (`core/ConsumableMaster.lua:840-846`) | `BagScanner.Scan` (`core/BagScanner.lua:25`) walks the bags; the pipeline scores every category | Login, /reload, every `BAG_UPDATE_DELAYED` (coalesced to one a frame, `RequestRecompute` `:398-416`) | **Deferred to regen** (PF-CM-01, `:291-300`) | Measured offline: 1.19 ms/iter Retail, 2.04 ms/iter Forever (perf.lua). The in-game capture 20261210-120233 records ~7 ms a pass. Under budget |
| `ConsumableMasterProbeDB` one-time move (`core/SeedProbeStore.lua`) | legacy file | First load after upgrade | n/a | One-off, small |
| TooltipCache (`core/TooltipCache.lua`) | session cache | Lazy, per item, on first score | No (scoring waits for regen) | Per item |

## Search boxes

None. `grep -i search` over `core/ modules/ settings/` finds no `lib.SearchBox`, no `SearchBoxTemplate` and no search EditBox. The Add-by-ID line (`settings/CategoryAddByID.lua`, library `IdInput`) is an entry field with an Add button, not a filter, so the "x" clear-icon ruling (LibKa0s#148) does not apply to it. The IconBrowser's search box belongs to the library and picks up #148 through the re-vendor.

## Perf coverage

`tests/perf.lua` (388 lines) exists. It covers:

1. `recompute`, with byte ceilings per client;
2. `cooldownRefresh` (bar + flyout walk);
3. the zero-overhead probe pair;
4. `refreshBurst`, the 150-call debounce burst. It counts the timers and bytes of the debounce only. Panels are not built in perf.lua, so the rebuild at the tail costs nothing there.

**Not covered:** the first open of any settings page, a Macros tab switch, a Macros repaint (the row rebuild), Stat Priority, and `MacroBar.Update` (it is called once as setup at `:82`, untimed).

Run today (bounded):

```
retail:  recompute 1.19446 ms/iter 145052.4 B | cooldownRefresh 0.01708 | refreshBurst 0.02076 ms 528.2 B   (exit 0)
forever: recompute 2.03932 ms/iter 305388.1 B | cooldownRefresh 0.01621 | refreshBurst 0.01814 ms 528.2 B
         1 assertion FAILED: a recompute pass allocated 305388.1 bytes/iter, over the 299100-byte forever ceiling
```

Scratch harness (first render, then an immediate repaint; Lua only, mock AceGUI/frames; varies about ±40% between runs):

| Page / tab | Retail rows · widgets · first ms · repaint ms · KB | Forever rows · widgets · first ms · repaint ms · KB |
|---|---|---|
| General | 20 w · 0.41 ms · 79 KB | 20 w · 0.42 ms |
| Stat Priority | 16 w · 1.61 ms · 96 KB | 27 w · 7.46–8.67 ms · 253 KB |
| Macro Bar page | 18 w · 0.32 ms | 18 w · 0.41 ms |
| Macros FOOD | 9 · 83 · 4.09 · 2.35 · 350 | 6 · 65 · 3.16 · 2.00 · 282 |
| Macros AUG_RUNE / HS | 12 · 100 · 3.45 · 3.38 · 320 | (HS) 15 · 118 · 5.20 · 4.69 · 414 |
| Macros CMBT_POT | 6 · 65 · 1.72 · 2.12 | 19 · 143 · 6.38 · 6.26 · 454 |
| Macros SCROLL | — | 25 · 179 · 7.64–13.45 · 8.94–12.52 · 560 |
| Macros POISON | 7 · 59 · 1.87 · 2.55 | 20 · 154 · 8.82 · 7.75 · 471 |
| Macros STAT_FOOD | 30 · 209 · **11.51** · 8.04 · 761 | 41 · 275 · **10.18–13.64** · **12.99–13.50** · 876 |
| Macros ELIXIR | — | 48 · 317 · **16.80–22.21** · **11.21–20.35** · 1138 |
| `MacroBar.Update` first (bar on) / again / `Refresh` | 3.69 / 2.76 / 1.45 ms | 3.49 / 4.03 / 1.67 ms |

A profile of the Forever ELIXIR render (the Ranker/Selector calls wrapped): `Ranker.Explain` 0.35 ms, `PickBestForCategory` 0.30 ms and `GetEffectivePriority` 0.74 ms. Almost all the remaining time is widget acquisition, skinning, tooltip attachment and layout, which scale linearly with rows × ~6.6 widgets.

## Over budget (ranked)

| Rank | Row | Budget | Evidence | M/E |
|---|---|---|---|---|
| 1 | Macros **ELIXIR tab first visit** (Forever, 48 rows, 317 widgets) | first open ≤ 50 ms | 16.8–22.2 ms of Lua offline. In game, ~317 AceGUI acquires (most needing CreateFrame + textures on a cold pool) plus a Flow layout are estimated at 50–100 ms | M (Lua) + E (game) |
| 2 | Macros **tab switch / repaint** on lists ≥ ~20 rows (ELIXIR, STAT_FOOD both clients, SCROLL, POISON and CMBT_POT on Forever) | transition ≤ 16 ms | ELIXIR repaint 11–20 ms and STAT_FOOD 13 ms offline, before real frame and layout costs; ~0.5–1.1 MB garbage each | M (ELIXIR over even offline) + E |
| 3 | **Repaint storms while Macros is open**: each recompute (looting, bag moves), item-info burst, spec change or mutation rebuilds the whole tab; a drag or remove rebuilds it twice | any frame ≤ 16 ms | `Category.lua:921-929`, `OptionsShim.lua:87-88`, `ConsumableMaster.lua:272-290` | E |
| 4 | Macros **first open after /reload** on the default tab (FOOD) plus the 1–3 s hydration rebuilds | first open ≤ 50 ms; later frames ≤ 16 ms | FOOD 4 ms Lua offline (under). The cold pool, the band's IconChooser and the follow-up hydration rebuilds (W1e) are each a full repaint | E (likely within for FOOD; over if the saved tab is a big one) |
| 5 | Forever **recompute byte ceiling** | perf.lua gate | 305388.1 > 299100 B/iter; the time (~2 ms offline, ~7 ms in game) is within 16 ms | M (fails the perf suite, not the frame budget) |
| — | Stat Priority, General, Macro Bar, Profiles pages; macro bar build; flyout open; cooldown refresh | — | All under budget (≤ 8.7 ms offline, pooled rows, secure flyout) | M |

## Fix list

1. **Visible-rows-first virtualisation of the Macros priority list** (ranks 1, 2). Replace the per-candidate AceGUI rows (`renderPriorityList`, `Category.lua:896`, `renderPriorityRow` `:761`) with a fixed pool of plain-frame rows sized to the viewport, the way Stat Priority keeps its own row attic (`StatPriority.lua:512-590`), and recycle them on scroll. The ReorderList already works on frames and a stride (`:854`). Target: a tab switch builds ≤ ~12 rows whatever the list length.
2. **Repaint in place, not structurally** (ranks 2, 3). When a recompute, item-info burst or score change leaves the candidate list the same, re-sync the rows' data (pick mark, owned, score, label) through `ctx.refreshers` (the RefreshScalars tier, `Panel.lua:740-760`). Keep the structural rebuild for a changed id list only. Compare the new `GetEffectivePriority` result against the drawn one first.
3. **Drop the double paint after a mutation** (rank 3). Either have the mutation's paint stand in for the pipeline's next PANEL_REFRESH (a "painted at pass N" stamp), or let the mutation skip its immediate paint and rely on the debounced one, with the moved row updated optimistically in place.
4. **Cache per-row descriptors** (rank 2). Memoise `scoreDescriptor` / `Ranker.Explain` and `isOwned` per (category, spec, scoreCache generation), so a repaint does not recompute them. This is small (~1–2 ms) but free once fix 2 exists.
5. **Time-slice a cold first build** if fix 1 is not taken (rank 1). Build the first screenful in the open frame, show the rest behind the library loading state (`lib.Stepper`, LibKa0s#149) at ≤ 5 ms a step, and pre-warm the AceGUI pool for `KCMItemRow` / icon buttons when idle after login (out of combat).
6. **GC avoidance** (ranks 2, 3). ~1 MB of garbage per ELIXIR repaint. Reuse the per-render closures (`selectorAction`, `makeIconBtn`'s pcall wrapper, `:470-488`, `:722-737`) through row-bound handlers that read `row.id`, rather than new closures per row per render.
7. **Perf coverage** (PL-LK-KIT rollout). Add scenarios to `tests/perf.lua`:
   - the Macros first open and a tab switch to the largest tab per client (ELIXIR on Forever, STAT_FOOD on Retail);
   - a repaint, timed and counted in widgets acquired (a deterministic ceiling such as "widgets ≤ visible rows × 7");
   - `MacroBar.Update` first build;
   - Stat Priority first open.

   Then fix or re-pin the Forever recompute ceiling, with the history lines filled in as the file requires (`perf.lua:136-160`).
8. **Search box / x-clear (LibKa0s#148):** nothing to do in this addon. It inherits the IconBrowser's box through the re-vendor.
