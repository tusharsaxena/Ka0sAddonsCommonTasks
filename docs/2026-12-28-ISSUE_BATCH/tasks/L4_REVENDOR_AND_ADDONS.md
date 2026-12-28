# L4: Re-vendor every addon, then Drop Watcher, the heatmaps and the export markers

**Goal:** put the run's LibKa0s into all 22 addons with the new Tool window scale row, then build the parts of the new library that Drop Watcher, Combat Trail, Bank Ledger, Better Who and MultiMeters use.

Spec: `../03_SPEC.md` §4 and §6. Mockups: `../inputs/mockups/DropWatcher.png` and `Heatmaps.png`. Library interfaces: `L1_LIBKA0S_UI.md` (LK-167 to LK-171B) and `L2_LIBKA0S_DATA.md` (LK-26, LK-REL).

Line numbers were read on 2026-12-28 at each repo's `master`. Find by name first.

## Constraints of this lane

- **The tag is local.** LK-REL cuts `v1.148.0` (or the next free minor) in `../LibKa0s` and does not push it. `<tag>` below means that tag. If it moves before the push, re-copy and add `06_REFRESH_<n>.md` to the same re-vendor bundle.
- **One item at a time per repo.** DW-26A, DW-26B and DW-169 share a tree, as do BL-169 and BL-171, and BW-169 and BW-171. Different repos can run side by side.
- **Two repos belong to other sessions today.** SearchMaster is on `feat/2026-12-28-pre-release`. BetterWho was being merged. Start RV-SM and RV-BW only when the tree is clean and that work is on `master`. Never stash or switch a branch you did not make.
- **Never** push, tag, bump an addon version or merge. Work on the run's feature branch.
- **Clients.** BetterWho and CharacterLedger run on WoW Forever only (`tests/client_pin.lua`). Every other addon runs on both.

**Running tests.** The kit has no single-suite filter. Run everything and filter the output:

```bash
lua tests/run.lua --jobs auto > /tmp/x.txt; grep -E 'FAIL|passed' /tmp/x.txt; grep -F '<test name prefix>' /tmp/x.txt
```

**The gate, "GATE" below:**

```bash
lua tests/run.lua                                   # 0 failed
KA0S_KIT_CLIENT=forever lua tests/run.lua           # 0 failed; skip for BetterWho and CharacterLedger
~/.claude/dev-copilot/bin/ka0s-bounded luacheck .   # 0 warnings / 0 errors
bash tests/_kit/run-automated-tests.sh --suite complexity --no-bundle   # nothing above CCN 15
```

No file may pass 1,500 lines. Each repo's `CLAUDE.md` wins where it asks for more: BankLedger also runs `lua tests/perf.lua`, CombatTrail its seed tool's tests, MultiMeters also `lua tests/run.lua --jobs auto`.

**"CLOSE" below** means: regenerate `docs/test-cases.md` with `lua tests/run.lua --list > docs/test-cases.md`; run GATE; commit; then for each new file run `rm <file>` and `git checkout -- <file>`, because new files are written LF and the end-of-line test wants CRLF.

**Smoke rows** go in `docs/smoke-tests.md` in that file's own shape, Results blank. Update its index range too. Only the owner fills in a result. Take the next free number if the one given here is used by then.

---

## The 22 re-vendor items

Ids: RV-AM, RV-AT, RV-BL, RV-BW, RV-CL, RV-CM, RV-CT, RV-DW, RV-KC, RV-LH (milestone M3), RV-MM, RV-OR, RV-PC, RV-PF, RV-PG, RV-PM, RV-QC, RV-RM, RV-SM, RV-ST, RV-TC, RV-WG. Each is one commit in its own repo. Do RV-DW first, as the pilot, because it has the plainest shape. Then the rest in any order.

### RV-AM, RV-AT, RV-BL, RV-BW, RV-CL, RV-CM, RV-CT, RV-DW, RV-KC, RV-LH, RV-MM, RV-OR, RV-PC, RV-PF, RV-PG, RV-PM, RV-QC, RV-RM, RV-SM, RV-ST, RV-TC, RV-WG: Re-vendor LibKa0s to the run's tag; Tool window scale row and default

**Every one of the 22 addons has a General > Window tab today, with exactly three rows: Fade windows and displays, Fade-in duration, Fade-out duration.** None needs a new tab. All 22 `RegisterFade` sources return the stored profile table itself, so the library can read `toolScale` with no change there.

**Files, in each repo**
- Replace `libs/LibKa0s/` and `tests/_kit/` whole
- Modify `CLAUDE.md` (the provenance line, table column 2), the `FadeRows` call, `defaults/Profile.lua`, the pins in table 2, `docs/settings-panel.md` where the repo has a row table, `docs/smoke-tests.md`, `docs/test-cases.md`
- Create `docs/revendor/<YYYY-MM-DD>-<tag>/` with `01_DELTA.md`, `02_CANDIDATES.md`, `03_DECISIONS.md`, `04_EXECUTION_PLAN.md`, `05_SUMMARY.md`

**Interfaces**
- Consumes `O.FadeRows{ base = ..., toolScale = true }`: a fourth row, key `toolScale`, path `<base>.toolScale`, type number, label "Tool window scale", default 1, min 0.5, max 2, step 0.05, no `disabledIf`. Its own `onChange` calls `W.RefreshToolScale(owner)` and then the host's `onChange`.
- Consumes `WINDOW_STRINGS.TOOL_SCALE` and `TOOL_SCALE_TIP`.
- Produces the stored path `<base>.toolScale`, default 1, in the profile. It is an added key, so no schema migration.

**Steps: the payload.** This is `dev-copilot/commands/wow-revendor-libka0s.md`; read it once in full. It wins over this list.

- [ ] `git status --porcelain` is empty and the branch is the run's.
- [ ] Base = the version on the `CLAUDE.md` provenance line, never "the library's previous tag". Cross-check it with the last commit that touched the payload:

```bash
c=$(git log -1 --format=%H -- libs/LibKa0s tests/_kit)
git show "$c:CLAUDE.md" | grep -oE 'Bundles \[LibKa0s\]\([^)]*\) v[0-9]+\.[0-9]+\.[0-9]+'
```

