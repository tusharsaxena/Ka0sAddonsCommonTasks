# Addon polish 2026-12-09: side findings

These are things the run noticed but did not fix, or fixed outside the phase that found them. They are listed by
addon, most severe first. The full wording and evidence for each one is in
`plan-data/side-findings/<addon>.md`. Library and standard gaps are not here: they are in `GAPS.md`.

**None of these was filed on GitHub.** The run's ruling was no GitHub writes. Where a finding says an issue is
owed, filing it is your call (see `OWNER_CHECKS.md`).

Severity: **medium** blocks a release or changes behavior a player sees. **low** is a wording, doc or minor
behavior problem. **nit** is cosmetic. Rows marked closed were fixed later in the run and are kept for the record.

Sixteen rows, plus DropWatcher's two CCN 16 functions, blocked the next release tag when this file was first
written. They were: AuraMaster S-6, BankLedger BL-AT-1 to BL-AT-3, CombatTrail AT-1, ConsumableMaster AT-1, ItemSearch
IS-SD-5, LootHistory AT-1, MultiMeters MM-AT-1, PanelMaster S-3, PremadeGroupsFilterExtension PGFE-SD-1, RangeMaster
AT-1, TradeCraft AT-1, and WhatGroup AT-SF-1 and AT-SF-2. **All of them are now closed** by the release-gate step
(RG); see 99_REPORT.md, P6. The per-addon files in plan-data/side-findings/ mark them "closed (RG)".

## AbsorbTracker

| ID | Finding | File:line | Severity |
|---|---|---|---|
| S-8 | Perf `appearancePass` rose from 146.3 to 436.2 bytes/pass against a 442 ceiling, leaving 5.8 bytes of headroom. The likely cause is DragHandle ApplyLevel tables coming back onto the path (untested). Find it, then justify or remove it. | tests/perf.lua:271 | low |
| S-6 | Reset all settings unlocks the bars and starts the preview, because the shipped default is unlocked. The standard is silent on this, so it needs your ruling. | defaults/Profile.lua:119, tests/test_helpers.lua:544 | low |
| S-1 | General's Defaults resets `skin.pickerSeen`, so the first-run skin picker comes back. Fix by adding it to `resetExempt`. Do it once across the collection, together with RangeMaster S-1. | settings/General.lua:486, settings/Schema.lua:401 | low |
| S-4 | When the sim stops for a stand-down, a lock toggle or a second hold, the reason is always "preview", so a stand-down prints "the bars were released". The behavior is correct and only the reason word is off. | modules/Sim.lua:170, core/Lifecycle.lua:92 | low |
| S-3 | The localization-§1 deviation row in docs/ARCHITECTURE.md is stale. It misses three enUS keys: the sim strip text, the sim help text and the perf refusal line. Compliance is unaffected. | locales/enUS.lua:70, locales/enUS.lua:103 | low |
| S-7 | Three comments give wrong appearance-key counts. There are 27 keys and 28 writes. The assertions themselves are right. | tests/test_units.lua:135, :155, :175 | low |
| S-2 | MultiMeters' General > Behavior performance row has no heading above Simulator, unlike AbsorbTracker's new Performance heading. It belongs to the MultiMeters repo, and G-46 later found MultiMeters compliant under "Meter data". | MultiMeters/settings/Schema_General.lua:243-264 | low |
| S-5 | G-06's "tension resolved by v2.129.0" note cannot go in the frozen settings-rework bundle. It is recorded in the re-vendor NOTES.md instead. | docs/settings-rework/2026-12-09/02_PROPOSAL.md:161 | low |

## AuraMaster

