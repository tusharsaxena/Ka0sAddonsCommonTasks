# Report: pre-release test/sim data and doc sync

Also on the LootHistory branch: LH-INV `dc21083a` and LH-JOBS `badba3c8` (every suite stands alone under `--jobs N`, green at 1-32 and auto on both clients).

**Open: `--jobs auto` in other addons.** The agents saw pre-existing shard-only failures (serial runs are green) in AbsorbTracker and others; see Side findings. Not fixed in this run.

## Lead gate and pushed heads (2026-12-16)

Re-run by the lead after the workflow (`ka0s-bounded`, each roster client, luacheck). All branches pushed with their `ka0s-review` notes. Nothing merged, no tags.

| Addon | Gate | Pushed head |
|---|---|---|
| AbsorbTracker | retail 1278/0 failed; forever 1278/0 failed; luacheck 0/0 | `ecaea3d` |
| AuraMaster | retail 2679/0 failed; forever 2678/0 failed; luacheck 0/0 | `ae25769` |
| BankLedger | retail 1976/0 failed; forever 1954/0 failed; luacheck 0/0 | `2486f8d` |
| CharacterLedger | forever 1395/0 failed; luacheck 0/0 | `7deb32f` |
| CombatTrail | retail 2030/0 failed; forever 2020/0 failed; luacheck 0/0 | `d05b4a5` |
| ConsumableMaster | retail 1733/0 failed; forever 1733/0 failed; luacheck 0/0 | `2a94880` |
| DropWatcher | retail 2763/0 failed; forever 2651/0 failed; luacheck 0/0 | `70ba5b8` |
| ItemSearch | forever 593/0 failed; luacheck 0/0 | `43e6f7c` |
| KickCD | retail 2069/0 failed; forever 2059/0 failed; luacheck 0/0 | `5efc7a1` |
| LibKa0sSkinTester | retail 1024/0 failed; forever 1024/0 failed; luacheck 0/0 | `91453fe` |
| LootHistory | retail 3514/0 failed; forever 3495/0 failed; luacheck 0/0 | `e3ba6708` |
| MultiMeters | retail 2834/0 failed; luacheck 0/0 | `6e16ab6` |
| OutfitterReborn | retail 1721/0 failed; forever 1743/0 failed; luacheck 0/0 | `7aeace3` |
| PanelMaster | retail 1323/0 failed; forever 1323/0 failed; luacheck 0/0 | `3df6bff` |
| PartyFrameEnhanced | retail 787/0 failed; forever 787/0 failed; luacheck 0/0 | `5f402bf` |
| PremadeGroupsFilterExtension | retail 695/0 failed; luacheck 0/0 | `bb85811` |
| PrettyChat | retail 770/0 failed; forever 770/0 failed; luacheck 0/0 | `d3a6fd9` |
| QuickComms | retail 2308/0 failed; forever 2308/0 failed; luacheck 0/0 | `b4a09a8` |
| RangeMaster | retail 990/0 failed; forever 990/0 failed; luacheck 0/0 | `f562b85` |
| TradeCraft | forever 898/0 failed; luacheck 0/0 | `4249b70` |
| WhatGroup | retail 1209/0 failed; luacheck 0/0 | `529d480` |

## Per addon

| Addon | Rows approved | Rows deferred | Fixes landed | Smoke rows | Data review | Doc sync | Sync verify |
|---|---|---|---|---|---|---|---|
| AbsorbTracker | 6 | 0 | 6 | 3 | PASS_AFTER_FIX | `ecaea3d` | PASS |
| AuraMaster | 3 | 3 | 3 | 2 | PASS | `ae25769` | PASS |
| BankLedger | 4 | 3 | 4 | 2 | PASS | `2486f8d` | PASS |
| CharacterLedger | 6 | 2 | 6 | 5 | PASS_AFTER_FIX | `98b2435` | PASS_AFTER_FIX |
| CombatTrail | 4 | 2 | 4 | 2 | PASS | `d05b4a5` | PASS |
| ConsumableMaster | 4 | 1 | 4 | 1 | PASS | `2a94880` | PASS |
| DropWatcher | 4 | 1 | 4 | 2 | PASS | `77a489d` | PASS_AFTER_FIX |
| ItemSearch | 3 | 2 | 3 | 2 | PASS | `43e6f7c` | PASS |
| KickCD | 5 | 4 | 5 | 2 | PASS | `4195b68` | PASS_AFTER_FIX |
| LibKa0sSkinTester | no test mode/sim | 2 | 0 | 0 | n/a | `91453fe` | PASS |
| LootHistory | 4 | 3 | 4 | 1 | PASS | `fb6e0556` | PASS_AFTER_FIX |
| MultiMeters | 3 | 3 | 3 | 4 | PASS | `6e16ab6` | PASS |
| OutfitterReborn | 3 | 3 | 3 | 3 | PASS | `d42bbdd` | PASS_AFTER_FIX |
| PanelMaster | 5 | 0 | 5 | 4 | PASS_AFTER_FIX | `3df6bff` | PASS |
| PartyFrameEnhanced | 4 | 1 | 4 | 3 | PASS | `5f402bf` | PASS |
| PremadeGroupsFilterExtension | 5 | 3 | 5 | 1 | PASS | `bb85811` | PASS |
| PrettyChat | 2 | 1 | 2 | 2 | PASS | `9972807` | PASS_AFTER_FIX |
| QuickComms | 6 | 3 | 6 | 6 | PASS_AFTER_FIX | `b4a09a8` | PASS |
| RangeMaster | 3 | 0 | 3 | 2 | PASS | `aea0364` | PASS_AFTER_FIX |
| TradeCraft | 7 | 2 | 7 | 6 | PASS | `4249b70` | PASS |
| WhatGroup | 3 | 3 | 3 | 3 | PASS | `529d480` | PASS |

## Deferred rows (older, unchanged features: the owner's call)

**AuraMaster**

- TS2-4 (P3): tests/test_preview_currency.lua reads the frozen Retail table from build 12.1.5.70783, but the TOC names 120107. The placeholder ids and the TOC are unchanged since 2.0.0-release and CONT-19 passed live. A re-freeze belongs to the seed contract (validate-seeds), not this release.
- TS-6 (P3): Carried from 2026-12-09: the Text running-out blink in test mode (matrix row 11). A preview-only alpha loop is not the engine's curve. Feature unchanged since 2.0.0-release.
- TS-7 (P3): Carried from 2026-12-09: placeholder tooltips (matrix row 40). This would add hover handling to frames that only pass hover through (L-3), and tooltipInCombat cannot show in a mode that ends in combat. Feature unchanged since 2.0.0-release.

**BankLedger**

- 2026-12-09 TS-8 (P2): No step for a WoW Forever keyring deposit. Needs a world container, drivers and a Forever-only step; FOREVER-6 checks it in game. Older feature, carried forward.
- 2026-12-09 TS-9 (P3): Steps for a store-to-store move and a second character on WoW Forever. World and driver changes for paths a case or smoke row already reaches. Carried forward.
- 2026-12-09 TS-12 (P3): A row with no cached name (Item <id>) is reached only by a case. Left K-only, because a sample row reading Item 12345 looks like a broken addon. Carried forward.

**CharacterLedger**

- TS-7 (P2): Carried from 2026-12-14 TS-9: a session's Character Stats window draws the player's own stats, not the sample's. Older feature, the owner's call.
- TS-8 (P3): Carried from 2026-12-14 TS-10 / 2026-12-09 D3: E4, E8 and E12 (a weapon gap toast, a skill trained, a statistic changing) have no scenario step. Older features.

**CombatTrail**

- 2026-12-09 TS-10 (P2): Carried over. On Retail, the call-out's CANCELED and TIME_UP and a race restart have no scenario step. This is an older, unchanged feature, and the why-not is already recorded at docs/slash-dispatch.md:112-114.
- 2026-12-09 TS-15 (P2): Carried over. Retail's sample gear, trinket and potion are last expansion's items (modules/MockFights.lua:65 names 212000 to 212454, modules/MockRotations.lua:51 the trinket 212454). It is an older, unchanged data set. It is the currency count of the coming bump-version Step 1b and should be answered there.

**ConsumableMaster**

- 2026-12-09 TS-2 (carry-over) (P2): Live-data slot states (counts, swipes, flyout, overflow) show in the preview only when the bags produce them. A placeholder bar was declined because a secure button would show one thing and use another. Older feature, unchanged since 2.0.0. Deferred for the owner.

**DropWatcher**

- C-1 (carry-over): Carried from the 2026-12-09 and 2026-12-14 bundles: NS.SimPool.COLLECTIBLE_SAMPLES still ships empty until each id is checked in game (COLL-8). The feature is older and unchanged since 2.0.0-release; left for the owner.

**ItemSearch**

- TS-4 (P2): Carried from 2026-12-14 TS-7: the 'ready' quest state (in your log and ready to turn in) is never drawn in test mode. The quest states predate 2.0.0-release and did not change.
- TS-5 (P2): Carried from 2026-12-09 TS-8: the verdict's gear and collectible parts have no test-mode stand-in, because it would shadow a library answer. K and M:IS-13 cover them with live items, and the verdict did not change in this release.

**KickCD**

- D-1 (P2): Enemy empowered cast has no sim step (Retail). Older feature, unchanged since 2.0.0-release; carried from 2026-12-09 TS-5.
- D-2 (P2): A friendly caster not opening the grid, in a session. Older, unchanged; pinned headless and by SIM-2. Carried from 2026-12-09 TS-6.
- D-3 (P2): Off cooldown but unusable is never drawn (IsSpellUsable always usable in the world). Older, unchanged. Carried from 2026-12-09 TS-7.
- D-4 (P3): Seven older Retail combat-path cases trap secrets by hand, not with Kit.secret. A kit-adoption pass across the suites. Carried from 2026-12-09 TS-9.

**LibKa0sSkinTester**

- TS-7 (2026-12-14, carried) (P3): Overlays TestStrip specimen shows only the expanded-cell strip, with no specimen of a folded title bar carrying the marker word. Older feature, still left for the owner.
- TS-8 (2026-12-14, carried) (P3): The no-test-mode/no-lock/no-simulator stance (docs/settings-panel.md) is not a row in docs/ARCHITECTURE.md Documented deviations (documentation-§3). Owner ruling still owed.

**LootHistory**