- [ ] Extract the tag into its own empty directory: `mkdir -p <scratch> && git -C ../LibKa0s archive <tag> LibKa0s testkit tools | tar -x -C <scratch>/`. The local repo has the tag; do not fetch it.
- [ ] Write `01_DELTA.md` **before** copying. Line 1 is exactly `Delta: LibKa0s v<base> -> v<new>`. Give each file's minor before and after, both diffs (`diff -r --strip-trailing-cr`, then `diff -r`), the kit revision, which majors this addon looks up with `LibStub("LibKa0s-...", true)`, and contract changes under those majors from `docs/api/`.
- [ ] For the 19 addons at v1.145.0, tags v1.146.0 and v1.147.0 were never vendored, so no span bundle is owed. If the addon did vendor a tag with no bundle, write one span bundle as the command's step 3h says.
- [ ] `03_DECISIONS.md`: decisions were made in this run, so do not interview. Adopted now: Tool window scale. Adopted by a later item: name it (DW-26A, DW-169, CT-169, BL-169, BL-171, BW-169, BW-171, MM-171, and the L3, L5 and L6 items). Everything else: not used here.
- [ ] `cp -r <scratch>/LibKa0s/. libs/LibKa0s/` and `cp -r <scratch>/testkit/. tests/_kit/`. Delete only files that `diff -rq` reports as `Only in` this addon's copy. Then both diffs are empty.
- [ ] Put `<tag>` on the provenance line. Keep the `LibKa0s icons:`, `sounds:` and `forever:` lines under it as they are.
- [ ] `lua <scratch>/tools/prune-icons.lua .` prints what it kept and removed. If it refuses, stop and read why. Never delete icons by hand. Check the tag's CHANGELOG "What a consumer owes" and the icon table in `docs/releasing.md` for a new icon name the library draws.
- [ ] TOC: `libs\LibKa0s\LibKa0sForever.xml` directly after `LibKa0s.xml` for SearchMaster and TradeCraft only (`forever: yes`). Every other TOC must not name it.
- [ ] `lua tests/run.lua`: fix what the payload itself breaks before touching the row. Expect re-pins where a suite pins a library minor, a missing member where a stub is compared by `Kit.assertSurfaceParity`, and a load error where a test loader lists library files by name (table 2). ForeverDB stubs in SearchMaster and TradeCraft gain the members LK-REL lists.
- [ ] LK-168 now ends every composed row's tooltip with its default. `grep -rnE 'Default: ' settings locales`: where a **composed** row's own text already says it, remove the typed sentence. Leave hand-written rows alone.

**Steps: the row, test first**

- [ ] Add one test beside the addon's fade tests, "window tab: Tool window scale is the fourth row, 0.5 to 2, default 1". Find the row through the addon's schema and assert:

```lua
assertEqual(row.path, "<base>.toolScale")          -- column 4
assertEqual(row.label, "Tool window scale")
assertEqual(row.default, 1); assertEqual(row.min, 0.5); assertEqual(row.max, 2); assertEqual(row.step, 0.05)
assertNil(row.disabledIf)
-- the stored default, a write through the addon's own seam, and what the fader's source answers
assertEqual(stored(), 1); write("<base>.toolScale", 1.5)
assertEqual(LibStub("LibKa0s-Widgets-1.0").ToolScale(addonName), 1.5)
```

- [ ] Run: that test fails, because there are three rows.
- [ ] Add `toolScale = true` to the `FadeRows` call and `toolScale = 1` beside `fadeOut` in the defaults. Its comment: "the scale of the library's own windows (Tool window scale)".
- [ ] Where the row's `fmt` is stamped, tool scale gets `"%.2f"` with no unit (call). It is a factor, not seconds.
- [ ] Bring the pins of table 2 up by one row. Change only the expectation, never drop an assertion. The new entry is `{ "<base>.toolScale", "number", "1" }` in that suite's own shape.
- [ ] Library-absent stubs (`FadeRows = function() return {} end`) do not change.
- [ ] Docs: the settings page's row table gains "Tool window scale | `<base>.toolScale` | 0.5 to 2, step 0.05, default 1 | Scales the debug console, copy, export, simulator, performance, icon and skin picker windows; separate from Master scale."
- [ ] Two smoke rows, ids from table 1:
  1. "**Tool window scale.** General > Window: set Tool window scale to 1.5 with the debug console open. It grows around its own center. Open the copy window, the performance panel and the skin picker: all are larger, and each opens where it did before. Fold the console: its title bar stays put. Set it back to 1." Name the simulator, icon browser and export dialog too where the addon has them. BL and LH add: "Set Master scale to 1.2 too: the export dialog grows by both." That sentence is only true after BL-171 and LH-16, so those items add it.
  2. "**Default sentence.** Hover three rows the library composes: Master scale, Font size, Fade-in duration. Each tooltip gives the default once, and before any 'Needs ...' line." Use rows this addon has.
- [ ] RV-DW's first row also says: "At scale 2, on the smallest screen you use, the console's title bar and close mark can still be reached. Drag the console, /reload, open it: it is on screen."
- [ ] CLOSE, all in one commit: `<ID>: re-vendor LibKa0s <tag> and add Tool window scale`.

**Table 1: where things are**