| ID | Finding | File:line | Severity |
|---|---|---|---|
| S-6 | `Preview.SetTestMode` (CCN 23) and `Anchors.UpdateTestStrip` (CCN 16), both added by the test-sim work, block the next tag. Fix: move the guards and predicates into locals. Behavior is unchanged and already covered by tests. | modules/Preview.lua:38, modules/Anchors.lua:1308 | medium, closed (RG) |
| S-3 | The Filters page draws subsection headings in the builder ("Where spell lists don't apply", "Which units", "Show in") over rows that declare no subgroup, which options-ui-§7 forbids. Fix: declare the subgroups on the rows. Nothing visible changes. The settings-rework approval asked for a GitHub issue. | settings/Filters.lua:965, :985, :992 | low |
| S-4 | Rows that only matter when a switch is on lack the options-ui-§21 "Needs <label>." tail. These are the Spark and Glow color pairs, the text Font blocks, glowIntensity, glowThickness, glowX/glowY and sparkWidth. Fix: one wording pass using OptionsCompose `needs` that also covers the hand-written rows. | settings/Bars.lua:108, :132; settings/Icons.lua:92; settings/Text.lua:397, :403 | low |
| S-5 | A malformed citation, "slash-commands-§ parity". You need to name the right section (slash-commands §1 to §8). | docs/superpowers/specs/2026-11-14-auramaster-presets-design.md:174 | low |

## BankLedger

| ID | Finding | File:line | Severity |
|---|---|---|---|
| BL-AT-1 | `Util.VisibilityAllows` is at CCN 16 after the BLS-2 combat-edge fallback, which blocks the next tag. Fix: move the inCombat resolution into a local helper. | core/Util.lua:335 | medium, closed (RG) |
| BL-AT-2 | `idChanged` is at CCN 18 because of dense `(x or {})[id] or 0` reads from BLS-1, which blocks the next tag. Fix: add a local `count(map, id)` reader. | modules/Ledger.lua:577 | medium, closed (RG) |
| BL-AT-3 | Lizard cannot read this test file (it finds 33 of 40 functions), likely because of function literals inside `ipairs(popups(function() ... end))` headers. This blocks the next tag. Fix: move them into named locals. | tests/test_confirm_combat.lua:215-243 | medium, closed (RG) |
| BL-LG-1 | docs/windows.md calls the step panel "Ka0s Bank Ledger - Simulation", but the code and SIM-1 say "- SIM". The fix is one phrase. | docs/windows.md:152, modules/Sim.lua:387 | low |

## CombatTrail

| ID | Finding | File:line | Severity |
|---|---|---|---|
| S-1 | "Global font scale" (`general.fontScale`) on General > Skin is read by no code, so its tooltip promises something that never happens. The lead recommends retiring it through a savedvariables migration rather than wiring it up. | settings/General.lua:216-219, defaults/Profile.lua:146 | medium |
| AT-1 | `Preview.Start` (CCN 17) and the "sample record carries a Combat Sequence" test (CCN 17) block the next tag. Pulling out a named helper in each should be enough, with no behavior change. | modules/Preview.lua:379-404, tests/test_preview.lua:280-314 | medium, closed (RG) |
| S-4 | "Show DPS HUD in combat" duplicates a "Show the HUD" choice. It is a candidate to fold into `hud.show` through a migration (a stored false under "auto" becomes "toggle"). | modules/Hud.lua:256-265, settings/General.lua:83-86, settings/Hud.lua:53 | low |
| SF-1 | The TOC's Retail interface is 120105, but live Retail is 12.1.7 (build 71368). This belongs to `/dev-copilot:wow-bump-interface`. | CombatTrail.toc:1 | low |
| SF-STD-1 | Five malformed standard citations with no section number (documentation-§, settings-§, locales-§, savedvariables-§, slash-commands-§) in the historical docs/superpowers plan and spec docs. You have to name the right targets. | docs/superpowers/plans/2026-11-10-v0.2-recon.md:588 | low |
| RM-1 | docs/settings-panel.md says the Combat Sequence filter chips are on by default, but `sequence.drawer.chips` and `sequence.window.chips` default to false. A one-word doc fix. | docs/settings-panel.md:538, defaults/Profile.lua:272-274 | low |
| S-2 | 7 settings sub-pages on Retail (6 on Forever), against options-ui-§4's five-page load-on-demand SHOULD. Nothing is owed: standard v2.129.0 retired that SHOULD (G-01). | settings/Schema.lua:215 | low (closed) |

## ConsumableMaster

