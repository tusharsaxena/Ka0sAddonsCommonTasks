# PL-AUD-PrettyChat: perf audit (read-only)

Repo: `../PrettyChat` at `7cacf14` (master, clean). TOC `## Interface: 120107, 16001` (Retail and Forever). Nothing in the repo was changed. Scratch harness: `/tmp/claude-1000/s/762094523420/scratchpad/audit-PrettyChat/h.lua`. It boots the addon through `tests/loader.lua` the way `tests/run.lua` does and drives the settings pages through `tests/panel_fixture.lua`.

## Summary

- **PrettyChat has no window of its own.** The roster gives its window as "console (the debug console, filled with `/pc test` sample lines)" (`../WowAddonStandards/standards/ADDONS.md:34`), and `docs/performance.md` says it "brackets nothing". The surfaces a player can open:
  - three Blizzard settings sub-pages: General, Categories and Profiles;
  - two StaticPopups for the resets;
  - the LibKa0s debug console;
  - the LibKa0s first-run skin picker.
- **The one surface PrettyChat builds heavily itself is the Categories settings page** (`settings/Panel.lua:840-899`, `:577-737`). It has a tab strip of eight categories, a TreeGroup list of 8 to 20 strings, and a 3-input editor for the selected string. Every tab click, string select and muted-tab change is a full release-and-rebuild. Measured offline, a rebuild is about 0.5 ms and 180 KB of garbage. In the client it is estimated at a few ms, **under budget**.
- **One row is likely over budget:** the `Test messages` report. It writes **394 lines** to the debug console in one frame. The triggers are the General page's lead button, `Test this category`, `/pc test` and the skin picker's eye. Offline it measures 4.6 ms and 234 KB. In the client, with 394 `AddMessage`s on the console's message frame, it is estimated at roughly 15-40 ms. This is estimated, not measured.
- **No large loads.** PrettyChat has no LoadOnDemand dependency and does not use ForeverDB or QuestieDB.
  - The 3.7 MB `GlobalStrings/` dump is **not loaded and not shipped**. The TOC carries no line for it (PC-R-05), and `.pkgmeta:40` ignores the folder.
  - The login work is the AceDB init, a snapshot of 94 globals and one `ApplyStrings` pass, which measured 0.03 ms.
- **No search box** anywhere.
- **No `tests/perf.lua`.** The addon holds the `performance-§12` no-combat-path exemption (`docs/performance.md`, "It brackets nothing"), and that exemption drops `tests/perf.lua`.

## Windows and transitions