| Id | Addon | `CLAUDE.md` line, version today | `FadeRows` call | Base path | Default in `defaults/Profile.lua` | Smoke ids |
|---|---|---|---|---|---|---|
| RV-AM | AuraMaster | 36, v1.145.0 | `settings/General.lua:189` | `general` | :51 | FADE-12, 13 |
| RV-AT | AbsorbTracker | 48, v1.145.0 | `settings/General.lua:453` | `general` | :161 | FADE-12, 13 |
| RV-BL | BankLedger | 51, v1.145.0 | `settings/Schema.lua:577` | `settings` | :60-62 | PANEL-38, 39 |
| RV-BW | BetterWho | 57, v1.147.0 | `settings/General.lua:127` | `general` | :14 | PANEL-4, 5 |
| RV-CL | CharacterLedger | 44, v1.145.0 | `settings/General.lua:120` | `general` | :12 | SM-FADE-11, 12 |
| RV-CM | ConsumableMaster | 61, v1.145.0 | `settings/General.lua:386` | `general` | :222-224 | FADE-13, 14 |
| RV-CT | CombatTrail | 65, v1.145.0 | `settings/General.lua:157` | `general` | :149-151 | SM-CT-FD13, FD14 |
| RV-DW | DropWatcher | 49, v1.145.0 | `settings/Panel.lua:93` | `general` | :105 | FADE-13, 14 |
| RV-KC | KickCD | 44, v1.145.0 | `settings/General.lua:355` | `general` | :468 | FADE-11, 12 |
| RV-LH | LootHistory | 62, v1.147.0 | `settings/SchemaGeneral.lua:399` | `settings.windowFade` | :117 | PANEL-33, 34 |
| RV-MM | MultiMeters | 63, v1.145.0 | `settings/Schema_General.lua:405` | `general` | :865 | PANEL-69, 70 |
| RV-OR | OutfitterReborn | 49, v1.145.0 | `settings/General.lua:159` | `general` | :10 | FF-OR-13, 14 |
| RV-PC | PrettyChat | 49, v1.145.0 | `settings/SchemaWindow.lua:53` | `window` | :80-84 | PANEL-33, 34 |
| RV-PF | PartyFrameEnhanced | 43, v1.145.0 | `settings/General.lua:314` | `general` | :60-62 | FADE-12, 13 |
| RV-PG | PremadeGroupsFilterExtension | 73, v1.145.0 | `settings/Panel.lua:160` | `window` | :52 | FADE-11, 12 |
| RV-PM | PanelMaster | 62, v1.145.0 | `settings/Schema.lua:887` | `settings` | :73-75 | FADE-12, 13 |
| RV-QC | QuickComms | 48, v1.145.0 | `settings/SchemaRows.lua:130` | `window` | :64 | FADE-10, 11 |
| RV-RM | RangeMaster | 39, v1.145.0 | `settings/General.lua:131` | `general` | :42 | FADE-11, 12 |
| RV-SM | SearchMaster | 51, v1.147.0 | `settings/General.lua:123` | `general` | :40 | PANEL-5, 6 |
| RV-ST | LibKa0sSkinTester | 42, v1.145.0 | `settings/Panel.lua:98` | `general` | :19-21 | PANEL-25, 26 |
| RV-TC | TradeCraft | 51, v1.145.0 | `settings/General.lua:118` | `general` | :136 | FADE-8, 9 |
| RV-WG | WhatGroup | 56, v1.145.0 | `settings/Panel.lua:279` | `window` | :58 | FADE-9, 10 |

**Table 2: what each addon needs beyond the shared steps.** The red tests were found by adding the row to scratch copies of the addons, on the Retail profile only, against a hand-patched library. Treat them as the expected list, not a complete one. LootHistory's suite did not finish there, so its pins were read, not measured.

| Id | Traps and pins |
|---|---|
| RV-AM | Passes its own strings: add `TOOL_SCALE` and `TOOL_SCALE_TIP` to the table and to `locales/enUS.lua` (near :365). `tests/settings_pin.lua` :19 count, :327 row, :376 default. |
| RV-AT | Keep the no-op `onChange` on the row: a row without one sends the APPEARANCE message (`settings/Schema.lua:387`). `order = i * 10` already covers a fourth row. Pins: `test_fade.lua:66-73`, `test_layoutguard.lua:27-30`, `test_perf.lua:521`, `test_schema.lua:101`. `test_draghandle.lua` names library files. |
| RV-BL | `S:ComposeWindow` stamps `"%.2f"`, which is already right. Pins: `test_schema.lua:64-68` and `:374`, `test_libka0s_slash.lua:100` (the `/bl resetall` count), `test_fade.lua:66-93`. `test_marks.lua` names library files. |
| RV-BW | No test went red, so the new test is the only pin. Wait for the other session. |
| RV-CL | "options: the library-absent load keeps every hand-written row" lists the gap: add the row to it. Its sounds line reads `none.`; keep it. |
| RV-CM | Pins: `test_fade.lua:71-77`, `test_schema.lua:692` and the composite sections count. |
| RV-CT | Passes its own strings: `settings/General.lua` and `locales/enUS.lua` (near :89). `docs/settings-panel.md:90` must gain the row or a docs test fails. Keep the `sounds:` line's 8 packs. |
| RV-DW | Pins: `test_schema_rows.lua:1008-1011`. `docs/settings-panel.md:121`. |
| RV-KC | `core/FadeSetup.lua:52-60` returns the profile table, so the source already answers `toolScale`: nothing to add there. Pins: `test_settings_layout_guard.lua:60`, `test_schema.lua:282` and its comment at :1039, and the general Defaults reset count. `test_castbar_frame.lua` and `test_icongrid_handle.lua` name library files. |
| RV-LH | Stored as `settings.windowFade.toolScale`. `FADE_FMT` (:398) gains `toolScale = "%.2f"`; the default already comes from `PD.settings.windowFade[row.key]`. Pins: `test_schema_seam.lua:454`, `test_fade.lua:37-55`. `test_libka0s.lua` and `test_widgets.lua` name library files. |
| RV-MM | Passes its own strings: `settings/Schema_General.lua` and `locales/enUS.lua` (near :168). The loop stamps `"%.2fs"` on every number: use `"%.2f"` when `row.key == "toolScale"`. Four tests go red: the row count, the pinned rows (`test_settings_pin.lua:79`), the tab sizes (`test_schema.lua:284`) and "every tab name and row label is a localized string". Check `test_fade.lua:59` and `test_skin_hud.lua:103`. |
| RV-OR | No test went red. |
| RV-PC | The degraded `LEAVES` list (`SchemaWindow.lua:41`) gains `{ "toolScale", "number" }`, or the two load paths disagree. Pins: `tests/settings_snapshot.lua:250`, `test_window_tab.lua:21`, `:56`, `:62-68`, `test_defaults.lua:315`, and the tab and stub counts. |
| RV-PF | Keep the no-op `onChange`. The `fadeOut` at `defaults/Profile.lua:118` is the cast bar's, not this one. Pins: `test_settings_layout.lua:100`, `test_optionssetup.lua:62` (`Window = 3` becomes 4). |
| RV-PG | Pin: `test_settings_layout.lua:35-38`. `tests/loader.lua` names library files. |
| RV-PM | The loop in `S:InstallWindow` stamps `"%.2f s"` on every number: use `"%.2f"` for `toolScale`. Pins: `test_settings_guard.lua:95-99`, `test_schema.lua`'s partition, `test_libka0s_degraded.lua:375`, `test_fade.lua:65`. |
| RV-QC | Passes its own strings: `settings/SchemaRows.lua` and `locales/enUS_Settings.lua` (near :108). The default comes from `NS.C.PROFILE.window`. Pin: `tests/schema_pins.lua:20-29`. Icons are `all (icon browser).` |
| RV-RM | Pin: `test_fade.lua:45-57` counts three rows. |
| RV-SM | No test went red. Icons are `all (icon browser).`, `forever: yes`. Wait for the other session's branch. |
| RV-ST | Update the comment at `settings/Schema.lua:78`. Pins: `test_settings.lua:764` and `:539`. `tests/loader.lua` and `test_showroom_widgets.lua` name library files. |
| RV-TC | Passes its own strings: `settings/General.lua` and `locales/enUS.lua` (near :276). "schema: every schema row has defaults + enUS" goes red until both are there. `forever: yes`. |
| RV-WG | Pins: `test_settings.lua:861` and `:535`, `test_libka0s.lua:695`. `tests/loader.lua` names library files. |