| ID | Finding | File:line | Severity |
|---|---|---|---|
| AT-1 | Five functions are above CCN 15 and block the next tag: `SP.MigrateLegacy` 23, `TC.Get` 21, `eventStates` 20, `captureParse` 17, `BM.ResolveVisibility` 17. RESULTS.md says how to split each one. | core/SeedProbeStore.lua:88, core/TooltipCache.lua:719, core/SlashDump.lua:425, core/SeedProbeStore.lua:245, core/MacroBarModel.lua:83 | medium, closed (RG) |
| RV130-1 | The Force resync and Force rewrite macros buttons, ResetAllPriorities and the global reset (`/cm resetall`) print "in combat — ... deferred until regen.", but nothing is deferred: the act is just refused. Either change the wording to "not run" or make them really defer. | settings/General.lua:74, core/SlashCommands.lua:52 | low |
| SD-1 | The export `P._ResetState` has no caller. Delete it or give it a test. | modules/Poison.lua:337 | low |
| TS-side-1 / RV130-2 | docs/settings-rework/ was missing from the Documentation map. Resolved in 53c1e78. | docs/ARCHITECTURE.md:333-334 | low (closed) |

## DropWatcher

| ID | Finding | File:line | Severity |
|---|---|---|---|
| LG-SF-1 | The Sim host contract (H5) says destructive commands refuse during a sim session, but Reset all settings and `/dw resetall` don't check `NS.Sim:IsActive()`. This predates v1.130.0 and needs its own ruling. | settings/Schema.lua (Settings.EnsureResetPopup), settings/Panel.lua (showResetPopup) | low |
| DW-SR-1 | The upgrade glow's knob tooltips have no "Needs <row>." tails, because main spec and off spec share them. Fixing it means splitting about ten tooltips into twenty. | settings/SchemaRows.lua (Alerts > Upgrade glow rows) | low |
| DW-TS-1 | docs/settings-rework/ was missing from ARCHITECTURE.md's Documentation map. Fixed by the re-vendor's d29338f (G-23). | docs/ARCHITECTURE.md:274-279 | low (closed) |

## ItemSearch

| ID | Finding | File:line | Severity |
|---|---|---|---|
| IS-SD-5 | Diagnostics `search` is at CCN 21 (it was 12). Split it into one reader per report line before the next tag. | modules/Diagnostics.lua:53-77 | medium, closed (RG) |
| IS-SD-6 | Tooltip-hover allocation is up 34% cold and 19% warm since da73c74. Bisect the TooltipBlock port, the hovered-link badge and the recipes seam, then cut the allocation or record why it stays in docs/performance.md. | docs/automated-tests/20261209-191216/perf.txt | low |
| IS-SD-1 | The Sold by ranking comment says vendor stock is unavailable, but LibKa0s-ForeverDB now answers limited/stock. The comment also cites docs/known-limitations.md, which does not exist. Your choice: adopt the stock tier, or reword the comment. | modules/ItemSearchModel.lua:918-921 | low |
| IS-SD-2 | The reputation-discount comment cites docs/known-limitations.md, which does not exist. You need to name the right home. | modules/ItemSearchPrices.lua:19-20 | low |
| IS-SD-3 | Test-mock comments name Drop Watcher-only files that do not exist here, plus an undefined `Window.PlaceAbove`. The ItemSearch-side readers need to be named. | tests/wow_mock_search.lua:211, tests/wow_mock_collect.lua:3, tests/test_row_tooltip.lua:260 | low |
| IS-SD-4 | The README Screenshots section is a placeholder. That is a MUST once the addon is published, so screenshots are needed before the first CurseForge upload. | README.md:23-25 | low |

## KickCD

| ID | Finding | File:line | Severity |
|---|---|---|---|
| KC-AT-1 | The perf scenario count reads 0 in the 20261209-191814 bundle, because c6f6529's sixth column (book/iter) breaks the runner's five-field parse. Fix it in tests/perf.lua or upstream in the LibKa0s runner, never in tests/_kit/. Separately, spellPoll bytes per iteration rose from 1576.4 to 4992.2. Bisect c6f6529 to tell a harness-shape change from a real Retail allocation increase. | tests/perf.lua:407-411, tests/_kit/run-automated-tests.sh:469 | medium |
| RV130-1 | No KickCD row carries the options-ui-§21 "Needs <label>." tail, though every Cast bar row depends on Enable cast bar and the label font block depends on Show label. Composer `needs` was declined because it would only tail the composed rows. The proposal is one sweep over both pages' dependent rows. | settings/Castbar.lua:105, settings/Label.lua:98 | low |
| KC-SD-1 | The CS-00 quirks restamp (534191f) deleted KickCD's own "Empowered casts" section from docs/midnight-quirks.md, but the vendored catalog still cites it as its source. Restore it from 534191f^ with wow-revendor-standards, and check that commit for other lost sections. | docs/midnight-quirks.md:201-204, :327 | low |
| KC-G48-1 | Aimed at the standard. preview-mode's sentence "Unlocking or re-locking during a session neither stops it nor restarts it" reads as unconditional. KickCD takes the allowed refuse-while-unlocked branch and stops a session when the frames are unlocked mid-session. The standard should scope that sentence to hosts that let a session run while unlocked. | modules/Sim.lua:149-152, modules/IconGrid.lua:855-864 | low |