- D-1 (P3): Carried from 2026-12-09 TS-10: Retail season content ids (currencies, renown faction, toast expansion, the key scenario's dungeon) are still The War Within's. Each id has to be read in game first. Interface is unchanged since 2.0.0-release.
- D-2 (P3): Carried from 2026-12-09 TS-11: test mode never shows the farm panel's paused state (FTD.Running is always running).
- D-3 (P3): Carried from 2026-12-14: the simulated world has no PlayerInCombat provider, so a simulated reputation change never reads KILL. This is reputation-only; TS-1's combat edge does not need it.

**MultiMeters**

- TS-11 (P3): (Carried from 2026-12-09.) Rows for an unowned ally and a delve companion are covered by headless cases only. Older feature, unchanged since 2.0.0-release.
- TS-12 (P3): (Carried from 2026-12-09.) Neither test mode nor the sim shows a number in the billions. Older feature, unchanged since 2.0.0-release.
- TS-18 (P2): (Carried from 2026-12-09, declined then.) The mid-pull view (identity keys, secret values) cannot be simulated. Row-animation rows A4, A5 and A12 stay n/a in both modes.

**OutfitterReborn**

- TS-4 (P3): Folded outfit bar's test marker as the fold's own word (W.Fold spec.marker, v1.134.0). The bar is compliant with the MUST: it keeps its docked strip and has no hand-built word. Changing the marker's form is a code change, which reverses the fade/fold run's call B2 and re-opens signed-off rows TSM-OR-8 and MIN-OR-6, so it waits for the owner.
- TS-5 (P2): Carried from 2026-12-14: an in-game simulator (rank/ammo scenarios). This is a new feature that would reverse owner ruling H18.
- CO-1..CO-5 (carry-over): Carried from 2026-12-09, older unchanged features: window overflow/scroll state word, item sections in test mode, long outfit name, empty bar/window, a real outfit tooltip in test mode.

**PartyFrameEnhanced**

- TS-5 (P2): Carried from 2026-12-14 TS-8 / 2026-12-09 TS-4: solo in attached mode the preview shows party1 only, so per-unit style for Party 2-4 is invisible solo. The gap is in the older stand-in and needs a design judged by eye; free placement is the documented route. Its GitHub issue is still unfiled.

**PremadeGroupsFilterExtension**

- TS-6 (P3): Older, unchanged: held state words for loading, readout overflow, unsupported portal and PGF unsupported. Carried from 2026-12-14 TS-9 and 2026-12-09; R7-PG says test mode shows the live panel.
- TS-7 (P3): Older, unchanged: the region tags' protected name stays K. Carried from 2026-12-14 TS-10 (R5 of 2026-12-09). No work.
- TS-8 (-): Older: a simulator (a MAY). Group Finder results cannot be faked through a seam over NS.Compat without taint or invented ids. Carried from 2026-12-14 TS-11, with no recommendation to build.

**PrettyChat**

- TS-3 (P2): Plain-text slots in strings older than 2.0.0 (faction name, creature name, ERR_ZONE_EXPLORED_XP zone, _OTHER player names, Money's coin string) still preview in link green. Carried over from the 2026-12-14 TS-5; these features are unchanged in this release, so they wait for the owner.

**QuickComms**

- D1 (P2): The simulator (carried from 2026-12-09). An older decision, not a release feature. The release's event-driven features (world marker placement, shipped macros, wordings) are presses that a simulator may not make; the preview echo shows each one.
- 2026-12-09 row 11 (P3): The empty pad view: K only, an older unchanged feature (carried from 2026-12-14).
- 2026-12-09 row 13 (P3): A long callout label: K only, an older unchanged feature (carried from 2026-12-14).

**TradeCraft**

- TS-8 (P3): Carried over from 2026-12-14 TS-6: the tree row note and the tooltip vendor price are plain-text Format.Money, not coins. This is an older renderer that this release did not change.
- TS-9 (P3): Carried over from 2026-12-09 TS-14: the card sample's invented thresholds, and the older empty states (MB-10, SW-2, RG-4, RB-4), which stay headless-only plus a smoke row.

**WhatGroup**

- TS2-4 (P3): Leader nil (row 18) is covered only by a test case. Option: have the sparse sample drop the leader. Old feature, unchanged since 2.0.0.
- TS2-5 (P3): The derived Types Raid, Raid (Current), Heroic Raid, PvP and Group (row 16a) are covered only by test cases. Option: a 'raid' state word. Old feature, unchanged.
- TS2-6 (P3): Playstyle from the server string (row 23) is covered only by a test case. Option: give the long sample a playstyleString. Old feature, unchanged.

## Doc items reserved for the owner

The sync did not apply these: code-comment corrections, owner-ratified deviation rows, owner smoke records, and Version History rows (written by `/dev-copilot:bump-version` at release).

**AbsorbTracker**

- README.md:186 ## Version History: the 2.0.0 row does not cover the unreleased work since 2.0.0-release (AT-2/3/4/6/8/9/15 bar options, the heal-absorb bars, the fade, the heal-absorb sim). Rolling that in is bump-version's job at release, so no row was added or renamed here.
- docs/automated-tests/RESULTS.md: the newest run (20261210-233328) is older than the last release (2.0.0, 2026-12-13). This generated record is refreshed by /dev-copilot:bump-version at release and was not hand-edited.
- Comment-citation check: nothing to report. The path hits are all historical prose about files that were deleted or replaced (core/Compat.lua, core/Util.lua, settings/Helpers.lua and the like), paths in another repo (LibKa0s docs/api/*, docs/releasing.md) or dotted setting paths (global.minimap.shown). The one NS.* symbol hit, NS.CancelDeferrals at core/AbsorbTracker.lua:131, appears in a comment that explicitly says the seam does not exist. No code comments were edited.
- docs/ARCHITECTURE.md:368 Known Limitations: BAR-18 (does a Master scale change move a dragged bar) is still open and waits on an owner smoke check. Left as written.

**AuraMaster**

- docs/automated-tests/RESULTS.md: the newest automated-test bundle is 20261210-233456, which is older than the 2.0.0-release tag (2026-12-13). This is a generated record and was not edited. /dev-copilot:bump-version regenerates it at the next release.
- docs/ARCHITECTURE.md:376 (Documented deviations, documentation-§6 row): '144 citations, as measured on 2026-11-15' is a dated measurement inside a ratified deviation row, so it was left as recorded. Re-measuring it is the owner's call.
- Comment-citation check: no hits in this repo's own paths. Every unresolved path token in the comments points to another repo (LibKa0s docs/api/*, KickCD modules/SimStrip.lua, CommonTasks bundle inputs), a Blizzard file (Backdrop.lua, Blizzard_AuraContainer*.lua) or a name split across a wrapped line (glyph-glow.md resolves). The symbol tokens with no definition (FC.IdsAlwaysHonored, NS.SkinFontsIgnored, Database.MigrateVn) are deliberate mentions of retired names or a pattern placeholder. No version citation goes past migration to = 25 or LibKa0s v1.135.0. Nothing was edited.

**BankLedger**

- Comment citations: none to report. I scanned every comment in core/, modules/, settings/, defaults/, locales/, tests/ (not tests/_kit), BankLedger.toc and .luacheckrc. The 85 path tokens that do not resolve are bare basenames of files that exist, LibKa0s or standard files, or other repos named as such (for example core/DebugLogSetup.lua:5 names the retired modules/DebugLog.lua as history, and tests/test_skin_windows.lua:12-15 names Loot History's tests). The 4 symbol tokens with no definition are deliberate red-under descriptions: tests/test_bus.lua:152 NS.MSG.TYPO, tests/test_sim_checkbox.lua:176 Host.WatchPanel, tests/test_surface_parity.lua:41 Sl.__cli and tests/test_tooltip_place.lua:156 W.CursorTooltip. No line suffix points past the end of its file.
- Nothing reserved as ambiguous drift. I found no documented feature missing from the code and no doc that needs scaffolding.

**CharacterLedger**

- docs/forever-quirks.md:323 says the probes are '(P1-P14)', but forever-probes.md now has P15 (CL-20). This line is in the file's own quirks section, which sync-docs never edits. It goes to /dev-copilot:wow-revendor-standards or the owner.
- Possible compat deviation: modules/StatMeaning.lua:66 (M.Api) calls the paper doll's client readers by name, at hover, outside NS.Compat. This is feature-detected, under pcall and refused on a secret. data-flow.md now states the fact. Whether it needs a Documented deviations row or a move into core/Compat.lua is the owner's call.
- README.md was not edited, so no de-AI pass ran. The README already reflects 2.0.0-release..HEAD: the spec FAQ, the stat explanations, fade, minimize, Arrow source, /cl test specs, and the tests badge at 1395/1395. Usage is 964 words and there is no command table. Version History still carries only 2.0.0; rolling the post-release work into it is /dev-copilot:bump-version's job.
- docs/automated-tests/RESULTS.md is generated. It is regenerated at release by /dev-copilot:bump-version and was not hand-edited here.
- Comment-citation check: no real hits. Every path or symbol that failed to resolve names another repo (Ka0sAddonsCommonTasks bundles, AuraMaster, QuestieDB, Blizzard source), a retired file the comment calls retired (modules/Bar.lua, settings/Tooltips.lua, modules/ForeverDBSources.lua), or a placeholder (NS.Compat.Member). No migration step above schemaVersion 22 is cited, and no vendored tag other than v1.135.0.

**CombatTrail**

- settings/General.lua:4 - stale header comment: 'with the global font scale under it'. Global font scale was retired by schema step 13. Comment-only fix, not applied.
- settings/General.lua:177 - stale comment: 'The global font scale is this addon's own row, drawn under the library's controls.' The row is gone (step 13).
- defaults/Profile.lua:131 - stale comment: 'and the global font scale (General > Look and skin)'. The key was retired by step 13.
- modules/Style.lua:436-438 - the doc comment names modules/LogTable_View.lua as a reader of Style.ScaledFont, but nothing calls it (LogTable_View uses LogTable.FontScale). This is a comment naming a caller that does not call.
- core/WidgetsSetup.lua:109 - the comment describes the strip docking 'on the window's top edge while the title bar is hidden'. The title bar can no longer be hidden (TB-CT, step 14). It may only describe what the library supports, so it is unclear and left for the owner.
- docs/smoke-tests.md:177 (SM-CT-H17), :210 (SM-CT-LG7), :639 (SM-CT-RM95) - expected title-bar mark orders predate the minimize mark. These are owner-run smoke records, so they were not edited.
- README Version History has only 2.0.0. Everything since 2.0.0-release (fade, minimize/fold, title bar always shown, font scale retired, grip lock, test notree, no real names in test/sim) is undocumented there. /dev-copilot:bump-version writes that at release; not edited here.
- docs/automated-tests/RESULTS.md: the newest row (20261210-233338) predates the 2.0.0 release of 2026-12-13. It is generated by bump-version at release, so this is a finding, not a hand fix.
- Mechanical comment-citation scan: no real hits. Every 'NO SUCH PATH' token was a TOC-relative path, a DPS Race or LibKa0s file in a provenance note, a cross-repo bundle path, or a '.shown' fragment. A symbol scan over the changed files found no member without a definition.

**ConsumableMaster**

- docs/smoke-tests.md:84 SLASH-12 (marked Passed by the owner, 2026-11-27) expects 'fifteen client events on Retail and fourteen on WoW Forever (TRAIT_CONFIG_UPDATED is Retail's alone)'. Since CM-51, Forever registers seventeen, including its own TRAIT_CONFIG_UPDATED. I left the text alone because rewriting a passed check would change what the owner passed. The owner decides: reword it, or add a fresh row with a blank Result
- docs/smoke-tests.md:1036 STATP-1 (marked Passed 2026-11-27) says 'the banner names your class's one spec' on Forever. Since CM-51 the banner names the leading talent tree, and CM51-1 now covers that. The record is left as it is for the owner to decide

**DropWatcher**

- tests/test_surface_parity.lua:196-198: stale reasoning in a code comment. It says 'nothing here reads a spell or the player's spec', but core/CompatClient.lua:134 Compat.PlayerSpecID (DW-7) now reads the player's spec. Code comments are out of my scope, so it was not edited. Linked owner question: should PlayerSpecID wrap LibKa0s-Compat-1.0's GetSpecialization/GetSpecializationInfo readers (libs/LibKa0s/Compat.lua:351), which COMPAT_READERS_UNWIRED (tests/test_surface_parity.lua:203-204) still lists as unwired, or stay a hand-written duplicate?
- modules/WindowAutoClose.lua:204: the comment on AC.Armed says it is for '(the suites and the diagnostics)', but modules/Diagnostics.lua does not call it. Stale comment (not a path or symbol citation); left for the owner.
- docs/testing.md '## Members only the suites call' does not list several members that only the suites call: TextParse.StatLine/UpgradeLine/ClassSet (core/TextParse.lua:138,148,161), RP.StandIn (modules/RollPopup.lua:505), Toast.IsPrompt (modules/Toast.lua:634), TR.Reset (modules/TradeRules.lua:81), AC.Armed (modules/WindowAutoClose.lua:206), sim.Step/sim.PanelRows (modules/Sim.lua:264,269), seam.Keys/seam.Unwrapped (core/SimSetup.lua:88-89). Whether each stays in the register or is deleted is the owner's ruling.
- docs/automated-tests/RESULTS.md: the newest run (20261210-233342) is older than the 2.0.0 release dated 2026-12-13. Not hand-edited; /dev-copilot:bump-version regenerates it at the next release.

**ItemSearch**

- defaults/Profile.lua:108 code comment says "settings/Pages.lua's Comparison page"; that page was renamed Keep or Sell in the 2026-11-29 reorg. The path resolves, so the citation check does not flag it, but the comment is stale. It is a comment-only fix and needs the owner's replacement text.
- Comment-citation check: no mechanical hits. 15 path tokens did not resolve, and every one names another repo's file (TomTom core/waypoints.lua, LibKa0s docs/api/... and tools/artwork/dash_icon.py, Drop Watcher settings/PageEditors.lua and settings/SchemaRows.lua, Skill Master modules/WaypointArrow.lua, Auctionator Source/API/v1/GetAuctionPrice.lua, a CommonTasks bundle file) or a file stated as removed (modules/ItemSources.lua at modules/ItemSearchModel.lua:35 and tests/test_item_search.lua:45). None is a citation of this repo. The Symbol.Member scan found no undefined member.

**KickCD**

- modules/IconGrid.lua:889 COMMENT CITATION: the comment names a bare 'ARCHITECTURE.md *launcher*', but the hub is at docs/ARCHITECTURE.md. Only the comment would change, and that needs owner confirmation
- modules/Sim.lua:202 COMMENT CITATION: same bare 'ARCHITECTURE.md *launcher*' reference (the hub is docs/ARCHITECTURE.md). Only the comment would change, and that needs owner confirmation
- README.md Version History: the work since 2.0.0-release (tracked items KickCD#5, the fade LibKa0s#98, the sim 'item' scenario, the Text Label font growth KC-35, the 'Needs ...' tooltip tails) has no row yet. That row is /dev-copilot:bump-version's to write at release, so it was not added here
- docs/module-map.md:258 and :511 call the set 'KickCD#38's four scenarios' and then list five including item. The wording is left as it is: item came from the 2026-12-14 test/sim re-look, not #38, so the phrasing is accurate

**LibKa0sSkinTester**

- docs/smoke-tests.md:314 and docs/smoke-tests.md:587: SHOW-37 is used twice, for 'Source dropdown (SF-ST-1)' and 'The Source dropdown on its own row (SF-FIX)'. This predates 2.0.0 (commits 21540ee / 8527145, 2026-11-02). The file's rule says IDs are stable and never reused, so whether to renumber one is ambiguous and left for the owner. The index's SHOW-1..78 range is correct.
- docs/automated-tests/RESULTS.md: the newest automated-test bundle is 20261210-233424, older than the 2.0.0 release (2026-12-13). This is a finding only: the record is regenerated at release by /dev-copilot:bump-version and is never hand-edited.
- No comment-citation corrections owed. Every path token in the addon's own comments resolves: the TOC's backslash paths, and the cross-repo citations into LibKa0s, Ka0sAddonsCommonTasks, MultiMeters, DropWatcher and AbsorbTracker, all checked on disk. No migration-step citation goes past NS.SCHEMA_VERSION = 2. No line suffix is past EOF.
- No documented feature is missing from the code, and no new doc needs scaffolding.

**LootHistory**

- LootHistory.toc:318: the comment says 'the simulator's six scenarios'. The code has eight (seven on WoW Forever). This comment is in the .toc, which this sync may not edit; the owner names the fix.
- docs/settings-panel.md:11: says the General strip is shared with Ka0s Bank Ledger as 'the same strip minus AH price'. Whether Bank Ledger also gained the Window tab was not checked from this repo, so the wording is left alone.
- Comment-citation check: found no real hits in this repo. Every path flagged by the scan points outside it: Ka0sAddonsCommonTasks bundles (req-lh-sim.md, docs/2026-12-13-ISSUE_BATCH/...), LibKa0s docs/api and tests, other addons (BankLedger modules/LedgerTable.lua, AuraMaster settings/PresetPicker.lua, Multi Meters modules/Window_Placement.lua), Blizzard or BagSync files, or files deliberately described as historical (modules/DebugLog.lua replaced by core/DebugLogSetup.lua; core/Bus.lua named as absent). Symbol hits are the same: the typo example NS.MSG.RECORD_ADDDED, and the retired NS.L.SLASH_DISABLED_VERB and NS.TestStripReserve. Nothing to correct.

**MultiMeters**

- MultiMeters.toc:197: the TOC comment says 'The simulator's five scenarios'. There are six (dungeon, raid, wipe, zone, ranks, contexts). This is a countably-wrong code comment, outside what sync-docs may edit
- docs/ARCHITECTURE.md:434: a row in the Documented deviations register still names 'Windows > Header > Controls and Button style'. The Button style tab was merged into Controls. Left alone because it is the owner's ratified register text
- docs/data-flow.md:30: the diagram says 'core/Compat.lua (14 guarded shims, no logic)'. Compat has 39 shims of its own, 8 of them meter shims. Ambiguous which figure was meant, so left unedited
- docs/ARCHITECTURE.md:68: 'a seam like the other six'. Line 63 lists eight core seams (ten counting EnvSetup and SimSetup). Ambiguous, so left unedited
- Comment-citation scan found no repo-own dangling path. Each unresolved path is either an upstream LibKa0s docs/api reference, a CommonTasks bundle path, or a historical 'replaced X' note (for example core/LauncherSetup.lua:7 modules/Minimap.lua and tests/test_lifecycle.lua:213 core/LSMPatch.lua). Nothing needs a correction

**OutfitterReborn**

- docs/automated-tests/RESULTS.md: the newest run, 20261210-233427, is older than the 2.0.0 release (2026-12-13). This is a generated record, so it was not hand-edited. /dev-copilot:bump-version regenerates it at the next release
- docs/scope.md:17 says '77 shipped triggers' with no date. The figure still matches the ported catalog that tests/test_triggers_parity.lua:319 pins (77 minus the rows absent on each client). After OR-3 neither client offers all 77 (TALENT_TREE is not on Forever, SPIRIT_REGEN is not on Retail). Wording left for the owner to decide
- Comment-citation check over core/, modules/, settings/, defaults/, locales/, tools/ and tests/ (excluding libs/ and tests/_kit/) found no real hits. Every unresolved path is either a file in another repo or the fork (Ka0sAddonsCommonTasks docs/2026-12-13-ISSUE_BATCH/..., DpsRace modules/Style.lua, Chonky core/styles.lua, OutfitterEquipment.lua and similar) or a deliberate historical mention (tools/legacy_capture.lua:10 tests/loader.lua, tests/test_missing_items.lua:203 core/ForeverDBSetup.lua). No line-past-EOF hits, no symbol without a definition (modules/Dialog_TriggerFields.lua:17 NS.TriggerParams.Capture* is a wildcard), no version citations. Nothing applied

**PanelMaster**

- No comment-citation corrections are proposed. The path and symbol scan of comments in core, modules, settings, locales, defaults, tests (excluding _kit), the TOC and .luacheckrc found only deliberate references. They name retired files (core/DebugLogSetup.lua:5 and :134 and tests/test_libka0s.lua:115 name modules/DebugLog.lua; tests/run.lua:119 names tests/test_layout_cap.lua; tests/test_disabled.lua:33 names core/PerfSetup.lua as absent), files in other repos (the SunnArt_Core.lua and CustomTheme.lua comments in modules/SunnArt.lua; lint.md, releasing.md and ADDONS.md from the standard; the CommonTasks bundle at tests/run.lua:186), or the library's own tree (tests/prose_waivers.lua:15 and :17).
- CHANGELOG/Version History: the README's Version History has no row yet for the work since 2.0.0-release: panel label (#2), attach to a frame (#13), the animated mouseover fade (#8), live geometry preview (#5), the window and display fade (LibKa0s#98), and the unlock name for attached panels. That row belongs to /dev-copilot:bump-version at release and was not added here.
- docs/automated-tests/RESULTS.md: generated at release by bump-version. It was not checked or edited here.

**PartyFrameEnhanced**

- docs/ARCHITECTURE.md:421 (taint.md row): ## Taint Notes is now 60 lines, the 'roughly 60' trigger for splitting out a Tier 2 docs/taint.md. Whether to split is the owner's call, and the split would be a new document, so I did not create it
- docs/ARCHITECTURE.md:363 and docs/midnight-quirks.md:345-346, :456 and docs/forever-quirks.md:286, :331 (the addon's own sections): these still call the spell-range secret answer, the cast target and the target-of-target name 'unmeasured'. The matching smoke checks (CAST-11, CAST-13, FADE-7 to FADE-9, UNIT-16, UNIT-17, FOREVER-22, FOREVER-23) are now 'pass (owner-marked 2026-12-16)', recorded on the owner's word. Whether that counts as a measurement is unclear, so the wording is left for the owner
- docs/smoke-tests.md:356: DIAG check Result reads '(owed, AD-79-PFE)'. This predates the release, and only the owner records smoke results
- README.md Version History: no entry yet for the post-2.0.0 work (PFE-4/5/6/7/8/13/16, the window fade, the test/sim data). /dev-copilot:bump-version writes it at release; I added nothing
- Comment citations: none to correct. Every path token that does not resolve is deliberate: a removed file named as history (modules/StandIn.lua:8, tests/test_loadorder.lua:109 and tests/test_preview_standin.lua:6 cite modules/TestMode.lua or tests/test_testmode.lua), a path in another repo (docs/api/* in LibKa0s, standards/ADDONS.md, Ka0sAddonsCommonTasks bundle files, ConsumableMaster/tests/wow_mock.lua), or a file name resolved under libs/ or tests/_kit/. No Symbol.Member citation lacks a definition. No migration step cites a version above v8, and no vendored-tag citation differs from v1.135.0

**PremadeGroupsFilterExtension**

- docs/ARCHITECTURE.md:419 (Documented deviations, architecture-§4 row): the ratified row's feature-module list (Apply, Panel, Filters, Presets, RegionTags, Targeting, EnvInject) omits Blocklist. I updated the Message Bus prose but left the ratified register row for the owner
- docs/ARCHITECTURE.md is 434 lines, over the hub's ~400-line rule that pgf-seams.md cites for spilling (it was already 425 at HEAD). A further spill means restructuring docs, which is not applied here
- tests/perf.lua (finding, not a doc): the combatEvents scenario now allocates 18193.1 bytes/iter, over its 18122 ceiling (tests/perf.lua:41). docs/performance.md still quotes 18097.1. The perf suite records and does not gate commits; re-measure or raise the ceiling before the release battery
- docs/performance.md: whether the library-owned fader OnUpdate (only during a fade) affects the performance-§12 criterion (a) exemption. I documented it as library code outside the addon sweep. The owner should confirm the ratified exemption still stands

**PrettyChat**

- Comment-citation check: no reportable hits. Every NO-SUCH-PATH token was a deliberate historical or library reference, e.g. core/DebugLogSetup.lua:7 'core/DebugLog.lua' (the deleted predecessor), core/EnvSetup.lua:8 'core/Compat.lua' (deleted, explained), modules/Override.lua:49 'tests/perf.lua' ('there is no'), tests/test_envsetup.lua:21 'tests/test_compat.lua' ('the deleted'), docs/releasing.md and docs/api/* (LibKa0s paths), and TOC backslash paths. All symbols cited in comments added since 2.0.0 resolve
- docs/testing.md:80 lists 'ten seam files' for the lint-scope check. Whether settings/SchemaWindow.lua (the FadeRows adoption) and core/PrettyChat.lua (W.RegisterFade) belong on that list is ambiguous; left for the owner
- README.md Usage is 670 words, under the ~1000 target. Not padded, since nothing undocumented called for more
- settings/Panel.lua (1059) and tests/test_panel_categories.lua (1076) now sit in the 1000-1500 on-notice band. Recorded, not a breach; a peel is the owner's call

**QuickComms**

- README.md:253 Version History has no row for the work since 2.0.0-release (wordings, cooldown, macro, world markers, round 8 sets, fade, pad fold): that is /dev-copilot:bump-version's job, so this sync did not add one
- Comment-citation check: none to hold. Every path or symbol that failed to resolve in a code comment is one of these: a file in another repo (KickCD, DropWatcher, ConsumableMaster, LibKa0s, Ka0sAddonsCommonTasks), a Blizzard file such as ChatEmoteConstants.lua, a retired file the comment itself calls retired (core/EUIBridge.lua, settings/CalloutPopup_Skin.lua, IconBrowser_Sources.lua), or a 'red under' mutation note naming a retired symbol (tests/test_builtins.lua:915 BuiltIns.OnSurfaces, tests/test_callout_popup.lua:481 Ed.IconPicker). No migration-step or vendored-tag version citation is out of range

**RangeMaster**

- docs/automated-tests/RESULTS.md: the newest row (20261211-001128) is older than the 2.0.0 release dated 2026-12-13. This file is generated and is refreshed only at release by /dev-copilot:bump-version, so it was not hand-edited.
- CHANGELOG.md: none exists. For an addon, release history lives in the README Version History, which bump-version rolls. Nothing was touched there and no version heading was added.
- Comment citations: none found. 0 hits for missing paths, lines past end of file, undefined symbols or unknown versions across core/, modules/, settings/, defaults/, locales/, tests/ (excluding _kit), the TOC and .luacheckrc. The remaining unresolved tokens all point at other repos (LibKa0s docs/api, ElvUI, SUF, EllesmereUI, AuraMaster, MultiMeters, RangeLens).

**TradeCraft**

- TradeCraft.toc:146-147: stale code-comment prose, not a citation failure. It says NS.TreeReopen is a 'reopen tab ... shown while the tree is closed', but since round 5 it is a side tab shown with the Professions window (docs/module-map.md:55). Only the owner may edit .toc comments
- TradeCraft.toc:131-132: stale code-comment prose. It says NS.TreeNav covers 'moving between the trees: targets, the history', but round 3 R4 retired the second tree and the history
- core/Bus.lua:80-85: SHOP_ADD and TRACK_ADD sender comments still name 'the Recipe tree's footer' and leave out the TreeNav and RecipeList row menus (R9-TC1). This is code-comment prose and needs owner confirmation
- Comment-citation check: no hits. Every path citation resolves to a repo file, a vendored library file, a sibling-repo doc (LibKa0s docs/api/ForeverDB/version-6-docs.md, docs/api/Recipes/version-1.1.1-docs.md) or external client/EllesmereUI source. The two symbols with no local definition are other addons' members: LootHistory C.TIP_ICONS at core/Constants.lua:180 and ConsumableMaster BB.BarEdge at modules/MatsBarSlot.lua:22. No migration step goes past SCHEMA_VERSION 6
- Not fixed here, needs release tooling: the newest automated-test record, docs/automated-tests/20261210-234344, is older than 2.0.0-release (2026-12-13). RESULTS.md is regenerated at release by /dev-copilot:bump-version
- No README change for the 'Nine skins, one click' screenshot caption. It is wow-screenshot-showcase output, so the skin count was not checked here
- Overlay vs task conflict: the WoW overlay forbids an addon root CHANGELOG.md, and TradeCraft has none, so nothing was done for CHANGELOG

**WhatGroup**

- core/DebugLogSetup.lua:4 and :9 are comment citations of core/DebugLog.lua, a path that no longer exists. They are historical narration ('lived in core/DebugLog.lua ... a MOVE from where core/DebugLog.lua sat') and may be intended. The comment-only fix needs the owner's confirmation
- tests/prose_waivers.lua:10 and tests/run.lua:137 are comment citations of retired files (tests/test_prose.lua, tests/test_skin_literals.lua), also written as history ('carried until', 'is the kit's now'). Same: report only, and these are comment edits that need confirmation
- No other comment-citation hits: the remaining unresolved paths point into other repos (LibKa0s docs/api, Blizzard UI source, Ka0sAddonsCommonTasks bundles, the standard's ADDONS.md), which the check's false-positive rules exclude. The symbol check over every comment added since 2.0.0-release found nothing undefined, and the migration citations match NS.SCHEMA_VERSION = 2
- Version History: the README has no row yet for the work since 2.0.0-release (fade/Window tab, preview strip, /wg test long, re-vendors to v1.135.0). That is /dev-copilot:bump-version's job at release and was not written here

## Side findings

**AbsorbTracker**

- SF-C (medium, record): SIM-15 (docs/smoke-tests.md:350) says '/at unlock (the sim keeps running)' and is marked pass (owner-marked 2026-12-16, part of the R9-SMOKE bulk mark). In today's code unlocking stops the session, so that clause cannot have been seen to pass. It will hold once TS-2 lands; the owner may want to re-run it.
- SF-B (low, carried from 2026-12-09 and 2026-12-14): NS.SimStop stops a session with reason 'preview' for a stand-down as well (modules/Sim.lua:247). The Sim document's H6 asks for Stop('standDown') first. Behavior is correct; only the reason word and its stop line are off.
- SF-D (low, also noted by FF-2 as not done): the diagnostics report prints a bar's raw IsShown (modules/Diagnostics.lua:149), so a bar mid fade-out reads shown=true. It is a read-only report and also prints IsVisible and alpha.
- None of TS-1 to TS-6 is left undone.
- Side finding SF-E, recorded in 04_PLAN.md and left alone. Under `lua tests/run.lua --jobs auto` the tree already failed 4 cases at the 5633b09 baseline, on both clients: three class-color cases in tests/test_data.lua and '/at profile reset logs one [Set] line'. Each relies on state an earlier suite left. Serial runs are green, and every case this run added passes in its shard.
- Side findings SF-B, SF-C and SF-D from 03_FIX_LIST.md are left alone. For SF-C: the owner may want to re-run SIM-15's unlock clause now that TS-2 has landed.
- Verified SD-FIN-08 (ecaea3d) against the code: 278 schema rows, 22 absolute (enumerated live), 256 unit-relative, 215 composed (FULL 278 - DEGRADED 63 per tests/test_perf.lua), 36 APPEARANCE_KEYS, 32 composed per unit (Bar 20 + Text 12), per-tab table (Window 3, Size and position 8 = 2+2+3+1, Bar 21, Text 12) matches a live count; eight registrations (4 LIFECYCLE_EVENTS incl. ADDON_LOADED, 2 swap, amount + UNIT_MAXHEALTH per frame); Lifecycle ADDON_EVENTS six; OnHealAbsorbChanged/OnAddonLoaded/OnLeaveCombat->NS.Attach.LeaveCombat; per-unit enabled defaults (absorb bars on, heal peers off), mirror default false, enable orders 10..60, heal barColor/barColorFromSkin own defaults; Units.SetAnchor/SetRelativeTo/SKIN_* lists exist and Units.Set is gone; enUS keys (Attach three, sim strip two, sim/skin help, perf-hold refusal) match; every file-index line count matches wc -l; harness suite list matches run.lua order (62 own + 9 kit); line-cap census (test_display 1184, test_schema 1127) correct. No errors found in the diff, no fix commit.
- README: Usage is 1185 words (<= 1250); the one-word README change reads naturally, no AI tells, no em dashes in Usage.
- Missed drift (not fixed, outside the diff): remaining 'three bars/units' claims that now mean six: docs/schema.md:386 (Appearance Defaults 'all three units') and :473 (alpha 'dims all three bars'); docs/settings-panel.md:280 and :347-348; docs/ARCHITECTURE.md:480 ('fanned across the three units'); docs/message-bus.md:34; docs/performance.md:74 and :400; docs/module-map.md:689, :747 ('one pass paints all three'), :1167 (test_timer row '(player/target/focus)').
- Missed drift: docs/module-map.md:1111 defaults/Profile.lua row still says units.{player,target,focus} built by an appearance() factory and omits the three heal-absorb peers (healUnit(), off, own barColor, barColorFromSkin false).
- Missed drift: tests/prose_waivers.lua is tracked but has no row in docs/module-map.md's file index (pre-existing).
- Gate: retail 1278 passed / 0 failed / 1 skipped (1279); forever 1278 / 0 / 1 skipped (1279); luacheck 0 warnings / 0 errors in 101 files.

**AuraMaster**

- docs/smoke-tests.md 'Pending sign-off' section is stale. Its paragraphs for the v1.132.0 and v1.133.0 re-vendors and the fade (LAYOUT-40, FILT-68, STYLE-33, TEXT-39, DIAG-23, FADE-1..9) still say their Result lines are empty, but each row has read 'pass (owner-marked 2026-12-16)' since 1ef0434. Left for the next sync-docs pass.
- Test mode survives a stand-down. core/LifecycleSetup.lua:116-138 ends the frame pick and both pickers but leaves NS.State.testMode set. This is compliant: preview-mode lets a test mode end only by its own switch, combat or Reset all settings. TS2-2 documents it rather than changing it.
- No 2026-12-14 test-sim bundle exists for AuraMaster; the 2026-12-14 collection run left it out. The newest earlier bundle is 2026-12-09, and its TS-1..TS-5 all landed.
- Release scope since 2.0.0-release: window fade (container anchor stand-up/stand-down, preset picker, library windows) and the General > Window tab; frame picker moved to LibKa0s FramePick, with the stand-down stopping only this addon's pick; Filters subsection headings, 'Needs ...' tooltip tails, Spark width dimming; debug console fold (library). Placeholder data, the TOC Interface and modules/Preview.lua are all unchanged. No simulator ships (preview-mode MAY).
- TS2-4 (currency suite frozen at Retail 12.1.5): DEFERRED in 03_FIX_LIST, a seed-contract matter for /dev-copilot:validate-seeds
- TS-6 (Text running-out blink in test mode): carried, DEFERRED
- TS-7 (placeholder tooltips): carried, DEFERRED
- Side finding left alone: docs/smoke-tests.md Pending sign-off paragraphs for v1.132/v1.133/FADE-1..9 are stale (rows already owner-marked)
- The 04_PLAN ledger's TS2-3 Commit cell reads '(this commit)' (a commit cannot carry its own hash); it is 53daa33
- Checked SD-FIN-08 (ae25769) against the code; every changed claim holds: NS.Schema 323 rows / General 31 (settings-panel.md, tests/settings_pin.lua, defaults general = {fade=true, fadeIn=0.2, fadeOut=0.2}); core/Compat.lua 29 shims by the documented grep; ContainerClass:AnchorFader is secure (fade in only, hide at once, refused in combat; ApplyAnchorShown and Destroy route through it); Taint Notes section now 14 lines by the prior convention; CLAUDE.md LibKa0s icons line declares 15 marks (14 .tga + ph:question); LibKa0s-Widgets-1.0 consumers confirmed in core/CoreSetup.lua, modules/FramePicker.lua (W.FramePickTarget, peeled at v1.132.0), settings/PresetPicker.lua (KW.Dropdown, KW.HeaderButtons, KW.FOOTER) and modules/Anchors.lua; NS.ApplySkin consumed by PresetPicker.lua:623 and NS.SKIN read nowhere; preview holder is a child of the anchor (L+1) with placeholders under it (L+2), matching core/Constants.lua's tier comment; TOC Interface 120107 = 12.1.7 (badge and 2.0.0 history agree); nine skins matches README.
- README Usage is 1249 words (cap 1250); the edited Window and skin-picker sentences read naturally, no AI tells found.
- Drift missed (not fixed, outside the diff): core/Constants.lua:252 comment on LAYERS.LEVEL.CONTENT still says 'the engine, the preview placeholders and extent (implicit, anchor + 1)'; since TS2-1 the placeholders sit under the preview holder at L+2 (the tier block at lines ~204-206 of the same file is already correct).
- Gate on the branch head: retail 2679 passed / 0 failed / 1 skipped; forever 2678 / 0 / 2 skipped; luacheck 0 warnings / 0 errors in 244 files. Working tree clean.

**BankLedger**

- None found. Every show and hide of a routed window on the test, preview and sim paths goes through NS.Util.FadeShow and FadeHide. The two bare frame:Hide() calls left (modules/Browser.lua:1193, modules/SessionWindow.lua:781) run at build time, before a fader is attached.
- Coverage of the release's changes: the sample 'you' (RV-BL) and the fold with its mode word (MIN-BL, FF-3, R8-BL1) are fully covered by earlier cases and smoke rows. The grip lock (R8B-GRIP) is chrome that no mode reads or writes, so it has no gap. The window fade (FF-2) has 11 rows, all reachable in test mode, the preview or a scenario; 6 of them (F1-F6, the mode routes into the fader) have no case and no smoke step. No P1, no P2.
- Claude's calls: no new test-mode data set, held state word or scenario. A state word or step that folded or locked a window would write profile keys from a mode, which must stay session-only; a held mid-fade state shows nothing a player can judge. The scenario for the cases and smoke rows is bank, on both clients. The new smoke ids are LEDG-82 and SIM-20.
- testing, a test that cannot fail: the anchor case at tests/test_sim_panel.lua:220 runs in the kit's instant fade mode, where FadeShown and frame:IsShown agree, so it would stay green if PanelAnchor regressed to IsShown. TS-2 closes this.
- None of the approved rows. Carry-overs 2026-12-09 TS-8, TS-9 and TS-12 stay DEFERRED, as 03_FIX_LIST.md records.
- Side finding, left alone and recorded in 04_PLAN.md: `lua tests/run.lua --jobs auto` (16 shards) fails 6 Retail cases that pass in the serial run. They fail the same way on the tree before this run's changes (checked on the stashed tree). The cases: LedgerTable row menu Delete repaint, Schema:Set session-only row, OnEnterWorld retention prune, and three disabled: launcher cases. They depend on state left by earlier suites. None is a test/sim case, and the new cases pass in their shards.
- Every changed claim in SD-FIN-08 (2486f8d) holds against the code. Nothing needed fixing.
- Schema rows: 31 live and 19 with the library absent. Both are pinned by tests/test_schema.lua:369-370 and add up as Master controls 9 + Capture 4 + Interface 6 + History 1 + Window 3 (O.FadeRows) + Appearance 8.
- Verbs: NS.COMMANDS in settings/Schema.lua holds 24 (show through help).
- Tab strip: S:ComposeWindow splices the Window rows in front of the first Appearance row. That makes seven schema tabs, and Keybindings brings the strip to eight. The settings-panel.md read-out and the ARCHITECTURE.md Documentation map row both match.
- NS.L count: 88 is correct by the row's own enumeration. The new key is NS.L["SAMPLE"] at modules/SessionWindow.lua:697 (FF-3), and the existing NS.L["SIM"] is the sim strip tooltip's title line, already counted.
- README: Lock frame, the padlock and /bl lock do hide the resize grip on both windows, as tests/test_grip_lock.lua shows (8 tests). The troubleshooting row's '/bl unlock first' advice is right.
- docs/testing.md: the test_grip_lock.lua entry matches the file and docs/test-cases.md (8 cases).
- Nit, not fixed: in README.md Usage, the commit left a ragged wrap at line 55 ('The gear' / 'beside either window's close' / 'button opens'). It renders the same and is only source formatting.
- README prose reads as written by a person, and Usage is 1122 words (cap 1250).
- No further drift found. A grep of the live docs for the old counts (twenty-eight, twenty-three, eighty-seven, six schema tabs, seven-tab) found nothing left. ARCHITECTURE.md:631 already said 24 verbs.
- Working tree is clean.
- Upstream (LibKa0s): None to file. The 2026-12-14 upstream candidate (the folded marker drawn by W.Fold itself) has landed as WidgetsHeader minor 6 in LibKa0s v1.134.0 and FF-3 adopted it. The step panel's fade is the library's; DIAG-35 covers it.

**CharacterLedger**

- TS-1 is a pre-existing defect from SMW-08/09, older than 2.0.0. It is ranked P1 because test mode puts the player's live data on the sample's rows. The simulator path is correct, because the session log's override covers it.
- Headless only: a reputation's Standing reads empty in the mock because NS.Compat.FactionStandingLabel reads a client global the mock lacks. This is not an addon defect.
- Claude's calls are recorded as D1-D6 in 03_FIX_LIST.md. D2 adds no new state word, because every addition rides the default sample. D3 gives the stats to the Warrior alt. D4 keeps a session's crit row as 'Crit chance lost'. D5 documents the strip, not a title word, as the collapsed detached and merged windows' marker. New smoke IDs are SM-TS-17..21, with Results left blank.
- TS-7 deferred (it was already deferred in the bundle): in a simulation session, the Character Stats window draws the player's own stats. This is an older feature and the owner's call.
- TS-8 deferred (it was already deferred in the bundle): 2026-12-09's E4, E8 and E12 still have no scenario step.
- Side finding, not fixed and outside the approved rows: the suite is not shard-safe. `KA0S_KIT_CLIENT=forever lua tests/run.lua --jobs auto` fails 11 cases at the baseline (20daa0b) and after every fix: round8 x3, sr1 header bands, broker one-source-per-family, smw-rev chevron, sim lure/mount, sim start panel launcher, characterization Fishing 150/150, and kit skin-switch broker Classic unlinked x2. These suites depend on state an earlier suite left behind. In addition, test_fade run alone in its own shard fails its detached and merged fade cases. The serial gate (the one in the repo's CLAUDE.md) is green throughout. Every case this run added passes in a shard of its own suite alone (--shard 102/114 and 84/114).
- SD-FIN-08 claims I checked and found correct against the code: 30 NS.COMMANDS including `spec`; 41 Compat functions including Compat.SpellKnown (C_SpellBook.IsSpellKnown under pcall, a secret answer gives nil, the simulator answers false); forever-probes has P1-P15 with two empty Result lines (P11, P15); the six files in the 1000-1500-line band (Journal 1493, round6 1490, surface_looks 1229, Window 1145, surface_options 1139, enUS 1005; the 7- and 10-line margins are right); NS.WindowFold, NS.Fade in core/WidgetsSetup.lua; the enUS_StatMeaning TOC position; skill lines classified by ID first, then parentSkillLineID, then name; the Specs flow (Detect, Merge, LEARNED_SPELL_IN_SKILL_LINE -> Alts:RequestSnapshot, Mine nil in test or sim); the specializations list; the simulator steps (seven skill-ups, rep, two currencies); the TomTom optional dep (absent from OptionalDeps, detected by folder name, waypoints.provider in settings/Trainers.lua); the seeds.py modules lua_read.py and source.py.
- FIXED (docs/data-flow.md): SD-FIN-08 said the stat explanations 'read nothing in test mode, a simulation or an alt's cell'. In a simulation, NS.StatMeaning.Context returns live=true for a Character Stats row (the player's real level and class via NS.SimSeam:Live, TS-5). Only weapon and Defense rows read nothing in a sim.
- Drift not fixed: docs/module-map.md has no row for defaults/Fishing_Forever.lua, Gathering_Forever.lua, TrainerEvidence_Forever.lua, Trainers_Forever.lua or the tools/trainer_probe/*.lua modules. The translation stubs are covered by the locales/<locale>.lua pattern row. This predates SD-FIN-08 and may be intentional grouping.
- README: SD-FIN-08 did not touch it. Usage is 964 words (cap 1250). Its prose reads human, and it already covers `/cl spec`, `test specs`, the stat explanations and the sim trip.

**CombatTrail**

- The README uses 'fade' for two different things. README.md:83 says the HUD 'fades a few seconds after' a fight, which is the older auto-hide (Hud.LEAVE_DELAY). README.md:145-146 describes the new window fade (General > Window). TS-4 fixes the same wording in docs/slash-dispatch.md only; the README is left for the owner or the next sync-docs.
- Not a finding: the fold marker does not pass `strips`. FF-3 recorded that choice, and each window's own strip logic hides its strip while folded, which gives the outcome preview-mode describes (02, C5).
- 2026-12-09 TS-10 (race call-out CANCELED/TIME_UP/restart): DEFERRED carry-over, older unchanged feature, owner's choice later
- 2026-12-09 TS-15 (Retail sample gear/trinket/potion currency): DEFERRED to the coming /dev-copilot:bump-version Step 1b; SM-CT-M16 holds the in-game check
- 03 side finding left for the owner: README.md uses 'fade' for both the HUD's older auto-hide (:83) and the new window fade (:145-146)
- ARCHITECTURE.md Documentation map unchanged: docs/test-sim/<date>/ was already registered as a frozen store
- Smoke rows SM-CT-M24 and SM-CT-M25 are still owed in game
- Every changed claim in SD-FIN-08 (d05b4a5) matches the code. The HUD's marks run Results, Combat Sequence, Race, Lock, Minimize, Settings, Close (Hud_Chrome.LayoutHeader/BuildHeader, Race under ForClient retail). The Combat Sequence mark shows on HudLog.ControlShown, which is sequence.enabled. The Combat Sequence window's marks are Dock, the eye (LW.ToggleChipsRow), Minimize, Settings, Close. The launcher has openSkinPicker. The fold keys hud.window.folded, sequence.window.folded, results.window.folded and raceWindow.folded all exist, as do Hud/LW/Results/RaceWindow.SetFolded and Preview.TestNoTree. general.fade, fadeIn and fadeOut are set to true, 0.2 and 0.2. tests/test_grip_lock.lua covers exactly what the new description says. test_docs uses find and test_surface_parity uses grep -rhoE / sort -u through io.popen.
- README Usage is 1212 words (cap 1250). The prose reads human: no em dashes or AI vocabulary, and the trimmed lines are plain and concrete.
- Drift the commit missed, not fixed: in docs/module-map.md the modules/Hud.lua row still ends 'the title bar's Race button (the flag, gold under the pointer only) (Retail)'. The button is now built in modules/Hud_Chrome.lua, and the ARCHITECTURE row says it uses the skin's link color under the pointer.
- Drift the commit missed, not fixed: the code comment at core/LauncherSetup.lua:5-6 still lists the right-click menu as Enabled, Locked, Test mode, Sim mode and Show window, without the skin picker the descriptor now carries (openSkinPicker, line 112). ARCHITECTURE was updated to include it.
- Gate green: retail 2030 passed / 0 failed / 1 skipped; forever 2020 passed / 0 failed / 1 skipped; luacheck 0 warnings / 0 errors in 234 files; tools/seeds pytest 37 passed.
- Upstream (LibKa0s): None new. The 2026-12-14 upstream suggestion (a folded window's mode word) is closed: LibKa0s v1.134.0 shipped it as WidgetsHeader 6 spec.marker (LK-FOLD), and FF-3 adopted it.

**ConsumableMaster**

- S-1 (carried from 2026-12-14): GetCurrent() still reads Role.Groups() in combat when no reading is kept (core/SpecHelper.lua:205-213). This is a code question for /dev-copilot:review.
- S-2 (carried from 2026-12-14): CLAUDE.md:91 lists Role among the majors shipped unused, but core/SpecHelper.lua:207 calls Role.Groups(). This belongs to sync-docs.
- S-3: FADE-2's '/reload -> the bar fades in at login' holds only where visibility resolves to a literal show. Under a driver visibility (Only out of combat, Hide in combat), the login show is unfaded until TS-1 lands. TS-1's fix in applyVisibility covers this too.
- Claude's call: TS-1 is ranked P1 and lands in this run's Phase 2 rather than going to /dev-copilot:review. It is a MUST breach on the test mode's own show route, and the fix is small and in one function. No upstream issue: a library OnShow hook would fade driver shows in combat, which the standard forbids for a secure frame.
- Deferred, as 03 records: the 2026-12-09 TS-2 carry-over (live-data slot states that show only when the bags produce them), left for the owner to decide.
- Side findings left alone: S-1 (GetCurrent() reads Role.Groups() in combat) and S-2 (CLAUDE.md lists Role as shipped unused). TS-1 closes S-3 without touching FADE-2's sign-off.
- SD-FIN-08 (2a94880) verified claim by claim against the code. No errors found and no fix commit made.
- Events: KCM.EVENTS in core/ConsumableMaster.lua has 18 pairs. Four of them carry a clients field: TRAIT_CONFIG_UPDATED->OnTalentsChanged {retail}, and TRAIT_CONFIG_UPDATED, PLAYER_TALENT_UPDATE and CHARACTER_POINTS_CHANGED->OnTalentTreeChanged {forever}. That gives 15 on Retail and 17 on Forever, as the docs say. OnRegenEnabled replays treeEventHeld after FlushPending and before the recompute, the order the ARCHITECTURE and data-flow rows give. OnTalentTreeChanged holds the event in combat and runs OnSpecChanged only when the tree moved, also as documented.
- LibKa0s: the code resolves 17 distinct majors (Bus, Compat, Core, DebugLog, Env, Item, Launcher, Lifecycle, Media, Options, Perf, Role, Schema, Skin, Slash, Tooltip, Widgets), so 'Seventeen' is right in CLAUDE.md and ARCHITECTURE.md. Role is resolved only in core/SpecHelper.lua, through LibStub silent mode and only its Groups() member, matching the new module-map row.
- Compat: grep -cE '^\s*function\s+Compat\.' core/Compat.lua answers 4, and ClassIDs is one of them. It uses GetAllClassIDs on Forever, falls back to 1..GetNumClasses, and returns a fresh array. The comment calls it a host copy of KickCD's, and ../KickCD/core/Compat.lua:382 confirms it. The test home is tests/test_spectrees.lua:133.
- SpecHelper: TreeKey, IsSpecKey, ParseTreeKey, TreeName, LeadingTree (0 for no points or a tie), InvalidateTree, STATS.treeKeyed and AllSpecs walking Compat.ClassIDs all exist as described. The t0 fallback and primary-only fallback in getRankedPriority match the module-map prose, as does the rule that an empty or in-combat reading is never cached.
- Seeds: defaults/Defaults_StatPriority.lua has t0 to t3 for all nine Forever classes (1-5, 7, 8, 9, 11). STAT_TREES is PerClient with retail = {}, and the header has the per-tree rationale. The slash grammar (11_t2, DRUID:FERALCOMBAT, DRUID:GENERAL) is in core/SlashCommands.lua:152 and :712. The statpriority dump prints the classID, specID and key that debug.md describes. The settings tree picker has no spec icon (settings/StatPriority.lua:192). The 17 Open Iconic TGAs in libs/LibKa0s/media/icons match DEPENDENCIES.md. The TOC Interface is 120107, 16001.
- README: the commit left it unchanged and it is current. The Forever talent-tree stat priority is already described at line 71. Usage is 990 words (cap 1250), there are no em dashes, and no AI-tell vocabulary was found.
- MISSED DRIFT (flagged, not fixed, because it is a smoke row): docs/smoke-tests.md:84 SLASH-12 still expects 'fifteen client events on Retail and fourteen on WoW Forever (TRAIT_CONFIG_UPDATED is Retail's alone)'. Since CM-51, Forever registers 17 events (TRAIT_CONFIG_UPDATED, PLAYER_TALENT_UPDATE and CHARACTER_POINTS_CHANGED behind OnTalentTreeChanged), and TRAIT_CONFIG_UPDATED is no longer Retail's alone. Retail's 15 is still correct.
- Gate: roster clients are retail+forever. Retail 1733 passed / 0 failed / 1 skipped, Forever (KA0S_KIT_CLIENT=forever) 1733 passed / 0 failed / 1 skipped, ka0s-bounded luacheck . 0 warnings / 0 errors in 174 files.

**DropWatcher**

- The sem.modeTest palette token (core/SkinSetup.lua:203) has had no reader in the window since FF-3, which kept it on purpose. tests/test_skin_chrome.lua:292's token sweep still lists it. Reported only, not changed.
- TS-<n> commit subjects repeat across the 2026-12-09, 2026-12-14 and this bundle. Checkpoint scripts should only look at master..feat/2026-12-16-pre-release.
- C-1 (the curated item-kind samples ship empty) stays Deferred for the owner. It is about an older, unchanged feature and waits on in-game ids.
- Side findings left alone as reported: sem.modeTest is no longer read by the window, and TS-<n> IDs repeat across bundles (this run used TS2-<n> subjects).
- Upstream: the WowAddonStandards item from 2026-12-14 (the sample-person scan should also catch person literals outside tests/) is still not filed.
- Fixed (README.md Usage): SD-FIN-08 cut the Insights line to 'filtered by character, instance, date or quality', which reads as the full list. modules/InsightsFilters.lua also filters by difficulty, situation and category. It now ends 'date, quality and more'. Usage is 1226 words (cap 1250).
- Verified correct: the compat family count is 102 (Compat 42, CompatClient 13, CompatLoot 17, CompatWorld 18, CompatItem 4, CompatJournal 5, CompatCollect 3). This matches docs/compat-layer.md and the ARCHITECTURE.md trigger row.
- Verified correct: core/CompatClient.lua defines PlayerSpecID, LootSpecID, AutomaticRole and ClassSpecIDs, as the module-map.md row 9 says. ClassSpecIDs uses Role.SpecsForClass(nil), returns ids in the client's order and returns {} on Forever. SimWorld's P.LootSpecID returns the first class spec that is not the current one and never reads the real loot spec. SimWorld's consumer row (PlayerSpecID, ClassSpecIDs) matches.
- Verified correct: the README settings claims match settings/SchemaRows.lua. Settings > Window > Layout has 'Fit the compact view to its drops' and Card style (Detailed, Two, Three, Four lines with no numbers; the tooltips keep the full numbers). The fade rows are on General > Window. Toast scale is the toast's size. The keybinding is 'Toggle drop feed', the window toggle. 'see below' points to 'How the loot watching works', which lists where the addon watches.
- Missed drift (flag only): the comment at tests/test_surface_parity.lua:196-197 still says 'nothing here reads a spell or the player's spec'. Since DW-7, core/CompatClient.lua's PlayerSpecID reads the player's spec through its own C_SpecializationInfo call, not the Compat major's GetSpecialization. The comment's grep claim still holds, but the sentence no longer matches docs/compat-layer.md's updated wording.
- Minor (flag only): docs/compat-layer.md's ClassSpecIDs row says it returns an empty list on WoW Forever, but not that it also returns one when LibKa0s-Role is absent. The code comment says both.
- README prose check: no em dashes or stock AI vocabulary in Usage. The edited paragraphs read naturally.
- Upstream (LibKa0s): LibKa0s: none. The fader, the fold marker, the strips and the step panel already serve every row; TS-1's gap exists only when the library is absent, so it is a host-side fix.
- Upstream (LibKa0s): WowAddonStandards (carried from 2026-12-14, still not filed; no matching issue found on 2026-12-16): extend the sample-person suite scan to catch any person literal outside tests/, not only the Sample.../Mock... shape.

**ItemSearch**

- Carried from 2026-12-14: the sample tooltip stays up when the window folds in test mode. onFold only calls ISG.HideTip() (modules/ItemSearchWindow.lua:743). The tooltip keeps its own test-data line, so no marker is missing. This is a render question for the owner or /dev-copilot:review.
- The sample tooltip does not fade: it appears at full strength beside a window that is still fading in, and goes at once while the window fades out. This is compliant, because LibKa0s v1.134.0 leaves tooltips out of the fade by design. It is noted for WINDOW-24.
- The Pending sign-off table in docs/smoke-tests.md is stale. It still lists WINDOW-3, WINDOW-10..22, IS-42..48, PANEL-4, DIAG-5 and DIAG-6 as owed, but each of those rows now reads 'pass (owner-marked 2026-12-16)' (66535e6). This is a doc-sync item.
- No P1 or P2 gap on any feature changed since 2.0.0-release. The 2026-12-14 run closed the gaps for IS-9, IS-7 and MIN-IS, and its rows stand at 28 T/P out of 34. FF-2, FF-3 and R8B-GRIP draw on the real window, so they need no test-mode data. Item Search has no simulator (ruling R7), so every sim column is n/a.
- TS-4 (quest ready to turn in): DEFERRED in 03_FIX_LIST.md, feature unchanged since 2.0.0-release
- TS-5 (verdict gear/collectible parts): DEFERRED, carried from 2026-12-09 TS-8
- Deviation from approved row text: TS-2's smoke step is new row WINDOW-25, not step (5) of WINDOW-23, to keep WINDOW-23's owner sign-off
- Every claim SD-FIN-08 (43e6f7c) changed matches the code. The fix commit is not needed.
- docs/module-map.md says LibKa0s v1.135.0. This matches CLAUDE.md:46, docs/ARCHITECTURE.md:58 and docs/testing.md:15. The settings/ItemSearchPage.lua row names ISP.SectionOrder and ISP.SectionIcons (one O.IconChooser per section, IS-7), as the file defines them.
- docs/debug.md state row checks out: modules/Diagnostics.lua:25-26 prints window shown, testMode, locked and minimized=window.minimized.
- docs/data-flow.md fold and fade lines check out. NS.FadeShow and NS.FadeHide are in core/WidgetsSetup.lua:48/56, and the general.fade/fadeIn/fadeOut defaults are in defaults/Profile.lua:38. The fold (window.minimized) hides the body and grip and stops the search debounce and retry chain (modules/ItemSearchWindow.lua:49-61). A locked window hiding its grip is R8B-GRIP at modules/ItemSearchWindow.lua:648. The README heading '## How the search and the badge work' exists at README.md:111.
- DEPENDENCIES.md and README.md ForeverDB relation check out: docs/curseforge.json lists ForeverDB as 'Required Dependency', and ItemSearch.toc:10 still lists it under ## OptionalDeps only.
- README Usage is 794 words (limit 1250). The changed sentence '(the CurseForge app adds it for you)' reads naturally, with no AI tells.
- Not fixed, nit: README.md:58 was not rewrapped after the edit. The line runs to about 128 characters while the rest of the README wraps near 100. This is cosmetic only.
- Not fixed, drift the sync missed (pre-existing, also on master): DEPENDENCIES.md:39 says 'All five are ## OptionalDeps: lines'. It lists six optional addons (EllesmereUI, ForeverDB, ForeverDB_Full, Auctionator, Pawn, TomTom), and all six are in the TOC's OptionalDeps.

**KickCD**

- Focus choice: KC-5 (items) and KC-35 (label growth) were already closed by docs/test-sim/2026-12-14 (TS-1..TS-8, SIM-27..29 owner-marked passed). The fade (FF-1/FF-2/FF-REV, LibKa0s#98) is the only release change with no earlier re-look. The fold marker and the v1.135.0 grip are n/a, because KickCD builds no W.Fold and no resizable window.
- IT8 (an item's place in a mixed list and in the overflow) stays U(real) by design, as recorded on 2026-12-14. It is not re-proposed.
- On WoW Forever the interruptible mask is still listed as 'assumed, not probed' in docs/forever-quirks.md:99. This is an existing note, unchanged by this run.
- Fade standards check: compliant with preview-mode 'A display fades in and out', standalone-windows 'Fading in and out', options-ui-§24 and anti-pattern #134. The only bare Hide calls are the build-time hides that run before the fader attaches.
- D-1 to D-4 (deferred carry-overs on older, unchanged features; reasons in 03_FIX_LIST.md, recorded in 04_PLAN.md)
- Upstream U-1 (step panel close mark notifies the host only at fade-out end) and U-2 (Sim document 9.3.13.8 relabels three entries as 9.3.13.7): to file on LibKa0s, not patched here
- Smoke SIM-30 and SIM-31 owed in game on both clients (Results blank)
- FIXED docs/compat-layer.md: the claim that 'the item scenario adds the player's first listed item' was wrong. modules/Sim.lua Host.Prepare -> prepareItems adds every enabled item row on the active list in every session, carried and ready, and worn if the live client has it equipped. The item scenario only steps the first one.
- FIXED docs/ARCHITECTURE.md load order item 3: SD-FIN-08 put core/CompatClient.lua between Compat.lua and SimSetup.lua, but left SimSetup's 'straight after core/Compat.lua'. It now reads 'straight after the two Compat files'.
- FIXED docs/ARCHITECTURE.md load order item 11: the cast bar attaches its fader in modules/Castbar_Frame.lua:361, not modules/Castbar.lua.
- VERIFIED OK: Widgets is resolved inline by 6 files (FadeSetup, SimStrip, Castbar_Handle, IconGrid_Handle, Spells, Spells_Rows). The Compat shim count is 27. The TOC Interface line is 120107, 16001 (12.1.7 / 1.60.1). General's Defaults walk is 23 rows (tests/test_settings_log.lua:162). The FadeSetup position and NS.Fade Show/Hide/HideNow match the code, and so does the masked HideNow behaviour. general.fade/fadeIn/fadeOut default to true/0.2/0.2. The item pipeline matches Cooldowns.lua: Items.State, BAG_UPDATE_COOLDOWN -> OnCooldownEvent, BAG_UPDATE_DELAYED/PLAYER_EQUIPMENT_CHANGED -> OnItemsChanged, OwnedSignature, and Items.Cooldown in the ticker. The debug spells dump puts numbers first, then item keys sorted, then [item:N]. Diagnostics shows 'item:N name' with 'not carried'. The /kcd spells list key column matches. The test_items.lua coverage summary is accurate. The SimWorld item providers match their answers. The anchor #per-client-features-clients-4 exists.
- DRIFT (not fixed, pre-existing): docs/module-map.md line ~558 still ends the Widgets bullet with 'Both degrade to less UI rather than to an error', but that bullet now names more than two consumers (sim strip, fader, reorder list, drag handles).
- DRIFT (not fixed, outside the docs diff): the KickCD.toc comment and the core/FadeSetup.lua prose still say modules/Castbar.lua attaches its fader. The attach is in modules/Castbar_Frame.lua; modules/Castbar.lua only calls Fade.Show/Hide.
- README: not touched by SD-FIN-08. Usage is 875 words (cap 1250). No em dashes and no common AI-tell vocabulary found.
- Upstream (LibKa0s): U-1 (LibKa0s): the sim step panel's close mark tells the host it closed only when the fade-out ends. The close mark calls the renderer's panel.Hide, which starts W.FadeHide (SimPanelRender 8, around line 470). shownEdge is hooked only on the frame's OnHide (SimPanel 13), so onShown fires at the real Hide. A host's Sim mode box therefore stays ticked for the length of the fade-out, against standalone-windows 'Fading in and out' (a row reporting an open window reads the logical state). Fix: run the shown-edge check after the close mark's and the toggle's hide call, as HidePanel does. Found by reading the code at v1.135.0; not yet checked in game.
- Upstream (LibKa0s): U-2 (LibKa0s docs): the Sim document version-9.3.13.8-docs.md relabels three older entries (LK-78 default title, FS-L2 tooltip title, LK-M2-PEEL peels) as 'What changed at version 9.3.13.7', though none of them shipped there.

**LibKa0sSkinTester**

- Discovery found no test-mode switch, no isTestMode/toggleSim/isSimMode and no LibKa0s-Sim-1.0 consumer outside libs/ and tests/. The only hit is the showroom's W.TestStrip specimen at modules/ShowroomOverlays.lua:117, which is a sample of the library strip and not a test mode. tests/test_settings.lua pins 'no Test mode' by design.
- Changes since 2.0.0-release: the showroom fold (MIN-ST) and the Window-tab fade (FF-1/FF-2, LibKa0s#98), plus re-vendors to v1.135.0. Both are already covered without a test mode. The fold has tests/test_showroom_fold.lua and the 2026-12-14 bundle's TS-1..TS-6 (all Done). The fade has tests/test_showroom_fade.lua (9 cases) and smoke rows in the SHOW range, plus DIAG-9 and FOREVER-15. I found no player-visible gap that test or sim data could close.
- Carried from 2026-12-14: SF-1, the picker preview over a folded showroom shows only the title bar (this behaviour call is still the owner's). SF-2: no perf scenario toggles the fold.
- I checked every claim the SD-FIN-08 diff (91453fe) changed against the code and found no errors, so no fix commit was made.
- Title strip order minimize · settings · close matches buildMarks in modules/Showroom.lua. The header-mark sample's minimize mark only flips its face and folds nothing (modules/ShowroomWidgets.lua:327).
- The skinRepaint ceiling of 266700 bytes and 1631 (Retail) / 1657 (Forever) calls matches tests/perf.lua:300, and the MIN-ST figures match the comments at lines 289-293. The applyScale/applyAlpha fold note matches owesLay.
- tests/prose_waivers.lua waives the word 'minimis' in CLAUDE.md and tests/test_mediasetup.lua only, as the testing.md and module-map.md text says.
- The fade and fold text in data-flow.md and scope.md is correct. R.IsShown answers the fader's logical state, Escape hides at once through UISpecialFrames, the minimized row's onChange calls NS.Showroom.ApplyFold, and '/st set' is a real verb.
- The README credit (minimize and expand marks) matches the expand and minimise keys on the CLAUDE.md 'LibKa0s icons:' line. The prose reads human and Usage is 659 words, under 1250.
- Drift it missed: none found. The section count of twelve matches the TOC, and nothing in the docs still says the old 'settings · close' or carries the old 266230/1629 ceiling outside its history text.
- Nit, not fixed: in docs/ARCHITECTURE.md, lines 22 and 102 are now much longer than the wrap width of the lines around them. It is cosmetic only.

**LootHistory**

- No P1. Checked against standard v2.134.0, every preview/sim surface the release touched is compliant: the fade (v1.134.0), the fold's own marker on History and Details (FF-3), the farm panel's own small-view badge named at docs/farm.md:637, the locked grip (v1.135.0), no invented id reaching the client, and every scenario playing to its end on both clients.
- The other changes since 2026-12-14 are already covered by the existing samples and scenarios: the farm tabs' two-row bar, Date, Min. time, Group and Gross/Net (the 0:00 stub plus per-session costs, smoke FARM-66..69 run in test mode), Holdings opening on All (test mode already opens every tab on All), and the chrome-only changes (fade, grip, footer, flat button). All their smoke rows were marked passed on 2026-12-16.
- Call made: Compat.IsAmmo stays live during a simulation. It is wrapped and has no provider; item class is static game data and the step uses a real id, the same call made for XPGainFormats on 2026-12-14. The headless case stubs GetItemInfoInstant the way the R8B-LH3 cases already do.
- Calls made: no ninth ammo scenario, because the steps join vendor and social; no new state word; and Jagged Arrow 3030 is to be checked against the WoW Forever item DB2 in Phase 2.
- D-1, D-2, D-3: left deferred by the fix list because they cover older features (Retail season ids, the farm panel's paused state in test mode, and PlayerInCombat in the simulated world).
- Found while working and left alone: in tests/test_reconciler_rows.lua the R8B-LH3 cases label item 3030 'Jagged Arrow', but it is Razor Arrow (Jagged Arrow is 11285). Only the label is wrong; the cases stub the item class themselves, so they still test the rule. Recorded in 04_PLAN.md.
- Fixed: docs/module-map.md item 100 said General's strip is nine tabs, but its tab list still named eight (no Window). The list now reads Master controls · Capture · Filters · AH price · Interface · History · Window · Skin · Keybindings, which matches GENERAL_TABS in settings/Panel.lua.
- Checked against the code and correct: Toasts has 103 rows per feed and 310 in all, with Style at 44 (tests/test_schema.lua PARTITION: 28/3/132/21/45/81). Farm has 31 rows (General 16, Activity 15). General has nine tabs including Window. There are 8 sim scenarios including farm, 7 on WoW Forever with no key. There are fifteen NS.MakeDropdown instances (eleven in the filter bar, plus sessions zone and Group, Kills Group by, and the preset picker). The compat family has 122 shims. The file sizes are right: FarmDetails 1488, Browser 1439, test_toast_feed 1341, test_browser 1309, BrowserTable 1300, Compat 1112. The CLAUDE.md --jobs anchor to docs/testing.md 'Suite order and `--jobs`' exists.
- README Usage is 1225 words, under the 1250 cap. The trimmed prose reads human, with no AI tells found, and every slash command and setting it names still matches the code.
- Missed drift (flagged, not fixed): docs/settings-panel.md:196 still says the degradation stub leaves 'the strip keeps its eight tabs'. It should say nine.
- Missed drift (flagged, not fixed): docs/settings-panel.md:198 still says that with the Skin tab 'the strip is eight tabs, the options-ui-§13 budget'. It is nine now, one past the budget.
- Missed drift (flagged, not fixed): docs/module-map.md item 100 says 'one of the six tabs holds no rows'. The strip has nine tabs. This was there before SD-FIN-08.
- Missed drift (flagged, not fixed): the code comment at settings/Panel.lua:645 still says 'two of the eight tabs'. It is comment-only and outside the doc diff.
- Not changed: docs/smoke-tests.md:283 lists eight tabs in an older smoke row. It is a historical smoke record, so it was left alone.

**MultiMeters**

- When test mode turns off, the TEST_MODE_CHANGED handler hides the strip (modules/Window_Lifecycle.lua:104) before it starts the fade-out (:105). The placeholder rows stay until the real Hide, so a window shown only by test mode can fade out for up to the fade-out duration (0.2 s by default, 1 s at most) with no strip. Not checked in game. Left alone: keeping the strip past the end of the mode would put a TEST strip on a window that is no longer in test mode.
- The currency note in modules/SimWorld.lua:62-65 still names the 12.0.5 Map table and asks for a re-check when ## Interface moves. The TOC moved to 120107 on 2026-12-10. This run re-checked offline against wago.tools build 12.1.7.71423: all 52 sample spell ids and all 8 simulated zones still resolve. Only the build number in the comment is stale.
- The last release answer (docs/automated-tests/20261210-233553/ANALYSIS.md) is Refreshed. The next bump-version Step 1b asks again, and the 2026-12-14 commits plus this bundle's Phase 2 commits are the evidence for Refreshed.
- Standard v2.134.0 was read from the clean sibling checkout (4d318fe, equal to origin/master). The Sim document read was LibKa0s v1.135.0 version-9.3.13.8.
- Nothing from the approved list is left undone.
- Left for the owner (recorded in 04_PLAN.md): under General visibility Never, /mm test off by hand keeps the windows up until the next visibility re-check, which then fades them out. This is the documented keep-shown rule; the fix list had expected an immediate fade-out.
- 03_FIX_LIST.md side findings 1 (the strip drops before the test-mode fade-out) and 2 (stale 12.0.5 build note in modules/SimWorld.lua) were left alone, as the fix list says.
- The 2026-12-09 carry-overs stay as that bundle left them: TS-11 and TS-12 deferred, TS-18 declined.
- Verified every claim SD-FIN-08 (6e16ab6) changed against the runtime, using a test-only probe in a scratch copy of the tree. Results: NS.Schema has 210 rows (windows 1, frame 30, header 35, bars 40, tooltip 39, visibility 17, columns 13, general 35). 175 paths start with window. and 35 are absolute, matching schema.md's list item by item (enabled, minimap, 4 master, 2 data, sim.stepDelay, 3 general fade, 4 export, 8 statColors, 8 skin, 3 state). window.columns is the hidden 210th row. Schema_Skin adds 8 rows, so 201 come from Schema.lua plus Schema_General.lua.
- Also confirmed: #NS.COMMANDS = 24, made of 13 reserved verbs plus skin plus probe (15), then profile, the 7 window verbs (lock, test, toggle, window, reset-positions, export, insights) and sim. The 9 refused verbs are skin plus the addon's 8. liveVerbs adds profile and probe. SKIN_TOKENS has 12 entries, mm.simWord and mm.barNeutral included. Bars has 40 rows in Bar (Fill/Background/Border), Text (Content/Font) and Icons; Header has 35 rows.
- The new scope.md bullets check out against the code. Insights is in the segment menu below the last divider and under /mm insights, and it waits for combat to end. The row animations are window.bars.animateRank, animateFade and animatePulse, with the pulse off by default and out of combat only. The fade (general.fade/fadeIn/fadeOut on General > Window) covers the meter windows, Insights, the Export modal and the library's console. No errors in the diff, so no fix commit.
- Drift the sync missed, flagged and not fixed: settings/Slash.lua:197-199, in the 'WHAT IS REFUSED' code comment, still says 'this addon's own six feature verbs' and lists only lock, test, toggle, window, reset-positions and export. It is now eight (insights and sim are missing).
- Drift the sync missed, flagged and not fixed: docs/smoke-tests.md:826 (STATE-1, a recorded smoke row) says 'the eight feature verbs'. The count is now nine with insights. It is a recorded result, so it was left alone.
- README was not touched by the diff. Its Usage section is 1036 words (limit 1250) and reads as human prose, with no AI tells found.
- Gate on the roster client (retail only): lua tests/run.lua 2834 passed, 0 failed, 1 skipped. luacheck: 0 warnings / 0 errors in 209 files.
- Upstream (LibKa0s): None new. The fade, the fold's marker, the grip and the panel pin all behave as documented in LibKa0s v1.135.0. TS-27 adopts an existing descriptor field and does not work around a library bug.
- Upstream (LibKa0s): Carried from 2026-12-09 and 2026-12-14: the LibKa0s Sim API document still says the simulator is slash-only (already recorded in KickCD's and BankLedger's gap rows).

**OutfitterReborn**

- SF-1 (carried, nit): the bar's strip reads 'Test mode: sample outfits. Nothing is equipped or saved', yet a fold or drag made in test mode is saved to the profile (modules/Bar_Chrome.lua:285).
- SF-2 (carried, nit): the standard's minimized-window marker bullet assumes the fold hides the strip. It does not say whether a folded HUD window may keep a docked strip. This is a wording question for the standard and was not filed.
- SF-3 (nit): modules/Bar.lua:552 reads the raw bar:IsShown(), which stays true through a hide fade-out. A grow-direction change in that 0.2 s window re-saves the place of a bar that is going away. Harmless: the place is the same, and it is guarded off in test mode.
- No P1 or P2. Release range 2.0.0-release..HEAD: the 2026-12-13 batch features were already re-looked on 2026-12-14 (TS-1..TS-4 landed, smoke signed off). New since then: FF-2/FF-REV, the fade on the bar, window and dialogs plus the General > Window tab, re-looked here under test mode. FF-1/R8B-RV1 re-vendors draw nothing new for this addon (fold marker not adopted, no resize grip). The dialogs are unreachable in test mode (n/a). Standard v2.134.0 (sibling checkout at origin master 4d318fe); LibKa0s v1.135.0 vendored, with no simulator (H18).
- TS-4 (P3): left DEFERRED per 03_FIX_LIST.md. It changes the code for the marker's form and reverses decision B2 of the fade/fold run.
- TS-5 (P2) and CO-1 to CO-5: left DEFERRED as carry-overs, as 03_FIX_LIST.md says.
- The fix list said TS-1 should end on 'the strip's flag dropped', but the flag does not drop. hideFrames runs while the bar is still fading and does not run again, so the strip stays flagged as shown under its hidden parent until the next Refresh. The case checks instead that the bar is hidden and logically hidden. This is recorded as side finding SF-4 in 04_PLAN.md: the comment at modules/Bar.lua:398-399 overstates it, and nothing draws. Code left alone.
- No docs needed changes in scope.md, slash-dispatch.md, window-chrome.md or the ARCHITECTURE documentation map, which already lists docs/test-sim/.
- Commit 9fb8648's own row in the ledger names itself as git log --grep '^TS2-3: ' because a commit cannot contain its own hash.
- FIXED: docs/ARCHITECTURE.md Known Limitations (SD-FIN-08) called the minimap menu's entry 'Open outfit window'. It is the library launcher's 'Show window' (core/LauncherSetup.lua toggleWindow, libs/LibKa0s/Launcher.lua MENU_SHOW_WINDOW). Only the broker menu reads 'Open outfit window' (modules/Broker.lua:197).
- Verified correct: Bar.Layout.MIN_WIDTH = 160 (modules/Bar_Layout.lua:33). Strip order extras · minimize · settings · close matches LibKa0s WidgetsHeader. The bar reads lock · minimize · settings · close and the minimize mark writes bar.folded (modules/Bar_Chrome.lua, defaults/Profile.lua). The outfit window has no minimize mark (ARCHITECTURE Documented deviations, D2). C.MOVED is in defaults/Triggers.lua; NS.MigrateOutfitTriggers is migration step 3 (core/Database.lua:23) and has its schema.md row. A profile holds general.fade/fadeIn/fadeOut. On Forever, the window key (core/LauncherSetup.lua OR#2) and the broker left-click open the sheet through a secure click.
- README Usage is 1246 words (cap 1250). The edited prose reads human, with no AI tells found. The cuts dropped only detail; no claim became wrong.
- DRIFT (not fixed): docs/testing.md:205 test_bar row still says 'header band with lock and close'. It now also has the minimize and settings marks.
- DRIFT (not fixed, historical smoke row): docs/smoke-tests.md:656 FB1 expected result reads the bar as 'lock · settings · close'. The bar now has a minimize mark too, so a re-run would read lock · minimize · settings · close.

**PanelMaster**

- modules/Diagnostics.lua:228,235 reads f:IsShown() and the live alpha, so a /pm diag taken during a fade-out reports shown=true want=false and an alpha mismatch. This is a report line, not a toggle (so not anti-pattern #134). It could read NS.Compat.FadeIsFading and say 'fading out'. Left for /dev-copilot:review.
- An attached panel stays over empty space for the 0.2 s fade-out after its target closes. The current fade rule makes this correct; ATTACH-17 lets the owner judge how it looks. Making it hide at once would be a question for the standard, not a local patch.
- The CurseForge showcase deck still shows no label, attached panel or fade (carried from 2026-12-14; this belongs to wow-screenshot-showcase).
- PanelMaster has no test mode and no simulator. Its preview is the unlock view, under the preview-mode Exception for player-authored displays, so the release's work here is cases, smoke rows and docs, with no new sample data. Since 2.0.0-release the only feature no re-look had covered was the show and hide fade (FF-2, LibKa0s#98). The 2026-12-14 bundle covered #8, #5, #2 and #13, and all of its rows were executed and signed.
- None of the approved rows is left undone. No addon code changed: TS-1 and TS-2 pin behavior that already works.
- Side finding, pre-existing and not fixed (no approved row): under KA0S_KIT_CLIENT=forever lua tests/run.lua --jobs auto, tests/test_launcher.lua:348 'Launcher tooltip: the status values are green for Yes and red for No' fails in its shard ('Enabled: /cFF4DD94DYes/r' is not the expected pure green). It passes serially. It fails the same way at baseline c6e1386, so the case depends on state an earlier suite left behind. Recorded in 04_PLAN.md.
- 03's own side findings are carried, not acted on: /pm diag reads IsShown mid-fade, an attached panel lingers during its fade-out (an owner or standard call), and the showcase deck.
- Verified every claim in SD-FIN-08 (3df6bff) against the code and found no errors, so there is no fix commit. Shims: core/Compat.lua has 18 by the documentation-§3 grep. Nine are PanelMaster's own: AddOnFolders, GetScreenSize, GetUIScale, InCombat, RegisterMedia, FetchMedia, FetchFont, MediaList and MouseIsOver. Nine route to LibKa0s: IsSecret goes to Compat-1.0, and the other eight (three frame picker, five fader) go to Widgets-1.0.
- The five new fader rows in the compat-layer.md table are right. RegisterFade is called in core/PanelMaster.lua:37 and Fader in Canvas.lua:337. FadeSetShown is called in Canvas.lua and Unlock.lua, and FadeIsFading in Canvas.lua and Unlock.lua. FadeFinish is called in Canvas.lua:865 and goes through WidgetsLib.FaderOf. The library-absent arms (no-op, nil, plain SetShown, nil, no-op) match the code.
- The '66 per-panel rows' claim holds: C.PANEL_FIELD_ORDER has 67 fields, and PanelSchema.lua skips 'name', which leaves 66.
- The 'Taint Notes is 19 lines' claim matches the existing count, which includes the heading. Known Limitations, counted the same way, is the 7 the doc already gives.
- debug.md is right. The attached renderer line, 'attached' as the live position and the attach line format with its ' refused: <why>' suffix all match modules/Diagnostics.lua:222-255. An attached panel also prints no alpha line, as the doc says.
- General has a five-tab strip (Master controls, Moving panels, New panels, Window, Skin), so the settings-panel.md change is right. The module-map Compat row now covers the frame-picker seam, which is also right.
- testing.md's 96 files is right: luacheck reports 0 warnings / 0 errors in 96 files.
- README: there are five setup bullets. The unlocked-name claim matches U.OverlayName in modules/Unlock.lua:226-242 ('attached to X', 'attached to X, which is hidden', 'waiting for X'). Usage is 805 words (the cap is 1250) and has no em dashes or AI tells.
- Drift the sync missed (flagged, not fixed): docs/data-flow.md says 'Nothing shows a panel frame except Canvas:Render'. U:Decorate also shows panel frames (NS.Compat.FadeSetShown(f, true) at modules/Unlock.lua:282) when it reveals disabled or hidden panels in unlock mode.
- Drift the sync missed (flagged, not fixed): docs/smoke-tests.md:1572 still says 'General's four tabs'. There are now five, since Window joined.
- Upstream (LibKa0s): None. The LibKa0s fader, the kit's W.FadeMode/W.FadeStep and the Window tab rows covered every need. The two standard clarifications from the 2026-12-14 bundle (an editor's live preview on a player-authored display; treating attach's hide as a visibility rule) still stand and are not re-filed.

**PartyFrameEnhanced**

- core/FadeSetup.lua:36-39 registers W.RegisterFade at file load, not in OnInitialize as options-ui-§24 says. It behaves the same, but there is no Documented deviations row for it. Owner's call: add a row or move the call.
- FOREVER-20 and FOREVER-23 were owner-marked passed, but docs/forever-quirks.md:326-332 still reads 'Open' for both, so the earlier X8 question (should the Forever preview drop the sample cast target?) still has no recorded evidence.
- Carried: the empower events are registered on Forever (modules/CastBars.lua:34, clients-§4); FOREVER-19 shows they are inert.
- Carried: the modules/StandIn.lua:17-18 header comment still says 'the only time test mode runs' (comment-only).
- TS-5 (stand-ins for party2 to party4 solo, attached) was not in the approved rows: it stays Deferred per 03_FIX_LIST.md, recorded in 04_PLAN.md's Rows left for later, and its GitHub issue is still unfiled
- Side findings from 03_FIX_LIST.md were reported and left alone: W.RegisterFade runs at file load with no deviation row; the FOREVER-20 and FOREVER-23 results are not recorded in forever-quirks.md; the empower events are registered on Forever; a stale header sentence in modules/StandIn.lua
- Verified every changed claim in SD-FIN-08 (5f402bf) against the code and found no errors, so no fix commit was made.
- Skin tokens: core/SkinSetup.lua NS.SKIN_TOKENS holds pf.mover, pf.castFill, pf.targetFill, pf.petFill, pf.barBg and pf.stagePip, which are six tokens. The ARCHITECTURE and module-map wording is correct.
- Compat: the standard's grep over core/Compat.lua returns 17, so the change from 14 to 17 is correct.
- Migration ladder: core/Database.lua SCHEMA_STEPS runs to=2..8, so 'v2 to v8' and the schema.md heading 'Profile shape (v8)' are correct.
- Issues: gh shows #2, #9 and #11 open. #4, #5, #6, #7, #8, #13 and #16 are closed state:done, #1 is closed will-not-do and #14 is done. The new ARCHITECTURE paragraph is accurate.
- Smoke results: UNIT-16, UNIT-17, UNIT-18 and FOREVER-23 Result lines read 'pass (owner-marked 2026-12-16)'. COMBAT-6 and COMBAT-9 to COMBAT-12 read 'pass (owner, 2026-10-02)'. The ARCHITECTURE and scope.md claims match.
- Section sizes: Known Limitations is 58 lines and Taint Notes is 60 lines, counted with the heading line, so the doc's numbers are right. Note that Taint Notes now sits exactly at the 'roughly 60' trigger for taint.md. This is borderline and flagged only, not fixed.
- Diagnostics: the rangefade section's modes (off, idle, range, copy, own) and the 'fade own: setting= friendly= rez= ticking=' line match modules/RangeFade.lua Mode() and modules/Diagnostics.lua.
- Settings panel: the Out-of-range fade labels (Off, Copy party frame, Own range check, and an opacity per feature), Show empower stages on the Cast Bars Bar tab, Show cast target on the Text tab, and Show target of target plus Target of target position on the Target Frames Text tab all match the settings/*.lua rows.
- Per-unit style: ElementRows.Finish stamps perUnit on the Bar, Text, Icon and Marker groups. CastBars, TargetFrames and PetFrames read styles through NS.UnitStyle.For. The scope.md, common-tasks.md and data-flow.md claims are correct.
- data-flow.md: UnitEmpoweredStagePercentages with fail-closed secrets, UnitSpellTargetName and UnitSpellTargetClass through Compat, the SetFormattedText calls, and the Providers SelfFrame -> PlayerFrame mapping (#8) are all present in the code.
- smoke-tests.md: the TOC has Interface 120107, matching the header's 12.1.7 / 120107. SKIN-45 is the last SKIN check and FOREVER-27 the last FOREVER check.
- Drift the sync missed (flagged, not fixed): ARCHITECTURE's deferred-items paragraph does not mention the other closed issues #3, #10, #12 and #17. #17 is closed but still carries the state:untriaged label on GitHub.
- README: Usage is 785 words, within the 1250 cap. There are no em dashes and none of the usual AI-tell words. The only README change on the branch is the Tests badge, 787/787, which matches the suite.
- Gate: Retail 787 passed, 0 failed, 1 skipped. Forever (KA0S_KIT_CLIENT=forever) 787 passed, 0 failed, 1 skipped. luacheck 0 warnings / 0 errors in 100 files.

**PremadeGroupsFilterExtension**

- When the Group Finder closes during test mode, the panel jumps to the alone position at once with no fade-in. The frame never stops being shown, it is only re-parented, so the fader has nothing to fade. This is compliant, but adding a fade-in there is a polish call for the owner. TS-3 pins the current behavior.
- tests/test_sample_names.lua SKIP_DIRS still does not skip docs/test-sim/ (carried from 2026-12-14). This bundle avoids convention name literals.
- Carried from 2026-12-14, unchanged: when PGF's dialog was never opened, the preset note says 'not on the Dungeons category'; typed names with an accented capital do not fold case (Blocklist.Key, modules/Regions.lua).
- The release scope since 2.0.0-release: blocklist, presets with PGF's part and the EUI accent were re-looked and closed on 2026-12-14. The Clear tooltip wording (K:test_apply:413, APPLY-32), the real-name guard (K:test_testmode:560, TEST-8) and FF-3's own folded word (TEST-7) are already covered. The only new gap area is the FF-2 window fade where it meets test mode. No P1 or P2 rows; standard v2.134.0 compliant (anti-pattern #134 clean, #135 n/a).
- TS-6, TS-7 and TS-8 were deferred by the approval (older, unchanged features) and are recorded in 04_PLAN.md under Rows left for later.
- Note for the owner, also recorded in the ledger: headless, the fader's combat watch is armed by the fade-out the test mode's combat handler starts, and the kit's event mock delivers the same PLAYER_REGEN_DISABLED to it, so the fade-out ends at once. In game the panel may therefore fade out or go at once at the pull, depending on whether the client delivers an event to a frame that registered during its dispatch. FADE-10 step 1 accepts either. Not a defect.
- I checked every changed claim in SD-FIN-08 (bb85811) against the code and found none wrong, so I made no fix commit. Confirmed: the block/unblock/blocklist feature verbs and the stand-down refusal (settings/Slash.lua), the NS.COMMANDS list of 20, hideBlockedLeaders in settings/Blocklist.lua (page "blocklist", Refilter onChange), the global.blocklist writers Add/Remove/RemoveKey/SetNote, Blocklist.hooked.menu/.tooltip and their omission from logInstalls, the diagnostics blocklist line, Compat.IsAddOnLoaded as the one addon-specific shim (read by settings/Panel.lua and modules/PanelAccent.lua), NS.PixelStop/RefreshPixels/PixelSize in CoreSetup, the fade defaults (window 0.2/0.2), the fader's OnUpdate and PLAYER_REGEN_DISABLED armed only during a fade, Bridge.Refilter skipped in combat, docs/pgf-seams.md and docs/test-sim/2026-12-16 existing, the Taint Notes length (44 lines), and the Blocked Leaders page coming before Profiles in the TOC.
- Drift it missed (flagged, not fixed): docs/ARCHITECTURE.md Message Bus still says 'There are three reaction sites', but modules/Blocklist.lua changed() now reacts across modules too (NS.Bridge.Refilter plus Settings.RefreshBlocklistPage after every list change). That reaction site is not listed.
- Drift it missed (flagged, not fixed): docs/ARCHITECTURE.md is 434 lines, past documentation-§3's ~400-line SHOULD. It was already 425 before SD-FIN-08 and the sync added 9 more.
- Minor imprecision (left alone): performance.md says pgfe_blocked costs 'one next() on an empty blocklist'. Blocklist.EnvValue reads the hideBlockedLeaders profile flag first, so when the flag is off no next() runs at all.
- README is not in the diff. Its Usage section is 811 words (limit 1250), it has no em dashes, and the blocklist, fade and accent prose reads like a person wrote it.
- Gate (Retail only, per roster_clients): lua tests/run.lua gives 695 passed, 0 failed, 1 skipped. luacheck gives 0 warnings / 0 errors in 83 files.

**PrettyChat**

- Still open from 2026-12-14: PrettyChat:Test writes the stood-down line (modules/Override.lua:810-812) but writes nothing when General visibility closes the gate (Never, Only in combat, Only out of combat). The Categories gate notice does say so. This is a behavior call for the owner.
- TEST-9 was owner-marked passed on 2026-12-16 (25cce06) with its recording step empty. TS-2 puts the record in a new row so the signed-off row is not edited.
- Decision carried from the 2026-12-09 and 2026-12-14 bundles and recorded for the owner to overrule: the /pc test report in the debug console is not judged a 'one-shot preview drawn on a window' that needs the test strip (preview-mode v2.129.0). The console is the library's debug-logging surface, the report's first line labels it, and each line carries the Test tag. If the owner overrules this, it becomes a question for the standard, not a local patch.
- On the release question: a frameless addon with no simulator owes only 'Not applicable' under preview-mode's 'Kept current at every release', but 2.0.0 answered 'Refreshed'. At the next bump-version Step 1b the owner can answer Refreshed, citing this bundle and 2026-12-14 with their commits, or Not applicable.
- TS-3 (P2, DEFERRED in 03, not approved): older strings' plain-text slots wait for the owner and for TEST-12's record
- Verified against code: RenderSample(fmt, globalName) at modules/Override.lua:661, with readers Panel.lua:435 (Preview), Panel.lua:523 (list hover), Override renderOrError (/pc test, which passes globalName) and Diagnostics.lua:242 (passes none). NS.PLAIN_SLOTS (Override.lua:552-558) has no production reader and only tests/test_render.lua:130 reads it. The General tabs are Master controls, Window and Skin (SchemaWindow.lua, db.profile.window). The COMMANDS table has 15 rows with skin third. AceDBOptions is minor 17. Nine GetAddon files. luacheck covers 76 files. Panel.lua is 1059 lines and test_panel_categories.lua is 1076. The smoke groups RV, SKIN and FOREVER exist. The CLAUDE.md gate includes pytest tools/seeds. docs/test-sim/2026-12-14 TS-1 exists. The scope.md /pc test routing matches TestToConsole (Panel.lua:191).
- Fixed (SD-FIN-08-FIX d3a6fd9): docs/module-map.md said the Panel suite 'has since grown back into the band'. That reads as the pre-split test_panel.lua (659 lines). The file actually in the band is test_panel_categories.lua (1076), which was never in the band before, so the doc now names it. The SD-FIN-08 commit message's 'is back in the 1000-1500 band' has the same inaccuracy, but commit messages are not amended.
- Flag, not fixed: ARCHITECTURE.md credits the band growth to 'PC-20 to PC-22, TS-1'. PC-23 (56fe33f) also added a few lines to both files.
- Flag, not fixed: README Usage does not mention the General page's Window tab (fade rows, LibKa0s#98). That may be intentional, since PrettyChat has no window of its own and the fade only affects the debug console and copy window.
- README prose reads human with no AI tells. Usage is 670 words, under 1250.

**QuickComms**

- The Comms Dial's exemption from the FF-2 fade is not in docs/ARCHITECTURE.md ## Documented deviations; it is recorded only in docs/settings-panel.md and the FF bundle's 99_REPORT.md. Its stated reason, 'insecure code never shows or hides it', does not hold for test mode and Preview as, which open dial 1 through DS.Open from insecure code (modules/Dial.lua:437, modules/Dial_Secure.lua:379). The dial then plays its own Open animation, and preview-mode 'A display fades in and out' and anti-pattern #134 name a test-mode show. The owner must rule: a deviation row, or routing the dial through the fader.
- docs/forever-probes.md has blank Result lines for WM-F1 and MS-F1, while smoke WM-F1 and MS-F1 read 'pass (owner-marked 2026-12-16)'. The probed values were never recorded, so whether Forever has world markers is still unknown offline (TS-2's WM-7 reads it in game).
- Carried from 2026-12-14, not re-checked: a preview plan's own bake (Surfaces.Slot -> Variants.Choose) writes the live last pick once per preview start (a code-review item). That bundle's other side finding, that slot.wordings is never read, is resolved: S.MarkPreview reads it now.
- No P1 or P2: the release adds no player-visible gap. Test mode already wears the broom, and Preview as draws World markers, Pull in 10's macro and the shipped wordings on a fresh profile; the library-only sets are previewed once the player places them (Claude call C1: no test-mode faces for them, because they use the same tinted-glyph face kind the placeholders already wear).
- D1 (the simulator) and the 2026-12-09 rows 11 (empty pad) and 13 (long callout label) stay Deferred, as 03_FIX_LIST.md records.
- These side findings were reported and left alone, with no code change: the Comms Dial's fade exemption is not ratified in ARCHITECTURE Documented deviations and needs an owner ruling; the WM-F1 and MS-F1 probe values in docs/forever-probes.md are blank; the preview plan's bake still writes the live last pick.
- docs/module-map.md has no rows for tests/test_round8_sets.lua or tests/test_fade.lua. This gap predates the run and was left alone.
- SD-FIN-08 (b4a09a8) checked claim by claim against the code. Nothing it introduced is wrong, so there is no SD-FIN-08-FIX commit. Verified: locale line counts (enUS.lua 898, enUS_Settings.lua 967); the 1000-1500 line band holds 14 files with the stated counts; 68 compat shims across 66 table rows, with the PlayerRole/AutomaticRole and RoleOverride/SetRoleOverride pair rows, and every shim documented; WorldMarkerCommand and ClearWorldMarkerCommand exist; kit revision 76 (tests/_kit mock_base.lua:344, README.md:870); migration steps 25 and 26 call MigrateLibrarySets plus MigrateShippedMacros/MigrateShippedVariants (modules/Library_Migrate.lua:662,698); the Pull in 10 /countdown 10 macro and the In Group / Solo wordings; the library-only sets (Leader tools, Loot and status, Focus and assist, Social) skip surfaces in seed and Restore (modules/Library.lua:904,978,1030); Variants.Choose in Surfaces.Slot, the rebake via the PreClick hook, and the combat hold; the popup DRAFT fields include variants, worldMarker, macro and cooldown; the popup's bus handlers (LIBRARY_CHANGED drops the draft when its group or callout is gone, PROFILE_CHANGED cancels, SITUATION/TEST_MODE refresh What it sends); PreviewWindow's PROFILE_CHANGED and LIBRARY_CHANGED receivers; the Widgets fade members in core/WidgetsSetup.lua; the Diagnostics Cooldown line (default=, restrictedClock=, cooling=); BakeActions order Line, emote, ping, marker, world marker, macro (six kinds); the Macro deviation row exists in ARCHITECTURE Documented deviations; the six new test suites exist; GitHub #1/#3/#8 closed and #2 closed state:will-not-do on 2026-12-13.
- Remaining drift it missed (flagged, not fixed): docs/settings-panel.md:503 '**The four actions** ... A callout holds up to four actions ... the Line, the emote, the ping, the marker' is out of date. There are now six actions (world marker R8-QC1 and Macro QC-8), and the order in modules/Bake.lua B.BakeActions does not match the list.
- Remaining drift (flagged): docs/scope.md:93 still lists 'countdown callouts' as out of scope, but the Raid set's Pull in 10 now ships a /countdown 10 macro (step 25, R8-QC2). Either reword it or note the shipped macro as the exception.
- Nit (flagged): README.md:82 was lengthened in place and is now well past the file's usual wrap width. It is cosmetic and the content is correct.
- README: Usage is 800 words (cap 1250). The two changed phrases ('a world marker, a macro, a cooldown'; 'several things at once') read naturally with no AI tells. The 'One press, four actions' showcase slide caption is the published slide's title, so it is left alone.
- Gate (roster clients retail+forever): Retail 2308 passed / 0 failed / 1 skipped / 2309 total; Forever (KA0S_KIT_CLIENT=forever) 2308 / 0 / 1 / 2309; ka0s-bounded luacheck 0 warnings / 0 errors in 206 files. Working tree clean.

**RangeMaster**

- S-1: in docs/smoke-tests.md the ANCHOR results table leaves ANCHOR-17..19 blank (:1195-1197), while each check's own line reads 'Result: pass (owner-marked 2026-12-16)'. '## Pending sign-off' (:1273 on) still lists rows the owner marked passed, such as FADE-1..9 at :1326. This is record drift from R9-SMOKE (73c50e1) and was left alone.
- S-2 (carried from 2026-12-14): modules/Anchors_Frame.lua:58's debug line says 'hidden until it appears' while a preview shows the container at its screen point. Debug console only, low.
- Context: the release since 2.0.0-release adds RM-10 (ElvUI/SUF), RM-14 (spell chip list editor), several LibKa0s re-vendors and the FF-2 fade. RM-10 and RM-14 were re-looked on 2026-12-14 and all four of those rows landed and still hold. The fade is the only feature since 2.0.0-release that no earlier re-look covered.
- FIXED (f562b85): docs/scope.md, introduced by SD-FIN-08, said 'Everything above shipped in 2.0.0 (2026-12-13)', but the paragraph above it names the ElvUI and Shadowed Unit Frames providers (RangeMaster#10, commit 83fedd4). Those were built after the 2.0.0-release tag and are not released yet; ARCHITECTURE.md says they are unreleased, and the README's 2.0.0 row names only Blizzard and EllesmereUI frames. The line now carves them out.
- VERIFIED: compat shim count 26 by the documented grep. That is 4 client-routing shims plus 22 of the addon's own, matching 'twenty-two below'. PlayerClassName is shim 23. IsInInstance and IsInGroup exist at core/Compat.lua:339/348. The module-map row and the ARCHITECTURE Conditional row match.
- VERIFIED: the ARCHITECTURE unreleased list (RM#10 ElvUI/SUF, RM#14 per-class chip list, LibKa0s#98 fade on General > Window) is in 2.0.0-release..HEAD. settings/General.lua has the Window tab.
- VERIFIED: data-flow.md CM.Create stores no spell list and the chips resolve through CM.SpellChips to the class seeds (modules/ContainerManager.lua:220-231, 271-276).
- VERIFIED: settings-panel.md stand-in fade (TS2-2, commit 3f22ba6) matches modules/Container.lua. 'TS-2' follows data-flow.md's own citation of the 2026-12-16 re-look.
- NIT (not fixed): settings-panel.md says 'an All nameplates container's stand-in'. The code (NS.CM.IsPlates) also gives a stand-in to an 'All nameplates except target' container. Wording such as 'a nameplates container's stand-in' would cover both.
- NIT (not fixed, predates the change): ARCHITECTURE.md's module-map summary lists General's 'Window and Presets tabs' and leaves out Master controls and Skin. settings/General.lua has four tabs: Master controls, Window, Presets, Skin.
- README: not edited by SD-FIN-08. Usage is 1068 words (cap 1250). No em dashes or stock AI vocabulary found.
- Upstream (LibKa0s): LibKa0s (enhancement, not a defect): the WidgetsFade fader (minor 1) has no completion callback (an onHidden in spec, or fader:OnHidden). A pooled display that must fade out before it goes back to its pool has to hook its own root's OnHide. TS-2 uses that local route and does not wait on this.
- Upstream (LibKa0s): WowAddonStandards (wording, for the next harvest): preview-mode's 'A display fades in and out' could say in words that a display's marker (strip, tagged handle or in-text tag) stays on it through the fade-out that ends a test or sim mode. The marker rule already binds this, but a host can meet the fade rule and still miss it, as RangeMaster did.

**TradeCraft**

- The R9-TC4 chooser is not routed through the fader: PCW.Show and PCW.Hide (modules/ProfessionChooser.lua:229, :241) call bare frame:Show() and frame:Hide(). This breaks standalone-windows 'Fading in and out' (anti-pattern #134); R9-TC4 landed after FF-2. For /dev-copilot:review.
- The test-opened Recipe tree's hide lands at once (NS.HideNow, RecipeTree.lua:475), but the fade rule names test mode among the hides that fade. This was FF-2's recorded decision, and no Documented deviations row ratifies it.
- The recipe row menu's 'Add to shopping list' (R9-TC1) adds to the real list while test mode shows the sample shopping window, so the add stays invisible until test mode ends. This is a consistency question, not a safety one.
- Carried from 2026-12-14: the Shopping List's minimize mark writes shop.minimized under test mode, and the tracker's test strip has no end mark.
- TS-8 (carry-over from 2026-12-14's TS-6, vendor price as plain text on the tree row and tooltip): left DEFERRED as 03_FIX_LIST records, an older renderer unchanged by this release.
- TS-9 (carry-over from 2026-12-09's TS-14, invented thresholds on the card sample): left DEFERRED as recorded.
- Side finding, left alone because it was not approved: smoke row WAY-3 ('Arrow off') still names the retired 'Show the waypoint arrow' row, which R8-TC3 replaced with Show waypoints with. It needs the same rewording TEST-3 got.
- Side findings carried from 03_FIX_LIST, left alone: the chooser's Show and Hide skip the fader (anti-pattern #134); the test-opened tree's quiet hide has no Documented deviations row; the recipe row menu acts while test mode is on; the shopping list's minimize mark writes while test mode is on; the tracker strip has no end mark.
- I checked every claim the SD-FIN-08 commit (4249b70) changed against the code and found no errors, so I made no fix commit.
- docs/compat-layer.md: the 7 new rows match core/Compat.lua in behaviour and fallbacks. They are ModifyMenu, EllesmereProfessionsAvailable (with the euiHeld pcall and secret handling), EllesmereTabs, SetEllesmereTabs, CaptureEllesmere, EllesmereProfessions and ReloadUI.
- docs/message-bus.md: the new SHOP_ADD / TRACK_ADD senders are correct. They are TreeNav.MenuRows through send(msg, id), which sends qty 1, and RecipeList.OnRowMenu, which sends qty 1 under R9-TC1.
- docs/debug.md: the 4 probe states match modules/Probe.lua lines 174-185 (hover poll, Recipe row menu, EllesmereUI profession restyle, Profession window choice). docs/forever-probes.md has P15 and P16.
- Smoke counts are correct: docs/smoke-tests.md has 205 Result lines and 65 are passed (11 on 12-07, 12 on 12-10, 2 on 12-13, 1 on 12-14, 39 on 12-16), which leaves 140 pending.
- DEPENDENCIES.md and docs/scope.md match modules/ProfessionChoice.lua: the profile key profession.owner defaults to 'ask' in defaults/Profile.lua, and the only write is EllesmereUIDB.professionTabs.
- README: Usage is 1228 words, under the 1250 cap. It has no em dashes and no AI-tell words. The rewritten claims I checked hold: AH appears only on Gathered tags (modules/ReagentBadges.lua line 231), the chooser is asked once per profile, and the PREVIEW band, test mode and waypoint behaviour all match. The diff only drops some detail; it adds nothing wrong.
- Drift the commit missed, flagged but not fixed (it predates the commit): in docs/data-flow.md the PLAYER_REGEN_ENABLED row lists handlers in the order MatsBar, Badges, Tree, Shopping, Choice. The dispatcher in core/TradeCraft.lua runs them in NS.FEATURE_EVENTS order, which follows the TOC load order: ReagentBadges (toc line 114), TreeView (142), MatsBar (157), Shopping (172), ProfessionChoice (180). So the real order is OnBadgesRegen, OnTreeRegen, OnMatsBarCombat, OnShoppingRegen, OnChoiceRegen. The new OnChoiceRegen entry is correctly last.
- Minor, flagged only: the README no longer says that everything else is on the addon's page under Settings > AddOns. Nothing it says is wrong because of this.
- Upstream (LibKa0s): None new. The 2026-12-14 upstream item (a test-mode marker on lib.Fold) shipped as spec.marker in LibKa0s v1.134.0, and FF-3 adopted it. TS-1 uses the library's TestStrip as it stands.

**WhatGroup**

- SF2-1: the Result line of smoke row TEST-13 (the sample leader Mockshield-Mockrealm) is still blank in docs/smoke-tests.md, although R9-SMOKE (fa928c4) marked the checks since 2.0.0-release as passed. TEST-18 checks the same leader string. Only the owner can mark it.
- SF2-2: FADE-3 runs the double toggle through the Show window binding, which shows the real capture or No data rather than the sample. The row is fine as written; this is only a note on what it exercises.
- Rows 11 and 14 (the long title and long instance path at width 320), deferred by 2026-12-09, were closed by 3d9cafc (TS-3 plus LibKa0s#135 TS-SF-1). The matrix rose from 50 to 65 rows: 47 covered by T or P, 6 M only, 6 K only, 3 gaps, 3 n/a. With the approved rows done it would be 49 / 6 / 7 / 0 / 3.
- TS2-4 (sparse sample with Leader nil): DEFERRED for the owner per 03_FIX_LIST.md (old, unchanged K-only path)
- TS2-5 (held state word `raid`): DEFERRED for the owner per 03_FIX_LIST.md
- TS2-6 (long sample with playstyleString): DEFERRED for the owner per 03_FIX_LIST.md
- Inventory and badge were regenerated only in the TS2-3 commit, not in the TS2-1 and TS2-2 commits as testing.md's same-change rule asks; the plan put them in TS2-3
- Side findings left alone: SF2-1 (TEST-13 Result blank), SF2-2 (FADE-3 vehicle note)
- All SD-FIN-08 claims check out against the code. The Window tab is spliced before the first Appearance row in settings/Panel.lua:279-287, so the tabs run Master controls, Notifications, Window, Skin, Keybindings, and the three FadeRows labels match. The `test sparse`, `test long` and `test notify [sparse/long]` verbs match settings/Slash.lua:372-401. The amber preview strip is FrameLayout.lua's STRIPS.previewStrip. W.RegisterFade is in core/WhatGroup.lua:382 and W.Fader, FadeShow, FadeHide and FadeShown are in modules/Frame.lua. The README's skin-window claim holds: libs/LibKa0s/OptionsSkinPicker.lua:1274 fades the window in with FadeShow. The smoke index has a Window fade theme (FADE-1 to FADE-8). Frame.lua is 1368 lines and is still the largest authored file. test_real_name comes after test_testmode in tests/run.lua and runs under T.guardRealName, and it covers the join-notice chat. The frame.md#fade and settings-panel anchors resolve.
- Drift it missed (not fixed): in docs/module-map.md, the settings/Slash.lua row says the host `test` verb is bare/on/off plus `test notify`. It leaves out `test sparse`, `test long` and the `notify [sparse/long]` argument.
- Drift it missed (not fixed): docs/slash-dispatch.md:89 names only `/wg test notify sparse` in the notify prose. It leaves out `notify long`, although the table cell header lists `[sparse/long]`.
- README Usage is 811 words, under the 1250 cap. The changed README sentence reads plainly and has no AI tells.
- Gate (retail is the only roster client): lua tests/run.lua passed 1209, failed 0, skipped 1 (1210 total). luacheck reported 0 warnings / 0 errors in 81 files. The working tree is clean.


## Addendum (2026-12-17): `--jobs` in every addon

Owner: "fix the --jobs auto failures in all addons". Workflow `wf_8676c6f3-90a` (`plan-data/jobs-fix.js`): one fix agent per addon
(single-suite shard sweep plus `--jobs` 2-7 and auto on each roster client) and an independent verifier (serial, `--jobs` 2-16 and
auto, the full sweep). A green `--jobs auto` run alone proves little: auto picks a different N under load.

| Addon | Root causes fixed | Commits | Verify |
|---|---|---|---|
| AbsorbTracker | 3 | 3 | PASS |
| AuraMaster | 0 | 1 | PASS |
| BankLedger | 5 | 2 | PASS |
| CharacterLedger | 6 | 6 | PASS |
| CombatTrail | 0 | 1 | PASS |
| ConsumableMaster | 0 | 1 | PASS |
| DropWatcher | 0 | 1 | PASS |
| ItemSearch | 0 | 1 | PASS |
| KickCD | 0 | 1 | PASS |
| LibKa0sSkinTester | 0 | 1 | PASS |
| MultiMeters | 0 | 1 | PASS |
| OutfitterReborn | 0 | 1 | PASS |
| PanelMaster | 1 | 1 | PASS |
| PartyFrameEnhanced | 1 | 2 | PASS |
| PremadeGroupsFilterExtension | 0 | 1 | PASS |
| PrettyChat | 0 | 1 | PASS |
| QuickComms | 0 | 1 | PASS |
| RangeMaster | 1 | 2 | PASS |
| TradeCraft | 0 | 1 | PASS |
| WhatGroup | 0 | 2 | PASS_AFTER_FIX |

CharacterLedger JOBS-1 is an addon fix: a first detach or merge skipped its fade-in (smoke SM-JOBS-1, added by the lead as JOBS-7).
LootHistory was fixed earlier (LH-JOBS). Lead gate after the run: all 21 green on every roster client, luacheck 0/0.

## Addendum (2026-12-17): OutfitterReborn, a slot click opens its flyout (OR-CF)

Owner request: a left-click pick-up on a sheet slot also opens the slot's flyout; ruling: always on, out of combat, both clients,
"should not affect any functionality in combat or later". This reverses #4's slot-click open, so it is built without calling any
Blizzard flyout function: while a filled slot is hovered, the slot's own arrow is armed (hit rect over the slot, level above it on
Forever, mouse-click and motion propagation), so one hardware click reaches both Blizzard handlers. Forever probes (owner, 2026-12-17):
P1 APIs exist; P2 opens locked; P3 drag, right- and shift-click unchanged; P5 `issecurevariable` clean on every flyout key; P4 FAILED
(the propagate setter is protected in lockdown), so the arrow disarms at `PLAYER_REGEN_DISABLED` and never calls a setter in lockdown.
Retail assumed the same (owner). An independent review found no lockdown path; its two medium findings (a pending disarm lost at a
stand-down; the Forever level restore) were fixed. Built in a worktree, cherry-picked onto this branch (5 OR-CF commits). Smoke:
OutfitterReborn `docs/smoke-tests.md` section 46, CF-1 to CF-9, plus T-1a and OR4-1 re-opened.


## Addendum (2026-12-17): sync docs after the merge (SD-FIN-09)

Owner: "do a sync docs on all repos that have changes since the last sync docs". 20 addons on `feat/2026-12-17-sync-docs`
(LootHistory had no change since SD-FIN-08). Workflow `wf_d0a1fa47-8ab` (`plan-data/sync-docs-09.js`): sync, then an independent verify.

| Addon | Sync commit | Files | Owner-reserved | Verify |
|---|---|---|---|---|
| AbsorbTracker | `b3c1fd1` | 4 | 0 | PASS |
| AuraMaster | `34aaf34` | 5 | 1 | PASS |
| BankLedger | `1b3e708` | 4 | 0 | PASS |
| CharacterLedger | `6fc58f1` | 3 | 5 | PASS |
| CombatTrail | `394406e` | 3 | 8 | PASS |
| ConsumableMaster | `19b9f62` | 4 | 1 | PASS |
| DropWatcher | `85c39f5` | 2 | 0 | PASS |
| ItemSearch | `e614ce9` | 2 | 0 | PASS |
| KickCD | `8563a87` | 2 | 4 | PASS |
| LibKa0sSkinTester | `ec1a0db` | 2 | 1 | PASS |
| MultiMeters | `e697b58` | 4 | 5 | PASS_AFTER_FIX |
| OutfitterReborn | `77758d39b7446afa80da7f2a60730b61c41394e3` | 5 | 3 | PASS |
| PanelMaster | `b37bc33` | 3 | 2 | PASS |
| PartyFrameEnhanced | `14f2917` | 3 | 6 | PASS |
| PremadeGroupsFilterExtension | `bce05ea` | 4 | 1 | PASS |
| PrettyChat | `08e4028` | 6 | 0 | PASS |
| QuickComms | `980fc6b` | 5 | 3 | PASS_AFTER_FIX |
| RangeMaster | `8ff8e8a` | 4 | 1 | PASS |
| TradeCraft | `1a3ffbb` | 3 | 1 | PASS |
| WhatGroup | `3ffcdd0` | 1 | 0 | PASS |

### Owner-reserved items and missed drift (SD-FIN-09)

**AbsorbTracker**

- No drift was missed. Every file line count in docs/module-map.md matches the file on disk, and every referenced path exists. README.md is not in this diff.

**AuraMaster**

- docs/automated-tests/RESULTS.md: newest automated-test run is 20261210-233456, older than the 2.0.0-release tag (2026-12-13); regenerated at release by /dev-copilot:bump-version, reported only, not hand-edited
- Drift the commit missed (flagged, not fixed): docs/common-tasks.md:127 still says 'run the green gate plus python3 -m pytest -q tools/spell-research', which is now redundant because the gate defined at the top of the file already includes that pytest.
- Drift the commit missed (flagged, not fixed): DEPENDENCIES.md:52 calls luacheck 'the other half of the green gate', but the gate now has six checks: two clients, each also run with --jobs auto, plus lint and pytest.

**BankLedger**

- Flag (missed drift, not fixed): DEPENDENCIES.md:72 still says luacheck 'is one of the two commands that must pass before every commit'. The gate now has five commands. Suggested wording: 'one of the five commands' or 'the lint half of the green gate'.

**CharacterLedger**

- docs/forever-quirks.md:323 says forever-probes.md covers '(P1-P14)', but forever-probes.md now has P15 (CL-20). The line is inside the file's own quirks section, which sync-docs does not edit. Route it to /dev-copilot:wow-revendor-standards or the owner.
- modules/StatMeaning.lua:66 (M.Api) calls the paper doll's client readers by name through _G, outside NS.Compat. The calls are feature-detected, wrapped in pcall and refused on a secret value. Owner decides between a Documented deviations row and a move into core/Compat.lua. Carried over from SD-FIN-08.
- README.md:125 Version History still has only 2.0.0. Rolling the post-release work into it, including the JOBS-1 first-fade fix, is /dev-copilot:bump-version's job at release.
- docs/automated-tests/RESULTS.md: the newest row is older than 2.0.0-release (2026-12-13). The file is generated and gets regenerated at release by bump-version; it was not hand-edited.
- docs/module-map.md has no per-file rows for tools/trainer_probe/*.lua (checks, cmangos, era, io, pfquest, questiedb, report). The directory is named at docs/module-map.md:122, which may be deliberate grouping. Owner's call.
- Flagged, not fixed (nit): the code comments on both f:Hide() calls cite FF-2, while module-map cites JOBS-1. Both IDs exist (FF-2 is the fade feature, JOBS-1 the hidden-build fix), so this is a minor inconsistency, not an error.
- Flagged, not fixed (nit): DEPENDENCIES.md names only nproc, but cpuCount falls back to `sysctl -n hw.ncpu` when nproc is missing. This only matters off Linux.

**CombatTrail**

- settings/General.lua:4 - stale header comment 'with the global font scale under it'. Global font scale was retired by schema step 13. Needs a comment-only fix, not applied.
- settings/General.lua:177 - stale comment 'The global font scale is this addon's own row'. That row is gone (step 13).
- defaults/Profile.lua:131 - stale comment 'and the global font scale (General > Look and skin)'. The key was retired by step 13.
- modules/Style.lua:436-438 - the doc comment names modules/LogTable_View.lua as a caller of Style.ScaledFont, but nothing calls it. The comment names a caller that does not call.
- core/WidgetsSetup.lua:109 - the comment describes strip docking 'while the title bar is hidden', but the title bar can no longer be hidden (step 14). Ambiguous, left for the owner.
- docs/smoke-tests.md:177 (SM-CT-H17), :210 (SM-CT-LG7), :639 (SM-CT-RM95) - expected title-bar mark orders were written before the minimize mark existed. These are owner smoke rows, not edited.
- README.md Version History lists only 2.0.0. The post-2.0.0 work is undocumented there; /dev-copilot:bump-version writes it at release.
- docs/automated-tests/RESULTS.md: the newest row (20261210-233338) is older than the 2.0.0 release. The file is generated at release, so this is a finding, not a hand fix.
- Flag only, not fixed (nit): docs/testing.md:13 still says '-j auto' splits the suite 'across one worker per CPU'. The kit also caps the worker count at the number of suites (framework.lua:665, math.min(jobs, #suites)), and the memory cap applies to any N, not just auto. Minor drift; the wording is not wrong for auto on a typical machine.

**ConsumableMaster**

- Comment-citation scan: none in this repo. Every unresolved path is a reference into another repo or upstream: core/SlashCommands.lua:16 (KickCD core/KickCD.lua), modules/MacroBarButton.lua:308 (KickCD modules/IconGrid_Render.lua), settings/StatPriority.lua:484 (MultiMeters settings/ColumnBlocks.lua), core/Compat.lua:22/94, settings/SchemaStub.lua:6 and core/SkinSetup.lua:327 (LibKa0s docs/api), tests/run.lua:15/17 (says 'was tests/harness.lua' / 'was tests/loader.lua'), and core/SkinSetup.lua:151 (a CommonTasks bundle). None is reported as drift
- Drift it missed (flagged, not fixed): docs/testing.md '## The green gate' still says 'Two gates guard every change', and its table lists only the headless runs and lint. It leaves out `python3 -m pytest -q tools/seeds`, which CLAUDE.md and DEPENDENCIES.md count in the commit gate.
- Drift it missed (flagged, not fixed): DEPENDENCIES.md section 4 'Am I set up correctly?' runs only the two plain suite runs in its command block. The --jobs auto runs appear only in the prose below it, so that block does not show the full six-command gate.

**DropWatcher**

- Missed drift, flagged and not fixed: docs/testing.md line 5 still says 'All three MUST pass before every commit', but the gate block under it now lists five commands. Those are Retail, Forever, both again with --jobs auto, and luacheck. CLAUDE.md also adds `python3 -m pytest -q tools/seeds`. JOBS-1 introduced this mismatch, so it is not an error in the SD-FIN-09 diff.

**ItemSearch**

- No drift missed: every other place that restates the gate (docs/testing.md) already carries `--jobs auto`. The README Tests badge (593/593) and docs/test-cases.md match the run. README Usage is 794 words, within the 1250 cap.

**KickCD**

- modules/IconGrid.lua:889 COMMENT CITATION: the comment refers to a bare 'ARCHITECTURE.md *launcher*'; the file is docs/ARCHITECTURE.md. Comment-only fix; the owner must confirm it (carried from SD-FIN-08).
- modules/Sim.lua:202 COMMENT CITATION: the same bare 'ARCHITECTURE.md *launcher*' reference. Comment-only fix; the owner must confirm it (carried from SD-FIN-08).
- KickCD.toc:83 and core/FadeSetup.lua:127 stale comments: both say modules/Castbar.lua attaches its fader, but the attach is in modules/Castbar_Frame.lua. The paths resolve, so the mechanical check does not flag them; the owner must supply the replacement text (carried from the 2026-12-16 re-look).
- README.md Version History: no row yet for the work since 2.0.0-release. /dev-copilot:bump-version writes that row at release (carried from SD-FIN-08).
- Flag, not fixed (missed drift): DEPENDENCIES.md:53 calls luacheck 'half the green commit gate', but the gate now has six commands.
- Flag, not fixed (missed drift): docs/validate-seeds.md:243 (## Gate) says the first two commands are CLAUDE.md's green gate. It lists only the Retail suite and luacheck, while the gate also has the Forever run and the two --jobs auto runs, and the seeds unittest (its third command) is part of the gate too.

**LibKa0sSkinTester**

- docs/automated-tests/RESULTS.md:51 is generated and stale. Its newest run is 20261210-233424 (996 cases), which predates the 2.0.0 release of 2026-12-13; HEAD has 1024 cases. It must be regenerated at the next release by /dev-copilot:bump-version, never edited by hand.

**MultiMeters**

- MultiMeters.toc:197: the TOC comment says 'The simulator's five scenarios', but there are six (dungeon, raid, wipe, zone, ranks, contexts). The count is wrong in a code comment, which sync-docs may not edit.
- modules/SimWorld.lua:62-63: the comment still names the '12.0.5 Map table'. The TOC is on 120107, and the ids were re-checked offline against 12.1.7.71423. Only the build number in the comment is stale (comment-only, owner's call).
- docs/ARCHITECTURE.md:434: a row in the Documented deviations register still names 'Windows > Header > Controls and Button style', but the Button style tab was merged into Controls. Left alone because it is ratified register text.
- docs/data-flow.md:30: the diagram says 'core/Compat.lua (14 guarded shims, no logic)', but Compat has 39 shims, 8 of them meter shims. It is unclear which figure was meant.
- docs/ARCHITECTURE.md:68 area: 'a seam like the other six', but the core seam list names eight (ten counting EnvSetup and SimSetup). Ambiguous, so left unedited.
- Drift flagged, not fixed: tests/_kit/framework.lua:460 says --shard is 'Set by the driver on each child; not for hand use', but docs/testing.md (JOBS-1) and now docs/common-tasks.md tell contributors to run `--shard I/N` by hand as the isolation check. It works, but a shard prints the __KIT_SHARD count line instead of the human summary. This is a kit-comment matter for LibKa0s; libs/ and tests/_kit/ are off-limits here.

**OutfitterReborn**

- docs/automated-tests/RESULTS.md: the newest run, 20261210-233427, is older than the 2.0.0 release. It is a generated record, so it waits for /dev-copilot:bump-version (carried from SD-FIN-08).
- docs/scope.md:17: '77 shipped triggers' wording, while neither client offers all 77 (carried from SD-FIN-08, left for the owner).
- Comment citations: the path scan found no real hits in the new OR-CF code or anywhere else. Every unresolved path names another repo or an upstream fork file (LibKa0s docs/api/*, Ka0sAddonsCommonTasks docs/2026-*, Chonky/CCS core/styles.lua and core/utils.lua, DpsRace core/DpsRace.lua and modules/Style.lua, AuraMaster settings/Layout.lua, SkillMaster tests/test_no_foreverdb.lua, the fork's Outfitter*.lua) or a deliberately removed file named in a 'red under' line (tests/test_missing_items.lua:203 core/ForeverDBSetup.lua). None needs a correction.
- Flag (not fixed, unverified): the window.drawer row says that with the drawer off a slot click opens a flyout only where Blizzard shows the arrow '(the Equipment Manager pane)'. That pane note comes from the Retail source. On WoW Forever, which F-UI frames show the arrows with the drawer off was not checked here, so the parenthetical may be Retail-only.

**PanelMaster**

- README.md:106 slash parity, older than this change: NS.COMMANDS (settings/Slash.lua:455) has version, get, list, reset, resetall and delete, which the README never names. The README points readers to `/pm help` for the full list and must not carry a command table, so nothing was changed. Owner decides whether any of these needs prose.
- Comment citations: none actionable. The mechanical scan's hits are retirement history or cross-repo paths, not stale citations. Examples: modules/DebugLog.lua at core/DebugLogSetup.lua:5,134 and tests/test_libka0s.lua:115; core/PerfSetup.lua at tests/test_disabled.lua:33; tests/test_layout_cap.lua at tests/run.lua:119; the LibKa0s docs/api/* paths; the SunnArt upstream files in modules/SunnArt.lua. No comment edits made.
- Drift the commit missed (flagged, not fixed): docs/testing.md:34 'nothing in the two commands above can tell the difference' refers to the gate block, which now holds five commands. It should say 'the commands above' or 'the five commands above'.
- Minor drift (flagged, not fixed): CLAUDE.md:42 'neither of the other two can see a stale vendored copy' was written when the gate was tests plus lint. With five gate commands now, 'neither of the others' (or 'none of the five') reads more accurately.

**PartyFrameEnhanced**

- docs/smoke-tests.md:5: the intro names the headless gate as `lua tests/run.lua` plus luacheck only (no Forever run, no --jobs). It is loose prose in the owner's smoke doc, so it was left alone
- Carried from SD-FIN-08 and still open: docs/ARCHITECTURE.md:421 (## Taint Notes is about 60 lines, the trigger for splitting out a Tier 2 docs/taint.md, which would be a new doc)
- Carried from SD-FIN-08: docs/ARCHITECTURE.md:363, docs/midnight-quirks.md:345-346 and :456, docs/forever-quirks.md:286 and :331 still say 'unmeasured' although the matching smoke checks are owner-marked passed. Whether that counts as measured is the owner's call
- Carried from SD-FIN-08: docs/smoke-tests.md:356, the DIAG Result reads '(owed, AD-79-PFE)'. Only the owner edits Results
- Carried from SD-FIN-08: the README Version History has no entry for the post-2.0.0 work. /dev-copilot:bump-version writes it
- Comment citations: none to correct. The only comment added since SD-FIN-08 (tests/test_targetframes.lua:483-484) cites no path or symbol
- Flag (not fixed): docs/smoke-tests.md:5 still names the headless gate as only `lua tests/run.lua` + luacheck, omitting the KA0S_KIT_CLIENT=forever run and the --jobs auto runs.

**PremadeGroupsFilterExtension**

- Comment citations: no actionable hits. Every unresolved path in a comment names a file in another repo (PGF's own source in core/PGFBridge.lua, modules/EnvInject.lua, tests/pgf_fake.lua; Blizzard's SharedUIPanelTemplates.xml; LibKa0s tests/test_header_band.lua and tools/prune-icons.lua; Ka0sAddonsCommonTasks bundles) or a file that was deliberately removed and is named as removed (core/SkinSetup.lua:75 and tests/test_skin_eui.lua:4 for modules/EUISkin.lua and core/EUIBridge.lua; tests/perf.lua:13 and tests/test_setup.lua:114 for core/PerfSetup.lua, under the exemption). None were edited.
- Searched the repo docs for missed drift: every place that states the gate now includes the --jobs line. The other `lua tests/run.lua` mentions (realm-map-maintenance.md, testing.md's suite table, --list and --shard) refer to running the suite and are not gate statements. The diff touched no README prose and no Usage section.

**PrettyChat**

- No missed drift found. Every doc that lists the gate (CLAUDE.md, DEPENDENCIES.md, docs/testing.md, docs/validate-seeds.md, docs/common-tasks.md, docs/ARCHITECTURE.md) now includes the --jobs auto runs.

**QuickComms**

- docs/ARCHITECTURE.md ## Documented deviations: the Comms Dial's exemption from the FF-2 fade is not ratified there. Its stated reason does not hold for test mode or Preview as (modules/Dial.lua:437, modules/Dial_Secure.lua:379). The owner must choose between a deviation row and routing the dial through the fader (carried from the pre-release report)
- docs/forever-probes.md: the Result lines for WM-F1 and MS-F1 are blank, but smoke marks them pass. Only the owner can supply the probed values
- Comment citations, all pre-existing and comment-only, owner to confirm. Each path does not resolve in this repo but points at another repo, a Blizzard source file or a retired file the comment itself calls retired. Examples: core/Compat.lua:9 docs/api/Compat/version-1-docs.md (LibKa0s); modules/Pad.lua:27 modules/Window.lua; modules/Pad_Layout.lua:5,10 modules/IconGrid_Layout.lua and core/MacroBarModel.lua (other addons); modules/Preview.lua:11 core/DropWatcher.lua; modules/SendEngine.lua:18 modules/MacroBarButton.lua and MacroManager.lua; settings/ModalWindow.lua:43 settings/CalloutPopup_Skin.lua (retired); core/WidgetsSetup.lua:20 modules/IconGrid_Handle.lua; tests/skin_surfaces.lua:11 tests/fixture_skin_switch.lua; tests/test_icon_browser.lua:8,92; tests/test_skin_windows.lua:725 tests/test_header_band.lua; tests/test_skinsetup.lua:139 core/EUIBridge.lua (retired). The SD-FIN-08 verification already judged these as cross-repo or historical, so none is a mechanical hit to apply
- FLAG (not fixed): README.md:46-48 still has the showcase slide caption and alt text 'One press, four actions'. A callout now holds six actions. The slide is an uploaded CurseForge image, so the next showcase run should change it.
- FLAG (not fixed): docs/module-map.md's Tests table is not exhaustive. These 18 suites have no row of their own and are covered only by the tests/test_*.lua catch-all: test_autothank_testmode, test_bus, test_database, test_diagnostics, test_disabled, test_edit_preview, test_emotes, test_harness, test_identity, test_launcher_skin_entry, test_probe, test_profile, test_reports, test_setup, test_title_bars, test_tooltips, test_variants, test_vendor_sync.
- FLAG (minor): tests/run.lua already shards by default (jobs = "auto"), so the plain `lua tests/run.lua` gate lines are sharded runs too. The extra explicit --jobs auto lines repeat them, though docs/testing.md documents it the same way.

**RangeMaster**

- Comment-citation check: no actionable hits. Every unresolved path token is a cross-repo reference: LibKa0s docs/api/* and docs/releasing.md, AppelSwingsForever Bands.lua, RangeLens.lua, EllesmereUI/ElvUI/SUF files, MultiMeters settings/ColumnBlocks.lua, AuraMaster settings/PresetPicker.lua, LibKa0s tools/prune-icons.lua, standards ADDONS.md. The rest are symbol uses (Loader.tocFiles) or resolve under libs/, tests/_kit/ or docs/seed-research. Nothing needs owner confirmation.

**TradeCraft**

- README.md:149 slash parity is ambiguous: the README's Usage names 14 of the 25 NS.COMMANDS verbs (settings/Slash.lua:31) and sends the rest to `/tc help`. Missing are config, hide, disable, list, get, set, reset, resetall, probe, perf and version. Every one is covered in docs/slash-dispatch.md and ARCHITECTURE.md, and Usage is already at 1228 of its 1250-word cap, so adding them is the owner's call.