| Surface | Trigger | What it builds / loads / scans | Pooled / virtualised? | Repeated per open? |
|---|---|---|---|---|
| **Categories page, first show** | Settings > Ka0s Pretty Chat > Categories | `H.SetRenderer(ctx, buildCategoriesBody)` (`settings/Panel.lua:1033`). `buildCategoriesBody` (`:840`):<br>- `H.ClearScroll`/`EnsureScroll`;<br>- unregisters 8 refreshers (`:854-856`);<br>- reads 8 `IsCategoryEnabled` and draws `H.TabStrip` with 8 tabs (`:864-879`);<br>- the gate notice `TextRow` when a gate is closed (`:892-896`);<br>- `buildCategoryBody` (`:898`). That draws the Enable row and the Test button (`:586-605`), `NS.SkinPaintAceTree(enableRow)`, a spacer, `NS.SortedStringNames(category)` (cached, `modules/Override.lua:72-84`), an AceGUI **TreeGroup** with `SetTree` over N rows (`:633-658`), and `buildStringRow` (`:327-441`): 3 Flow rows, a CheckBox, a caption, 3 EditBoxes, a Button and `NS.RenderSample` for the preview. Then `NS.SkinPaintAceTree(tree)` (`:684`).<br>- One resize-watcher frame, created once per panel (`:699-704`), `fitTree` now (`:707`) and once more on `C_Timer.After(0)` (`:722-724`). | AceGUI pool. The TreeGroup's own row buttons are AceGUI's and scroll inside the tree pane, with N ≤ 20, so virtualisation is moot. | **Measured: 1.29 ms, 579 KB, 16 AceGUI widgets** on the first show (Loot, 17 strings). Each later show re-renders through SetRenderer. |
| Categories: **top tab click** (8 tabs) | Tab strip `onSelect` (`:873-878`) | Full `buildCategoriesBody`, as above | as above | **Measured: about 0.55-0.58 ms, about 183 KB, 14 widgets** (Experience 20, Misc 12, Money 8). Clicking the active tab is a no-op (0.01 ms). |
| Categories: **string select** in the list | TreeGroup `OnGroupSelected` (`:666-671`) | Full `buildCategoriesBody`: strip, tree and editor all rebuilt for one selection change | as above | **Measured: 0.44 ms, 184 KB** per select (average of 20, Experience) |
| Categories: string hover | `OnButtonEnter` (`:652-654`) → `showStringTooltip` (`:510-529`) | `NS.OriginalFormat` + one `NS.RenderSample` + GameTooltip | n/a | Cheap (one sample render) |
| Categories: per-string edits (tick, New format Enter, Reset message) | Editor callbacks → `NS.Schema.Set` → `Schema.NotifyPanelChange(category)` (`settings/Schema.lua:781-812`) | In-place refreshers only, with `RefreshScalars` and the category's refresher closure. `RefreshCategoriesPage` (`settings/Panel.lua:1054-1059`) skips the rebuild unless the gate or muted state moved. | n/a | **Measured: NotifyPanelChange(nil) 0.017 ms** |
| Categories: `<Cat>.enabled` toggle | Enable row | Muted tab state moves, so `H.RefreshPanel(ctx, true)` does a full rebuild | as above | **Measured: 0.53 ms per toggle** (1.07 ms for off+on), about 185 KB each |
| Categories: header Defaults | Header button → StaticPopup `PRETTYCHAT_RESET_CATEGORIES` (`:96-111`) → `ResetCategoriesPage` (`modules/Override.lua:423`) | Batched reset, one Apply and one notify | n/a | One-shot |
| General page, first show | Settings > General | `buildGeneralBody` (`settings/Panel.lua:228-237`): `H.RenderTabbedSchema` (library flow engine). Tabs are Master controls, Window and the library's Skin tab (`GENERAL_OPTS`, `:224`). | Library | **Measured: 0.89 ms, 334 KB, 14 widgets.** The tabs are library-rendered and out of scope. |
| Profiles page | Settings > Profiles | AceDBOptions through AceConfigDialog. The profile-event redraw is coalesced to one `C_Timer.After(0)` (`settings/Profiles.lua:151-162`). | Ace | Library/Ace-owned |
| Reset popups | `ConfirmResetAll`/`ConfirmResetCategories` (`settings/Panel.lua:113-123`) | `StaticPopupDialogs` registered lazily once (`ensurePopups`, `:70-111`) | Blizzard | Trivial |
| **Debug console + Test report** | `Test messages` (General lead button, `settings/Schema.lua:195-199`), `Test this category` (`settings/Panel.lua:595-604`), `/pc test [category]` (`settings/Slash.lua:606`, `:628`) | `PrettyChat:TestToConsole` (`settings/Panel.lua:191-199`) → `NS.DebugLog:Report("Test", …)` → `PrettyChat:Test(filter, out)` (`modules/Override.lua:807`). It renders every active string's sample and appends **394 lines** (all categories) in the click's frame. | Library console | **Measured offline: 4.6 ms, 234 KB** (the report alone with a null sink: 0.61 ms, 80 KB). In the client the cost is dominated by the console's per-line append. **Estimated 15-40 ms.** |
| Skin picker (first run, `/pc skin`) and its eye | `OnEnable` → `NS.MaybeShowSkinPicker` (`core/PrettyChat.lua:287`, `core/SkinSetup.lua:370-380`). It is refused in combat (`:377-378`). | Library window. Its eye `previewEnter` (`core/SkinSetup.lua:304-312`) runs the same quiet `TestToConsole(nil, true)`, so the console opens with the 394-line sample once per showing (`sampled`). | Library | The first-run picker fires in the login frame, so the sample lands there too |
| Combat edge (visibility `inCombat`/`outOfCombat` only) | `PLAYER_REGEN_*` on `PrettyChatCombatWatcher` (`modules/Override.lua:233-253`) | One `ApplyStrings` pass over 94 globals (`:369-405`) | n/a | **Measured: 0.029 ms, 0 KB** |

## Large loads

| Load | Size | When | In combat? | Cost |
|---|---|---|---|---|
| LoadOnDemand dependencies | none | n/a | n/a | n/a. TOC `OptionalDeps` are Ace3, the broker pair and EllesmereUI (skin provider). |
| ForeverDB / ForeverDB_Full / Locales / QuestieDB | not used | n/a | n/a | n/a. `grep ForeverDB\|LoadAddOn` over `core modules settings defaults` finds nothing. |
| `GlobalStrings/` (dump + 27 chunks) | 3.7 MB | **never.** No TOC line, and `.pkgmeta:40` drops it. `tools/split_globalstrings.py` refuses to run if the TOC starts loading it again (`docs/global-strings.md:7`). Read only by `tests/test_defaults.lua`. | n/a | 0 in game |
| `defaults/Defaults.lua` | 28 KB (94 strings, 8 categories) | file load | n/a | negligible |
| `defaults/Profile.lua`, `locales/enUS.lua` | 8 KB, 16 KB | file load | n/a | negligible |
| Login: AceDB + migrations, original snapshot, first `ApplyStrings` | 94 globals | `OnInitialize`/`OnEnable` (`core/PrettyChat.lua:206-230`) | Login only (a `/reload` mid-fight runs it too) | `ApplyStrings` measured at 0.03 ms. The snapshot is the same size. The harness's whole offline boot (every lib file compiled in mocks + lifecycle) is 123 ms, which is not representative of the client's file load. |
| `PrettyChatDB` walks | One profile, 8 categories × ≤ 20 strings | Every `ApplyStrings` and every Categories render (`IsCategoryEnabled` × 8, `mutedState`) | Yes, at a combat edge in a combat mode | Trivial (measured above) |