The five addons with their own strings use the library's words exactly, so the text is the same in every addon:

- `TOOL_SCALE`: "Tool window scale"
- `TOOL_SCALE_TIP`: "Scales this addon's debug console, copy, export, simulator, performance, icon and skin picker windows. Separate from Master scale." Do not type a default; LK-168 adds it.

---

### DW-26A: Tradeable quest items kind, its row (on), wording, Insights, History

**Files**
- Modify `core/VerdictSetup.lua` (the `host` table), `core/VerdictViews.lua:239-248`, `core/Constants.lua:360-368`, `core/SkinSetup.lua:117-131`, `defaults/Profile.lua:126-133`, `settings/SchemaRows.lua:157-160`, `modules/CollectCells.lua:53-90` and `:229-254`, `modules/InsightsStats.lua:415`, `modules/InsightsRows.lua:517-526`, `modules/TestData.lua:232` and `:590`, `modules/SimPool.lua:144-145`, `locales/enUS.lua:731-745`, `locales/enUS_Settings.lua:83-85`
- Test: `test_constants.lua:97`, `test_collect_surfaces.lua:275`, `test_collect_cells.lua`, `test_schema_rows.lua:306-321` and `:808`, `test_settings_pages.lua:509-514`, `test_insights_stats.lua:263`, `test_sim_pool.lua`; fixtures in `test_pending.lua:302-304` and `test_roll_popup.lua:115`

**Interfaces**
- Consumes (LK-26): host field `questItems = true`; `CO.Read(facts, R, opts)` with `opts.questItems`; category and verdict `"questItem"`: `{ verdict = "questItem", collect = true, category = "questItem", reasons = { { key = "notGear" } } }`.
- Produces: category key `questItem`; the setting `feed.categories.questItem` (bool, default true); tone `questItem`.

**Steps**
- [ ] First make the fixtures honest. `questItem()` in `test_pending.lua` and the Sealed Missive in `test_roll_popup.lua` stand for "an item with no kind" and have no `bindType`. Give both `bindType = 1`. The suite stays green, so this changes no behavior.
- [ ] Write the failing cases, on both clients:

```lua
-- an item of class 12, bindType 0
assertEqual(facts.category, "questItem")
assertEqual(NS.Collectibles.Verdict(facts).verdict, "questItem")
-- the same item with bindType 1: category nil, verdict "item", as today
-- defaults: the feed keeps the first and drops the second as notWatched
-- feed.categories.questItem = false: the feed drops the first; the roll popup still names it
assertEqual(NS.CollectCells.Text({ verdict = "questItem", category = "questItem" }), "Quest item")
assertEqual(NS.CollectCells.Text({ verdict = "item", category = "other" }), "Item")   -- old History entries
```

- [ ] Pins: the category order ends `reagent, questItem, other`; the Kinds section has 12 rows, which is its ceiling; `{ "feed.categories.questItem", "bool", "true" }`; the labels list gains "Tradeable quest items" before "Everything else that is rolled on"; an Insights log with one quest item counts it under `byCategory` and `verdicts` as `questItem`, before `item`.
- [ ] Run: the new cases fail. Implement:
  - `questItems = true` in the host table. In `VerdictViews.lua`, `Read = function(facts) return CO.Read(facts, engine().R, { questItems = true }) end`, with the options table made once.
  - `{ key = "questItem", collectible = false, kind = true }` after `reagent` in `C.CATEGORIES`, and `questItem = true` in the same place in the defaults.
  - The settings row, after Crafting reagents: label "Tradeable quest items", tip "Quest items that are not soulbound, such as Darkmoon cards and Zul'Gurub coins, shown as Quest item or Darkmoon card: no gain for anyone. Default: on." The row is written by hand, so LK-168 adds nothing to it.
  - The last row's tip now says "Any other item a group rolls on, such as a soulbound quest item, shown as Item: no gain for anyone."
  - `CollectCells`: `WORD`, `TITLE` and `KIND` say "Quest item", `CHIP` "QUEST ITEM", `MEANS` "not gear: no gain for anyone", `KIND_VERDICT.questItem = true`.
  - **The word is gold (call).** The approved picture draws it gold, while every other kind word is near white. Add the token `["dw.questItem"] = { default = { 1.00, 0.82, 0.00, 1 }, follow = "gtip.title" }`, `C.TONE_TOKEN.questItem = "dw.questItem"` and `CC.TONE.questItem = "questItem"`. Add the token to the table in `docs/skins.md`. The other kind words keep their tone.
  - `questItem` in both `KIND_VERDICT` and `PLAIN_KIND` tables of `TestData.lua`, before `item` in `IS.VERDICT_ORDER`, `{ L["Quest item"], "questItem" }` in `InsightsRows`' `VERDICT`, and `questItem = {}` in `SimPool`'s `COLLECTIBLE_SAMPLES`. `/dw sim drop` gets no new word (call); `test_sim_scenario.lua:120` stays as it is.
- [ ] Stored History is not touched. An entry kept as `item` still reads "Item". No migration: the profile gains one key.
- [ ] CLOSE. Commit `DW-26A: watch tradeable quest items as their own kind`.

---

### DW-26B: Darkmoon card wording for the 32 cards, test-mode sample, docs, smoke

**Files**
- Modify `core/Constants.lua` (after `C.CATEGORIES`), `core/VerdictViews.lua` (`Verdict`), `modules/CollectCells.lua` (`CC.Text`, `CC.Verdict`, `CC.Chip`, `CC.DetailRows`, `CC.KindRows`), `modules/History.lua:161-172` and its header at :28-34, `modules/TestData.lua:899-903`, `locales/enUS.lua`
- Docs: `docs/scope.md:137-161`, `docs/schema.md:139`, `docs/settings-panel.md:264-271`, `docs/data-flow.md:746-748`, `docs/module-map.md:177-179`, `docs/known-limitations.md:54` and `:139`, `docs/testing.md:419`, `docs/smoke-tests.md`, `README.md:77` and `:106`
- Test: `test_collect_cells.lua`, `test_constants.lua`, `test_test_mode_data.lua:556-590`, and the History suite

**Interfaces**
- Consumes DW-26A's `questItem` verdict and `facts.itemID`.
- Produces `C.DARKMOON_CARDS` (`{ [itemID] = true }`) and an optional field `word = "darkmoonCard"` on a `questItem` verdict, live and stored.