## LootHistory

| ID | Finding | File:line | Severity |
|---|---|---|---|
| RV130-SF-1 | Standard v2.129.0 says a toast must carry its TEST or SIM tag in its own text. LootHistory's sample toasts have no tag in their text and rely on a feed-level strip. The per-feed Test act also shows samples with no marker at all while test mode is off. Check in game first. | modules/ToastFeed.lua:201-207, modules/ToastSample.lua:147-151 | medium |
| AT-1 | Two functions are above CCN 15: `toggleTestPart` (16) and a test case (17). The release gate will refuse the next tag until both are split. | modules/ToastFeed.lua:387-406, tests/test_testdata.lua:637-663 | medium, closed (RG) |
| AT-2 | Three test files are near the 1500-line cap or past their re-check line (test_toast_content 1464, test_browser 1437, test_panel 1344), and seven perf scenarios have no bytes ceiling or scan pin. | docs/automated-tests/RESULTS.md (Complexity watch list), tests/perf.lua | low |
| SD-2 | The `wantedByProvider` memo deferral (R-10) can be decided now that tests/perf.lua exists. Add a scenario that measures it, then decide. | modules/AuctionPrice.lua:61 | low |
| SD-3 | docs/combat-path-sweep.md still says there is no OnUpdate handler, but the same page counts two. Put it in the past tense or cut the section. | docs/combat-path-sweep.md:17 | low |
| SD-4 | The export `NS.HasWidgets` is no longer called anywhere. Delete it or reword its comment. | core/WidgetsSetup.lua:160-172 | low |
| RM-1 | The start-scenario list in docs/slash-dispatch.md's "The sim verb" section is missing `craft`. Still open. | docs/slash-dispatch.md (The sim verb), modules/SimScenario.lua:498 | low |
| SD-1 | A SimScenario comment said "five" scenarios on Forever when there are six. Fixed in af43f8f6. | modules/SimScenario.lua:496 | low (closed) |

## MultiMeters

| ID | Finding | File:line | Severity |
|---|---|---|---|
| MM-AT-1 | Three functions are above CCN 15: `Export.Send` 18, `World.SourceDetail` 17, and an anonymous test case 16. The test-sim work added them. Each blocks the tag until it is split, and each needs only one helper pulled out. The ARCHITECTURE Complexity register still claims 0 warnings and a max of 15. | modules/Export.lua:954, modules/SimWorld.lua:531, tests/test_sim_e2e.lua:623, docs/ARCHITECTURE.md:509 | medium, closed (RG) |
| MM-RV130-1 | No Header > Title bar, Text or Controls row says it needs Show title bar. The library's `needs` was declined for now, because it would need one wording pass across the whole Header page, including the hand-written rows. | settings/Schema.lua:497, settings/Schema_Compose.lua:829 | low |
| MM-G27-1 | General Defaults and Reset all settings unlock every window. The decision was to keep this, and it is documented and tested. Reopen it only if you would rather window locks survive a page reset. | docs/ARCHITECTURE.md:428, settings/OptionsSetup.lua:170-173, settings/General.lua:212 | low |
| MM-RM-1 | The Header > Controls Show rows are listed in a different order from the strip, where settings now sits beside close. Fixing it is a panel-order change that needs tests. | settings/Schema.lua:629, modules/HeaderControls.lua:163 | low |
| MM-SD-1 | The TOC comment says the simulator has four scenarios. There are five. | MultiMeters.toc:189 | low |
| MM-RM-2 | The README 1.2.0 history row uses the banned placeholder `/mm profile <name>`. It was left untouched because it is a released row. | README.md:102 | low |