## Search boxes

- No `lib.SearchBox`, no `SearchBoxTemplate`, no hand-rolled search EditBox, and no own clear control or keybind.
- The EditBoxes PrettyChat builds are not search boxes:
  - the per-string editor's Original, New and Preview inputs (`settings/Panel.lua:362`, `:379`, `:390`), on the Categories **settings page**;
  - the skin font and texture override rows (`settings/SchemaSkin.lua:93`, `:99`), on the General page's Skin tab, also a **settings page**.
- The string list (at most 20 entries) has no filter box.
- **#148: nothing to change in PrettyChat.**

## Perf coverage

- **`tests/perf.lua` does not exist,** by design. The `performance-§12` no-combat-path exemption (`docs/performance.md`, "Where the sweep lives"; `docs/ARCHITECTURE.md` Documented deviations) drops `core/PerfSetup.lua`, `PrettyChatPerfDB`, the `perf` verb, `tests/perf.lua` and `docs/perf-analysis/`. The kit runner records the skip reason.
- The exemption covers **combat-path** cost only. The §13 frame budgets in this run are about windows and transitions, so they are a separate question. Under the M3 standard, the Categories page and the Test report are the candidates for a perf scenario, if the standard does not exempt settings pages and report verbs.
- Functional coverage of the same surfaces is in `tests/test_panel_categories.lua` (tab click, string select, Enable toggle, editor writes) and `tests/test_panel.lua`. They pin wiring, not time.

## Over budget (ranked)

| # | Row | Budget | Cost | Measured / estimated | Notes |
|---|---|---|---|---|---|
| 1 | **Test report into the debug console**: `Test messages`, `Test this category` (a category is ≤ 20 strings, about 90 lines, so less), `/pc test`, the skin picker's eye | any frame ≤ 16 ms | 394 console lines in one frame. Offline 4.6 ms, 234 KB. **In the client, estimated 15-40 ms** (one `AddMessage` + layout per line on the library console). | **Estimated** (offline measured, client not) | User-initiated and one-shot, never in a combat path. The first-run picker's eye lands it in the login frame. Owner confirmation in game (`/pc debug` [TIMING], once PL-LK-149's OpenTimer is in) would settle it. |
| 2 | Categories string select / tab click: full rebuild of the strip + tree + editor | transition ≤ 16 ms | Offline 0.44-0.58 ms, about 183 KB garbage each. In the client, estimated 2-6 ms (about 14 AceGUI acquires, a TreeGroup `SetTree`/`RefreshTree` of ≤ 20 buttons, `SkinPaintAceTree` twice). | Offline measured; client **estimated, under budget** | Not over budget. Listed for the GC churn: about 180 KB per click, so 10 quick clicks are about 1.8 MB of garbage. |
| 3 | Categories first show | first open ≤ 50 ms | Offline 1.29 ms, 579 KB. Client estimated 3-10 ms. | Offline measured; client **estimated, under budget** | Not over budget |

Nothing else is near a budget: General first show (0.89 ms offline), combat edge `ApplyStrings` (0.03 ms) and the in-place refreshers (0.02 ms).

## Fix list

1. **Test report (row 1): time-slice the console append.** `PrettyChat:Test` itself is cheap (0.61 ms for 394 lines with a null sink), so the cost is the per-line append.
   - Hand the lines to the console in steps of ≤ 5 ms each, through PL-LK-149's `lib.Stepper` or a stepped `DebugLog:Report`, with the header first. This could be a library change in `DebugLogDiagnostics` that every addon's long report benefits from.
   - Or **pack entries**: append one multi-line message per category (8 appends instead of 394), if the console's line model allows it.
   - Either way, keep the skin picker's eye on the same stepped path, so the first-run login frame does not carry the full sample.
2. **Categories select / tab (row 2, optional, GC only):**
   - On a **string select**, rebuild only the editor pane: release the TreeGroup's children and re-run `buildStringRow` into it. Leave the strip and the tree in place. The tab strip and the muted state cannot change on a select.
   - On a **tab click**, `tree:SetTree(...)` + `SelectByValue` on the existing TreeGroup instead of a full `ClearScroll`. This removes about 180 KB of garbage per click and the strip rebuild.
   - Low priority: already well under 16 ms.
3. **Perf scenario (coverage):** if M3's §13 requires a scenario per window even under the §12 exemption, add a minimal `tests/perf.lua` with three scenarios:
   - the Categories first show and a tab or select transition (ceilings: widgets acquired, KB allocated);
   - a `Test` report (ceiling: lines appended per step);
   - and record in `docs/performance.md` that §12's exemption does not cover §13.
   Otherwise record a §13 "settings page only, measured" note there.
4. **No change** for loads (none), search boxes (none) or #150's ForeverDB scheduler (not a consumer).