**Steps**
- [ ] Failing cases:

```lua
local n = 0; for _ in pairs(NS.Constants.DARKMOON_CARDS) do n = n + 1 end
assertEqual(n, 32)
-- in: 19227, 19230, 19236, 19258, 19265, 19268, 19276, 19278, 19284.  out: 19228, 19229, 19257, 19267, 19277
local v = NS.Collectibles.Verdict({ category = "questItem", itemID = 19276, classID = 12 })
assertEqual(v.verdict, "questItem"); assertEqual(v.word, "darkmoonCard")
assertEqual(NS.CollectCells.Text(v), "Darkmoon card")
assertNil(NS.Collectibles.Verdict({ category = "questItem", itemID = 19698, classID = 12 }).word)
-- a card the client files as a reagent (Retail) keeps "Reagent" and gets no word
assertNil(NS.Collectibles.Verdict({ category = "reagent", itemID = 19276, classID = 7 }).word)
```

- [ ] History: a settled card's stored verdict has `word = "darkmoonCard"` and reads "Darkmoon card"; a stored `questItem` with no word reads "Quest item"; a non-string `word` is dropped. Insights counts a card and a coin as `questItem=2`, one row.
- [ ] Run: they fail. Implement:
  - The 32 ids: 19227, 19230 to 19236, 19258 to 19265, 19268 to 19276, 19278 to 19284 (`../inputs/recon/drops.json`). Comment: the decks are left out because they are not rolled on as cards.
  - `NS.Collectibles.Verdict` sets `word` on the table the library answered when `verdict == "questItem"` and the id is in the list. The library builds that table fresh each time.
  - In `CollectCells`, one local `keyOf(eval)` answers `eval.word` when the words table knows it, else `eval.verdict`. `WORD`, `TITLE`, `CHIP` ("DARKMOON CARD") and `KIND` each gain `darkmoonCard`. `TONE`, `MEANS` and `KIND_VERDICT` keep using `eval.verdict`. `CC.Verdict`'s cell carries `word`, so `CC.Chip` can read it. `CC.KindRows` takes the word from the verdict it already reads.
  - `collectSnap` stores `snap.word` when it is a string.
- [ ] Test mode: in the sixth boss's `theirs`, after `m09`'s reagent, add `{ who = "m11", me = { "questItem", collect = "questItem", word = "darkmoonCard" }, trade = { "unknown", "collectible" } }`, on both clients' sets. `collectEv` passes `word` on. Update that suite's kind list and drop counts by one.
- [ ] Docs: the kinds table gains "Tradeable quest items | on | class 12, not bound | Quest item, or Darkmoon card for the 32 cards". "Not watched" now says **soulbound** quest items. Known limits: 35 class-locked quest items still read as tier tokens, and Retail files the cards as reagents.
- [ ] Smoke rows, both in the Collectibles section:
  - COLL-11, WoW Forever: "With default settings, have a Darkmoon card rolled on. The popup, Rolling now, Drops and History all say Darkmoon card, in gold. Ace of Portals says the same and is not a tier token. A Zul'Gurub coin or bijou says Quest item. A soulbound quest item does not appear. Untick Tradeable quest items: the next card stays out of Drops, but the popup still names it."
  - COLL-12, both: "`/dw test`: the last boss shows a Darkmoon card sample. Entries kept in History before this version keep their old word. On Retail a Darkmoon card still reads Reagent."
- [ ] `docs/smoke-tests.md` also: the `collect: on` line in COLL-10 (:2535-2547) and the "Everything else" wording at :638-644 and :4697-4702 name the new kind. A row whose steps change loses its result.
- [ ] CLOSE. Commit `DW-26B: name the 32 Darkmoon cards`.

---

### DW-169: Insights heatmap: when items drop