## OutfitterReborn

| ID | Finding | File:line | Severity |
|---|---|---|---|
| TS-SF-1 | With General visibility set to In combat or Never, test mode could not show the bar. Fixed by the v1.130.0 placement adoption (5c8c88d). SM-RV130-OR-1 checks it in game. | modules/Bar.lua:181-185 | medium (closed) |
| TS-SF-2 | The bar crops every icon 8% per edge, so a glyph icon may lose its edges on the bar. Not confirmed. TSM-OR-5 records it, and it is left for `/dev-copilot:review`. | modules/Bar_Buttons.lua:283 | low |
| TS-SF-3 | The bar and the window word the test-mode strip differently. | locales/enUS_Window.lua:60 | nit |
| SD-SF-1 | Open Forever probe P25 (the flyout rim tint) has no `-- PROBE P25` marker at its site, which breaks the probes page's own contract. One comment line fixes it. | modules/QuickSlots.lua:566 | nit |

## PanelMaster

| ID | Finding | File:line | Severity |
|---|---|---|---|
| S-3 | `U.SetUnlocked` rose to CCN 20 after the TS-1 empty-profile check. It blocks the next tag and has no tracking issue. Suggested fix: move the check into a local predicate, which changes no behavior. | modules/Unlock.lua:430 | medium, closed (RG) |
| S-1 | The test kit's mocks have no `geterrorhandler`, so library error reports are silent in every addon's headless gate. A probe caught one nobody had seen: a SkinPaint.lua:210 nil call during tests/test_skinsetup.lua. Suggested fix: a kit revision with a recording handler that fails the case. | libs/LibKa0s/SkinPaint.lua:210, tests/_kit/mock_base.lua | low |
| S-2 | The library's `lockIsPreview` tooltip, which an addon cannot reword, still says the unlock shows "placeholder content". On PanelMaster it shows the player's own panels, which contradicts the wording G-45 widened in v2.129.0. PANEL-38 quotes that text verbatim. Suggested fix: neutral wording at the next library release. | libs/LibKa0s/OptionsComposeMaster.lua:49, docs/smoke-tests.md:739 | low |

## PartyFrameEnhanced

| ID | Finding | File:line | Severity |
|---|---|---|---|
| S-1 | The v1.130.0 re-vendor declined OptionsCompose `needs` because options-ui-§21 doesn't say whether a page-wide Enable switch counts as a row's parent. Read literally, every element-page row would need a "Needs" tail. Needs a ruling. | settings/ElementRows.lua:106, settings/CastBars.lua:34 | low |
| S-2 | The module looks up LibKa0s-Sim-1.0 directly (for `Sim.Sample`) instead of through a setup file, as library-stack's one-setup-file rule asks. The read is data-only and nil-guarded. Needs a ruling: route it through a setup seam, or exempt data-only reads. | modules/TargetFrames.lua:113 | low |
| S-3 | The released 1.2.0 Version History row writes `/pfe profile <name>`, and CurseForge strips the angle brackets. You decide whether a released row may be corrected to `/pfe profile name`. | README.md (1.2.0 row) | low |

## PremadeGroupsFilterExtension

| ID | Finding | File:line | Severity |
|---|---|---|---|
| PGFE-SD-1 | Perf `combatEvents` allocates 18193.1 bytes/iter, over its 18122 ceiling (pinned at 18097.1, PGE-51). That is about 96 bytes per event of growth from the v1.129/v1.130 re-vendors, the settings rework or the test-sim passes, not bisected. The result is deterministic and gates the tag. Find the growth, or re-measure and state the reason in the header. | tests/perf.lua:34-42 | medium, closed (RG) |
| PGFE-RM-1 | The Clear button tooltip (`L.CLEAR_TOOLTIP`) has been stale since PGE-50. It says the dungeon checkboxes stay as they are, but Clear now restores them to their state before Apply. Reword it to match the README. | locales/enUS.lua:192 | low |

## PrettyChat

| ID | Finding | File:line | Severity |
|---|---|---|---|
| S-1 | The 1.7.0 Version History row uses `/pc profile <name>`. CurseForge strips angle brackets, which documentation-§1 forbids. The fix is `/pc profile name`, if you agree (older rows were left untouched on purpose). | README.md:92 | low |

## QuickComms