**Files**
- Modify `modules/InsightsStats.lua` (`newAcc`, `REDUCERS`, `IS.FINALIZERS:447`, the header's stats shape), `modules/InsightsRows.lua` (after `IR.DayBuckets`), `modules/InsightsSections.lua:33-46`, `:60-80`, `:262-267`, `locales/enUS.lua`
- Test: `tests/test_insights_stats.lua`, `tests/test_insights_rows.lua`, `tests/test_insights_sections.lua`

**Interfaces**
- Consumes `Ctx:renderHeatmap(pool, header, grid, y, w, pad) -> y, cells` and `NS.Charts.HeatShade` (LK-169).
- Produces `stats.heat = { cells = { [1..7] = { [0..23] = n } }, max = n }`, row 1 Monday, and `IR.HeatGrid(stats) -> grid`.

**Steps**
- [ ] Stats case "insights stats: the heatmap counts drops by weekday and local hour". `NOW` in that suite is Thursday 5 November 2026, 15:00. Log: two drops at `NOW - 3600`, one at `NOW + 2 * 86400 + 9 * 3600 + 600` (Sunday 00:10).

```lua
assertEqual(s.heat.cells[4][14], 2); assertEqual(s.heat.cells[7][0], 1)
assertEqual(s.heat.cells[1][0], 0);  assertEqual(s.heat.max, 2)
assertEqual(S.Compute({}, nil).heat.max, 0)
```

- [ ] Rows case: `grid.rows` is Mon to Sun, `cols` 24, `count(4, 15)` is 2 (columns start at 1, hours at 0), `colLabel` answers "00", "06", "12", "18" at columns 1, 7, 13, 19 and nil elsewhere. `info(4, 15, 2)` is `{ "Thursday 14:00", "2 drops" }`; one drop reads "1 drop". `rowTip(4)` and `colTip(15)` give that day's and that hour's sum.
- [ ] Sections case: on the full log `d.sections.heat > 0`, the heading "When items drop" sits under Drops per day and above Drops by looter class, and the `heat` pool has 168 active cells. A second pass builds no frame. A second filter pick changes the counts. An empty log hides it.
- [ ] Run: they fail. Implement:
  - One reducer, `rHeat`. The weekday and hour come from `date("*t", row.at)`, read once per quarter hour in a table on `acc`, the same rule as `IF.QUARTER`. Row is `(d.wday + 5) % 7 + 1`. Do not derive the hour from `row.at - row.day`: that is wrong on the two clock-change days. Do not add a field to the row.
  - The finalizer fills all 168 cells, zeros included, and `max`.
  - `{ key = "heat", title = L["When items drop"] }` after `drops` in `SX.HEADERS`, `SX.EMPTY.heat = L["No drops match these filters."]`, and `sHeat` after `strip("drops")`. `sHeat` calls `p.ctx:renderHeatmap("heat", p.headers.heat, IR.HeatGrid(stats), y, w, pad)` and sets `p.drawn.heat` to the number of drops.
  - Legend: "Fewer", "More", with the tip "Drops in an hour" and "The busiest hour has %d. An empty hour has no color." The ramp is the library's default (call).
  - The week starts on Monday, as drawn in the mockup (call).
- [ ] Docs: `docs/data-flow.md` and `docs/module-map.md` name the section; the README's Insights sentence gains "when items drop, by weekday and hour".
- [ ] Smoke INSIGHT-10, both: "Open Insights with a week of data, or `/dw test`. The heatmap When items drop shows days down and hours across, quiet hours green, the busiest red, empty hours dark. Hover a cell, a day and an hour: each names itself and its count. Pick another period or instance: the map follows. Change the skin: the map recolors at once."
- [ ] CLOSE. Commit `DW-169: Insights shows when items drop`.

---

### CT-169: Insights heatmap: when you fight

**Files**
- Modify `modules/Results_InsightsData.lua` (the first reducer :452-463, `newAcc` :736, `FINALIZERS`, `Compute` :783 and its comment), `modules/Results_Insights.lua` (after `layoutPerDay` :642, `SECTIONS` :689, `HEADERS` :696), `locales/enUS_Insights.lua:60`
- Test: `tests/test_insights_data.lua`, `tests/test_insights.lua`

`Results_Insights.lua` has 1,135 lines, so there is room. `core/ChartsSetup.lua` needs no change.

**Interfaces**
- Consumes `Ctx:renderHeatmap` (LK-169).
- Produces `stats.heat = { cells = { [1..7] = { [0..23] = n } }, max = n }`, row 1 Monday.

**Steps**
- [ ] Data case "insights: the heatmap counts fights by weekday and local hour", with fixed times and `F.fight(NS, { t = ... })`:

```lua
local thu = os.time({ year = 2026, month = 11, day = 5, hour = 14, min = 30, sec = 0 })
local sun = os.time({ year = 2026, month = 11, day = 8, hour = 0, min = 10, sec = 0 })
local s = D.Compute({ fightAt(thu), fightAt(thu + 29 * 60), fightAt(sun) })
assertEqual(s.heat.cells[4][14], 2); assertEqual(s.heat.cells[7][0], 1)
assertEqual(s.heat.cells[4][15], 0); assertEqual(s.heat.max, 2)
```

- [ ] More data cases: a race counts once; a record whose `t` is no number counts in no cell and raises nothing; `Compute({})` gives `max` 0 with all 168 zeros.
- [ ] Tab cases: `pane.headers.heat` is shown under the default filter on both clients, and under Fights, Races and All on Retail. It sits under By Character × Content. The `heat` pool has 168 active cells. It hides with the rest in the empty state. Picking a board tab changes no cell count.
- [ ] Run: they fail. Implement:
  - Count in the first reducer, after `acc.days`. Read `date("*t", r.t)` once per quarter hour in a table on `acc`. Row is `(d.wday + 5) % 7 + 1`.
  - `layoutHeat(self, _, y, w, pad)` reads `self.stats`, not the board tab's stats: "when you fight" is about you, not one board (call).
  - `{ fn = layoutHeat }` after `layoutCharSplit` in `SECTIONS`, not marked `races` (call). `{ key = "heat", title = "When You Fight" }` after `charSplit` in `HEADERS`: this tab writes its headings in title case (call).
  - The hover is "Thursday 14:00" and "2 fights", or "1 fight". Never say "race" here: on WoW Forever there is no race wording, and under Races a race is still a fight. Legend words "Fewer" and "More"; default ramp; column labels 00, 06, 12, 18.
  - Every new string is a key in `locales/enUS_Insights.lua`.
- [ ] Docs: the Insights line at `docs/ARCHITECTURE.md:66`, the module map, and the README's Insights sentence.
- [ ] Smoke SM-CT-R47, both, in that table's shape. Do: "`/ct results insights` with a week of fights, or `/ct test`. Hover a cell, a day and an hour. Change a filter, pick a board tab, then switch the skin." Expect: "When You Fight shows days down and hours across, quiet hours green, the busiest red, empty hours dark. Each hover names itself and its count. The map follows the filters, stays the same when only the board tab changes, and recolors at once with the skin."
- [ ] CLOSE, plus the seed tool's tests. Commit `CT-169: Insights shows when you fight`.

---

### BL-169: Insights heatmap: when the bank is used

Bank Ledger draws its own charts and does not use LibKa0s-Charts-1.0 at all today. This item adds that seam for the heatmap only. The other charts stay as they are (call).

**Files**
- Create `core/ChartsSetup.lua`
- Modify `BankLedger.toc` (after `core\SkinSetup.lua`, :92), `core/DatabaseStats.lua` (`newAccumulator` :25-48, `accumulateTime` :139-153, `finishStats` :340), `modules/Insights.lua` (`SECTION_TITLES` :84-104, `I:Attach`, `I:Layout`, `sectionTime` :590-618), `DEPENDENCIES.md:41`, `CLAUDE.md`'s module list, `docs/module-map.md`
- Test: `tests/test_stats.lua:182-199`, `:262-265`, `:471-499`, `tests/test_insights.lua`, `tests/test_surface_parity.lua`, `tests/perf.lua:155`

**Interfaces**
- Consumes `Charts:New(content, host) -> ctx`, `ctx:renderHeatmap(...)`, `ctx:ReleaseAll()`.
- Produces `NS.Charts` (the major or nil), `NS.ChartsHost() -> host`, and `stats.byWeekdayHour = { [0..6] = { [0..23] = n } }`, Sunday 0 like `byWeekday`, with only the filled slots.

**Steps**
- [ ] Stats cases:

```lua
-- every movement once, and in agreement with the two one-way counts
local total = 0
for wd, hours in pairs(s.byWeekdayHour) do
  local day = 0
  for _, n in pairs(hours) do day = day + n end
  assertEqual(day, s.byWeekday[wd]); total = total + day
end
assertEqual(total, 5)
```

  Add `byWeekdayHour` to the "empty rather than nil" list and to the reference pass at :471-499. A stepped pass and a one-go pass answer the same table.
- [ ] Insights cases: with the library, `I.headers.heat` is shown under the weekday bars with 168 cells; the first row is Monday and reads `byWeekdayHour[1]`, the last is Sunday and reads `[0]`. On an empty slice it hides, and no cell stays active. Without LibKa0s-Charts-1.0 the section is skipped, the rest lays out as today and nothing raises.
- [ ] Run: they fail. Implement:
  - `accumulateTime` already has `hour` and `wd` from the pass's day clock. Use them; add no calendar read.
  - `core/ChartsSetup.lua` follows `DropWatcher/core/ChartsSetup.lua`: `NS.Charts` at file scope, and a host of `owner = addonName`, `pool = NS.Pool` and `group = function() return NS.Browser and NS.Browser:GetWindow() end`.
  - `I:Attach` makes one context on `content` when `NS.Charts` is there. `I:Layout` calls `self.charts:ReleaseAll()` beside the other pool releases, before the empty-slice return.
  - The heading is `heat = "When The Bank Is Used"` in `SECTION_TITLES`, so it is made, styled and hidden with the others, and passed to `renderHeatmap` (call). Title case matches this tab. The strings here are typed English, not `L` keys; keep that.
  - `max` is worked out while the grid is built. Row `r` reads weekday `r % 7`.
  - The hover is "Thursday 14:00" and "2 movements", or "1 movement". Legend words "Fewer" and "More"; default ramp; column labels 00, 06, 12, 18.
  - The hour strip and the weekday bars stay. The CSV export does not change (call): its hour and weekday sections are pinned byte for byte.
- [ ] `lua tests/perf.lua`: `insightsFirst` pins `frames = 47`. The first paint now makes about 190 more (168 cells, the labels and the legend). Re-pin the counts with a comment that names this item. The 16 ms frame budget and the 5 ms Stats step must still hold. If the first paint does not, draw the heatmap on the next frame, after the rest of the page, and measure again. Stop and report only if that fails too.
- [ ] Smoke INS-24, both: "Open Insights with a week of data, or `/bl test`. When The Bank Is Used shows days down and hours across, quiet hours green, the busiest red, empty hours dark. Hover a cell, a day and an hour: each names itself and its count. Change the date, store and character filters: the map follows. Change the skin: the map recolors at once."
- [ ] CLOSE, plus `lua tests/perf.lua`. Commit `BL-169: Insights shows when the bank is used`.

---

### BL-171: Export marker wired; export window scale combines with Master scale

Run after BL-169.

**Files**
- Modify `modules/Export.lua:377-425` (`onShow`, `E:Handle`), `core/Util.lua:381-400` and `:473-484`, `settings/Schema.lua:450-457`, `modules/Browser_Views.lua:294-303`
- Test: `tests/test_export.lua`, `tests/test_util.lua:287`, `tests/test_fade.lua`

**Interfaces**
- Consumes the descriptor fields `marker = function() return kind, text end` and `scale = function() return n end`, `win:Refresh()`, and `W.RefreshToolScale(owner)`.
- Consumes `Database:DatasetKind()`, which answers `"sim"`, `"test"` or `"live"`.
- Produces `Util.MasterScale() -> number` and `Util.ApplyMasterFrame(frame, keepScale)`. With `keepScale` true it sets opacity, lock and grip, and leaves the scale alone.

**Why:** `onShow` and `Util.ApplyMasterChrome` both call `SetScale` on the export dialog with the Master scale. Either call would wipe out the Tool window scale.

**Steps**
- [ ] Failing cases in `test_export.lua`:

| Case | Expect |
|---|---|
| Master scale 1.2, Tool window scale 1.5, open Export | dialog scale 1.8 |
| then Lock frame on (runs `ApplyMasterChrome`) | still 1.8; the dialog cannot be dragged |
| dialog open, Master scale to 1 through the settings seam | 1.5 at once |
| Tool window scale 1, Master scale 1.2 | 1.2, as today |
| test mode on, open Export | the amber strip shows, "Test mode: these rows are samples." |
| a simulation runs | the cyan strip, "Simulation: these rows are not real." |
| test mode ends with the dialog open | the strip hides and the dialog is 18 shorter |
| the exported CSV under test mode | the same bytes as without the marker |
| `Util.ApplyMasterFrame(frame)` on the ledger window | scale, opacity and lock, as today |

- [ ] Run: they fail. Implement:
  - `marker`: `kind = NS.Database:DatasetKind()`; answer nil for `"live"`, else the kind with nil text, so the library's words are used (call).
  - `scale = NS.Util.MasterScale`. `onShow` passes `keepScale`. In `Util.ApplyMasterChrome` the `Export` owner passes it too.
  - The Master scale row's `onChange` also calls `W.RefreshToolScale(addonName)`, guarded for an absent library. So does `applyProfileEffects` in `core/Database.lua:398`, after `ApplyMasterChrome`, because a profile switch changes both scales.
  - `B:OnDatasetChanged` ends with a refresh of the export window when it was built. Test mode and the simulator both already call it. Add `E:RefreshMode()` for that, which never builds the window.
- [ ] Smoke rows, both clients:
  - LEDG-91: "Turn test mode on and open Export. An amber strip under the title says the rows are samples, and no row is covered. Turn test mode off with the dialog open: the strip goes and the dialog shrinks back. Do the same with `/bl sim start`: the strip is cyan."
  - LEDG-92: "Export while test mode is on. The copy window carries the same strip. Turn test mode off while it is open: its strip stays, because its text is still samples. The copied text holds no such line."
  - PANEL-38 (from RV-BL) gains: "Set Master scale to 1.2 too: the export dialog grows by both." Its result, if any, is cleared.
- [ ] Docs: the export paragraph at `docs/ARCHITECTURE.md:584`.
- [ ] CLOSE, plus `lua tests/perf.lua`. Commit `BL-171: mark sample exports and scale the export window with both settings`.

---

### BW-169: Its own heatmap code replaced by the library's, no visual change

**Files**
- Delete `modules/Heatmap.lua`; modify `BetterWho.toc:290-292`, `modules/InsightsTab.lua:6` and `:523`, `core/ChartsSetup.lua:4`
- Docs: `docs/ARCHITECTURE.md:61`, `docs/data-flow.md:507`, `docs/known-limitations.md:369`, `docs/module-map.md:99`
- Test: `tests/test_insights.lua:1`, `:9`, `:180-195`, `:246`, `:280-282`, `:531`, `tests/test_testdata.lua:551-556`

**Interfaces**
- Consumes `Ctx:renderHeatmap(pool, header, grid, y, w, pad) -> y, cells`, `NS.Charts.HeatShade(count, max, steps)`, `NS.Charts.HeatColor(level, ramp, steps)`, and `NS.Charts.K.HEAT_STEPS` (9), `HEAT_CELL_H` (15).
- Produces nothing new. `IT.Drawn().heatCells` stays, row by row.

**Steps**
- [ ] Characterization first, green **before** the swap: "insights_heatmap_pin". At the wide and the narrow width, with one fixed log, record as literal numbers: the first, 24th, 25th and last cell's x, y, width and height; the legend's first and last cell; the "Mon" and "06" labels; the cursor the heatmap answers; and the three colors of an empty, a quietest and a busiest cell.
- [ ] Replace the call at :523 with `y, pane.heatCells = pane.ctx:renderHeatmap("heat", pane.headers.heat, heatGrid(pane.ctx, state.result), y, w, pad)`. `heatGrid` and its ramp stay as they are, so the words and colors cannot move.
- [ ] Delete the file and its TOC lines. `git grep -n 'Heatmap' -- ':!libs' ':!docs/superpowers'` then finds only comments and docs that name the library's.
- [ ] Tests: `HM.Shade` becomes `NS.Charts.HeatShade`, `HM.Color` becomes `NS.Charts.HeatColor`, `HM.STEPS` becomes `NS.Charts.K.HEAT_STEPS`, `HM.CELL_H` becomes `NS.Charts.K.HEAT_CELL_H`. The five-step expectations stay as they are. The pool names `heat`, `heatLabels` and `heatLegend` do not change.
- [ ] Run: "insights_heatmap_pin" passes **unedited**. If one number moves, the library's port is wrong: stop and fix LK-169, not the pin.
- [ ] Docs: the library draws the heatmap now; remove the known limitation that says it is built here.
- [ ] Smoke INS-15, WoW Forever, in that file's Client / Do / Expect / Result shape. Do: "Open Insights with plenty of history, wide and then narrow. Hover a cell, a day and an hour. Switch the skin." Expect: "The heatmap looks as it did: same size, colors, legend and words. The hovers name themselves and their counts. The map recolors at once."
- [ ] CLOSE. Commit `BW-169: draw the heatmap through LibKa0s`.

---

### BW-171: Export marker wired

Run after BW-169.

**Files**
- Modify `core/WidgetsSetup.lua:233-262` (`NS.ExportWindow`), `modules/Window.lua:244-248` and `:484`
- Test: `tests/test_history.lua` (beside :403)

**Interfaces**
- Consumes the descriptor field `marker` and `win:Refresh()`.
- Produces `NS.Window.Mode() -> "sim" | "test" | nil`, the file-local `mode()` made public.

**Steps**
- [ ] Failing cases: with test mode on, `NS.ExportWindow()` opened from History shows a strip of kind `test`; with a simulation running, kind `sim`; with neither, none, and today's height. Ending test mode with the dialog open hides the strip. `NS.Window.RefreshStrips()` with the export window never opened does not build it (`NS.ExportWindow(true)` stays nil). The exported text is the same with and without the marker.
- [ ] Run: they fail. Implement:
  - `W.Mode = mode`.
  - `marker = function() return NS.Window and NS.Window.Mode() or nil end`, with no text, so the library's words are used (call).
  - `W.RefreshStrips` starts with `local win = NS.ExportWindow and NS.ExportWindow(true); if win then win:Refresh() end`, before its early return for a window that is not built. `modules/Sim.lua:217` already calls it at a start and a stop.
  - Test mode reaches it by the `TEST_MODE_CHANGED` handler at `modules/Window.lua:618`: call `W.RefreshStrips()` there before `W.Render()`. Do not lean on `W.Render`, which paints nothing while the window is closed.
- [ ] Smoke rows, WoW Forever: 
  - TEST-22: "Turn test mode on and open Export from History, then from Insights. An amber strip under the title says the rows are samples, and no row is covered. Turn test mode off with the dialog open: the strip goes and the dialog shrinks back. In a simulation the strip is cyan."
  - TEST-23: "Export while test mode is on. The copy window carries the same strip. Turn test mode off while it is open: its strip stays, because its text is still samples. The copied text holds no such line."
- [ ] CLOSE. Commit `BW-171: mark sample exports`.

---

### MM-171: Export marker wired

**Files**
- Modify `modules/Export.lua:815-858` (`descriptor`), `:884-901` (`Export.Handle`)
- Test: `tests/test_export_modal.lua` (beside :740)

The file has 962 lines; this adds about 15.

**Interfaces**
- Consumes the descriptor field `marker`, `win:Refresh()`, `NS.State.testMode`, `NS.Sim:IsActive()`, and the bus messages `Const.MSG.TEST_MODE_CHANGED` and `Const.MSG.SIM_CHANGED`.
- Produces nothing other lanes use.

**Steps**
- [ ] Failing cases, with the suite's `opened(...)` helper:

| Case | Expect |
|---|---|
| `NS.State.SetTestMode(true)`, then open | strip of kind `test`, "Test mode: these rows are samples." |
| a simulation active, test mode off | kind `sim`, "Simulation: these rows are not real." |
| both off | no strip, today's height |
| dialog open, `NS.State.SetTestMode(false)` | the strip hides at once |
| dialog open, `SIM_CHANGED` with `active = false` and the simulator stopped | the strip hides at once |
| Print to Chat under test mode | the `[test]` lines exactly as today, with no marker line among them |
| the CSV under test mode | the same bytes as without the marker |

- [ ] Run: they fail. Implement:
  - `marker` answers `"sim"` when `NS.Sim and NS.Sim:IsActive()`, else `"test"` when `inTestMode()`, else nil. That is the order `Insights_View.PlaceStrips` uses. No text, so the library's words are used (call).
  - In `Export.Handle`, the bus target that already listens for `RESTRICTION_CHANGED` also registers `TEST_MODE_CHANGED` and `SIM_CHANGED`, each calling `handle:Refresh()`. If the message goes out before `IsActive()` turns false (`modules/Sim.lua:295`), the last case above goes red: read `active` from the payload into a file-local then, and use it in `marker`.
  - The chat sender, the pacing and the confirmation do not change.
- [ ] Smoke rows, both clients:
  - EXPORT-66: "`/mm test`, then open Export. An amber strip under the title says the rows are samples, and no row is covered, also with Channel set to Whisper. Turn test mode off with the dialog open: the strip goes and the dialog shrinks back. In a simulation the strip is cyan."
  - EXPORT-67: "Export to CSV while test mode is on. The copy window carries the same strip. Turn test mode off while it is open: its strip stays, because its text is still samples. The copied text holds no such line."
- [ ] CLOSE. Commit `MM-171: mark sample exports`.