| ID | Finding | File:line | Severity |
|---|---|---|---|
| RV130-2 | Preview as and the edit preview needed the amber TestStrip on the dial under preview-mode v2.129.0. Closed in 210b926. | modules/Dial.lua:247-254, modules/Preview.lua:73-81 | medium (closed) |
| RV130-1 | Almost no dependent settings row carries the "Needs <label>." tail (options-ui-§21). The library's composer `needs` covers only composed rows, so it was declined in favor of one later sweep across every dependent row. | settings/SchemaMembers.lua:299, :775-790, :844-852; settings/SchemaIcons.lua:161-163 | low |
| RV130-3 | The modules/Pad.lua header cited KickCD's hide-on-lock handle. It now cites the v2.129.0 clause. Closed in 077eaeb. | modules/Pad.lua:12-14 | low (closed) |

## RangeMaster

| ID | Finding | File:line | Severity |
|---|---|---|---|
| AT-1 | Two functions are now above CCN 15 (Slash `OnSlash` 18, the test_label_tab body 16). They will block the next tag until split. | settings/Slash.lua:397-417, tests/test_settings_containers.lua:565-623 | medium, closed (RG) |
| S-1 | General page Defaults also resets `skin.pickerSeen`, so the first-run skin picker reappears at the next login or profile change. A behavior defect, owed as a state:untriaged issue. Fix together with AbsorbTracker S-1. | settings/General.lua:166-169, :210; core/SkinSetup.lua:194 | low |
| GT-1 | preview-mode G-03 lets RangeMaster waive the Sim instance and group refusals, because the engine reads no group or instance state. TS-2 kept both refusals. Taking the waiver is your call. | modules/Sim.lua:171-174 | low |
| RV130-1 | On Containers > Display, only "Number and text on one line" has the "Needs <label>." tail, though many rows sit under master switches. Composer `needs` was declined in favor of one sweep covering composed and hand-built rows with localized labels. | settings/Containers_Display.lua:165-190, :198-240, :310-325 | low |
| RD-1 | The README Screenshots section is a placeholder. Captioned in-game captures are owed before the first CurseForge release, and an agent cannot take them. | README.md:23-25 | low |
| TS-S-1 | docs/settings-rework/ was missing from the ARCHITECTURE Documentation map. Settled during the run by re-vendor B6 (4c56a54). | docs/ARCHITECTURE.md:222-225 | low (closed) |

## CharacterLedger

| ID | Finding | File:line | Severity |
|---|---|---|---|
| RM-SF-2 | The README has no Screenshots section and no screenshots exist anywhere. documentation-§1 makes it a MUST once published, so capture them before the first CurseForge release. | README.md | medium |
| SR-SF-4 | Block short names use "&" (Base & Combat and others) where options-ui-§21 wants "and". The fix is a wording change outside the settings. Still to be filed as a state:triaged issue. | modules/Blocks.lua:52-53, locales/enUS.lua:63, settings/Rows.lua:76 | low |
| RM-SF-1 | Three places still describe an "unverified" trainer mark that you ruled out on 2026-11-25. Needs a doc and comment-only fix. | docs/scope.md:38-39, settings/Trainers.lua:3, modules/Waypoints.lua:61-63 | low |
| AT-SF-1 | Simulator steps E4 (level-up weapon-gap toast), E8 (a skill trained) and E12 (a statistic changes) were deferred. The reason is recorded only in the frozen test-sim bundle, so preview-mode's coverage rule is not met. Either add the steps or note the reason in modules/Simulator.lua, and file a state:triaged issue. | modules/Simulator.lua; docs/test-sim/2026-12-09/02_COVERAGE.md rows E4, E8, E12 | low |
| SR-SF-2 | Broker > Pins used move up/down chevrons instead of a drag list. Closed in 47e8c4d with one ReorderList per feed. No issue owed. | settings/BrokerPins.lua:46-58 | medium (closed) |
| LG-SF-1 | G-40 lifted SR-SF-2's hold addon-side, with no library change. Superseded by LG-SF-2. | settings/BoxList.lua:143-162, settings/BrokerPins.lua:46-58 | medium (closed) |
| LG-SF-2 | The Pins drag reorder landed in 47e8c4d, with a test in tests/test_pins.lua. | settings/BrokerPins.lua:61-83, settings/BoxList.lua:145-173 | closed |

## TradeCraft

| ID | Finding | File:line | Severity |
|---|---|---|---|
| AT-1 | Three functions crossed CCN 15 (`RC.Profit` 16, `PR.Lines` 16, a test_schema case body 19). They must be split before the release tag gate. | modules/RecipeCard.lua:277-295, modules/Probe.lua:147-166, tests/test_schema.lua:133-171 | medium, closed (RG) |
| S-2 | The Mats bar backdrop and border swatches lack the Use class color companion that options-ui-§17 requires. It needs new schema paths, and the layout has room for it. | settings/PageMatsBar.lua:165, :178 | medium |
| S-3 | `bar.show`'s values (Always, Out of combat only, On hover) don't match General visibility's. Aligning them needs a savedvariables migration. | settings/PageMatsBar.lua:220-223 | low |
| S-6 | The Never show editor stays drawn and live when Bar shows is set to Only my Always show list. Hiding it needs an Items-tab re-render on `bar.mode`. | settings/PageMatsBarItems.lua:77-79, :147-157, :302 | low |
| G-31-follow-up | Standard v2.129.0 says a first tab holding no switch, identity or acts is named for its contents. Recipe list, Recipe tree and Shopping and tracker were named General under amendment 1, so they need renaming or a ratified deviation. | settings/Pages.lua:36, :58, :126-127 | low |
| TS-side-1 | The tracker's and the waypoint arrow's test strips have no end-test-mode mark, unlike the Recipe tree's and the Mats bar's. Left for `/dev-copilot:review`. | modules/Tracker.lua:316-319 | low |
| SD-1 | Dead exports with no callers: `Compat.OnSpellLoad`, `NS.SkinPanelIgnored`, `TC.SetMarkEnabled`, `Chrome:SetActionsShown`. They are deletion candidates. | core/Compat.lua:805, core/Compat.lua:787, core/SkinSetup.lua:173, modules/TreeChrome.lua:179 | low |
| RM-1 | The README has only a screenshot placeholder. Captioned screenshots must be uploaded before the first CurseForge release (documentation-§1). There is also an Unreleased Version History row for the release bump to fill. | README.md (Screenshots, Version History) | low |
| G-1 | Mats bar Defaults wiped player-curated lists. Closed by G-26: a confirm popup names them, and combat is refused. | settings/Pages.lua:157, settings/PageMatsBarItems.lua:77-86 | medium (closed) |
| SD-2 | The README Mats bar prose still put visibility on the Look tab. Fixed in the README refresh (881fdbd). | README.md:30, :32 | low (closed) |

## WhatGroup

| ID | Finding | File:line | Severity |
|---|---|---|---|
| AT-SF-1 | A combatGateFlipping perf regression (10 API calls per edge against a ceiling of 8, 1712 bytes per iteration against 936) from TS-1's strip, whose placeBody re-runs on every popup show/hide even with test mode off. It blocks the tag. Fix by skipping it when the offset is unchanged, then re-measure. | modules/FrameLayout.lua:115-122, tests/perf.lua:247-252 | medium, closed (RG) |
| AT-SF-2 | `runTest` is CCN 17 after TS-2 added the sparse arm, which blocks the tag. Fix with a verb table or a mode-verb set. | settings/Slash.lua:368-391 | low, closed (RG) |
| TS-SF-1 | Plausible, not confirmed: the popup's value text has no width or right anchor, so a long value can run past the popup's right edge at width 320. Confirm in game. TS-3 (`/wg test long`) is deferred behind it. | modules/FrameLayout.lua:166-169 | low |
| RV130-SF-1 | Pre-existing: Reset all settings re-offers the first-run skin picker, then the session sweep immediately ends the picker's test-mode preview ("Test mode on", then "Test mode off"). The picker is left without its preview. Confirm in game, then reorder the sweep and the re-offer. | core/WhatGroup.lua:280, settings/Schema.lua:718, :738, core/SkinSetup.lua:263-268 | low |
| S-1 | The landing page passed its own copy of the library logo size (options-ui-§8 MUST NOT). The 2026-12-08 audit missed it because its check only reads whether logoSize differs from 300. Fixed in db4ec21. | settings/Panel.lua:103, :120 | low (closed) |
