# Gaps: 2026-12-09 addon polish

LibKa0s and standard gaps found by P2 and P3. Each row is acted on in P4.

## Summary

47 clusters from 79 rows: 29 fix-standard, 7 fix-library, 6 fix-both, 2 addon-side, 3 decline. 35 clusters feed the STD-129 work list (standard v2.129.0) and 13 feed the LG work list (LibKa0s v1.130.0). Sizes: 41 S, 6 M.

## Triage

| ID | Title | Rows (repos) | Verdict | Size | Change (one line) | Consumers |
|---|---|---|---|---|---|---|
| [G-01](#g-01) | options-ui-§4 load-on-demand options addon: stale "None of the current Ka0s addons need this" vs the five-sub-panel threshold | 5 (CharacterLedger, ConsumableMaster, LootHistory, PartyFrameEnhanced, QuickComms) | fix-standard | S | options-ui-§4: retire the five-sub-panel SHOULD; a LoadOnDemand _Options addon becomes a MAY on measured load cost, never a finding | CharacterLedger, ConsumableMaster, LootHistory, PartyFrameEnhanced, QuickComms, All addons |
| [G-02](#g-02) | LibKa0s-Sim-1.0 API document's host contract is stale against preview-mode (H7/C.11 slash-only, H8 marker, H5 refusal, consumer-owes copy) | 6 (BankLedger, DropWatcher, KickCD, LootHistory, RangeMaster) | fix-library | S | Correct the Sim 7.3.12.5 doc in place (H5, H7, H8, C.11, consumer-owes, Not-in-Sim rows) plus two SimTimeline comments; docs only | LootHistory, BankLedger, KickCD, DropWatcher, RangeMaster, Skill Master |
| [G-03](#g-03) | Simulator refusal: may a host whose engine reads no group/instance state waive those refusals? | 1 (BankLedger) | fix-standard | S | preview-mode simulator refusal: combat always; instance/group waivable when the engine reads neither and sends nothing | BankLedger, LibKa0s, Other simulator hosts |
| [G-04](#g-04) | Frame strata under a one-row Layer subsection vs the one-row merge SHOULD | 2 (MultiMeters, PartyFrameEnhanced) | fix-standard | S | options-ui-§16/§7: a one-row Layer stays on a Size and position tab; elsewhere U-05c's merge applies | MultiMeters, PartyFrameEnhanced |
| [G-05](#g-05) | A lone simulator step-delay row has no compliant home on a General page of composed/library tabs | 2 (DropWatcher, KickCD) | fix-standard | S | options-ui-§13/§21: a one-row Simulator tab is allowed when the General page has no schema-drawn tab to carry it | KickCD, DropWatcher, MultiMeters, LootHistory |
| [G-06](#g-06) | options-ui-§16 Size and position (and two-subject "X and Y" tabs) vs the options-ui-§7 "stems included" rule | 2 (AbsorbTracker, CombatTrail) | fix-standard | S | options-ui-§7: a two-subject "X and Y" tab may head its subsections with exactly X and Y | AbsorbTracker, CombatTrail, Every addon re-vendoring the standard to v2.129.0 |
| [G-07](#g-07) | options-ui-§7 stem rule unclear for game compound terms and for parts of the tab's surface | 2 (DropWatcher, QuickComms) | fix-standard | S | options-ui-§7: restating means naming the tab's subject again; part names and game compound terms comply | DropWatcher, QuickComms |
| [G-08](#g-08) | A leading row that governs the subsections below it (selector or shared input) has no compliant shape | 2 (AuraMaster, WhatGroup) | fix-standard | S | options-ui-§7 U-05b: widen the unheaded master switch to a governing row (switch, selector, shared input) | AuraMaster, WhatGroup, dev-copilot, All addons |
| [G-09](#g-09) | An instance's identity rows (Name) on its General tab: unheaded beside the switch, or which heading? | 2 (QuickComms, RangeMaster) | fix-standard | S | options-ui-§7/§13: an instance's Name row may lead its General tab unheaded beside the switch | QuickComms, RangeMaster, AUDIT.md settings check |
| [G-10](#g-10) | An unheaded act on a subsectioned tab reads as part of the last subsection | 2 (OutfitterReborn, RangeMaster) | fix-standard | S | options-ui-§7: on a subsectioned tab an act closes its subject via afterSubgroup or goes after all via afterGroup, label names its whole object | OutfitterReborn, RangeMaster |
| [G-11](#g-11) | OptionsComposeMaster Test mode row lacks default = false, so Reset all settings never ends test mode | 2 (CharacterLedger, TradeCraft) | fix-library | S | OptionsComposeMaster minor 2: Test mode row declares default = false so Reset all settings ends test mode | CharacterLedger, TradeCraft, MultiMeters, BankLedger, PremadeGroupsFilterExtension, AbsorbTracker, AuraMaster, CombatTrail, DpsRace, DropWatcher, ItemSearch, KickCD, LootHistory, OutfitterReborn, PanelMaster, PrettyChat, QuickComms, RangeMaster, WhatGroup |
| [G-12](#g-12) | Does test mode / the unlocked preview override a visibility rule that hides the display? | 2 (ConsumableMaster, OutfitterReborn) | fix-standard | S | preview-mode: test mode / unlocked preview outranks a hiding visibility rule out of combat (MUST); widen #80 | OutfitterReborn, ConsumableMaster, Every other addon with a test mode or lockIsPreview and a General visibility row |
| [G-13](#g-13) | Unlock-is-the-preview exception hosts cannot show rendering states the static placeholder never draws | 3 (KickCD, PartyFrameEnhanced) | fix-standard | S | preview-mode: unlock-is-preview placeholder may vary state per instance or by section in view; no unlock <state>; Coverage names uncovered states | KickCD, PartyFrameEnhanced |
| [G-14](#g-14) | preview-mode Sample characters covers named people only: NPCs, creatures, vendors and type-class placeholders unaddressed | 3 (ItemSearch, KickCD, PrettyChat) | fix-standard | S | preview-mode Sample characters: rules bind people only; invented NPCs/creatures and a bare type-class placeholder are addressed; #128 narrowed | ItemSearch, KickCD, PrettyChat |
| [G-15](#g-15) | Fictional placeholder ids reaching client reads or actions in test mode | 2 (LootHistory, MultiMeters) | fix-standard | S | preview-mode: MUST NOT hand an invented game-content id to a client read or action | LootHistory, MultiMeters, Every other addon with a test mode, preview or showcase |
| [G-16](#g-16) | Test marker on toast stacks and transient call-outs: undefined, and the library shells draw none | 2 (CharacterLedger, CombatTrail) | fix-both | M | preview-mode: toasts and call-outs carry the mode tag in their own text; Callout minor 8 adds opts.tag | CharacterLedger, CombatTrail, QuickComms, Any other LibKa0s-Callout-1.0 host whose test mode or sim says a sample word |
| [G-17](#g-17) | Preview flavors outside "the explicit test mode only": do they owe the TestStrip? | 2 (BankLedger, QuickComms) | fix-standard | S | preview-mode: test-mode flavors and one-shot previews owe the amber TestStrip naming the flavor; widen #97 | QuickComms, BankLedger, Any other addon with a one-shot preview verb or test-mode flavors |
| [G-18](#g-18) | Test mode that draws live data on a window shown alone for the mode's sake | 1 (PremadeGroupsFilterExtension) | fix-standard | S | preview-mode: a surface the test mode alone puts on screen owes the marker even when it draws live data; widen #97 | PremadeGroupsFilterExtension |
| [G-19](#g-19) | Tagged drag-handle marker: handle kept shown while locked, and tag wording (TEST MODE, PREVIEW) | 1 (QuickComms) | fix-standard | S | preview-mode: tagged drag handle may stay shown while locked (drag refused) as the marker; TEST MODE and PREVIEW words allowed | QuickComms |
| [G-20](#g-20) | LibKa0s-WaypointArrow-1.0 ShowSample draws no test marker | 1 (TradeCraft) | fix-library | S | WaypointArrow minor 4: opt-in sampleStrip docks a TestStrip while ShowSample is up | TradeCraft, CharacterLedger, ItemSearch |
| [G-21](#g-21) | Sim step panel pin (d.panel.close) cannot follow the session or a closable strip-carrying window | 2 (BankLedger, KickCD) | fix-both | M | preview-mode: pin the step panel when no strip is certain to stay up; Sim minor 8 adds close = "session" | KickCD, BankLedger, RangeMaster, WowAddonStandards |
| [G-22](#g-22) | Testkit secret-value simulator: type() answers table, and Kit.expose / installSecretValue are hard to reach | 2 (PanelMaster, PartyFrameEnhanced) | fix-library | S | Testkit rev 73: Kit.expose carries the secret simulator, installSecretValue(env), new installSecretType(env) | PanelMaster, PartyFrameEnhanced, Optional cleanup at next re-vendor, no behavior change required |
| [G-23](#g-23) | Kit US-English gate SKIPPED_DIRS omits docs/test-sim/ and docs/settings-rework/ | 1 (TradeCraft) | fix-both | M | documentation-§3/§5 name docs/test-sim/ and docs/settings-rework/ as frozen stores; kit SKIPPED_DIRS adds them plus docs/seed-research/ | TradeCraft, KickCD, Every addon that keeps docs/test-sim/ or docs/settings-rework/, dev-copilot plugin |
| [G-24](#g-24) | No LibKa0s maker for the History tab family's storage readout and Purge history act | 1 (DropWatcher) | decline | S | Declined: no History-family maker; DropWatcher adds its storage readout addon-side | DropWatcher |
| [G-25](#g-25) | Data-lifetime family assumes one store per tab | 1 (DropWatcher) | fix-standard | S | options-ui-§21: a data-lifetime tab with a second lifetime subject is Retention, with History and Session subsections | DropWatcher |
| [G-26](#g-26) | Page-wide Defaults wipes player-curated data (per-instance tabs, curated lists) | 2 (ConsumableMaster, TradeCraft) | fix-standard | S | options-ui-§13: a page Defaults that reaches player-curated data confirms first (MUST); per-instance reset is a separate act | TradeCraft, ConsumableMaster |
| [G-27](#g-27) | Page Defaults writing a session-only view row (Lock frame) that fans out to per-instance locks on another page | 2 (MultiMeters) | addon-side | S | Addon-side: MultiMeters decides the page-Defaults unlock in its own deviation row or applyDefault clause | MultiMeters |
| [G-28](#g-28) | Fixed nav-rail Defaults tooltip vs naming rows reset elsewhere | 1 (AuraMaster) | fix-standard | S | options-ui-§13: the nav-rail Defaults tooltip opens with the fixed sentence; bounded follow-on sentences allowed | AuraMaster, KickCD, MultiMeters, ConsumableMaster |
| [G-29](#g-29) | Dependent-row tail on composed and skin-companion rows | 2 (BankLedger, ConsumableMaster) | fix-both | M | options-ui-§21/§16 + #106: dependent tail via composer needs; inverse explained by the companion; OptionsCompose minor 22 adds needs | ConsumableMaster, BankLedger, Every addon with a composed group under a feature toggle |
| [G-30](#g-30) | Cross-page shownWhen: a selector hiding rows on another page | 1 (CharacterLedger) | fix-standard | S | options-ui-§22: a cross-page selector leaves a note in the hidden group's place naming where it is chosen (SHOULD) | CharacterLedger, Every addon with a tabbed settings page |
| [G-31](#g-31) | "First tab is General" and the page band: do they bind a feature page with no nav rail? | 2 (CombatTrail, TradeCraft) | fix-standard | S | options-ui-§13/§14: first-tab-General applies rail or no rail; a plain feature page has no band, switch leads its General tab | CombatTrail, TradeCraft, dev-copilot wow-standards-audit / wow-settings-rework |
| [G-32](#g-32) | Rail entry that is itself a styled status-bar surface: General (U-07) or Bar (U-10a)? | 1 (AuraMaster) | fix-standard | S | options-ui-§13/§16: a rail entry that is itself a status-bar surface opens on Bar, not General | AuraMaster |
| [G-33](#g-33) | Text-only surface: "a tab styling a surface's text is named Text" yields Text label > Text | 1 (KickCD) | fix-standard | S | options-ui-§16: a text-only surface names its styling tab Font, not Text | KickCD |
| [G-34](#g-34) | Two-line tab floor vs lines hidden by shownWhen | 1 (ItemSearch) | fix-standard | S | options-ui-§13: the two-line floor counts declared lines in the default state; shownWhen-hidden lines count | ItemSearch |
| [G-35](#g-35) | MasterControls extras on a library-absent load: composed rows that vanish, or host rows kept? | 1 (AuraMaster) | fix-standard | S | options-ui-§1/§15: a row handed to a composer's extra slot vanishes with the hollow composer, never re-registered | AuraMaster, All other addons |
| [G-36](#g-36) | O.PageHeader band offers no AceGUI container for library row widgets | 1 (ConsumableMaster) | fix-library | M | OptionsHeader minor 2: PageHeader{layout} hands the builder a library-managed AceGUI container | ConsumableMaster, KickCD, PanelMaster, QuickComms, RangeMaster, AbsorbTracker |
| [G-37](#g-37) | Library combat refusal (O.__combatRefused) is private, so host-confirmed acts roll their own | 1 (ConsumableMaster) | fix-both | M | Options minor 41 publishes O.RefuseInCombat; options-ui-§2 makes host confirmations refuse through it; new anti-pattern | ConsumableMaster, AuraMaster, CharacterLedger, Every other addon with a settings-page StaticPopup gets a sweep at re-vendor |
| [G-38](#g-38) | O.Section always draws into the page scroll; bespoke editors cannot use it | 1 (PanelMaster) | fix-library | S | OptionsWidgets W48: O.Section takes opts.parent so bespoke editors draw headings into their own container | PanelMaster, LibKa0s |
| [G-39](#g-39) | Flow engine silently draws a no-subgroup row under the previous subsection heading | 1 (LootHistory) | fix-library | S | OptionsFlow minor 4: report a no-subgroup row that follows a subsection, rendering unchanged | LootHistory, Every addon that vendors LibKa0s-Options, WowAddonStandards |
| [G-40](#g-40) | ReorderList supports only one boundary (two drag groups) | 1 (CharacterLedger) | addon-side | S | Addon-side: CharacterLedger builds one flat ReorderList per feed; no library gap | CharacterLedger |
| [G-41](#g-41) | Ellipsis rule vs the mandated Defaults label on a confirmed reset | 1 (PrettyChat) | fix-standard | S | options-ui-§21: the header Defaults button is a second named ellipsis exception | PrettyChat, dev-copilot wow-standards-audit / AUDIT.md settings check |
| [G-42](#g-42) | Host content under the library Skin tab: not ruled, and AppearanceTab has no seam | 2 (PremadeGroupsFilterExtension) | fix-standard | S | skinning-§3: a host MAY append non-skin lines under the Skin tab's rows by wrapping render | PremadeGroupsFilterExtension |
| [G-43](#g-43) | O.AppearanceTab cannot keep Skin last when a host group follows the skin rows | 1 (KickCD) | decline | S | Declined: group-keyed tab placement is documented; hosts keep Skin last by declaration order | none |
| [G-44](#g-44) | Per-instance visibility Never duplicates an Enable this <noun> switch | 1 (RangeMaster) | fix-standard | S | options-ui-§21: an instance with its own enable switch drops Never from its visibility values | RangeMaster |
| [G-45](#g-45) | Unlock preview for an addon whose display is entirely player-authored content | 1 (PanelMaster) | fix-standard | S | preview-mode/options-ui-§15: a player-authored display's preview is its own content with edit chrome, and says so when empty | PanelMaster, AUDIT.md |
| [G-46](#g-46) | No canonical heading for the performance (throttle) subject on the Behavior tab | 1 (AbsorbTracker) | decline | S | Declined: §7 already requires a heading and leaves its name free; both addons comply | none |
| [G-47](#g-47) | OptionsCompose FontGroup tooltips do not give an options-ui-§21 location string for the skin override | 1 (AbsorbTracker) | fix-both | S | options-ui-§21: library strings name the Skin tab as 'the General page > Skin'; OptionsCompose minor 22 rewords the tooltips | AbsorbTracker, Every skin-adopted addon that composes FontGroup or BarGroup through LibKa0s-OptionsCompose picks up the wording on its next re-vendor; no host code change and no smoke-test wording update unless a smoke row quotes the old tooltip |

## Clusters

### G-01

**options-ui-§4 load-on-demand options addon: stale "None of the current Ka0s addons need this" vs the five-sub-panel threshold**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§4 says an addon with five or more options sub-panels SHOULD ship a LoadOnDemand _Options addon, and in the same bullet that "None of the current Ka0s addons need this". At least five addons cross the threshold (CharacterLedger 11, QuickComms 6, ConsumableMaster/LootHistory/PartyFrameEnhanced 5 counting Profiles) and none ships one or carries a deviation row. The sentence is stale or the threshold is wrong, and whether Profiles counts is unstated, so an audit cannot tell whether a missing _Options addon is a finding. Needs a ruling: restate the threshold (Profiles in or out, or a size measure), drop the sentence, or rule addons in/out.

#### Member rows

- CharacterLedger: options-ui-§4 still says "None of the current Ka0s addons need this" about the l…
- ConsumableMaster: options-ui-§4 contradicts itself for this addon. It says addons with five or mor…
- LootHistory: options-ui-§4 says "None of the current Ka0s addons need this" (a LoadOnDemand o…
- PartyFrameEnhanced: options-ui-§4 says an addon with 5 or more options sub-panels SHOULD ship a Load…
- QuickComms: options-ui-§4 says an addon with five or more options sub-panels SHOULD ship a l…

#### Evidence

- options-ui-§4 (standards/standards/options-ui.md:104)
- CharacterLedger settings/*.lua RegisterSchemaPage/RegisterOptionsPage; docs/settings-rework/2026-12-09/02_PROPOSAL.md SF-1
- ConsumableMaster settings/Panel.lua (KCM.Settings.order); tests/test_schema_tabs.lua:20-21
- LootHistory settings/Panel.lua P:Register (five O.RegisterOptionsPage calls)
- PartyFrameEnhanced.toc settings block
- QuickComms settings/Panel.lua:135, settings/Groups.lua:869, settings/Pads.lua:294, settings/Dials.lua:302, settings/AutoThank.lua:117, settings/Profiles.lua:54

#### Verdict and reason

**fix-standard.** The gap is real. options-ui-§4 (standards/standards/options-ui.md:104) sets a SHOULD at "≥5 options sub-panels" and in the same bullet says "None of the current Ka0s addons need this". Five roster addons are at or over that count: CharacterLedger 11, QuickComms 6, and ConsumableMaster, LootHistory and PartyFrameEnhanced 5 each with Profiles counted. None ships an _Options addon and none has a deviation row, so an auditor cannot tell whether that is a finding.

The fix is to drop the numeric threshold, not to tell five addons to split. The standard already requires a cheaper form of laziness: options-ui-§5 has every page body, the landing page included, built on first OnShow behind a `rendered` flag. Before first open, all an addon pays is the file-load cost of its builder closures and its schema.

A LoadOnDemand sibling also cuts against rules the standard already has:
- options-ui-§5 requires eager registration at PLAYER_LOGIN, and each page calls RegisterOptionsPage at file load. Pages living in an unloaded LoD addon would be missing from the Blizzard sidebar.
- It would be a second TOC and folder that packaging, the vendored LibKa0s and the test harness would all have to cover.
- LibKa0s has no LoD seam: grep finds no LoadOnDemand in the library.

Counting sub-panels doesn't measure the cost the rule was written to avoid. Measured load cost does, and the performance section is where that gets measured. So the remedy should be a MAY gated on measured evidence, and an addon without one is not a finding. The edit is a one-bullet rewrite. EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md, AUDIT.md and the anti-patterns list don't mention §4 (grep confirmed), so nothing else changes. No library change is needed.

#### Standard change

1. standards/standards/options-ui.md, `### 4. Lazy options loading (large addons)`: rename the heading to `### 4. Lazy options loading` and replace the single bullet (line 104) with:

- **The house laziness is the lazy body build (options-ui-§5)**, not a separate addon. Every page body is built on its first `OnShow`, so before the player opens the settings window an addon pays only the file-load cost of its page builders and schema, whatever its page count. The number of sub-panels is **not** a trigger. Profiles counts as a page like any other, but no count decides anything here.
- **MAY** move the options code into a sibling LoadOnDemand addon (`<Addon>_Options.toc` with `## LoadOnDemand: 1`), and only on measured evidence: a performance capture (performance) that bills a material share of the addon's load-time memory or CPU to its settings files, recorded in `docs/performance.md`. An addon that does this **MUST** still register the parent category eagerly at `PLAYER_LOGIN` (options-ui-§5), so that its entry is present before the sibling loads, and its packaging **MUST** ship both folders. No Ka0s addon ships one as of v2.129.0. **The absence of an `_Options` addon is never an audit finding** and needs no deviation row.

2. standards/STANDARDS.md: bump to v2.129.0. Add a changelog line: "options-ui-§4: the ≥5-sub-panel SHOULD for a LoadOnDemand `_Options` addon is retired. The option is now a MAY, gated on measured load cost, and the stale 'None of the current Ka0s addons need this' sentence is gone. Missing `_Options` addons are not findings." Update the Sections-map blurb for options-ui if it mentions §4's title (check). Move the previous changelog entry to standards/CHANGELOG.md as usual.

3. Ripple: none. EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md, AUDIT.md and the anti-patterns list don't reference §4. Run bash scripts/check-standard.sh.

#### Consumers

- CharacterLedger: drop or rescope SF-1 in docs/settings-rework/2026-12-09/02_PROPOSAL.md if it proposes an _Options split under the old threshold; no code change
- ConsumableMaster: no code change; close the row as resolved by v2.129.0
- LootHistory: no code change; close the row as resolved by v2.129.0
- PartyFrameEnhanced: no code change; close the row as resolved by v2.129.0
- QuickComms: no code change; close the row as resolved by v2.129.0
- All addons: the X-Standard reference moves to v2.129.0 on the next standards re-vendor (routine)

### G-02

**LibKa0s-Sim-1.0 API document's host contract is stale against preview-mode (H7/C.11 slash-only, H8 marker, H5 refusal, consumer-owes copy)**

- Verdict: **fix-library** (gap real: yes)
- Size: S
- Raised as: library

#### Merged gap

LibKa0s v1.129.0 docs/api/Sim/version-7.3.12.5-docs.md still states H7 "Slash-only (C.11): no launcher entry and no key binding" and the C.11 ruling that the step delay is a host constant, never a schema row (lines ~911, 1053-1055, 1073-1075, 1226), overtaken by preview-mode v2.99.0 (three surfaces onto one handler: verb, launcher Sim mode entry per launcher-§2, Master-controls Sim mode checkbox per options-ui-§15) and contradicted by owner-requested sim.stepDelay rows (BankLedger, KickCD); H8 / the enforcement table name the marker as "the title or a W.TestStrip label, plus the footer" where preview-mode v2.110.0 requires the docked strip, never a title word; H5 says each host's refusal covers only the world rules that apply to it while preview-mode says MUST refuse in combat, an instance and a group; and *What a consumer owes* (line 491) says a library-absent host "degrades to a copy of the rows above" where preview-mode *Sample characters* (after rule 6, v2.120.0) says a library-absent load draws no named sample person. A host following the library document ships a non-compliant simulator (anti-patterns #112, #118, #128).

#### Member rows

- BankLedger: The Sim API document still states H7 "Slash-only (C.11): no launcher entry and n…
- DropWatcher: The LibKa0s-Sim-1.0 API document's host contract is stale against the standard:…
- KickCD: LibKa0s-Sim-1.0's API document still states the simulator is slash-only, with no…
- LootHistory: The Sim API document's host contract still says the simulator is slash-only with…
- RangeMaster: The LibKa0s-Sim-1.0 document disagrees with preview-mode on what a host refuses…
- KickCD: The Sim document's *What a consumer owes* says a host that reads the sample char…

#### Evidence

- LibKa0s v1.129.0 docs/api/Sim/version-7.3.12.5-docs.md:491, :911, :1020-1021, :1047-1055, :1073-1075, :1226
- preview-mode, The in-game simulator (v2.99.0 three-surfaces bullet; refusal bullet); Where the strip sits (v2.110.0); Sample characters after rule 6
- launcher-§2; options-ui-§15
- BankLedger settings/Schema.lua:159, :543; core/LauncherSetup.lua:277
- KickCD core/LauncherSetup.lua:161-162, settings/General.lua:109-110, modules/Sim.lua:49; modules/SimScenario.lua:80-85; tests/test_sim_clients.lua
- LootHistory docs/simulator.md H7 and H8 rows
- RangeMaster modules/Sim.lua:126-129; standards/standards/preview-mode.md:52-57,68
- DropWatcher docs/test-sim/2026-12-09/03_FIX_LIST.md Upstream items

#### Verdict and reason

**fix-library.** The gap is real, and the library is the side that is wrong. I checked the current Sim document at LibKa0s HEAD (v1.129.0-8; the 8 commits since the tag leave docs/api/Sim and the Sim files alone; the major is at MINOR 7). It contradicts preview-mode in four places.
(1) H7, the ruling "Fixed, slash-only, unsaved (C.11)" and the "Not in Sim-1.0" row for a launcher entry still call the simulator slash-only with no launcher entry. preview-mode, "The in-game simulator", has required three surfaces onto one handler since v2.99.0: the verb, the launcher's Sim mode entry (launcher-§2) and the Master-controls Sim mode checkbox (options-ui-§15). A simulator with no checkbox is anti-pattern #112.
(2) The same ruling and the "A schema row for the step delay" row say the step delay is never a schema row. The standard itself names that row: options-ui-§21, "Shared family names", says a simulator's pacing row is "Simulation step delay (seconds)" under a Simulator heading. BankLedger settings/Schema.lua:159 and KickCD settings/General.lua:289 with modules/Sim.lua:59-64 ship that row, and the library's own `d.stepDelay` already accepts a function that can read it (Sim.lua:631). Only the document forbids it.
(3) H8 and the enforcement-table row still give the v2.86.0 marker, "the title or a W.TestStrip label, plus the footer". preview-mode, "Where the strip sits" (v2.110.0), requires the docked cyan TestStrip and no mode word in the title bar while the strip shows. A host that puts the strip anywhere else, or anchors it by hand, is anti-pattern #118.
(4) H5 and the enforcement row say each host refuses only the world rules that apply to it. preview-mode's refusal bullet says a host MUST refuse in combat, in an instance and in a group, on every surface. Separately, "What a consumer owes" says a host without the library degrades to a copy of the sample rows. preview-mode, "Sample characters" (after rule 6, v2.120.0), forbids exactly that: with the library absent the addon draws no named sample person, and a list of its own is anti-pattern #128.
The standard needs no change. It is explicit on all four points, and it already points to the library document for the descriptor, so the stale text is the library's alone. Two source comments repeat the stale wording: SimTimeline.lua:83 and :447-448. No code behavior moves, so this is a documentation correction in v1.130.0.

#### Library change

Module: LibKa0s-Sim-1.0. Documentation and comments only. No API, signature or behavior change and no LibStub MINOR bump: Sim stays at minor 7, and the comment-only edits to SimTimeline.lua move no minor unless the library's own release rule asks for one when file bytes change. Ship it in LibKa0s v1.130.0 and record it in that release's CHANGELOG entry as a correction to the current document.

Docs page: docs/api/Sim/version-7.3.12.5-docs.md. It documents the current minor and has not been superseded, so correct it in place, the way a live document is corrected. Leave the superseded versions 1 to 6 frozen.

Edits:
(a) "Host wiring" paragraph (about line 909-911) and H7 (about 1047-1049). Replace "slash-only: no launcher entry and no key binding (C.11)" with: "Three surfaces onto one handler, and no key binding (preview-mode, *The in-game simulator*, standard v2.99.0/v2.100.0): the Slash-1.0 `sim` feature-verb row, which the dispatcher refuses while the addon is disabled; the launcher's *Sim mode* entry (`toggleSim`, launcher-§2, Launcher minor 7); and the *Sim mode* checkbox in General → Master controls (options-ui-§15, OptionsCompose minor 19). The checkbox shows live state and is never persisted. The key binding stays *Show window*'s (launcher-§6). OWNER_SCOPE C.11's 'slash-only' is superseded by these rulings."
(b) Ruling "Fixed, slash-only, unsaved (C.11)" (about 1073-1075). Rename it "Unsaved (C.11, narrowed)". Body: "Nothing a simulation does writes to SavedVariables, and the panel position is session-only (H10). The step delay is a host constant, `fn(step)`, or a function that reads the host's own profile row at call time. That row, where a host ships one, is the *Simulation step delay (seconds)* row (options-ui-§21). It is the host's setting, never written by a simulation. The launcher entry and the checkbox are (a)'s surfaces."
(c) H8 (about 1065) and the enforcement-table marker row (about 1020). Replace "the title or a W.TestStrip label, plus the footer" with: "`LibKa0s-Widgets-1.0`'s `TestStrip` with `kind = "sim"` (cyan), placed by its own docking (Widgets minor 27, LibKa0s v1.103.0) and never anchored by hand. In each window it sits directly under the title bar; on each HUD display, at its top edge and outside it. The title bar carries no mode word while the strip shows. On an unlocked HUD display, a `DragHandle` tagged `SIM` MAY stand in for the strip. The step panel stays on screen (preview-mode, *Where the strip sits*, standard v2.110.0/v2.114.0/v2.125.0)."
(d) H5 (about 1053-1055) and the enforcement-table refusal row (about 1021). Replace "the world rules that apply to the host" with: "MUST refuse, on every surface alike: while stood down, while test mode is on, and in combat, in an instance or in a group, all three in every host (preview-mode's refusal bullet). A host MAY add per-scenario prerequisites. A refused tick of the *Sim mode* checkbox leaves it unticked." The table cell becomes "every host's `refusal` covers all three (H5)".
(e) "What a consumer owes" (line 491). Replace "degrades to a copy of the rows above" with: "draws no named sample person with the library absent: its sample data degrades to unnamed rows, or to none, and never to a copy of the rows above (preview-mode, *Sample characters*, after rule 6; anti-pattern #128)."
(f) "Not in Sim-1.0" table. Delete the "A launcher entry or key binding" row (about 1226) and replace it with "A key binding for the simulator | *Show window*'s binding alone | never: launcher-§6". Reword the "A schema row for the step delay" row to "The step delay's storage | the host's profile, read through `d.stepDelay` as a function | never in the library: nothing a simulation does is saved (C.11)".
(g) Source comments: SimTimeline.lua:83 (step delay "never a schema row") and :447-448 ("Slash only: no launcher entry and no key binding"). Change the wording to (a) and (b). Comments only.

Test: add a prose guard to the existing docs suite, or to tests/test_sim_*.lua. It asserts that the current Sim document (the highest version-N docs file) contains none of "no launcher entry", "never a schema row", "the title or a", "a copy of the rows above" or "the world rules that apply". It also asserts that SimTimeline.lua's comments contain no "Slash only", so the stale contract cannot come back. Regenerating members-7.3.12.5.json is not needed because no surface moves; confirm with `lua tools/gen-api-members.lua` producing no diff.

#### Consumers

- LootHistory: its docs/simulator.md H7 and H8 rows copy the stale library text. Rewrite them to the corrected H7, H8 and H5 at the v1.130.0 re-vendor (a docs follow-up for the addon)
- BankLedger: no code change; its settings.sim.stepDelay row and launcher Sim mode entry are now endorsed by the document. Re-read its host spec's H5, H7 and H8 restatement at re-vendor
- KickCD: no code change; its sim.stepDelay row and launcher entry are now endorsed. Re-check its host spec and confirm its library-absent sample path draws no named person
- DropWatcher: close the Upstream items in docs/test-sim/2026-12-09/03_FIX_LIST.md against v1.130.0
- RangeMaster: re-check modules/Sim.lua:126-129. Its refusal MUST cover combat, instance and group, all three, under preview-mode. If it skips one, that is an addon-side fix
- Skill Master: it hosts a Sim stub (one of the five named hosts). Re-read its host-contract restatement at re-vendor

### G-03

**Simulator refusal: may a host whose engine reads no group/instance state waive those refusals?**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

preview-mode (*The in-game simulator*, refusal bullet) says a simulator MUST refuse in combat, in an instance, or in a group unconditionally, while the Sim API document's H5 and enforcement table say each host's refusal covers "the world rules that apply to the host". A host whose engine reads no group or instance state (Bank Ledger banks in parties) cannot tell whether it may waive the two short of a deviation row. The library-document side of the same conflict is in G-02 (RangeMaster row).

#### Member rows

- BankLedger: preview-mode (*The in-game simulator*) says a simulator MUST refuse "in combat,…

#### Evidence

- BankLedger modules/Sim.lua:101-103
- LibKa0s v1.129.0 docs/api/Sim/version-7.3.12.5-docs.md:1021, 1047-1049 (H5)
- preview-mode, The in-game simulator, refusal bullet

#### Verdict and reason

**fix-standard.** The gap is real. preview-mode (*The in-game simulator*, the refusal bullet, preview-mode.md:52-57) says a simulator MUST refuse "in combat, in an instance, or in a group" with no condition, and says the major "adds no world rule and relaxes none". The LibKa0s Sim document (docs/api/Sim/version-7.3.12.5-docs.md, the enforcement-table row "It refuses in a real group, an instance or combat" plus H5) leaves it to each host to say which world rules apply to it. BankLedger's modules/Sim.lua:97-102 drops the group and instance refusals because its engine reads neither, and it has had to carry deviation row TS-2 (docs/ARCHITECTURE.md:660) while waiting for this ruling. Its case holds up. The simulator sends nothing, writes no SavedVariables (H4) and reads no group or instance state, and players bank in parties and in instanced hubs, so the two refusals would block a harmless preview at the bank. Combat is different and stays unconditional: it protects lockdown-sensitive frame work and keeps a fake feed out of a real fight for every host. The standard should grant the waiver itself, under a stated condition, rather than make each such host write a deviation row (the same reasoning documentation-§8 uses). Nothing restates the refusal list elsewhere: EXECUTIVE_SUMMARY.md and NEW_ADDON_CONTEXT.md don't carry it and no anti-pattern names it, so the edit stays in one section. Fixing the library document's side (H5 and the enforcement row pointing at this rule) belongs to G-02.

#### Standard change

standards/standards/preview-mode.md, *The in-game simulator*, refusal bullet (line 55). Replace the third sub-bullet "  - in combat, in an instance, or in a group." with:
"  - in combat, always;
  - in an instance or in a group, unless nothing the simulation computes, shows or fires reads that state (no party or raid unit, roster, group-type, instance-type or difficulty read, through Compat or around it) and the simulator sends nothing (H1's guarded members only). A host that meets both conditions MAY waive either refusal or both. It names each waiver, with the reason, in a comment at its `refusal` checks and in its simulator spec. The waiver needs no deviation row. A host whose engine reads the state later loses the waiver in the same change (v2.129.0)."
Then, in the paragraph that follows ("The host supplies every one of these..."), change "The major adds no world rule and relaxes none." to "The major adds no world rule and relaxes none; which of the instance and group refusals apply is the host's, on the condition above." Bump the minor to v2.129.0 (the change relaxes a rule, so no compliant addon becomes non-compliant). The changelog entry records this as the G-03 ruling, written as a waiver the host may take, never as a change in what the major does. The entry also names BankLedger's TS-2 row as the case that prompted the rule and retires that row. No ripple to EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md or anti-patterns.md: none of them restates the list (checked by grep). Run scripts/check-standard.sh.

#### Consumers

- BankLedger: delete deviation row TS-2 (docs/ARCHITECTURE.md:660), as the row itself prescribes for this outcome. Rewrite the CHECKS comment in modules/Sim.lua:97-102 to cite the preview-mode waiver instead of TS-2, and name the waiver in the sim spec (req-bl-sim section 6).
- LibKa0s: G-02 aligns the Sim document's H5 and the enforcement-table row with this rule. That change is docs-only.
- Other simulator hosts (AbsorbTracker, CharacterLedger, DropWatcher, KickCD, LootHistory, RangeMaster, MultiMeters, AuraMaster): no action unless one wants the waiver. If one takes it, it needs the condition met plus the named comment and spec line.

### G-04

**Frame strata under a one-row Layer subsection vs the one-row merge SHOULD**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§16 (Size and position, strata bullet, XC-18/XC-21) puts a Frame strata row under a Layer subsection, while options-ui-§7 (U-05c) says a one-row subsection SHOULD merge into a neighbor. A surface or shared tab with a strata row and no Frame level row gets a one-row Layer heading, and neither section says which rule wins.

#### Member rows

- MultiMeters: options-ui-§16 (Size and position) puts Frame strata under a Layer subsection, a…
- PartyFrameEnhanced: options-ui-§16's strata bullet puts a *Frame strata* row "under the *Layer* subs…

#### Evidence

- options-ui-§7 (U-05c); options-ui-§16 (strata bullet, XC-18, XC-21)
- MultiMeters settings/Schema.lua:252-254
- PartyFrameEnhanced settings/General.lua:198-211; docs/settings-rework/2026-12-09/01_INVENTORY.md diagnosis 6

#### Verdict and reason

**fix-standard.** The gap is real. options-ui-§16's strata bullet (options-ui.md:487) says Frame strata goes "on one line under the *Layer* subsection (XC-21)", and its Size and position bullet (options-ui.md:484, XC-18) fixes the subsections as Size, Position, then Layer. options-ui-§7 (options-ui.md:176, U-05c) says a one-row subsection SHOULD merge into a neighbor unless its heading says something the row's label does not. A *Layer* heading over a lone *Frame strata* row adds nothing to the label, so U-05c's exception does not save it, and neither section says which rule wins. Both consumers hit it. MultiMeters (settings/Schema.lua:252-258) has a one-row Layer on its Size and position tab. PartyFrameEnhanced (settings/General.lua:198-211) puts the row under *Party frames* on a shared tab and flagged it as possibly non-compliant. The fix is one sentence of scope in the strata bullet plus a cross-reference in §7. It costs nothing, and it rules both current layouts compliant, so no addon code has to churn. I chose this ruling because the fixed Size / Position / Layer order is what players learn from one addon to the next, and that is worth a one-row heading. Off that tab there is no fixed order to protect, so U-05c's normal merge applies. No ripple is needed: EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md and anti-patterns never mention the Layer subsection or U-05c (grep confirmed).

#### Standard change

1) options-ui-§16, the strata bullet (options-ui.md:487). Replace "It is labeled *Frame strata* and pairs with *Frame level*, where the surface has one, on one line under the *Layer* subsection (XC-21)." with: "It is labeled *Frame strata* and pairs with *Frame level*, where the surface has one, on one line (XC-21). On a *Size and position* tab (the bullet above, XC-18) the row sits under the *Layer* subsection, and that subsection is kept even when *Frame strata* is its only row: the fixed *Size*, *Position*, *Layer* order is the exception options-ui-§7's one-row merge (U-05c) allows. Anywhere else, such as a shared tab with no *Size and position* tab, the row sits under the subsection of the frames it layers, and a *Layer* heading is drawn only where it would hold two or more rows (U-05c applies unchanged) (v2.129.0)."
2) options-ui-§7 (options-ui.md:176). Add to the end of the U-05c sentence: " A *Size and position* tab's *Layer* subsection is the one standing exception: it stays even with one row (options-ui-§16, strata bullet)."
3) Changelog: the v2.129.0 entry in STANDARDS.md gets a line saying that options-ui-§7 and options-ui-§16 now say which rule wins for a one-row Layer subsection (cluster G-04: MultiMeters, PartyFrameEnhanced). No EXECUTIVE_SUMMARY, NEW_ADDON_CONTEXT or anti-pattern ripple is needed.

#### Consumers

- MultiMeters: compliant as is (one-row Layer on its Size and position tab, settings/Schema.lua:252-258); no code change. Its settings-rework proposal should cite the new options-ui-§16 wording, and the gap note in it closes.
- PartyFrameEnhanced: compliant as is (Frame strata under Party frames on the shared tab, settings/General.lua:198-211); no code change. Close diagnosis 6 in docs/settings-rework/2026-12-09/01_INVENTORY.md by citing options-ui-§16 v2.129.0.

### G-05

**A lone simulator step-delay row has no compliant home on a General page of composed/library tabs**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§21 puts the simulator pacing row under a heading or tab named exactly Simulator, options-ui-§15 forbids it as a Master controls extra, and options-ui-§13 says a tab SHOULD hold at least two lines without listing a Simulator tab among its exceptions. An addon whose General page holds only composed/library tabs (Master controls, Skin, Keybindings) has no compliant home for its one row, and siblings diverge (KickCD own one-row tab, MultiMeters Behavior > Simulator, LootHistory Interface > Simulator, DropWatcher General > Simulator).

#### Member rows

- DropWatcher: options-ui-§13's two-line SHOULD and options-ui-§21's Simulator family name leav…
- KickCD: A lone simulator pacing row has no compliant home on a General page with no othe…

#### Evidence

- options-ui-§13 (A tab holds at least two lines, exceptions); options-ui-§15 (no simulator extra); options-ui-§21 Shared family names
- DropWatcher settings/SchemaRows.lua:771-777
- KickCD settings/General.lua:350-358

#### Verdict and reason

**fix-standard.** The gap is real in the current text. options-ui-§13 says a one-line section SHOULD be a subsection of a related tab. Its only exceptions are a page's first tab, the Keybindings tab, the only tab of a one-tab page and a host editor. options-ui-§21 (Shared family names) puts the pacing row under a heading or tab named exactly Simulator. options-ui-§15 rules out a simulator knob as a Master controls extra ("A simulator or developer knob is never an extra").

On a General page whose other tabs are all composed or host-drawn (Master controls, the library's Skin tab via O.AppearanceTab, Keybindings), no schema-drawn tab can take a Simulator subsection. Every placement therefore breaks one rule or another. Two addons have this layout today:
- DropWatcher: settings/SchemaRows.lua:787-794. Line numbers have moved since the evidence was taken; the General page groups are only Simulator and SKIN_GROUP.
- KickCD: settings/General.lua:287-295. Its header comment, lines 3-6, documents the three-tab strip.

Both draw a one-row Simulator tab, which is the only sensible answer. MultiMeters (Schema_General.lua:267, Behavior > Simulator) and LootHistory (SchemaGeneral.lua:233, Interface > Simulator) have a real tab, so they use the subsection.

The siblings do not actually disagree. They are following one implicit rule, "subsection where a schema tab exists, otherwise its own tab", which the standard never states. The fix is one exception clause plus one placement sentence. It needs no library change and no migration, since a group is not a stored path, and it fits the v2.129.0 release that is already authorized. Declining would leave a SHOULD finding that every simulator addon of this shape would carry or record as a deviation, for a layout the standard has no better answer to.

#### Standard change

1. options-ui-§13, bullet "A tab holds at least two lines (SHOULD)". Change the exception list to read: "...except a page's first tab, the Keybindings tab (§20), the only tab of a one-tab page, a host editor (a list, grid or tree) (U-06a), and a *Simulator* tab holding the simulator's pacing row alone on a General page with no other schema-drawn tab to carry it (§21; v2.129.0)."

2. options-ui-§21, bullet "Shared family names (SHOULD)". After "...under a heading or tab named exactly *Simulator*", insert: ", placed as a *Simulator* subsection of a schema-drawn General-page tab where one exists (*Behavior*, or the tab holding the addon's other general rows), and as its own one-row *Simulator* tab only where the General page holds nothing else that is schema-drawn: its tabs are Master controls (§15), whose extras slot never takes it, and host tabs such as Skin and Keybindings, which take no schema rows (§13)". Keep the rest of the bullet as it is ("and its tooltip opens 'Paces /<slash> sim: '...").

3. Version and changelog: record this as one item in the v2.129.0 entry in STANDARDS.md, citing options-ui-§13 and options-ui-§21.

No ripple is needed. EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md, NEW_ADDON.md and AUDIT.md do not list the two-line exceptions or the Simulator placement (checked with grep). NEW_ADDON_CONTEXT.md item 18 says there is no scaffold for a simulator. No anti-pattern is involved, because §21 strays have none. Run scripts/check-standard.sh afterwards.

#### Consumers

- KickCD (already conforms: one-row Simulator tab, General.lua:287-295; close the gap row, no code change)
- DropWatcher (already conforms: General > Simulator one-row tab, SchemaRows.lua:787-794; close the gap row, no code change)
- MultiMeters (already conforms: Behavior > Simulator subsection; no action)
- LootHistory (already conforms: Interface > Simulator subsection; no action)

### G-06

**options-ui-§16 Size and position (and two-subject "X and Y" tabs) vs the options-ui-§7 "stems included" rule**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§16 names a tab "Size and position" with subsections Size and Position, and options-ui-§21 joins two subjects in a tab label with "and" (Background and border), while options-ui-§7 says a subgroup MUST NOT restate its tab's name, stems included. The rules contradict for every addon that adopts the §16 shape; whether a two-subject tab may head its subjects by those names is unstated.

#### Member rows

- AbsorbTracker: options-ui-§16 "Size and position (SHOULD)" names the tab "Size and position" wi…
- CombatTrail: options-ui-§7 forbids a subsection restating its tab's name "stems included", wh…

#### Evidence

- options-ui-§16 (XC-18 bullet) vs options-ui-§7 (standards/standards/options-ui.md:172 vs :553)
- AbsorbTracker docs/settings-rework/2026-12-09/02_PROPOSAL.md §3
- CombatTrail settings/Lanes.lua:200,214,275,288

#### Verdict and reason

**fix-standard.** The two rules do contradict in the current text. options-ui-§7 (options-ui.md:172) says a `subgroup` MUST NOT restate its tab's name, "stems included". options-ui-§16's "Size and position (SHOULD)" bullet (options-ui.md:484) then names the tab *Size and position* and its subsections *Size* and *Position*, both stems of that tab label. options-ui-§21's "Two subjects" bullet (options-ui.md:553) makes the two-subject "X and Y" tab label canonical. CombatTrail already ships the conflict: `at(TAB.size, L["Size"])` under the Size and position tab, and `at(TAB.bg, L["Background"])` under Background and border (settings/Lanes.lua:200, :275). AbsorbTracker's 02_PROPOSAL.md (rows 104 and 161) follows §16 and logs the clash as a standard gap. Every addon that adopts the §16 shape breaks a MUST to follow a SHOULD, so an audit would flag compliant code. §7 has a real purpose: stop a heading from saying the label twice. A two-subject tab split under its subjects' own names doesn't do that, because each heading names half the label and tells the player where one subject ends. So the fix is to scope §7's ban, not drop it. This is a small wording change in one section file, so it doesn't need a library change.

#### Standard change

1) options-ui-§7, the "A tab that covers more than one subject" paragraph (options-ui.md:172). After "...(a *Pricing* subsection under an *AH price* tab restates it)", insert: "The one exception is a tab whose label joins its subjects with 'and' (options-ui-§21, *Two subjects*). Its subsections MAY be exactly those subjects, named as the label names them and in the label's order (*Size* then *Position* under *Size and position*; *Background* then *Border* under *Background and border*). Each heading names one half of the label, so it marks where one subject ends and does not repeat the tab. Any further subsection on that tab follows the rule above (*Layer* under *Size and position*, options-ui-§16). A subsection that repeats the whole joined label, or a stem of a single-subject tab label, still restates it (v2.129.0)." Leave the rest of the paragraph (the fake-second-tab-level ban) unchanged.
2) options-ui-§16, the "Size and position (SHOULD)" bullet (options-ui.md:484). Append: "These subsection names are the two-subject case options-ui-§7 allows and do not restate the tab."
3) options-ui-§21, the "Two subjects (MUST)" bullet (options-ui.md:553). Append: "Such a tab MAY head its subsections with exactly those subjects' names (options-ui-§7)."
4) Release v2.129.0: bump the STANDARDS.md header and write its changelog entry, and move the v2.128.0 entry to the top of standards/CHANGELOG.md. Ripple check: grep showed no "stems" or "Size and position" wording in EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md or anti-patterns.md, so those files need no edit unless the release's other entries touch the options-ui summary line. No anti-pattern number changes. Run `bash scripts/check-standard.sh` and it must exit 0.

#### Consumers

- AbsorbTracker: remove the logged tension from docs/settings-rework/2026-12-09/02_PROPOSAL.md row 161 (or note it resolved by v2.129.0) and keep the Size/Position subsections
- CombatTrail: settings/Lanes.lua:200,214,275,288 are compliant once v2.129.0 lands; no code change, just re-vendor the standards reference
- Every addon re-vendoring the standard to v2.129.0 (wow-revendor-standards), so later audits stop flagging Size/Position and Background/Border subsections under a two-subject tab

### G-07

**options-ui-§7 stem rule unclear for game compound terms and for parts of the tab's surface**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§7's "a subgroup MUST NOT restate its tab's name, stems included" does not say whether a game compound term sharing a stem (Item level under Items) or a heading naming a part of the tab's surface (Button glow on Buttons, Icon glow on Icons, Page row/Page indicator on Paging, Hub border/Hub circle on Hub; owner-accepted in item 020 the day v2.88.0 wrote the sentence) restates it; the one example (Pricing under AH price) is narrower.

#### Member rows

- DropWatcher: options-ui-§7's "stems included" restatement rule does not say whether a game co…
- QuickComms: options-ui-§7's "a subgroup MUST NOT restate its tab's name, stems included" is…

#### Evidence

- options-ui-§7
- DropWatcher settings/SchemaRows.lua:351-358
- QuickComms settings/SchemaMembers.lua:640, :699, :807, :821; settings/SchemaIcons.lua:45; Ka0sAddonsCommonTasks/docs/2026-10-24-KEYBINDS_LAYOUT_STRATA/plan-data/accepted.json

#### Verdict and reason

**fix-standard.** The gap is real. options-ui-§7 (options-ui.md:172) says a `subgroup` "MUST NOT restate its tab's name, stems included" and gives one example, *Pricing* under *AH price*. That example is the tab's own subject in different words. Read literally, "stems included" condemns headings the owner has accepted and the collection ships:
- QuickComms has *Button glow* under the *Buttons* tab (SchemaMembers.lua:572/647), *Icon glow* under *Icons* (SchemaIcons.lua:42/45), and *Page row* and *Page indicator* under *Paging* (SchemaMembers.lua:802/814/828).
- *Hub border* and *Hub circle* were accepted under the old *Hub* tab in item 020. That tab has since merged into *Wheel*, so this pair is now moot.
- DropWatcher went the other way. It renamed *Item kinds* to *Kinds* and kept *Item level* as the game's own term (SchemaRows.lua:355-357), which a strict reading of the rule would also flag.

So two auditors reading the same sentence can reach opposite verdicts. The intent behind the rule is redundancy (a heading that tells the player nothing the tab label has not already told them). It was never meant to ban any shared token. Matching on the token alone makes game terms and part names into false findings.

The fix is one sentence in one section. It is a clarification, not a new obligation, so no addon has to rename anything. No library seam is involved.

#### Standard change

options-ui-§7 (standards/standards/options-ui.md, the paragraph at line 172 starting "A tab that covers more than one subject MUST..."): replace "A `subgroup` **MUST NOT** restate its tab's name, stems included (a *Pricing* subsection under an *AH price* tab restates it), and it **MUST NOT** be used..." with:

"A `subgroup` **MUST NOT** restate its tab's name, stems included: a heading restates its tab when it names the tab's own subject again, in the same words or in others (a *Pricing* subsection under an *AH price* tab, or *Item kinds* where *Kinds* reads alone, restates it). Sharing a word with the tab is not restating it. A heading that names one **part** of the tab's subject (*Button glow* under *Buttons*, *Page indicator* under *Paging*), or that is the game's own compound term (*Item level* under *Items*), tells the player something the tab label does not, and it complies. Where dropping the shared word still leaves a heading that reads alone and cannot be mistaken for something else, the shorter heading **SHOULD** be used. A `subgroup` also **MUST NOT** be used..." (the rest of the sentence is unchanged: "to fake a second tab level: if a subsection wants its own tab, give it one.")

The edit is inside one paragraph, so no `filename-§N` moves. Ripple:
- The v2.129.0 changelog entry in STANDARDS.md, with the v2.128.0 entry moved to the top of standards/CHANGELOG.md.
- Bump the version and date.
- EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md, AUDIT.md and anti-patterns do not carry the stem wording (grep shows options-ui.md:172 is its only home), so none of them needs an edit.
- Run scripts/check-standard.sh before committing.

#### Consumers

- DropWatcher: no rename needed. Optionally reword the settings/SchemaRows.lua:355-356 comment to cite the clarified rule (Item level is the game's compound term). Re-vendor the standard reference on the next sync.
- QuickComms: no rename needed. Button glow, Icon glow, Page row and Page indicator comply as part names. Re-vendor the standard reference on the next sync.

### G-08

**A leading row that governs the subsections below it (selector or shared input) has no compliant shape**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§7 (U-05b) admits only a leading master switch unheaded and says a one-row subsection SHOULD merge into a neighbor. A leading selector whose value picks which shownWhen subsections are drawn (options-ui-§22), or a single shared input that governs every subsection below it (a delay applying to both Chat summary and Popup window), is neither a master switch nor a subsection: heading it alone makes a one-row subsection, merging misfiles it. Proposed: admit a lone governing row beside the master-switch case, or exempt a one-row subsection whose row governs two or more siblings.

#### Member rows

- AuraMaster: options-ui-§7 admits one leading unheaded master switch (U-05b) but is silent on…
- WhatGroup: A single shared input that governs every subsection below it has no compliant sh…

#### Evidence

- options-ui-§7 (U-05b, one-row merge); options-ui-§22
- AuraMaster settings/Layout.lua:398; settings/Text.lua:512
- WhatGroup settings/Schema.lua:158-166; core/WhatGroup.lua:991

#### Verdict and reason

**fix-standard.** The gap is real. options-ui-§7 (options-ui.md:174) says the leading master switch "is the only **setting** row that may" sit unheaded (U-05b). U-05c (line 176) says a one-row subsection SHOULD merge into a neighbor. Two shapes in the collection fit neither rule.

1. AuraMaster settings/Layout.lua:399. The *Attach to* selector leads the *Position and growth* tab with no heading. Its value picks which of the *Screen*, *Another container* and *Named frame* subsections are drawn (options-ui-§22, shownWhen). It is not a master switch, because *Growth* always shows. Under the current text it is an unheaded setting row, which is a MUST-level stray. Giving it a heading would create a one-row subsection, and merging it into *Screen* would hide it whenever that subsection is hidden. The same applies to *Effect* (settings/Text.lua:512). AuraMaster's own rework already logged this as a standard gap (docs/settings-rework/2026-12-09/01_INVENTORY.md, D-6).

2. WhatGroup settings/Schema.lua:158-166. `notify.delay` applies to both *Chat summary* and *Popup* (core/WhatGroup.lua:991). The addon gave it a one-row *Timing* subsection, which U-05c discourages. Merging it into either neighbor would file it under one of the two things it delays.

The intent behind U-05b is "a row that governs everything below it leads unheaded", and both cases fit that intent. This is a one-paragraph change to an existing permission, not a new rule.

#### Standard change

v2.129.0 changelog entry. Edits:

1. In options-ui-§7, replace the paragraph that starts "**A leading master switch MAY sit unheaded.**" with:

"**A leading governing row MAY sit unheaded.** One row that governs every subsection below it MAY lead the tab above its first subsection heading, with no heading of its own. It is the only **setting** row that may (U-05b), and it is one of three kinds:
(a) a **master switch** that turns everything below it on or off;
(b) a **selector** whose value picks which of the subsections below are drawn (options-ui-§22, `shownWhen`);
(c) a **shared input** whose value applies to every subsection below it alike. Its tooltip names those subsections (*Applies to both the chat summary and the popup*).
A row that governs only some of the subsections below it is not a governing row and sits under its subject's heading. A tab has at most one unheaded setting row (v2.129.0). A `note` row that only explains that row, such as §14's linked-instance hint (*Untick Link to <Source> above …*), MAY sit unheaded directly under it, because the hint's "above" is true only there; any other note row sits under the heading of the subject it explains (v2.124.0)."

2. Append to the U-05c sentence (the one-row merge): "A governing row (U-05b) is never a one-row subsection: it leads unheaded instead of taking a heading of its own or merging into one of the subsections it governs."

3. options-ui-§14 (line 385, linked instances): "where that switch leads the tab unheaded" stays correct. No change.

Ripple:
- EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md and AUDIT.md never state U-05b ("unheaded" does not appear in any of them). Make no change there unless a pass finds a paraphrase of "only the master switch".
- No anti-pattern change. U-05b is a permission, not an anti-pattern.
- Run `bash scripts/check-standard.sh`.

#### Consumers

- AuraMaster: no code change. The unheaded *Attach to* (settings/Layout.lua:399) and *Effect* (settings/Text.lua:512) become compliant under U-05b(b). In docs/settings-panel.md, cite U-05b(b) for both rows. Close the D-6 side finding in docs/settings-rework/2026-12-09/02_PROPOSAL.md at re-vendor of the standard.
- WhatGroup: optional. Drop the one-row *Timing* subgroup from `notify.delay` (settings/Schema.lua:158-166) so it leads the Notifications tab unheaded under U-05b(c). Its tooltip already names both consumers. Keep the path unchanged and update docs/settings-panel.md and the smoke row.
- dev-copilot: commands/wow-settings-rework.md lines 105 and 158 say 'the unheaded master switch'. Reword to 'the unheaded governing row (master switch, selector, or shared input)'.
- All addons: re-vendor the standard to v2.129.0 (three-place reference).

### G-09

**An instance's identity rows (Name) on its General tab: unheaded beside the switch, or which heading?**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§7 lets only one leading master switch sit unheaded, while options-ui-§13 (Tab names under a rail) and options-ui-§14 put an instance's switch, identity and acts on its General tab and options-ui-§21 puts a Visibility subsection there. The standard names no heading for identity rows and does not say whether Name may sit beside the switch unheaded, so Pad > General, Containers > General and Band sets > General (no switch at all) each need an invented heading.

#### Member rows

- QuickComms: options-ui-§7 lets only one leading master switch sit unheaded, yet options-ui-§…
- RangeMaster: options-ui-§7 lets only a leading master switch sit unheaded, while options-ui-§…

#### Evidence

- options-ui-§7 (U-05b); options-ui-§13 (Tab names under a rail); options-ui-§14; options-ui-§21 Shared family names
- QuickComms settings/SchemaMembers.lua:302-322
- RangeMaster settings/Containers.lua:173-180; settings/BandSets.lua:97-104

#### Verdict and reason

**fix-standard.** The gap is real, and it is a contradiction inside options-ui. options-ui-§7 (options-ui.md:174) allows exactly one unheaded setting row: the leading master switch. But options-ui-§13 ("Tab names under a rail", options-ui.md:346) puts the entry's "switch, identity and acts" on its General tab, so the instance's Name row has to go there too. Neither section says whether Name may sit with the switch or which heading it takes. The three consumers show the cost. QuickComms Pad > General (settings/SchemaMembers.lua:305-312) puts Name and then Enable this pad unheaded above its Visibility subsection, which fails options-ui-§7 as currently worded. RangeMaster made up a heading each time: "Name and what it tracks" for Containers > General (settings/Containers.lua:168, with the unheaded switch at :178) and "Name and matching" for Band sets > General (settings/BandSets.lua:93), which has no switch at all. A canonical *Identity* heading would be the wrong fix. A Name-only subsection is the one-row case options-ui-§7 U-05c says SHOULD merge. RangeMaster's combined headings are legitimate subject headings. And the reasoning behind the lone-switch exception (a row about the whole instance needs no subject label) applies equally to the instance's name. The cheapest coherent fix is to widen the exception from "one switch" to "the instance's basics": its Name row first, then its master switch, and nothing else. No change to EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md, STANDARDS.md or AUDIT.md is needed. A grep for "unheaded", "U-05b" and "master switch" finds them only in options-ui.md and in history. No anti-pattern is needed either, because the change loosens a rule. No library seam is needed: the flow engine already draws rows without a subgroup unheaded. Size S.

#### Standard change

v2.129.0. All edits are in standards/standards/options-ui.md.

(1) options-ui-§7, the paragraph "A leading master switch MAY sit unheaded." (line 174). Replace its first two sentences ("One row that turns everything below it on or off MAY lead the tab ... It is the only **setting** row that may (U-05b).") with:
"One row that turns everything below it on or off MAY lead the tab above its first subsection heading, with no heading of its own. On the General tab (or the General rail entry's first tab) of a page that edits one instance out of many (options-ui-§13 *Tab names under a rail*, options-ui-§14), the instance's **Name** row MAY lead with it, Name first and then the switch. Where the instance has no switch, Name MAY lead on its own. These two rows, the instance's name and its master switch, are its basics, and they are the only **setting** rows that may sit unheaded (U-05b). Any other identity or act row on that tab, such as what the instance tracks or how it matches, sits under the heading of its subject. Heading the Name row together with such a subject (*Name and matching*) is also compliant. A Name-only subsection heading is the one-row case U-05c merges (v2.129.0)."
Keep the rest of the paragraph (the note-row sentence and "(v2.124.0)") unchanged.

(2) options-ui-§13, the bullet "Tab names under a rail" (line 346). After "...holding the entry's switch, identity and acts, is *General*", add: "; its Name row and switch may lead it unheaded (options-ui-§7, U-05b)".

(3) STANDARDS.md. Write the v2.129.0 changelog entry with this ruling, citing the cluster evidence (QuickComms settings/SchemaMembers.lua:305-312; RangeMaster settings/Containers.lua:168,178 and settings/BandSets.lua:93), and move the v2.128.0 entry verbatim to the top of standards/CHANGELOG.md. Bump the version and date. Then run bash scripts/check-standard.sh.

#### Consumers

- QuickComms: compliant as-is under the widened rule (Pad > General has Name, then Enable this pad unheaded, then the Visibility subsection). No code change; cite options-ui-§7 v2.129.0 in its next standards revendor
- RangeMaster: Containers > General ('Name and what it tracks') and Band sets > General ('Name and matching') stay compliant. Optionally pull the Name row out unheaded above the switch. No required change
- AUDIT.md settings check (l) in the dev-copilot audit: no wording change. Audits must no longer flag an unheaded Name row on an instance's General tab

### G-10

**An unheaded act on a subsectioned tab reads as part of the last subsection**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§7 ("No heading over an act") puts an act (purge/delete/duplicate) last on its tab with no heading, but is silent on a tab with subsections: the flow engine (libs/LibKa0s/OptionsFlow.lua endGroup/afterGroup) draws the act after the last subsection run, so it reads as part of that subject. The standard should say how an act separates from a preceding subsection (e.g. host orders subsections so the act follows its own subject).

#### Member rows

- OutfitterReborn: options-ui-§7 puts an act (a purge or delete button) last on its tab with no hea…
- RangeMaster: options-ui-§7 puts an act last on its tab with no heading, but the flow engine d…

#### Evidence

- options-ui-§7 No heading over an act
- libs/LibKa0s/OptionsFlow.lua:107-112, 165-190, 366-386
- OutfitterReborn settings/General.lua:125-130, :149-155
- RangeMaster settings/Containers.lua:420-429

#### Verdict and reason

**fix-standard.** The gap is real. options-ui-§7 ("No heading over an act", standards/standards/options-ui.md:178) bans a builder-drawn heading over an act and sends the act "last on its tab". It says nothing about a tab with subsections. On such a tab, LibKa0s's flow engine (LibKa0s/LibKa0s/OptionsFlow.lua:165-171 endGroup, :181-192 endSubgroup) draws the afterGroup act right under the last subsection's rows, so the act appears to belong to that subsection.

Both member rows show it:
- OutfitterReborn: settings/General.lua:138-147 puts "Delete all outfits…" under the Outfit changes subsection, and the file's own comment admits "it follows the Outfit changes subsection".
- RangeMaster: settings/Containers.lua:460-468 puts Duplicate/Delete container under Sounds, padded only by the note's gapBelow.

No library change is needed. The seams already exist:
- afterSubgroup (OptionsFlow minor 2) places an act inside the subject it belongs to.
- afterGroup places a tab-wide act.

A spacer rule would need SECTION_TOP_SPACER, which is internal (LibKa0s/Options.lua:107-112). The gap it would add is only 10 against ROW_VSPACER's 8, too small to separate anything, so a new seam isn't worth it. A rule about placement and wording fixes the misreading without touching any code.

No other doc restates this §7 paragraph. I grepped EXECUTIVE_SUMMARY, NEW_ADDON_CONTEXT, AUDIT.md and NEW_ADDON.md and found nothing. So the only ripple is the version bump and changelog, plus a U-05 tag if the lead wants one.

#### Standard change

options-ui-§7 (standards/standards/options-ui.md:178), paragraph "No heading over an act; editors head their subjects too." Insert after "...the act goes last on its tab instead (options-ui-§21, *Shared family names*)." and before "A bespoke editor that draws no schema rows...":

"**On a tab with subsections, an act MUST NOT read as a row of the subsection above it (v2.129.0).** An act on one subsection's subject (a *Pick on screen* under *Frame*) closes that subsection through the flow's `afterSubgroup` seam, not the tab's end. An act on the tab's whole subject (delete or duplicate the instance, delete every outfit, purge history) goes after the last subsection through `afterGroup`. The host SHOULD order its subsections so the one closest to the act's subject comes last. The button's label MUST name its whole object (*Delete container…*, *Delete all outfits…*, *Purge history…*), never a bare *Delete* or *Reset* that would read as scoped to the subsection above it. The separation comes from placement and wording. It never comes from a heading, a divider or a hand-set gap."

Ripple: bump STANDARDS.md to v2.129.0, write its changelog entry and move the v2.128.0 entry to the top of standards/CHANGELOG.md. EXECUTIVE_SUMMARY, NEW_ADDON_CONTEXT, the playbooks and anti-patterns need no edit, since none restates this paragraph. Run scripts/check-standard.sh afterward.

#### Consumers

- OutfitterReborn: check settings/General.lua:136-147. Delete all outfits… is a tab-wide act with a whole-object label, so it already complies. Optionally reword the comment that says it 'follows the Outfit changes subsection'.
- RangeMaster: check settings/Containers.lua:460-468. Duplicate/Delete container are tab-wide acts with whole-object labels, so they already comply. Confirm the 'Copy settings from' line that renderCopy draws is not a builder-drawn heading over an act; the same §7 sentence would cover that.

### G-11

**OptionsComposeMaster Test mode row lacks default = false, so Reset all settings never ends test mode**

- Verdict: **fix-library** (gap real: yes)
- Size: S
- Raised as: library

#### Merged gap

LibKa0s-Options-1.0 OptionsComposeMaster emits the Master-controls Test mode row (testModePath) with sessionOnly = true and no default, and LibKa0s-Schema-1.0 ApplyDefault returns false for a nil default, while options-ui-§15 says the mode is ended by Reset all settings because the row declares default = false (the Sim mode row from the same composer does). Every host binding the composed row as given keeps test mode on after RestoreAllDefaults; CharacterLedger and TradeCraft fixed it locally.

#### Member rows

- CharacterLedger: LibKa0s-Options-1.0 OptionsComposeMaster emits the Master-controls *Test mode* r…
- TradeCraft: LibKa0s-Options-1.0's MasterControls composer emits the *Test mode* row (testMod…

#### Evidence

- libs/LibKa0s/OptionsComposeMaster.lua:148-158
- libs/LibKa0s/Schema.lua:648-660
- options-ui-§15 (standards/standards/options-ui.md:420)
- CharacterLedger docs/test-sim/2026-12-09/03_FIX_LIST.md TS-1
- TradeCraft tests/test_test_mode.lua "test mode: Reset all settings ends it"

#### Verdict and reason

**fix-library.** The gap is real, and the library is at fault, not the standard.

- **What the standard says.** options-ui-§15 (standards/standards/options-ui.md:420) says Test mode is session-only and is ended by Reset all settings, because "the row declares `default = false`". It also says the row is "composed, never hand-written", emitted by the `MasterControls` composer from `testModePath`.
- **What the composer emits.** LibKa0s/LibKa0s/OptionsComposeMaster.lua:148-158 emits the testMode row with `sessionOnly = true` and no `default`. The Sim mode row in the same file does declare `default = false` (line 91), and its comment at lines 66-69 gives the reason: Reset all settings walks the session rows and writes each row's default.
- **Why the reset misses the row.** `S.ApplyDefault` (LibKa0s/LibKa0s/Schema.lua:655-659) returns false and writes nothing when `default` is nil. So the reset never reaches the row, and a host that binds the composed row as given stays in test mode. The doc comment at Schema.lua:650-651 even says "with no default, a reset does not reach the row (options-ui-§15's test mode reads this way)". That has the standard backwards.

**Hosts are working around it in three different ways.**
- CharacterLedger (settings/General.lua:94-109) and TradeCraft (settings/General.lua:99-102) patch `row.default = false` onto the returned row.
- MultiMeters (settings/Schema_Compose.lua:570-580, whose comment describes the bug exactly), BankLedger (settings/Schema.lua:386) and PremadeGroupsFilterExtension (settings/Panel.lua:65) pass the existing `spec.defaults = { testMode = false }` seam (OptionsCompose.lua:286/295).
- The other testModePath hosts do neither, so Reset all settings in those addons leaves test mode on.

A one-line default in the composer fixes it for every host. It stays backward compatible: `spec.defaults` still wins leaf by leaf, and the hosts that patch rows set the same value. The standard needs no edit, because its text is already correct and the library will now match it.

**Out of scope.** The Debug console row also has no default. The standard does not say whether a reset closes the console, so this ruling does not cover it.

#### Library change

**Module: LibKa0s/LibKa0s/OptionsComposeMaster.lua (LibKa0s-Options-1.0, ships in LibKa0s v1.130.0).**
- In the testMode `emitNoted` spec (lines 149-158), add `default = false` beside `sessionOnly = true`. Add a comment in the style of the Sim row's: "Reset all settings writes each session row's default (S.ApplyDefault restores nothing for a nil default), and options-ui-§15 ends test mode on that reset."
- `emitNoted` already applies `spec.defaults` after the literal (OptionsCompose.lua:295), so `defaults.testMode` still overrides it.
- Bump `MASTER_MINOR` from 1 to 2, which also updates `lib.MODULES.OptionsComposeMaster`. Add a "Minor 2:" line under the minor-1 note.
- Leave the Options shell MINOR (40) alone unless the library's per-file minor convention requires the shell to move with it. The file already pairs on the shell minor.

**API.** `MasterControls(spec)` keeps its signature. The only behavior change: the composed Test mode row now carries `default = false`, so `RestoreAllDefaults` / Reset all settings calls the host's bound set(false) and test mode ends. Nothing changes for a host that passes no `testModePath`.

**Update the stale doc comments:**
- `testModePath` (OptionsComposeMaster.lua:280-285): add "Reset all settings ends it (default false)", matching the simPath note.
- Schema.lua:650-651: replace "(options-ui-§15's test mode reads this way)" with a neutral example, or drop it. A nil default still means no restore, so `S.ApplyDefault` behavior does not change.

**docs/api.** Write the new Options version page per the library's convention, the successor to docs/api/Options/version-40.5.47.3.7.2.9.18.3.1.4.21.1.13.7.5.8.8.12.2.1.2.5.2-docs.md, with the master-file minor incremented.
- Amend the `testModePath` bullet (currently around line 4516). It should say the row is `sessionOnly` with `default = false` from OptionsComposeMaster minor 2, so Reset all settings ends test mode (options-ui-§15).
- Add a since-note: before minor 2 a host had to pass `defaults = { testMode = false }`.
- Update docs/api/README.md's module table entry for OptionsComposeMaster, and add a CHANGELOG.md entry for v1.130.0.

**Tests.** In tests/test_options_compose_master.lua:
1. With `testModePath` set, the emitted row has `default == false` and `sessionOnly == true`.
2. `spec.defaults = { testMode = true }` still overrides it, so the seam is preserved.
3. An integration case through LibKa0s-Schema: the row is bound to a get/set pair holding true; a bracketed reset (`ApplyDefault` over the rows) calls set(false) once and the value reads false. Before the fix, `ApplyDefault` returned false.
4. Without `testModePath`, the rows are byte-identical to minor 1.

Run luacheck and the headless harness, plus the library's check-standard counts (library-stack-§7) if the module count line moves.

#### Consumers

- CharacterLedger (after re-vendor to v1.130.0, remove the local row.default patch at settings/General.lua:94-109; keep its test 'Reset all settings ends test mode')
- TradeCraft (after re-vendor, remove the local patch at settings/General.lua:99-102; keep tests/test_test_mode.lua 'Reset all settings ends it')
- MultiMeters (after re-vendor it may drop testMode from spec.defaults at settings/Schema_Compose.lua:580 and the comment explaining it; optional, the override is harmless)
- BankLedger (may drop defaults.testMode at settings/Schema.lua:386; optional)
- PremadeGroupsFilterExtension (may drop defaults.testMode at settings/Panel.lua:65; optional)
- AbsorbTracker, AuraMaster, CombatTrail, DpsRace, DropWatcher, ItemSearch, KickCD, LootHistory, OutfitterReborn, PanelMaster, PrettyChat, QuickComms, RangeMaster, WhatGroup (each picks up the fix on re-vendor; check that the bound test-mode set is value-based, so set(false) while off does nothing and prints nothing, and add a 'Reset all settings ends test mode' test)

### G-12

**Does test mode / the unlocked preview override a visibility rule that hides the display?**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

preview-mode (a test mode lets the player see and position the display; lockIsPreview unlock) and options-ui-§15 (General visibility, Lock frame) do not say whether test mode or the unlocked view overrides a stored visibility (Never, Only in combat, a display's own combat visibility) that hides the display. With such a value, unlock / test mode shows nothing and, since test mode refuses combat, the player can never place the display, while the Lock frame tooltip says it "can be seen and placed".

#### Member rows

- ConsumableMaster: preview-mode and options-ui-§15 do not say whether the unlocked view of an addon…
- OutfitterReborn: preview-mode says a test mode lets the player see and position the display, and…

#### Evidence

- preview-mode (test mode bullet); options-ui-§15
- ConsumableMaster modules/MacroBar.lua:472-497, core/MacroBarModel.lua:76-92, core/SlashCommands.lua:987, core/SkinSetup.lua:534-546; docs/test-sim/2026-12-09/03_FIX_LIST.md TS-1
- OutfitterReborn modules/Bar.lua:128-139, :181-185; docs/test-sim/2026-12-09/03_FIX_LIST.md SF-1

#### Verdict and reason

**fix-standard.** The gap is real. preview-mode (the test-mode bullet and its lockIsPreview exception) and options-ui-§15 never say which wins when a stored visibility hides the display while the player is trying to place it. The visibility rule can be General visibility (Never / Only in combat), a display's own combat mode, or the two together. The nearest text is options-ui-§15's Test mode bullet, "It shows the display without requiring an unlock". That sentence only rules on the lock, not on visibility.

The silence causes a real dead end. Test mode is refused in combat and ends when combat starts. So with Never or Only in combat stored, the display can never be seen or placed, even though the library's lockIsPreview Lock frame tooltip promises it "can be seen and placed".

Two addons show the silence leading to different answers:
- OutfitterReborn modules/Bar.lua:181-185 checks visibilityAllows() before Preview.IsActive(), so visibility wins and test mode shows nothing (SF-1).
- ConsumableMaster's ResolveVisibility (core/MacroBarModel.lua:76-92) now takes an `unlocked` argument. For Never plus unlocked it returns "[combat] hide; show", so the unlocked view wins out of combat (TS-1).

The second behavior is the right rule: it keeps the reason test mode refuses combat (no placeholder covers real data in a fight) and still makes placement possible. The skin picker bullet already shows "a hidden display" in test mode, so the rule matches existing intent. This is a standard-only fix. The library has nothing to add: visibility is resolved by the host, and the composer's tooltip text becomes true once the rule binds.

#### Standard change

v2.129.0. Write one rule in preview-mode and point to it from options-ui-§15; do not restate it there.

1. preview-mode, in the "MUST ship a test mode" bullet, directly after its Exception sentence. Add this as a new sub-paragraph or sentence:
"**Placement outranks a visibility rule out of combat (MUST, v2.129.0).** While the test mode is on, and under the exception while the display is unlocked, the display shows out of combat whatever a stored visibility rule says: the addon-wide General visibility (`Never`, `Only in combat`, options-ui-§15) and any per-display visibility of the display's own (a bar's *Only in combat* or *Hide in combat*) are set aside, because a test mode refuses combat and such a rule would otherwise leave the display impossible to see or place. The override is out of combat only: in combat the stored rule governs again (an explicit test mode has already ended, and an unlocked lockIsPreview display follows its visibility, so `Never` hides it in a fight). It never overrides *Enable* or a stood-down addon (a disabled addon draws nothing), and an addon MAY keep its own non-visibility suppressions (a pet battle, a vehicle). The stored visibility value is not changed, and it applies again when the mode ends or the display is re-locked. A test mode or unlocked view that shows nothing because a visibility rule hides the display is anti-pattern #80."

2. options-ui-§15:
- At the end of the "General visibility is a dropdown" bullet, add: "A test mode, or an unlocked view that is the test mode, shows the display out of combat whatever this value says (preview-mode, *Placement outranks a visibility rule out of combat*)."
- In the "Test mode belongs here" bullet, after "It **shows** the display without requiring an unlock", add: "or a permissive visibility (preview-mode)".

3. anti-patterns #80: widen its wording so it also covers "a test mode, or an unlocked view that is the test mode, that a stored visibility rule keeps hidden out of combat". This avoids a new number and keeps the anti-pattern range unchanged.

Ripple:
- EXECUTIVE_SUMMARY preview/test-mode line: add the clause "shows the display out of combat whatever the visibility setting says".
- NEW_ADDON_CONTEXT preview/test-mode scaffold guidance: one line saying the show decision applies test mode / unlock before the visibility rule out of combat, with the ConsumableMaster ResolveVisibility truth table as the model.
- STANDARDS.md changelog entry plus version bump.
- Run check-standard.sh.
No library change, no playbook change.

#### Consumers

- OutfitterReborn: Bar.ShouldShow (modules/Bar.lua:181-185) must check Preview.IsActive() before visibilityAllows() out of combat (SF-1)
- ConsumableMaster: confirm ResolveVisibility's unlocked branch covers every case (Never, Only in combat, the opposed pairs), and that tests/test_macrobar.lua:510 is re-pinned to the new behavior and MB.ApplyLock re-runs applyVisibility (TS-1)
- Every other addon with a test mode or lockIsPreview and a General visibility row: check at its next audit against the widened anti-pattern #80

### G-13

**Unlock-is-the-preview exception hosts cannot show rendering states the static placeholder never draws**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

preview-mode's exception (unlocking is the test mode: no Test mode row, no test verb; options-ui-§15) gives a host no sanctioned way to hold a second placeholder state (no held state word like /<slash> test <state>, and whether /<slash> unlock <state> is anti-pattern #80's two switches is unstated), while *Kept current at every release* Coverage asks only for elements "that the preview draws" yet counts every state or why not. Configurable states the placeholder never draws (cast-state colors: channel, empower, uninterruptible, interrupted; target reaction colors) change nothing visible while unlocked. Needed: allow the placeholder to follow the settings section in view, a state word on the unlock verb, or require pointing to a scenario.

#### Member rows

- KickCD: preview-mode's exception (unlocking is the preview, no Test mode row, no `test`…
- PartyFrameEnhanced: preview-mode, *Kept current at every release*, *Coverage* asks only that display…
- PartyFrameEnhanced: preview-mode's *Exception* (unlocking is the test mode, "no separate test mode,…

#### Evidence

- preview-mode, the exception paragraph and Kept current at every release (Coverage); options-ui-§15; anti-pattern #80
- KickCD modules/Castbar.lua:576-586; settings/Castbar.lua tooltips.barColor; docs/test-sim/2026-12-09/03_FIX_LIST.md TS-2
- PartyFrameEnhanced modules/CastBars.lua:299-312; modules/TargetFrames.lua:108-120; modules/Preview.lua:7-15; docs/slash-dispatch.md:24; docs/test-sim/2026-12-09/03_FIX_LIST.md TS-1, TS-2

#### Verdict and reason

**fix-standard.** The gap is real, but small. preview-mode's Exception (line 10), options-ui-§15's Test mode bullet and the exemption in anti-pattern #80 all forbid a `test` verb or row for an unlock-is-preview host. None of them says whether the placeholder may draw more than one state, or whether a state word on `unlock` counts as #80's second switch. *Kept current at every release*, Coverage (line 93), only asks about elements "that the preview draws". So a configurable color for a state the placeholder never draws is caught by no rule and pointed at no sanctioned remedy. Both member addons worked around this and had to argue it out in their test-sim fix lists. KickCD's TS-2 trade-off says it "may not add a held state word". PartyFrameEnhanced's TS-1 trade-off reads "silent on any other spelling (gap filed)". Each addon can fix its own case within today's text: PartyFrameEnhanced varies the state per unit, and KickCD points at `/kcd sim start miss` or makes the placeholder follow the section in view. So I'm ruling for a clarification, not new machinery. It allows the two placeholder techniques, bans a state argument on lock/unlock so the exception stays one switch, keeps `/<slash> debug hold` as the existing debug escape hatch, and lets Coverage name what the static placeholder leaves out. LibKa0s needs no change, because placeholder data belongs to the host and the composer's `lockIsPreview` stays as it is.

#### Standard change

v2.129.0. Three sections, one rule.
1) preview-mode, the **Exception** sentence in the test-mode MUST bullet (line 10). After "...no separate test mode, row or `test` verb." insert: "**Its placeholder MAY show more than one state (v2.129.0)**: it MAY give each instance it draws its own state (one unit a channel, another an uninterruptible cast, another interrupted), and it MAY draw the state whose settings are in view, for as long as that settings section is shown in the panel. Both stay data inside the unlocked view, so they add no switch. **The lock verbs take no state argument (MUST NOT)**: `/<slash> unlock <state>`, or any other way of holding a chosen state that the unlocked view does not already draw, is the second switch this exception rules out (anti-pattern #80). The one-shot debug hold below MAY take a state as its value."
2) preview-mode, *Kept current at every release*, the **Coverage** bullet (line 93). Append: "A configurable look for a display state (a color, texture or icon for a channel, an uninterruptible or interrupted cast, a reaction) that neither the placeholder nor any scenario draws counts as uncovered. Either draw it (in an unlock-is-preview host, by one of the two means the Exception allows) or record why not under `## Preview and simulation data`. Where only a scenario draws it, the setting's row or section note **SHOULD** name that scenario (`/<slash> sim start <scenario>`)."
3) options-ui-§15, the Test mode bullet (line 420). After "...and `/<slash> lock` / `unlock` are its verbs." add: "Those verbs take no state argument. Showing more than one state in the unlocked view is placeholder data, never a second switch (preview-mode, *Exception*)."
Ripple: anti-patterns #80. At the end of the Exempt clause add: "...a `test` verb beside it, or a state argument on `unlock`, would be the duplicate. Per-instance or section-following placeholder states are not." NEW_ADDON_CONTEXT.md item 18 (line 1698): one clause, "an unlock-is-preview addon MAY vary placeholder states per instance or by the settings section in view, and takes no `unlock <state>`." EXECUTIVE_SUMMARY: no change. Changelog entry in STANDARDS.md, and run check-standard.sh.

#### Consumers

- KickCD: TS-2. Either a section-following placeholder for the Uninterruptible look (now explicitly allowed) or a note on the Uninterruptible section naming `/kcd sim start miss` (the SHOULD). Record the choice under Preview and simulation data at the next release.
- PartyFrameEnhanced: TS-1 (per-unit cast states) and TS-2 (per-unit target reactions) are now explicitly sanctioned and need no state word. Adopt them as the 03_FIX_LIST proposes, and do not add `/pfe unlock <state>`.

### G-14

**preview-mode Sample characters covers named people only: NPCs, creatures, vendors and type-class placeholders unaddressed**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

preview-mode *Sample characters* (rules 1-6, anti-pattern #128) covers named sample people only. It is silent on sample creatures, vendors, objects, quests and enemy NPC/boss names (whether rule 5's never-localized, never-through-L applies; KickCD routes its mobs through L), and on a type-class `%s` placeholder like the bare word Sample filling person, item and money slots in a format-string preview (it meets rule 1's name shape while rule 6 reserves named sample persons for the library). The suite SHOULD (no Sample…/Mock… person literal outside tests/) cannot tell "Sample Gnoll Scout" from a person, and LibKa0s-Sim-1.0 offers no sample-NPC set.

#### Member rows

- ItemSearch: preview-mode "Sample characters" (rules 1-6, anti-pattern #128) covers named sam…
- KickCD: preview-mode *Sample characters* does not say whether a simulator's made-up non-…
- PrettyChat: preview-mode *Sample characters* rules 1 and 6 are silent on a frameless addon's…

#### Evidence

- preview-mode Sample characters rules 1, 5, 6 and the suite SHOULD; anti-pattern #128
- LibKa0s v1.129.0 docs/api/Sim/version-7.3.12.5-docs.md Sample characters
- ItemSearch modules/TestMode.lua:42-47; tests/test_test_mode.lua:108-119
- KickCD modules/SimScenario.lua:135-142; locales/enUS.lua:332-337
- PrettyChat modules/Override.lua:530-534; tests/test_sample_names.lua:92-98

#### Verdict and reason

**fix-standard.** The gap is real, and closing it takes a clarification, not new machinery. In preview-mode, *Sample characters*, every rule is written about people: rule 1 covers character, surname, pet and guild names; rule 5 says names are never localized; rule 6 covers every named sample person. Nothing in the section, in anti-pattern #128 or in the Sim API doc's *Sample characters* says what happens to invented non-person content.

Three addons have each made their own call:
- ItemSearch marks its canned creature sources with a "Sample " prefix (modules/TestMode.lua; tests/test_test_mode.lua:108-119).
- KickCD sends its invented enemies (Shadowcaster, Bonecaller, Hollow King) through L (modules/SimScenario.lua:135-142; locales/enUS.lua:332-337). That is legal only if rule 5 does not reach non-people, and the text never says whether it does.
- PrettyChat fills every %s slot (person, item, money) with the bare word "Sample" (modules/Override.lua:530-534; tests/test_sample_names.lua:92-98). That word sits close to rule 1's prefix shape.

The suite SHOULD ("no Sample…/Mock… person literal outside tests/") gives no way to tell "Sample Gnoll Scout" or the bare placeholder from a person. A multi-word "Sample X Y" even matches rule 1's guild pattern ("Sample Company").

All three addons are already doing something sensible. The fix is to state the scope so audits stop raising these, and record the three behaviors as compliant.

The library half is declined. A sample-NPC set in LibKa0s-Sim-1.0 is not worth adding: the content is domain-specific (kick-casting enemies, loot vendors, chat slots), no two addons share a set, and #128's reason for a library data owner is a real-looking Name-Realm pair, which an invented creature cannot be.

#### Standard change

Release v2.129.0. All edits are in standards/standards/preview-mode.md, section *Sample characters* (an unnumbered heading, so it is cited as preview-mode, *Sample characters*), plus the ripple listed below.

1. After rule 6, before the paragraph that begins "An addon **MUST** follow rules 1 to 5", add a new paragraph:

"**What the rules name, and what they do not (v2.129.0).** Rules 1 to 6 bind sample *people*: a character, a surname, a pet, and, for rules 1 to 5, a guild. Two other kinds of made-up data are outside them.

*Invented non-person content.* This is a creature, an enemy or boss, a vendor or other NPC, an object, a quest, or a loot source that a test mode, a simulator or a showcase makes up. It is the addon's own data. The library carries no set of it. It **SHOULD** read as invented: never a name the game itself uses for something else. A leading `Sample ` word (`Sample Gnoll Scout`) is the plain way to show that. Rule 5 does not bind it. Such a name is display text like any label, so it **MAY** pass through `L` (localization), as KickCD's sim enemies do. Real game content that the preview names on purpose (item, spell and encounter ids and their client-read names) is not invented. *Kept current at every release*, Currency, governs it.

*A type-class placeholder.* This is one bare word that a format-string preview puts in every slot of a conversion class (`%s` standing in for a person, an item or an amount alike, as in PrettyChat's `Sample`). It names nobody, so it is not a sample person. It **MUST NOT** take a person's shape: never a rule-1 name beyond the bare word itself, never a realm and never a `Name-Realm` pair.

The suite assertion below targets person literals: a rule-1 one-word `Sample…`/`Mock…` name, `Samplerealm`/`Mockrealm`, and a `Name-Realm` or `First Surname` pair built from them. A multi-word `Sample …` non-person name and the bare placeholder word fall outside it. A suite that cannot tell them apart by shape lists them by name."

2. In the same section's MUST paragraph, change "and the addon's suite **SHOULD** assert that no `Sample…`/`Mock…` person literal lives outside `tests/`" to "and the addon's suite **SHOULD** assert that no `Sample…`/`Mock…` person literal (as defined under *What the rules name*, above) lives outside `tests/`".

3. In standards/standards/anti-patterns.md, entry #128, change "A guild name the library's rows do not carry, and a fixture under `tests/`, are not this." to "A guild name the library's rows do not carry, invented non-person content (a creature, an NPC, an object, a quest), a type-class format placeholder, and a fixture under `tests/` are not this (preview-mode, *Sample characters*, *What the rules name*)."

4. Ripple:
- standards/NEW_ADDON_CONTEXT.md item 24f: append "Invented creatures, NPCs, objects and quests are the addon's own data: plainly invented, a `Sample ` lead word being the plain mark, and they may be localized. A format preview's bare placeholder word names nobody and is not a sample person (v2.129.0)."
- EXECUTIVE_SUMMARY.md: no change. Its sentence says "people", which stays true.
- STANDARDS.md: bump the version and date, write a changelog entry citing G-14 (ItemSearch, KickCD, PrettyChat), and move the v2.128.0 entry to standards/CHANGELOG.md.
- Run scripts/check-standard.sh. Cite preview-mode bare, never preview-mode-§N, because it is one of the eleven unnumbered files.

No LibKa0s change. Sim's *The naming convention* mirrors only the person rules, so nothing there goes stale.

#### Consumers

- ItemSearch: already compliant (canned creatures carry the 'Sample ' prefix and its suite asserts it). Close its row once v2.129.0 lands; its next audit cites the new paragraph.
- KickCD: already compliant on localization (enemies through L is now explicitly allowed). Optional follow-up under the SHOULD: check that Shadowcaster, Bonecaller and Hollow King are not names the game itself uses; if any is, rename it or add a 'Sample ' lead word.
- PrettyChat: already compliant (bare 'Sample' placeholder, and its test pins that it is no person's name). Close its row.

### G-15

**Fictional placeholder ids reaching client reads or actions in test mode**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

preview-mode states a no-act contract for the simulator only (MUST NOT act on a real player, the guarded set) and *Kept current at every release* checks real content's currency and fidelity, while events-frames-taint-§11 covers test-mode chat only. Nothing says whether a test mode's made-up item/currency/recap ids may reach a client read or action (SetHyperlink, SetCurrencyByID, OpenDeathRecapUI), which draws the wrong thing or nothing. A rule (sample ids are real client ids, or never reach a client call) would settle it.

#### Member rows

- LootHistory: preview-mode is silent on fictional game-content ids in placeholder data reachin…
- MultiMeters: preview-mode states a no-act contract for the simulator only ("MUST NOT … act on…

#### Evidence

- preview-mode (The in-game simulator; Kept current at every release currency and fidelity bullets); events-frames-taint-§11
- LootHistory modules/BrowserTable.lua:1046-1047, modules/HoldingsTab.lua:341, modules/FarmTestData.lua:77, modules/ToastSample.lua:55, modules/ToastContent.lua:1099-1101; docs/test-sim/2026-12-09/03_FIX_LIST.md TS-1, TS-2
- MultiMeters modules/Aggregator_Preview.lua, modules/DrillDown.lua, core/Compat.lua, core/SimSetup.lua

#### Verdict and reason

**fix-standard.** The gap is real, but small. preview-mode's no-act rule is in the simulator's MUST NOT list ("send anything", "act on a real player") and covers sends and real players only. *Kept current at every release* checks Currency (real content has to match the targeted patch) and Fidelity (data still drives the current render path). Neither one says whether a test mode may invent a game-content id, or whether such an id may reach a client read or action. events-frames-taint-§11 covers chat only.

Two addons in the same run hit the same failure on their own, and each argued its fix by stretching Fidelity:
- **LootHistory:** sample item ids 100001-100030 go to ShowItemTooltip and SetHyperlink (modules/HoldingsTab.lua:341, modules/FarmTestData.lua:77). Currency id 900005 goes to the currency tooltip (modules/ToastSample.lua:55, modules/ToastContent.lua:1099-1101).
- **MultiMeters:** made-up death-recap ids (`100 + index*10 + n`, modules/Aggregator_Preview.lua:359). It already stops these before they reach Compat.OpenDeathRecap under test mode (modules/DrillDown.lua:258-272), and switched to real spell ids (Aggregator_Preview.lua:168-190).

Both fixes have the same shape: use real client ids, or answer from the sample's own values, or print one line instead of acting. That is cheap to write down, and it heads off the next addon. The library needs no change: Sim's seam already answers client reads during a session, and this rule is about what the host passes to the client. No new anti-pattern number: the MUST is enough to cite, and the release re-look catches drift.

#### Standard change

v2.129.0. Make three edits and one ripple.

1) standards/standards/preview-mode.md, in the main contract list. Add this bullet directly after the bullet that begins "**SHOULD** feed the preview through the **same render path**":

"- **MUST NOT hand an invented game-content id to the client (v2.129.0).** Placeholder data, and the data a test mode or showcase builds, names game content either by an id the running client really holds (an item, spell, currency, encounter or instance id, kept current under *Kept current at every release*, Currency) or by no id at all. An id the addon made up (a sample item `100001`, a currency `900005`, a death-recap number) never reaches a client read or action that resolves ids. That covers a tooltip setter (`SetHyperlink`, `SetItemByID`, `SetSpellByID`, `SetCurrencyByID`, or the addon's own Compat wrapper of one), a hyperlink built for one, an info read (`C_Item`, `C_Spell`, `C_CurrencyInfo`) and a client UI opened on it (`OpenDeathRecapUI`). Where a live row would ask the client, a sample row answers from its own values instead: a text tooltip of its name and amount, as a reputation hover does. For an action, it prints one line and does nothing, the way the simulator's guarded member answers. A read the simulator's seam answers during a session does not reach the client, so the seam's answer meets this. *Why:* the client draws whatever it holds under that id: a different item on Retail, nothing on WoW Forever, a recap frame on a number it never issued. The hover then contradicts the row it describes (LootHistory and MultiMeters test-sim 2026-12-09). **Conformance (testing):** a suite **SHOULD** assert that no sample row's hover or click names an invented id to the client."

2) In the same file, under *Kept current at every release*, add this sentence at the end of the Fidelity bullet: "No id the addon invented reaches a client read or action (the invented-id bullet above)."

3) In the simulator's MUST NOT list ("send anything"; "act on a real player"; ...), change nothing. The new bullet covers test mode, the unlock preview and showcases, and the simulator inherits it through the seam sentence.

Ripple:
- standards/NEW_ADDON_CONTEXT.md item 18: after "...readable without hovering..." add one clause: "placeholder data names game content by real client ids or none, and an invented id never reaches a tooltip, info read or client UI (a sample row answers from its own values; preview-mode)".
- EXECUTIVE_SUMMARY: none. No new anti-pattern.
- Changelog: write the v2.129.0 entry in STANDARDS.md and move the v2.128.0 entry to standards/CHANGELOG.md.
- Run scripts/check-standard.sh.

#### Consumers

- LootHistory (TS-1, TS-2 in docs/test-sim/2026-12-09/03_FIX_LIST.md: fix under the new rule, cite it instead of Fidelity)
- MultiMeters (already compliant: DrillDown.lua test-mode recap guard, real PREVIEW_SPELLS ids; update the comment citations to the new bullet)
- Every other addon with a test mode, preview or showcase: re-look at the next release's *Kept current* pass (Fidelity), no adoption gate

### G-16

**Test marker on toast stacks and transient call-outs: undefined, and the library shells draw none**

- Verdict: **fix-both** (gap real: yes)
- Size: M
- Raised as: both

#### Merged gap

preview-mode (*A test mode MUST say so on the display*, *Where the strip sits*) defines windows and HUD displays (bars, icons, icon grids, containers, HUD text) but not a draggable placeholder toast stack or transient displays (center call-outs showing a sample's word, new-best toasts showing a sample record). Whether they owe the TestStrip (dock = "hud") or choose their own marker is unstated, and LibKa0s-Toast-1.0 and LibKa0s-Callout-1.0 offer no marker to draw.

#### Member rows

- CharacterLedger: preview-mode's *Where the strip sits* defines a window and a HUD display ("bars,…
- CombatTrail: preview-mode (*A test mode MUST say so on the display*, *Where the strip sits*)…

#### Evidence

- preview-mode, A test mode MUST say so on the display; Where the strip sits
- libs/LibKa0s/Toast.lua:663-714
- CharacterLedger modules/Alerts.lua:262-313, :470; docs/test-sim/2026-12-09/03_FIX_LIST.md TS-5
- CombatTrail modules/Countdown.lua:243-245, modules/Preview.lua:266-267, modules/SimRace.lua:150-190, modules/BestToast.lua:450-457; docs/test-sim/2026-12-09/03_FIX_LIST.md G-1

#### Verdict and reason

**fix-both.** The gap is real, though not because the standard says nothing. It says too much and gives no workable answer. preview-mode, *Where the strip sits*, defines a HUD display as "what the addon draws over the game world with no window chrome: bars, icons, icon grids, containers and HUD text". Read literally, that covers a toast stack and a center call-out, so the dock = "hud" TestStrip MUST would apply. The other path, "any other display ... chooses the marker's form", is open only to displays that are neither windows nor HUD displays. Two readers can land on different answers, and the two addons did: CharacterLedger's TS-5 plans a strip on the stack, while CombatTrail's G-1 leaves its toast and call-out open.

Applying the strip literally does not work, for three reasons:
- LibKa0s-Toast-1.0 has no stack frame to dock to. Each toast is its own UIParent frame. `Toast:Frame()` returns `shown[1]` or `pool[1]` (Toast.lua:710-714), and that frame changes as toasts are presented and reflowed, while followers stack on the head's grow side (Toast.lua:280-291). A strip docked on the head lands on the wrong frame, or on top of a follower when the stack grows up.
- A call-out is a word that fades within seconds (Callout.lua:832-840). A strip that flashes on and off with it adds nothing.
- Callout gives a host no way to tag a stock word. `Show(what, opts)` merges only hold, anim and voice (Callout.lua:823-829). A host that builds a custom `{text, kind, sound}` to add a tag gives up the stock key's voice-pack line.

Two cheap fixes close it. The standard should rule that toasts and transient call-outs carry the mode's tag in their own text, not a strip. Callout should gain one opts field so a stock word can carry that tag and keep its voice. Toast needs no library change, because the host already draws every toast's text in `d.build`.

#### Standard change

v2.129.0. preview-mode, edits:

1. In the *A test mode MUST say so on the display* paragraph, change "Any other display drawing placeholder data (a widget on a nameplate, a panel inside another addon's frame) chooses the marker's form: a badge, inline text, or the strip." to: "Any other display drawing placeholder data (a widget on a nameplate, a panel inside another addon's frame) chooses the marker's form: a badge, inline text, or the strip. A toast and a transient call-out are neither windows nor HUD displays, and they carry the mode's tag in their own text (*Where the strip sits*, the toast and call-out bullet, v2.129.0)."

2. In *Where the strip sits*, the HUD-display definition sentence: after "bars, icons, icon grids, containers and HUD text." add "A toast, a toast stack and a transient call-out are not HUD displays here (the bullet below), even while test mode holds one sticky and draggable."

3. Add a new bullet after the "On an unlocked HUD display, the tagged drag handle MAY be the marker" bullet:
"- **A toast and a call-out carry the tag in their own text (MUST, v2.129.0, from the 2026-12-09 polish run).** A toast or a toast stack (`LibKa0s-Toast-1.0`, or an addon's own) and a transient call-out (`LibKa0s-Callout-1.0`'s center word or countdown number, which takes itself down) carry no strip. A stack's head frame changes as toasts come and go, so a docked strip ends up on the wrong toast or over a follower, and a word that fades within seconds cannot carry a band. Each one drawn from test or simulated data **MUST** show the mode's localized tag (`TEST`, or `SIM` in a simulation) in its own visible text, in every layout it shows in. On a toast, the host's `build` draws the tag in its title or label line. On a call-out, the tag goes through `Show`'s and `Countdown`'s `tag` (Callout minor 8, `LibKa0s v1.130.0`), so a stock word keeps its voice line. Until the addon re-vendors `LibKa0s v1.130.0`, a call-out's custom entry `{ text = <word> .. ' · ' .. <tag>, kind, sound }` is compliant. A real toast or call-out that fires while test mode is on carries no tag. A stack's drag handle does not replace the tag, because the handle hides while the toasts still show."

4. anti-patterns, #97: append "and a test or simulated toast or call-out without the mode's tag in its own text (preview-mode, v2.129.0)". Keep the existing number. The script's numbering check is unaffected.

Ripple:
- EXECUTIVE_SUMMARY.md line 28, after the HUD-display parenthetical: "; a toast or a transient call-out carries the mode's tag in its own text instead, v2.129.0".
- NEW_ADDON_CONTEXT.md: one clause in its preview-mode or test-strip passage, saying the same.
- STANDARDS.md: version stamp and changelog entry, with the previous entry moved to CHANGELOG.md.
- library-stack-§7 counts, if they change with Callout's minor bump.

#### Library change

LibKa0s v1.130.0. LibKa0s-Callout-1.0 moves from minor 7 to minor 8 (LibKa0s/Callout.lua). No other file moves for this item. The change is backward compatible: a host that passes no tag sees minor 7's behavior.

API:
- `METHODS:Show(what, opts)`: `opts.tag` (an optional string; anything else is ignored). `merge` copies it onto the entry. `present` draws it as a second, smaller line directly under the word, in the same kind color and font face at about 45% of the word's size, inside the same frame and halo, so it fades and holds with the word. The voice still says the stock `say`, so the pack line is kept.
- `METHODS:Countdown(spec)`: `spec.tag`, carried onto every number and the closing word of that countdown.
- The tag line is cleared on every `present` that has no tag. `Hide` and the end of the fade clear it too.
- `Stats()` gains `tag`, the current entry's tag or nil.
- A custom entry `{ text, kind, sound, tag }` accepts `tag` the same way.

Docs:
- New docs/api/Callout/version-8.1.1.7-docs.md (version suffix per the repo's scheme), with "What changed at this version" (the tag line, why, and the preview-mode v2.129.0 citation) and the updated Show and Countdown rows.
- members-8.1.1.7.json gains no new member, because tag is an opts field. Regenerate it anyway to stay in step.
- Mark version-7.1.1.7-docs.md as superseded.
- CHANGELOG.md entry, README module table minor.
- docs/api/Toast/version-5-docs.md: one note saying a host's `build` draws the test tag. Docs only, no Toast minor bump.

Tests (the library's suite):
- Show('NEW_BEST', {tag='TEST'}): text is 'NEW BEST', the tag line reads 'TEST' and is shown, and the voice line is still new_best.ogg.
- A following Show('GO') with no tag: the tag line is hidden.
- Countdown{from=3, tag='SIM'}: every number carries the tag.
- A non-string tag is ignored.
- Stats().tag reflects the current entry.

#### Consumers

- CharacterLedger: TS-5 changes. The test toasts (modules/Alerts.lua:262-313, the label line at :470) carry the localized TEST or SIM tag in their own text, not a dock="hud" strip on A.toast:Frame(). The sample waypoint arrow is a HUD display and keeps its strip. Amend SM-TEST-2.
- CombatTrail: G-1 is resolved. BestToast's sample toast (modules/BestToast.lua:450-457, and the sim's toast) draws the tag in its build text. Countdown.SampleSay (modules/Countdown.lua:220-245) passes opts.tag after re-vendoring LibKa0s v1.130.0, or uses a custom entry until then. C5 and B3 close on that work.
- QuickComms: check whether its test mode shows Toast previews from placeholder data. If it does, tag them in build.
- Any other LibKa0s-Callout-1.0 host whose test mode or sim says a sample word: adopt opts.tag at re-vendor.

### G-17

**Preview flavors outside "the explicit test mode only": do they owe the TestStrip?**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

preview-mode's marker rule binds "the explicit test mode only" (*What is not a marker*), and is silent on other synthetic-data previews: a separate one-shot preview toggle filling a positionable window with placeholder rows outside test mode, or test-mode flavors (Preview as, edit preview: real plans from a made-up situation, buttons disarmed, marked PREVIEW). Whether these owe the amber TestStrip, another kind, or only a localized marker is undefined.

#### Member rows

- BankLedger: preview-mode's marker rule binds "the explicit test mode only"; it is silent on…
- QuickComms: preview-mode's *A test mode MUST say so* binds "the explicit test mode only", ye…

#### Evidence

- preview-mode, A test mode MUST say so on the display; What is not a marker; Where the strip sits
- BankLedger modules/SessionWindow.lua:199-275, :493-494
- QuickComms modules/Preview.lua:2-7, :73-81, :246-269, :397-406; modules/Surfaces.lua:333-339; modules/Dial.lua:249

#### Verdict and reason

**fix-standard.** The gap is real, and preview-mode contradicts itself. *What is not a marker* ends with "The rule covers the explicit test mode only". A few lines later, *Where the strip sits* says "Every window and every HUD display that draws test or simulated data marks it with ... TestStrip", and anti-pattern #97 is phrased the same way. Two kinds of preview fall between those sentences, and the two addons read them in opposite directions:
(1) BankLedger's one-shot `/bl session` preview fills a positionable window with sample rows outside test mode. BankLedger already gives it the amber TestStrip with its own line ("SAMPLE: ...") and an end action on right-click (modules/SessionWindow.lua:515-551).
(2) QuickComms has test-mode flavors, Preview as and the edit preview, which are real plans built from a made-up situation with every button disarmed. It marks them only with a PREVIEW word on the hub or the drag-strip label. Dial.lua:249 deliberately turns the strip off when `plan.preview` is set, and the Pad_Render.lua:978-987 label carries PREVIEW.
Read literally, the "explicit test mode only" sentence makes QuickComms compliant and BankLedger's strip optional. *Where the strip sits* makes QuickComms non-compliant. One sentence-level ruling fixes this, and the library already has everything it needs: TestStrip takes any `text`, and the two kinds (test, sim) cover it. Cyan should stay reserved for sessions that feed the engine through LibKa0s-Sim, so a preview uses amber. No new strip kind, no library change. Size S.

#### Standard change

Release v2.129.0. Edits:

1. preview-mode, *What is not a marker*, last paragraph. Replace "The rule covers the **explicit test mode only**. Under the exception above, where unlocking is the preview and *Lock frame* is its switch, it does not apply." with:
"The rule covers the **explicit test mode**, every flavor of it, and every other **preview** that draws placeholder or synthetic data on a display (v2.129.0). A flavor is a view the test mode's switch family turns on, such as a view built from a made-up situation (*Preview as*) or an editor's live preview drawn on the real display. Another preview is, for example, a one-shot preview verb that fills a window with sample rows outside test mode. Each one owes the marker exactly as test mode does. Two cases are outside the rule: the exception above, where unlocking is the preview and *Lock frame* is its switch, and a preview drawn only inside the settings panel's own canvas, which is not a display."

2. preview-mode, *Where the strip sits*. After the *In a simulation the step panel stays* bullet, add:
"- **A preview that is not the test mode wears the test strip (v2.129.0).** A test-mode flavor or a one-shot preview, drawn on a window or a HUD display, carries the amber strip (`kind = "test"`), never the cyan one, which marks only a session that feeds the engine (*The in-game simulator*). The strip's localized text names the flavor (`PREVIEW: …`, `SAMPLE: …`), and its `onEnd` ends that preview. Where an unlocked HUD display's drag handle stands in for the strip, the flavor's localized tag (`PREVIEW`) ends the label in place of `TEST`. A word on the hub or in the header alone is not the marker on a window or a HUD display. **When it binds:** from the addon's first release after v2.129.0. A flavor marked before then by an in-display word only is a re-look item, not a finding."

3. anti-patterns #97. After "a window or a HUD display drawing test or simulated data with no `TestStrip`", insert: "(from v2.129.0 a test-mode flavor or a one-shot preview included, which wears the amber strip naming the flavor)".

4. NEW_ADDON_CONTEXT.md item 18. After "the launcher tooltip and the Master-controls checkbox are not markers.", add: "A test-mode flavor (*Preview as*, an editor's live preview on the display) or a one-shot preview verb owes the same marker: on a window or a HUD display, the amber `TestStrip` with text naming the flavor, or a drag-handle label ending in the flavor's tag (preview-mode, v2.129.0)."

5. EXECUTIVE_SUMMARY.md line 28. After "amber or cyan,", add: "a test-mode flavor or one-shot preview in amber naming itself (v2.129.0),".

6. Version and changelog: bump STANDARDS.md to v2.129.0, write its entry, and move the v2.128.0 entry to the top of standards/CHANGELOG.md. Update CLAUDE.md's "As of v2.128.0" doc-set stamp only if the release touches those sets; this edit does not. Run scripts/check-standard.sh.

#### Consumers

- QuickComms: Preview as and the edit preview on pads and dials need the amber TestStrip with a PREVIEW line (Dial.lua:249 stops excluding plan.preview; Dial_Render.lua:197 strip text by flavor). A pad's drag-strip label ending in PREVIEW counts as the marker only while the handle shows. Binds at its first release after v2.129.0
- BankLedger: already compliant (modules/SessionWindow.lua:515-551, the amber strip naming the sample session, with onEnd). Nothing to change; record it in the next release re-look
- Any other addon with a one-shot preview verb or test-mode flavors: check at its next release re-look (preview-mode, Kept current at every release)

### G-18

**Test mode that draws live data on a window shown alone for the mode's sake**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

preview-mode binds its marker to "every display drawing placeholder data" and the strip to "every window ... that draws test or simulated data", and options-ui-§15 / skinning-§10 assume test mode means placeholder content; none covers a test mode that draws the addon's live data on a non-positionable window shown alone (PGFE's panel as skin-picker preview), so whether it owes the strip and collapsed-title word or no marker is unstated.

#### Member rows

- PremadeGroupsFilterExtension: preview-mode binds its test-mode marker to "every display drawing placeholder da…

#### Evidence

- preview-mode Where the strip sits; options-ui-§15; skinning-§10
- PremadeGroupsFilterExtension modules/Panel.lua:339-347, :406-426; tests/test_testmode.lua:180; docs/smoke-tests.md:136-138; docs/test-sim/2026-12-09/03_FIX_LIST.md TS-1

#### Verdict and reason

**fix-standard.** The gap is real. preview-mode makes the marker owed by "every display drawing placeholder data" (the v2.86.0 marker bullet). Its "What is not a marker" list and anti-pattern #97 ("placeholder data drawn in a window") have the same scope. The "Where the strip sits" paragraph says "test or simulated data", and the Test mode bullet in options-ui-§15 defines the mode as "placeholder content on its display". None of this covers a test mode that draws the addon's live data on a window the mode alone puts on screen. In PGFE, `/pgfe test` re-parents the attached panel to UIParent, centered, with title bar, rows and the player's current filters. That panel is a window in preview-mode's sense, and skinning-§10 makes it the skin picker's preview surface. A player sees a working filter panel floating with no Group Finder behind it. Its only cue is the grayed Apply and Clear, which "What is not a marker" rules out. Read literally, the rule exempts it ("not placeholder data"). Read for its purpose, it binds: the player has to know the surface is a test view. The addon already took the strict reading (TS-1: `buildStrip` in `standAlone`, modules/Panel.lua:406-416; `dock` hides the strip, :378), but its own fix list marks that "conditional on the standard's reading". Two auditors could grade the same panel differently, so the fix is worth one clause. It is cheap: one sentence in preview-mode and a matching clause in anti-pattern #97. Nothing new is needed in the library: TestStrip, `dock = "title"` and TEST_STRIP.HEIGHT already ship at the vendored v1.129.0.

#### Standard change

1. preview-mode, the "A test mode MUST say so on the display (v2.86.0)" bullet. After its first sentence ("... every display drawing placeholder data MUST carry a visible text marker saying it is showing test data."), add: "**A surface the test mode puts on screen counts as test data even when what it draws is live (v2.129.0).** A window or panel that shows only because the explicit test mode is on, outside the host or state that normally shows it, owes the marker in every layout in which it shows, whatever its content. The case is a panel attached to another addon's frame that the test mode shows alone, centered, drawing the player's live settings (the skin picker previews on it, skinning-§10). Such a surface is a window here: expanded it carries the strip under its title bar, and collapsed it carries the mode word or a badge in its title (*Where the strip sits*). In its normal place, docked to its host, it owes no marker. Grayed or disabled controls are not a marker."
2. preview-mode, "Where the strip sits", first sentence: change "Every window and every HUD display that draws test or simulated data" to "Every window and every HUD display that draws test or simulated data, or that the test mode alone puts on screen (the marker bullet above)".
3. anti-patterns #97: after "placeholder data drawn in a window with no visible text marker, so sample names read as real ones;" insert "from v2.129.0, a window or panel the test mode alone puts on screen, drawing live data, with no marker (no strip expanded, no mode word or badge collapsed);".
4. STANDARDS.md: bump to v2.129.0 and add a changelog entry (preview-mode, a surface the test mode alone shows owes the marker, G-18, PGFE TS-1). Move the v2.128.0 entry to standards/CHANGELOG.md.
Ripple: no change to options-ui-§15 (its Test mode row stays as written) or skinning-§10, because neither grades the marker. Grep standards/EXECUTIVE_SUMMARY.md and standards/NEW_ADDON_CONTEXT.md for "placeholder data" / "test data": add "or a surface the test mode alone shows" only where the marker rule is restated, otherwise leave them alone. Run scripts/check-standard.sh.

#### Consumers

- PremadeGroupsFilterExtension: TS-1 (docs/test-sim/2026-12-09/03_FIX_LIST.md) moves from conditional to required. Its strip while alone (modules/Panel.lua standAlone/buildStrip) and the collapsed-title mode word now meet a MUST; check the collapsed-alone word lands, check docs/smoke-tests.md TEST-1/TEST-7 cite preview-mode v2.129.0, and revendor the standards reference to v2.129.0

### G-19

**Tagged drag-handle marker: handle kept shown while locked, and tag wording (TEST MODE, PREVIEW)**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

preview-mode's v2.114.0 MAY (tagged drag handle as a HUD display's marker, *Where the strip sits*) names the tag TEST and an unlocked display whose strip comes back when the handle hides; it is silent on a handle kept shown while locked purely to carry the marker and on two-word (TEST MODE) or PREVIEW tags, so QuickComms' pad marker reads as either compliant or anti-pattern #97.

#### Member rows

- QuickComms: preview-mode's v2.114.0 MAY (the tagged drag handle as a HUD display's marker) n…

#### Evidence

- preview-mode Where the strip sits (v2.114.0 drag-handle bullet); anti-pattern #97
- QuickComms modules/Pad.lua:12-14, :436, :575; modules/Pad_Render.lua:978; docs/revendor/2026-12-01-v1.124.0/03_DECISIONS.md:81-83

#### Verdict and reason

**fix-standard.** The gap is real, and closing it is a one-paragraph clarification. preview-mode, *Where the strip sits* (the v2.114.0 bullet), is headed "On an unlocked HUD display". Its line-16 summary also says "on an unlocked HUD display the drag handle carrying the mode's tag MAY stand in", and it gives the tag as "`TEST`, or `SIM`". The body text itself only says "While a HUD display shows its drag handle", and the line-35 exception and anti-pattern #97 key on "drag handle shows" with no lock condition. So a locked display whose handle stays shown only to carry the marker can be graded either way. QuickComms is that case. Its modules/Pad.lua:12-14 comment and Pad.ApplyLock (lines 592-611) hide the handle only when `locked and not inst.mark`. Pad.lua:454 builds the mark from L["PREVIEW"] or L["TEST MODE"] (locales/enUS.lua:458, :534), and Pad_Render.lua:978 R.StripLabel appends it to the label. canDrag refuses while locked. 03_DECISIONS.md:81-83 states outright that no TestStrip is docked. Under the bullet's heading the pad is #97; under its body it is compliant. The tag wording is just as loose: the collection's mode words are "TEST MODE" (DropWatcher, MultiMeters, QuickComms, LootHistory) or "TEST" (AuraMaster, DropWatcher). PREVIEW is QuickComms' marker for its situation preview, which is a test plan. The behavior meets every requirement the marker paragraph sets: text, localized, no hover needed, on screen whenever placeholder data draws. Test mode also ends at combat (preview-mode, test-mode MUST), so a handle hidden by combat never leaves sample data unmarked. That makes this a wording ruling, not an addon fault. Making QuickComms hide its handle on lock and adopt TestStrip would cost an addon change for no gain to the player. QuickComms cites KickCD as its model, but KickCD's IconGrid:ApplyLock hides the handle on lock (modules/IconGrid_Handle.lua:260-265), so the locked-display extension is new. To answer KickCD's concern that a shown strip advertises a drag the frame refuses, the extension carries one condition: the drag stays refused while locked. No library change is needed: DragHandle already takes a host canDrag guard.

#### Standard change

v2.129.0 edits:
1) preview-mode, *Where the strip sits*, the v2.114.0 bullet: change the heading to "**On a HUD display showing its drag handle, the tagged handle MAY be the marker (v2.114.0, owner ruling of 2026-11-19; locked displays and the tag's wording v2.129.0).**" Change the tag clause to "and the handle's label ends in the mode's localized marker word: the word the addon's test mode uses (`TEST` or `TEST MODE`), `SIM` in a simulation, or the word of an explicit preview that draws placeholder data (`PREVIEW`), set off from the display's name and in the mode's marker color where the skin defines one". After "An addon that keeps both, the strip stacked beyond the handle, stays compliant." add: "**A locked display MAY keep its handle shown only to carry the marker (v2.129.0)**, provided the drag stays refused while locked (the handle's canDrag guard answers false), so the handle is the marker and not an offer to move. That display then owes no strip in that state, and the strip owes a return only when the handle actually hides while placeholder data still draws. A display that hides its handle on lock, the usual lock behavior, shows the strip as before."
2) preview-mode line 16 (the marker paragraph): change "on an unlocked HUD display the drag handle carrying the mode's tag MAY stand in for it (v2.114.0, the same paragraph)" to "on a HUD display whose drag handle shows carrying the mode's marker word, unlocked or, with the drag refused, locked, the handle MAY stand in for it (v2.114.0, v2.129.0, the same paragraph)".
3) preview-mode line 35 exception: change "except a HUD display whose drag handle shows carrying the mode's tag (v2.114.0)" to "except a HUD display whose drag handle shows carrying the mode's marker word, locked or unlocked (v2.114.0, v2.129.0)".
4) anti-patterns #97: change the parenthetical "(from v2.114.0 not a HUD display whose drag handle shows with the mode's localized tag ending its label, which is that display's marker while it shows)" to "(from v2.114.0 not a HUD display whose drag handle shows with the mode's localized marker word (`TEST`, `TEST MODE`, `SIM` or `PREVIEW`) ending its label, which is that display's marker while it shows, a locked display's handle kept shown with its drag refused included, v2.129.0)". Add to #97's list: "a locked display's handle kept shown as the marker while its drag is still accepted (v2.129.0)".
5) Changelog entry in STANDARDS.md; the v2.128.0 entry moves to CHANGELOG.md; bump the version and date. Neither EXECUTIVE_SUMMARY.md nor NEW_ADDON_CONTEXT.md mentions the tagged-handle MAY (grep finds none), so neither needs a ripple. Run scripts/check-standard.sh.

#### Consumers

- QuickComms: no code change. On its next standards re-vendor, cite the v2.129.0 clause in modules/Pad.lua's header comment (lines 12-14) and the Pad.ApplyLock comment (592-598) in place of the KickCD citation, because KickCD hides its handle on lock. The next audit grades the pad marker compliant.

### G-20

**LibKa0s-WaypointArrow-1.0 ShowSample draws no test marker**

- Verdict: **fix-library** (gap real: yes)
- Size: S
- Raised as: library

#### Merged gap

LibKa0s-WaypointArrow-1.0's test-mode sample (ShowSample) draws the arrow with no marker, so every host owes a hand-made TestStrip on arrow:Frame() to avoid anti-pattern #97 (preview-mode, Where the strip sits); the library could dock a TestStrip while S.sample is set.

#### Member rows

- TradeCraft: LibKa0s-WaypointArrow-1.0's test-mode sample (ShowSample) draws the arrow at the…

#### Evidence

- libs/LibKa0s/WaypointArrow.lua:1088-1096; docs/api/WaypointArrow/version-3.3-docs.md:296
- TradeCraft core/WaypointSetup.lua:96-104; docs/test-sim/2026-12-09/03_FIX_LIST.md TS-6
- preview-mode Where the strip sits; anti-pattern #97

#### Verdict and reason

**fix-library.** The gap is real. In LibKa0s/LibKa0s/WaypointArrow.lua (MINOR 3), ShowSample at lines 1088-1096 sets S.sample and calls present(S), and nothing else. The module never mentions TestStrip. preview-mode, "Where the strip sits", says every HUD display drawing test data MUST carry a docked TestStrip (otherwise anti-pattern #97, and #118 if the strip is anchored by hand). So every host that uses the sample has to supply that marker itself. Two of the three consumers already do it, each in its own way: TradeCraft core/WaypointSetup.lua:158-176, plus a manual hide in its STAND_DOWN hook at about line 190, and CharacterLedger modules/WaypointArrow.lua:328-340 through NS.Chrome.HudStrip. Each one has to work out for itself when the strip hides: HideSample, Suspend, and a real target taking over the frame. The library already knows all of those moments. LibKa0s-Feed already owns its strip (FeedInput.lua:126, W.TestStrip plus DockTestStrip), so there is precedent for a display module marking its own test data. The standard needs no change: preview-mode already states the obligation, and anti-pattern #97 already grades a missing strip. The fix is small and opt-in, and it removes duplicated lifecycle code from two hosts and from every future one. It is not urgent, though: both current hosts are compliant, so the cost is duplication and drift, not a live #97.

#### Library change

Module: LibKa0s/LibKa0s/WaypointArrow.lua, LibStub minor 3 -> 4 (LibKa0s v1.130.0). Also bump lib.MODULES.WaypointArrow.

API, additive and opt-in (backward compatible: hosts that leave it unset see no change, and existing host strips are not doubled):
- New descriptor key `sampleStrip` (default nil). It takes `true`, a string (the strip's text), or a table `{ text, icon }`. When set, and the Widgets major exposes TestStrip, ShowSample builds one strip the first time it is needed, as `W.TestStrip(frame, { kind = "test", owner = d.addon, text = <text>, icon = <icon>, dock = "hud", target = frame })`, and shows it.
- The text defaults to `d.strings.SAMPLE_STRIP`, then to a new `lib.STRINGS.SAMPLE_STRIP` ("Test mode: the waypoint arrow shows a sample"), resolved the same way SAMPLE is (rawget on d.strings).
- The strip hides when HideSample runs, when Suspend runs, and wherever takeDown runs while S.sample is nil. Because the strip is parented to the arrow's frame, it also hides whenever the frame hides. It never shows over a real target: if HideSample hands the frame back to a waiting target, the strip hides first.
- No mouse, and it sits in the frame's chrome band. That comes from TestStrip's hud dock as it is.
- No Widgets major: no strip, and no error. ShowSample still answers true.
- New method `SampleStrip()` returns the strip, or nil (unset, not built yet, or no Widgets).
- Stats() gains `sampleStrip = <bool shown>`.

Docs: add docs/api/WaypointArrow/version-4.4-docs.md and members-4.4.json (copy 3.3 and add the descriptor row `sampleStrip`, Since **4**, the STRINGS.SAMPLE_STRIP row, and the SampleStrip() method row). The ShowSample row should note that with `sampleStrip` set, the arrow carries its own TestStrip, so the host owes none (preview-mode "Where the strip sits"; anti-pattern #97). Also update the WaypointArrow entry in the library's module index or README, and CHANGELOG.md for v1.130.0.

Tests (tests/test_waypoint_arrow.lua, with fixture_waypoint_arrow.lua stubbing W.TestStrip):
- With sampleStrip unset, ShowSample builds no strip (regression guard for existing hosts).
- With sampleStrip = true, ShowSample builds exactly one strip with dock "hud", kind "test", target = arrow:Frame(), and the default text. A repeat ShowSample reuses it.
- String and table forms pass text and icon through, and d.strings.SAMPLE_STRIP wins over the lib default.
- The strip hides on HideSample, both with a waiting target (the strip is hidden and the arrow stays shown) and without one.
- The strip hides on Suspend.
- With no Widgets major there is no error, ShowSample answers true, and SampleStrip() is nil.

Size S.

#### Consumers

- TradeCraft: optional adoption at re-vendor of v1.130.0. Pass sampleStrip = { text = L["Test mode: the waypoint arrow shows a sample target."], icon = NS.Icon("info") } and delete the hand-made strip in core/WaypointSetup.lua:158-176 and the strip:Hide() in STAND_DOWN. The current host strip stays compliant.
- CharacterLedger: optional adoption at re-vendor of v1.130.0. Replace NS.Chrome.HudStrip(a:Frame()) in modules/WaypointArrow.lua:328-340 with sampleStrip. It must not do both, which would show the marker twice.
- ItemSearch: modules/ItemSearchWaypoint.lua uses the major but does not call ShowSample. No follow-up unless it adds an arrow test mode, in which case it uses sampleStrip from day one.

### G-21

**Sim step panel pin (d.panel.close) cannot follow the session or a closable strip-carrying window**

- Verdict: **fix-both** (gap real: yes)
- Size: M
- Raised as: both

#### Merged gap

preview-mode (*The in-game simulator*, marker bullet) ties close = false to "a host whose session no window strip marks" and is silent on a host whose strip rides a window the player can close mid-session (the session then runs unmarked). On the library side, Sim minor 7's d.panel.close is fixed for the instance, so the panel stays pinned while idle too; KickCD (smoke SIM-13) pins only during a session by reaching the private closeButton and UISpecialFrames via the unpublished <name>SimPanel name, against the host-members rule. Needed: a session-following pin (close = "session" or sim:SetPanelPinned) and a standard rule for closable strip windows.

#### Member rows

- BankLedger: preview-mode (*The in-game simulator*) ties `close = false` to "a host whose ses…
- KickCD: `d.panel.close = false` is fixed for the instance (read when the panel is first…

#### Evidence

- preview-mode, The in-game simulator, marker bullet; host-members rule
- LibKa0s v1.129.0 docs/api/Sim/version-7.3.12.5-docs.md:20-42
- BankLedger modules/Sim.lua:377-393; modules/Browser.lua:756-765; tests/test_sim_checkbox.lua:136
- KickCD modules/Sim.lua:377-415, :425; docs/smoke-tests.md SIM-13

#### Verdict and reason

**fix-both.** Both halves of the gap are real in the current text and code.

Standard: the marker bullet in preview-mode (*The in-game simulator*, line 63) asks for `close = false` only for "a host whose session no window strip marks". It says nothing about a strip that rides a window the player can close mid-session, which is exactly the BankLedger case (modules/Browser.lua:756-765 docks the sim strip on the ledger window). BankLedger had to reason its way to pinning (modules/Sim.lua:387-392, TS-3). A strict reading would excuse it, because a strip does mark the session until the player closes that window.

Library: in Sim 7.3.12.5, `d.panel.close` is a boolean that is read once, when the panel is built (Sim.lua:614, SimPanel.lua:631, SimPanelRender.lua:202/361). The version doc says so (version-7.3.12.5-docs.md, "The pin is fixed for the instance"). So the only pin on offer also holds the panel while idle. KickCD needs the pin only while a session runs, and its SIM-13 smoke row says the idle panel gets its close mark and Escape back. To do that, KickCD (modules/Sim.lua:377-415) finds the frame through the unpublished `_G[addonName.."SimPanel"]`, hides the private `frame.closeButton` and edits `UISpecialFrames` itself. That is the host-members rule and the private-frame reach that 7.3.12.5 was released to remove (its Supersedes row describes this very workaround). KickCD's own comment records the gap as one for LibKa0s v1.130.0.

The fix is small: one new value for an existing field, backward compatible. Declining it would leave a known private-frame reach in a shipped addon.

#### Standard change

v2.129.0. preview-mode, *The in-game simulator*, marker bullet. Replace the sentence "The panel stays on screen for the whole session: a host whose session no window strip marks builds it with no close mark (`close = false` on its panel descriptor), so nothing the player clicks leaves a running session unmarked." with:

"The panel stays on screen for the whole session. A host pins it whenever no strip is certain to stay on screen for the whole session, so nothing the player clicks leaves a running session unmarked. That covers a host whose session no window strip marks, and a host whose only strip rides a window the player can close mid-session (its close mark, Escape, a toggle): that strip goes with the window. It pins with `close = \"session\"` on its panel descriptor (Sim minor 8, `LibKa0s v1.130.0`): no close mark and no Escape while a session runs, both back on the idle panel. It MAY instead pin for the instance with `close = false`, which also keeps the idle panel pinned. A host that pins by reaching the panel's frame (its global name, `closeButton`, `UISpecialFrames`) breaks the host-members rule below, the same as any other private reach into the library's panel."

Also amend the host-members bullet (line 69) by appending: "The library's panel frame, its global name and its children are the library's too: a host reaches the panel only through the instance's members and its descriptor's `panel` fields."

Ripple:
- AUDIT.md:1447 ("with `close = false` where no window strip marks the session"): change to "pinned (`close = \"session\"` or `close = false`) where no strip is certain to stay up for the whole session (preview-mode)".
- NEW_ADDON_CONTEXT.md and EXECUTIVE_SUMMARY.md have no `close = false` text. Check them for a step-panel-marker sentence and leave them alone if there is none.
- No new anti-pattern. #47 already covers a private panel beside the major.
- Changelog entry in STANDARDS.md, version and date bump, previous entry moved to CHANGELOG.md. Run scripts/check-standard.sh.

#### Library change

v1.130.0. LibKa0s-Sim-1.0 moves from 7.3.12.5 to 8.3.13.6.

- Sim.lua 7 -> 8: the `close` type check (line 614) accepts boolean or the string "session". Any other string raises at `New`, naming panel.close.
- SimPanel.lua 12 -> 13: forwards `close` unchanged (line 631 currently collapses it to a boolean). On each session transition (the start, after the start's ShowPanel, and the stop in leaveCleanup), under "session", it calls a new renderer hook `setPinned(frame, active)`. The hook hides or shows `frame.closeButton` (and re-lays the HeaderButtons so settings takes the corner while pinned) and removes or re-adds `d.name` in `UISpecialFrames`, idempotently, exactly once. Those are the steps KickCD's Host.PinPanel/UnpinPanel do privately today.
- SimPanelRender.lua 5 -> 6: under "session" it always builds the close mark and registers on UISpecialFrames at build time (idle behavior), and it exports setPinned. If the panel is first built while a session is already running (start shows it), it is built pinned.

No new instance member. `true` and `false` behave exactly as before. Optionally, `sim:IsPanelPinned()` (Since 8) answers the current pin state for tests.

Docs: new docs/api/Sim/version-8.3.13.6-docs.md plus members-8.3.13.6.json, with the "What changed" section stating that "session" pins only while `IsActive()`, that HidePanel and the stand-down stop still hide it, and that a stop leaves the idle panel closable. Mark 7.3.12.5 as superseded. MODULES becomes { Sim = 8, SimTimeline = 3, SimPanel = 13, SimPanelRender = 6 }.

Tests: extend tests/test_sim_panel_close.lua. Cover a "session" build while idle (close mark shown, on UISpecialFrames); start (close mark hidden, off UISpecialFrames, settings in the corner); stop (both restored, not duplicated in UISpecialFrames); a second session (pins again); a panel first built by the start (pinned at build); a bad string raising at New. Update the MODULES pins in the existing suites.

#### Consumers

- KickCD: re-vendor LibKa0s v1.130.0, pass close = "session" in PANEL, delete Host.PinPanel/Host.UnpinPanel (modules/Sim.lua:367-415) and their call sites (around :425), keep smoke SIM-13 as is, add a headless case
- BankLedger: already compliant with close = false (modules/Sim.lua:392). On re-vendor, MAY switch to close = "session" so the idle panel gets its close mark and Escape back; update tests/test_sim_checkbox.lua:136 accordingly
- RangeMaster: uses close = false under the same rule. Compliant, re-check on re-vendor
- WowAddonStandards: v2.129.0 edits to preview-mode and AUDIT.md:1447

### G-22

**Testkit secret-value simulator: type() answers table, and Kit.expose / installSecretValue are hard to reach**

- Verdict: **fix-library** (gap real: yes)
- Size: S
- Raised as: library

#### Merged gap

tests/_kit/secrets.lua's secret simulator answers type(s) as "table" (untrappable in Lua 5.1), so a guard followed by a type(v) == "string" test cannot be shown to matter; consumers shadow type by hand (an opt-in Kit.installSecretType() could ship it). Kit.expose (framework.lua:250-276) copies neither Kit.secret/reveal/isSecret nor installSecretValue, and installSecretValue rawsets _G.issecretvalue, which the loader env reaches only while mocks.issecretvalue is nil. The next kit revision (72 at v1.129.0) should expose the members and install on the mock set.

#### Member rows

- PanelMaster: The kit's secret-value simulator answers `type(s)` as "table" where the client a…
- PartyFrameEnhanced: The testkit's secret-value simulator is hard to reach from a consumer suite: `Ki…

#### Evidence

- tests/_kit/secrets.lua header and :107-111; tests/_kit/framework.lua:250-276; tests/_kit/loader.lua:28-32
- PanelMaster modules/Unlock.lua:90; tests/test_layers.lua; docs/test-sim/2026-12-09/04_PLAN.md TS-5
- PartyFrameEnhanced tests/run.lua; tests/test_petframes.lua

#### Verdict and reason

**fix-library.** The gap is real, and I checked it against the current code (LibKa0s at ad476586, kit revision 72).

1. Kit.expose doesn't copy the simulator. tests/_kit/framework.lua:250-276 copies 24 members. SECRET_ERROR, secret, isSecret, reveal and installSecretValue are not among them. Because of that, every consumer threads the kit table through by hand. It happens in more than ten runners, for example PartyFrameEnhanced tests/run.lua:50-53 (`Kit = Kit`), CharacterLedger tests/run.lua:43 (`kit = Kit`), CombatTrail tests/run.lua:238 (`secret = Kit.secret`), and the PanelMaster, WhatGroup, RangeMaster, DpsRace and OutfitterReborn runners.

2. installSecretValue (secrets.lua:107-111) only rawsets `_G.issecretvalue`. The loader env (loader.lua:28-32) checks `mocks[k]` before `_G`. So if a mock defines `issecretvalue`, the install silently does nothing. PartyFrameEnhanced test_petframes.lua:241-262 works around this by nil-ing `mocks.issecretvalue` around the call.

3. `type(s)` answers "table". The secrets.lua header says so. As PanelMaster's TS-5 found (docs/test-sim/2026-12-09/04_PLAN.md:51-60), a guard followed by `type(v) == "string"` can't be shown to matter: with the `NS.Compat.IsSecret` guard removed from modules/Unlock.lua:90 the cases stayed green. PanelMaster tests/test_layers.lua:204-221 wrote its own `clientType` shadow on the mock table.

None of this is a standard matter. The standard doesn't reference the simulator, and the fix belongs in the kit. It's a small, additive kit revision that removes boilerplate repeated across the collection and closes one real blind spot. All of it is opt-in, so no consumer's behavior changes on re-vendor.

#### Library change

Testkit kit revision 73, shipped with LibKa0s v1.130.0. No LibStub major or minor changes, because the testkit is not a LibStub major. Everything is additive and backward compatible.

(a) tests/_kit/secrets.lua
- Kit.installSecretValue([env]). With no argument it behaves exactly as today (rawset `_G.issecretvalue`). When `env` is given (the mock table the loader resolves first), it also rawsets `env.issecretvalue` to the same function. The returned restore puts back both prior values, nil included.
- New Kit.installSecretType(env). `env` is required and it raises if `env` is not a table. It rawsets `env.type` to a function that returns `type(Kit.reveal(v))` for a wrapper and `type(v)` otherwise, and returns a restore that puts back the previous `rawget(env, "type")`. It never touches `_G.type`: shadowing the global would hand the kit's own asserts a "string" for a wrapper, and their next operation would hit a trap.
- Header: the `type(s)` line under "WHAT LUA 5.1 CANNOT TRAP" now points at installSecretType. The "NOTHING INSTALLS BY DEFAULT" paragraph covers both installers and says they install on the env, not on `_G` alone. Bump the revision stamp.

(b) tests/_kit/framework.lua
- Kit.expose also copies SECRET_ERROR, secret, isSecret, reveal, installSecretValue and installSecretType. Each is set only when `t[k] == nil`, so a runner that already passes its own `secret =` keeps it.
- Kit.VERSION = 73, and the secrets.lua load comment cites revision 73.

(c) Tests, in tests/test_kit_secrets.lua:
- installSecretValue(env) reaches a chunk loaded through Loader.makeEnv even when the mock defines `issecretvalue`.
- The restore puts back both the mock value and the `_G` value, nil included.
- installSecretType(env): `type(Kit.secret("x"))` answers "string" inside the env, "table" outside it, and "string" for a plain string. The restore puts the prior env `type` back (absent included). Passing no env raises.
- Kit.expose carries all six members and doesn't overwrite a pre-set `t.secret`.
- Regenerate docs/test-cases.md.

(d) Docs
- New docs/api/testkit/version-73-docs.md.
- New row 73 in docs/api/README.md's testkit table, marked Current, with 72 moved to Superseded.
- tests/_kit/README.md surface list.
- docs/releasing.md v1.130.0 entry stating "no NEEDS_* floor rises".

#### Consumers

- PanelMaster: replace the hand-written clientType shadow in tests/test_layers.lua:204-221 with Kit.installSecretType(M) and drop the Kit pass-through in tests/run.lua (adopt at re-vendor)
- PartyFrameEnhanced: replace the mocks.issecretvalue nil dance in tests/test_petframes.lua:241-262 (and test_castbars.lua / test_targetframes.lua if they do the same) with Kit.installSecretValue(mocks), and drop `Kit = Kit` from tests/run.lua
- Optional cleanup at next re-vendor, no behavior change required: CharacterLedger, CombatTrail, DpsRace, OutfitterReborn, RangeMaster, WhatGroup, TradeCraft, ConsumableMaster, LibKa0sSkinTester (hand-threaded Kit/secret members that Kit.expose now carries)

### G-23

**Kit US-English gate SKIPPED_DIRS omits docs/test-sim/ and docs/settings-rework/**

- Verdict: **fix-both** (gap real: yes)
- Size: M
- Raised as: library

#### Merged gap

tests/_kit/prose_lists.lua:78-83 SKIPPED_DIRS lists the frozen dated stores but not docs/test-sim/ or docs/settings-rework/, written by /dev-copilot:wow-test-sim-mode-data and /dev-copilot:wow-settings-rework and kept frozen by documentation; a bundle with one British spelling turns the addon's prose gate red, so every addon must add a local skipDirs waiver.

#### Member rows

- TradeCraft: The shared kit's US-English gate names the frozen dated stores it skips (SKIPPED…

#### Evidence

- LibKa0s v1.129.0 tests/_kit/prose_lists.lua:78-83
- TradeCraft docs/test-sim/2026-12-09/01_INVENTORY.md:223, 03_FIX_LIST.md:222; tests/prose_waivers.lua

#### Verdict and reason

**fix-both.** The gap is real, but the claim that documentation already freezes these stores is wrong, and that is the bigger half of the problem. documentation-§3's out-of-scope list (documentation.md:399-408) names docs/audits/, docs/reviews/, docs/automated-tests/<run>/, docs/perf-analysis/<run>/, docs/revendor/<date>-v<tag>/, docs/seed-research/<date>-<flavor>/, docs/superpowers/ and docs/investigations/. It does not name docs/test-sim/ or docs/settings-rework/, and neither path appears anywhere in the standard or the playbooks. Twenty addons already carry both stores (AbsorbTracker carries only settings-rework). Shared dev-copilot commands write them (wow-test-sim-mode-data, wow-settings-rework), so the standard's own reason for keeping the list upstream applies (documentation.md:441-445: "these stores are written by a command shared across every repo"). The drift that reason predicts is already happening. TradeCraft/docs/ARCHITECTURE.md:235-239 and KickCD/docs/ARCHITECTURE.md:367 each register test-sim in their own words, and only TradeCraft adds settings-rework. TradeCraft also had to add a local skipDirs waiver (tests/prose_waivers.lua). The kit's SKIPPED_DIRS (LibKa0s tests/_kit/prose_lists.lua:78-83) says it carries "the exclusions localization-§5 names, and only those", so it cannot add the stores until the standard names them. It also misses docs/seed-research/, which documentation-§3 has named since v2.122.0, so the kit is already one store behind. Fix the standard first, then the kit list. It is a small edit that removes a waiver from every addon.

#### Standard change

v2.129.0.
(1) documentation-§3, *## Documentation map*, the out-of-scope list at documentation.md:399-403: add `docs/test-sim/<date>/` and `docs/settings-rework/<date>/` to the named directories. Add one sentence after the seed-research sentence: "`docs/test-sim/<date>/` is the bundle `/dev-copilot:wow-test-sim-mode-data` writes per run, and `docs/settings-rework/<date>/` is the bundle `/dev-copilot:wow-settings-rework` writes (01_INVENTORY, 02_PROPOSAL, 03_PLAN, APPROVAL). Each is frozen once its run completes and is never edited after the fact (v2.129.0). On 2026-12-09 twenty addons kept both stores, and each registered them in its own words." The settings-rework skill appends APPROVAL.md and possibly more in phase 2, so 'frozen once its run completes' must hold. Check the skill when making the edit.
(2) documentation-§5, the notation-sweep reporting command (documentation.md:723-727): add `':!:docs/test-sim/*/**' ':!:docs/settings-rework/*/**'` to the pathspec lines.
(3) documentation-§5, the line-number rule's exempt list (documentation.md:777-778): it already omits seed-research and investigations. Replace the inline list with "the frozen stores documentation-§3 names" so the copy cannot drift again.
(4) audit-review-history: only if it enumerates the stores the shared commands write. Otherwise no change.
Ripple: NEW_ADDON_CONTEXT.md, wherever it gives the Documentation map's out-of-scope sentence; EXECUTIVE_SUMMARY.md only if it lists the frozen stores; AUDIT.md if it lists frozen stores to skip. Then the changelog entry, the version bump, and a check-standard.sh run. No new anti-pattern.

#### Library change

v1.130.0, test kit only, no LibStub minor (no runtime module changes). Bump the kit revision by one in the kit README's revision trail.
tests/_kit/prose_lists.lua: add "docs/seed-research/", "docs/test-sim/" and "docs/settings-rework/" to SKIPPED_DIRS. Extend the comment above it: seed-research was named by documentation-§3 at v2.122.0 and the kit missed it, and test-sim and settings-rework joined at standard v2.129.0. SCAN_BACK is unchanged, because none of the three stores has a store-root file that is rewritten in place.
tests/_kit/README.md, '### What it reads' (README.md:300-304): add the three stores with the new revision number.
tests/_kit/prose_selftests.lua: add a case where a British spelling under docs/test-sim/<date>/X.md and under docs/settings-rework/<date>/X.md is not reported, and the same spelling under docs/testing.md still is. Also run the existing assertion that a repository skipDirs entry restating a kit folder is disclosed as redundant, so TradeCraft's leftover waiver is flagged.
Backward compatible: the gate only skips more. A consumer's existing skipDirs entry still works, and the coverage report shows it as a restatement.
LibKa0s CHANGELOG.md entry under 1.130.0.

#### Consumers

- TradeCraft: after re-vendoring, delete the docs/test-sim/ skipDirs waiver in tests/prose_waivers.lua (now redundant) and replace its own out-of-scope wording in docs/ARCHITECTURE.md:235-239 with the upstream list
- KickCD: align docs/ARCHITECTURE.md:367 with the upstream list (add docs/settings-rework/)
- Every addon that keeps docs/test-sim/ or docs/settings-rework/ (AbsorbTracker, AuraMaster, BankLedger, CharacterLedger, CombatTrail, ConsumableMaster, DropWatcher, ItemSearch, KickCD, LootHistory, MultiMeters, OutfitterReborn, PanelMaster, PartyFrameEnhanced, PremadeGroupsFilterExtension, PrettyChat, QuickComms, RangeMaster, TradeCraft, WhatGroup): pick up the kit at the next re-vendor, and name both stores in the Documentation map's out-of-scope sentence
- dev-copilot plugin: wow-revendor-standards, and any sweep that lists frozen stores to exclude, should add docs/test-sim/ and docs/settings-rework/; the wow-test-sim-mode-data and wow-settings-rework skills should state that their bundles are frozen

### G-24

**No LibKa0s maker for the History tab family's storage readout and Purge history act**

- Verdict: **decline** (gap real: yes)
- Size: S
- Raised as: library

#### Merged gap

options-ui-§21's data-lifetime History family (Keep history for, storage readout, Purge history… last) has no LibKa0s surface; CombatTrail, LootHistory, BankLedger and DpsRace each hand-roll the readout and purge, and DropWatcher has none.

#### Member rows

- DropWatcher: options-ui-§21's data-lifetime History tab family (Keep history for, then a stor…

#### Evidence

- options-ui-§21 Shared family names; no maker in libs/LibKa0s/Options*.lua
- CombatTrail settings/History.lua:218-269; LootHistory settings/Panel.lua:134-145; DropWatcher settings/PageEditors.lua:93-99

#### Verdict and reason

**decline.** It's true that LibKa0s has no History-family maker. But a maker would only wrap two building blocks the library already ships, and the parts that differ between addons can't be shared. options-ui-§21 ("Shared family names", a SHOULD) fixes the words and the order: Keep history for (or a count), then the storage readout, then Purge history… last, with no heading over it. Making the rows look alike is the standard's job, and it already does it.

The common part of each addon's version is already in the library: O.TextRow (LibKa0s/LibKa0s/OptionsWidgets.lua:651) and O.InlineButtonPair (OptionsWidgets.lua:697). CombatTrail (settings/History.lua:254-263) and BankLedger (settings/Panel.lua:79/176) already build the readout and button from these. Everything else is specific to the addon:
- The readout text is domain-specific: "N fights, about X KB" in CombatTrail; "N items collected over D days" plus farm sessions in LootHistory.
- The byte estimate depends on the store's shape and is computed differently per addon (CombatTrail Retention.EstimateBytes; Database:StorageStats in BankLedger and LootHistory; DpsRace has none).
- The purge has extra rules: LootHistory blocks it during a simulation (NS.SimBlocks); DropWatcher clears the session-only log while test mode or a simulation is on (NS.History.AskClear).
- Each confirmation popup is the addon's own.

A maker taking {statsText=fn, purgeTooltip, onConfirm=fn} would save about ten lines per addon. In exchange it adds a new contract surface, a docs/api page and a minor bump, while still pushing every interesting decision back to the host. The one piece that could be generic is a KB/MB size formatter (CombatTrail HistoryPage.SizeText). It's a three-line helper with only one current caller, so it doesn't justify a release either.

The DropWatcher row is a separate, addon-side issue. Its Drops > Retention tab has Keep history for and Purge history… (settings/PageEditors.lua:93-104), but no storage readout between them, which misses §21's family order. That's DropWatcher's own fix, using O.TextRow plus a count or size line from its History module. It doesn't need a library change.

#### Change

None to the standard or the library.

#### Consumers

- DropWatcher (addon-side: add the storage readout line between Keep history for and Purge history… on Drops > Retention, per options-ui-§21 Shared family names; not blocked on any library release)

### G-25

**Data-lifetime family assumes one store per tab**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§21's data-lifetime family is silent on a tab that also holds a second lifetime row (a live session feed); renaming it History forces the other subject's subsection name to dodge the options-ui-§7 stem rule.

#### Member rows

- DropWatcher: options-ui-§21's data-lifetime family assumes a tab holding one store; it is sil…

#### Evidence

- options-ui-§21; options-ui-§7
- DropWatcher settings/SchemaRows.lua:376-379

#### Verdict and reason

**fix-standard.** The gap is real, but small. options-ui-§21 ("Shared family names", SHOULD) says "A data-lifetime tab is *History*" and assumes the tab manages one store. DropWatcher's tab also carries a second lifetime subject, the session feed's clear rule (`feed.clearOnBossKill`, SchemaRows.lua:376-379). That makes two subjects, so options-ui-§7 requires subsection headings. If the tab follows §21 and is named *History*, the history subsection can't be called *History* either, because §7's stem rule forbids a subsection that restates its tab. So following §21's name forces an invented label. DropWatcher worked around it by naming the tab *Retention* with *History* and *Session* subsections. Read strictly, that tab name is a stray under §21, yet it's the only layout that satisfies both sections. §7 already allows a one-row *Session* subsection: its own example is "a Session heading over a session-only row". The fix is one sentence in §21 that ratifies this shape. No library seam is involved. DropWatcher is the only addon with a Retention tab, so nothing else needs to change. EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md and AUDIT.md don't restate the History-tab wording, so there's no ripple and no anti-pattern.

#### Standard change

standards/standards/options-ui.md, options-ui-§21, "Shared family names" bullet. Directly after the sentence "A data-lifetime tab is *History*: *Keep history for* (or a count such as *Runs to keep*), then the storage readout, then **Purge history…** last, with no builder-drawn heading over it (§7).", insert: "A tab that also holds a second lifetime subject (a live session feed's clear rule, such as *Clear this session's drops on boss kill*) is named *Retention* instead, with the history rows under a *History* subsection in the same order and the other subject under its own subsection (*Session*), because §7 forbids a subsection that restates its tab; **Purge history…** stays last within *History* (v2.129.0)." No other section changes. Add the v2.129.0 changelog line in STANDARDS.md ("options-ui-§21: a data-lifetime tab holding a second lifetime subject is *Retention*, with *History* and *Session* subsections"), and move the v2.128.0 entry to CHANGELOG.md as part of the normal release. Ripple: none to EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md, anti-patterns or AUDIT.md (none of them carries the History-tab wording). Run scripts/check-standard.sh.

#### Consumers

- DropWatcher: already compliant with the new wording (Retention tab, History and Session subsections at settings/SchemaRows.lua:376-379). No code change. At most, update the comment to cite options-ui-§21 when the addon next re-vendors the standard.

### G-26

**Page-wide Defaults wipes player-curated data (per-instance tabs, curated lists)**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: both

#### Merged gap

options-ui-§13 keeps a Defaults button page-wide except to narrow to the active rail entry, and options-ui-§3 vetoes only Profiles rows and only from the global reset. Nothing covers a page whose tabs are each one instance (ConsumableMaster Macros: one tab per category, so page-wide Defaults wipes sixteen curated lists; the host's per-tab scope is an unratified §13 break) or a page mixing cosmetic rows with player-curated map rows (TradeCraft Mats bar). LibKa0s O.RestoreDefaults (Options.lua:921-940) has no per-row veto. Needs a per-instance-tab Defaults scope and/or a per-row page-reset veto.

#### Member rows

- ConsumableMaster: options-ui-§13 lets a Defaults button narrow only to the active rail entry and o…
- TradeCraft: A page's Defaults cannot spare player-curated rows. The Mats bar page mixes cosm…

#### Evidence

- options-ui-§13 (Defaults stays page-wide); options-ui-§14; options-ui-§3
- libs/LibKa0s/Options.lua:921-940
- ConsumableMaster settings/Category.lua:1113-1124
- TradeCraft settings/PageMatsBarItems.lua:75-84, settings/PageMatsBar.lua:231

#### Verdict and reason

**fix-standard.** I'm declining both remedies the cluster proposes. Only one small part of the gap is real.

1. A per-instance-tab Defaults scope would undo options-ui-§13 on purpose. That section says the page's Defaults "MUST NOT narrow to the visible tab", because a button whose reach quietly shrinks is the failure options-ui-§12 exists to prevent. A page with one tab per instance already narrows the right way: each tab gets its own confirmed act, named for its noun.

2. A per-row veto on page reset would let Defaults silently skip rows on its own page. options-ui-§14 already covers a row that one page draws and another page resets: the row is stamped to another page key and both tooltips say so. That is a stated exception, not a hidden one.

3. The evidence no longer matches the code. ConsumableMaster's settings rework (D-1) already made the Macros page Defaults page-wide. It runs behind the KCM_RESET_MACROS_PAGE popup, and each tab keeps its own Reset category… button (settings/Category.lua:399-450 and :1249-1256). The per-tab-scope break the cluster cites is fixed. TradeCraft's Mats bar Defaults tooltip now names the curated lists first, as the settings rework agreed (settings/Pages.lua:155-157). Both addons follow §13/§14 today.

4. What is still real is narrow. Nothing in the standard requires a confirmation before a page Defaults wipes something the player built entry by entry. Only the global reset has to confirm (options-ui-§12). So ConsumableMaster asks before wiping sixteen lists. TradeCraft resets its Always show, Never show, Category for an item and My categories maps, plus the category order, on one click (Pages.lua:172 calls H.RestoreDefaults directly). Two addons handle one hazard two ways, and the result is lost data.

The fix is one bullet in the standard. No library change is needed: a host parks a popup in defaultsOnClick in a few lines, as ConsumableMaster already does. A built-in confirm option in LibKa0s would serve two consumers and isn't worth a minor bump.

#### Standard change

options-ui-§13, the "The per-page Defaults button stays page-wide" bullet. Add these sentences at its end:

"**A page Defaults that reaches player-curated data confirms first (MUST).** Player-curated data is a collection the player built entry by entry: an item or spell list, an id set, a per-item override map, a custom order. Where a page's Defaults set includes one, the button **MUST** confirm through a `StaticPopupDialogs` entry with the house pair from options-ui-§12 (**Yes** / **No**, `timeout = 0`, `whileDead = true`, `hideOnEscape = true`), and **MUST NOT** run on the click. The popup names the page and the curated collections it discards, in the tooltip's words. The tooltip also names those collections first. Where the page has one tab per instance (one category, one list), resetting a single instance is a separate act on that tab, *Reset <noun>…*, confirmed in the same way. It is never a Defaults narrowed to the visible tab. A row **MUST NOT** be dropped from its own page's Defaults set to spare it, except through the restamping that options-ui-§14 allows, with both tooltips saying so. The refusal in combat stays the library's, and an accept that arrives in combat is refused as well, because a popup can stay open into a pull."

Ripple:
- STANDARDS.md: bump to v2.129.0 and add a changelog entry (the previous entry moves to standards/CHANGELOG.md).
- standards/NEW_ADDON_CONTEXT.md: where it scaffolds the per-page Defaults (defaultsButton / defaultsOnClick), add one line saying a page holding curated lists parks a confirmed popup as defaultsOnClick.
- standards/EXECUTIVE_SUMMARY.md: no change, the bullet is too fine for a one-page summary.
- No new anti-pattern number.

#### Consumers

- TradeCraft: the Mats bar page Defaults (settings/Pages.lua:172) must park a StaticPopup confirmation as defaultsOnClick. The popup should name Always show, Never show, Category for an item, My categories and the category order, then call H.RestoreDefaults; refuse an accept that arrives in combat.
- ConsumableMaster: already compliant (KCM_RESET_MACROS_PAGE popup plus per-tab Reset category…). Only re-cite the new bullet at its next standards re-vendor.

### G-27

**Page Defaults writing a session-only view row (Lock frame) that fans out to per-instance locks on another page**

- Verdict: **addon-side** (gap real: yes)
- Size: S
- Raised as: unclear

#### Merged gap

options-ui-§13/§14 cover a row drawn on one page and reset by another page's Defaults, but not a session-only view row whose set fans out to per-instance stored rows elsewhere: MultiMeters' General Defaults writes Lock frame false (options-ui-§15), unlocking every window's own Lock window. The standard does not say whether a page Defaults should write such a row or only name it; the run also recorded it as an addon behavior question (applyDefault clause beside the minimap veto) for the issue store.

#### Member rows

- MultiMeters: options-ui-§13 and options-ui-§14 cover a row drawn on one page and reset by ano…
- MultiMeters: Behavior question, not a library or standard gap (settings rework 2026-12-09, Q2…

#### Evidence

- options-ui-§13, options-ui-§14, options-ui-§15 (Lock frame)
- MultiMeters settings/OptionsSetup.lua:94-96, :170-173; settings/Schema_Compose.lua:544-620; settings/General.lua; tests/test_options_tabs.lua; docs/settings-rework/2026-12-09/APPROVAL.md amendment 1

#### Verdict and reason

**addon-side.** The standard gap is not real. The MultiMeters behavior question is, and it belongs to the addon.

1. The standard never produces this shape. options-ui-§15 (the "addon with no movable frame" bullet) says that where frames are per-instance, "the per-instance scale/opacity/lock stay on the instance's own page — the two are different settings and MUST NOT be conflated". A Lock frame row whose set fans out to every window's stored lock exists only because MultiMeters took a ratified deviation from that clause. The deviation is recorded in /mnt/d/Profile/Users/Tushar/Documents/GIT/MultiMeters/docs/ARCHITECTURE.md:428 (master.locked is a sessionOnly view over each window's frame.locked, written through WindowManager:SetLocked). No other repo declares a master.locked view; the grep across sibling docs/ARCHITECTURE.md files hit only MultiMeters. A collection-wide rule on whether a page Defaults should write a fan-out view row would govern one addon's deviation. That rule belongs in that addon's deviation row, not in the standard.

2. What the standard does need is already there and binds. options-ui-§13 (the per-page Defaults bullet) says the tooltip says what the button resets and names any row drawn on another page that it resets. options-ui-§14 ("A row is stamped to the page that draws it") names "a row drawn on one page and reset, silently, by another page's Defaults" as the failure. MultiMeters' C-2 fix complies: settings/General.lua:203 now says "This unlocks every window and ends Test mode and Sim mode. Minimap button is kept.", the Windows page's tooltip names the unlock, and tests/test_options_tabs.lua measures the effects (APPROVAL amendment 5). So nothing is silent any more.

3. The library already has the seam. MultiMeters' applyDefault clause (settings/OptionsSetup.lua:94-96, :170-173) is the single seam both RestoreDefaults and the global reset pass through, and the minimap veto already uses it. If the owner wants a page Defaults to keep window locks, that is one more predicate there (for example, skip master.locked on a page-scoped walk, or always). No LibKa0s API change is needed.

Follow-up (addon-side): file the issue APPROVAL amendment 1 already asks for ("page Defaults unlocks every window"). Whichever way it is decided:
- **Keep the unlock:** add one sentence to the ARCHITECTURE.md:428 deviation row stating the reset consequence: page Defaults and Reset all settings write master.locked = false, which unlocks every window, and both tooltips say so.
- **Keep the locks:** add the applyDefault clause, with a test, and rewrite both Defaults tooltips in the same change, as options-ui-§13 requires.

Not worth a v2.129.0 rule or a v1.130.0 seam.

#### Change

None to the standard or the library.

#### Consumers

- MultiMeters: file the amendment-1 issue (page Defaults unlocks every window) and decide it. Either extend the docs/ARCHITECTURE.md:428 deviation row with the reset consequence, or add a master.locked clause at applyDefault (settings/OptionsSetup.lua:170-173) with a test and rewrite the General and Windows Defaults tooltips in the same change

### G-28

**Fixed nav-rail Defaults tooltip vs naming rows reset elsewhere**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§13 says a nav-rail page's Defaults tooltip reads exactly one fixed sentence, while options-ui-§14 asks it to name rows reset there that are drawn elsewhere (or excluded); whether an addendum sentence after the fixed text is allowed is unstated.

#### Member rows

- AuraMaster: options-ui-§13 says a nav-rail page's Defaults tooltip "reads, exactly" one fixe…

#### Evidence

- options-ui-§13; options-ui-§14
- AuraMaster settings/Containers.lua:277

#### Verdict and reason

**fix-standard.** The gap is real, and it sits inside one bullet. options-ui-§13 (options-ui.md:355) says a row drawn on another page but reset here "is named in it (§14)". The same bullet then says a nav-rail page's tooltip "reads, exactly" one fixed sentence. options-ui-§14 (options-ui.md:373) adds a MUST: the owning page's tooltip names the row and the drawing page's says the row is not reset there. A tooltip that "reads, exactly" one sentence cannot do either.

Every nav-rail consumer already handles this the same way. Each keeps the fixed sentence word for word and adds sentences after it:
- AuraMaster settings/Containers.lua:277 adds "On General: Enable this container, Unit, Aura type and Style; its name is kept."
- KickCD settings/Grid.lua:37 adds "The other unit keeps its own. The band's Enable this unit and Link to Target are reset by the General page's Defaults."
- MultiMeters settings/Windows.lua:511 adds lines on the Columns list, the kept name and the General page's Defaults.

So the fix is to make the standard match what the collection already does, not to change any addon. Keep the fixed text as a required opening so the shared opening wording (XC-28) holds. Allow follow-on sentences, limited to what the reader cannot infer from the opening, so a free-form tooltip does not slip back in. Size S: one bullet and a changelog entry. No library seam is involved: defaultsTooltip is a host string.

#### Standard change

options-ui-§13 (standards/standards/options-ui.md:355), last sentence of the bullet "The per-page Defaults button stays page-wide." Replace:
  On a page with a nav rail it reads, exactly, "Restore every tab of the entry selected on the left, for the <instance> in the band, to its defaults.", with <instance> the band picker's noun (XC-28).
with:
  On a page with a nav rail it opens with, exactly, "Restore every tab of the entry selected on the left, for the <instance> in the band, to its defaults.", with <instance> the band picker's noun (XC-28). Sentences after it MAY follow, and say only what the opening cannot: what options-ui-§14 requires (a row drawn on another page and reset here, named; a row drawn here and reset by another page's Defaults, said not to be reset here), and where the active entry resets more or less than its visible rows (a value kept, such as the instance's name, or an instance that keeps its own). Nothing comes before the opening sentence, and no sentence restates or rewords it.

options-ui-§14 (options-ui.md:373) needs no change. Its "(§13)" pointer still holds once §13 allows the addendum.

Ripple: bump to v2.129.0 with a changelog entry in STANDARDS.md (the v2.128.0 entry moves to the top of standards/CHANGELOG.md). Neither EXECUTIVE_SUMMARY.md nor NEW_ADDON_CONTEXT.md quotes the fixed sentence (grep finds it only in options-ui.md), so neither changes. No anti-pattern changes. Run bash scripts/check-standard.sh.

#### Consumers

- AuraMaster (already conforms; no code change; the G-28 member row closes with the release)
- KickCD (already conforms; no change)
- MultiMeters (already conforms; no change)
- ConsumableMaster (its MacroBar and Category tooltips are not nav-rail pages; check during the in-flight 2026-12-09 settings rework if a rail is introduced)

### G-29

**Dependent-row tail on composed and skin-companion rows**

- Verdict: **fix-both** (gap real: yes)
- Size: M
- Raised as: both

#### Merged gap

options-ui-§21 *Dependent rows* covers only a row that does nothing unless another is on. It is silent on the inverse a skin companion creates (a row live only while its <key>FromSkin companion is off, disabledIf via OptionsCompose governed()), and a composed row gated on a host switch (flyout ColorPairs, FontGroup) cannot carry the "Needs <label>." tail because options-ui-§16 allows replacing a composed tooltip via `tooltips` only when it misdescribes wiring (else anti-pattern #106). The library composers add no tail. Needed: rule the inverse tail, permit a dependent tail as a `tooltips` use, or give composers a `needs` field.

#### Member rows

- BankLedger: options-ui-§21 *Dependent rows* covers only a row that "does nothing unless anot…
- ConsumableMaster: A composed row that depends on a switch cannot carry options-ui-§21's dependent-…

#### Evidence

- options-ui-§21 Dependent rows; options-ui-§16; anti-pattern #106
- libs/LibKa0s/OptionsCompose.lua:528-537
- BankLedger settings/Schema.lua:118-134
- ConsumableMaster settings/MacroBar.lua:478-537, :606-651

#### Verdict and reason

**fix-both.** The gap is real, but only half of it needs anything beyond a sentence. (1) Composed rows: options-ui-§21's preamble says "Composed rows keep the composer's words". options-ui-§16 allows `tooltips` only when the canonical tooltip misdescribes the wiring and calls any other replacement anti-pattern #106. `withTooltip` (LibKa0s/OptionsCompose.lua:257-261) also replaces the whole tooltip rather than adding to it. So a FontGroup or ColorPair that depends on a host switch has no legal way to carry the "Needs <label>." tail. ConsumableMaster's flyout shaded-band ColorPair (settings/MacroBar.lua:613-625) is the live case: every hand-written Flyout row next to it ends "Needs Enable flyout." and the composed pair cannot. The composers have no `disabledIf`/`needs` field at all (spec field census of OptionsCompose.lua). The fix is a small library seam plus the standard's permission. Using `tooltips` for this would force each host to restate the canonical sentence, which then drifts. (2) The inverse, a row not read while its <key>FromSkin companion is on: options-ui-§21 is silent here, but the convention already lives on the companion. The library's companion tooltips say "The font picker is not read while this is on." (OptionsCompose.lua:404-460). BankLedger's hand-written companions say "Untick it to set Row stripe opacity yourself." (settings/Schema.lua:138-150), and the governed row is dimmed and shows the skin's value through `governed()`/`skinValue`. This needs one ratifying sentence and nothing in the library. BankLedger is already compliant.

#### Standard change

v2.129.0. (a) options-ui-§21, add after the *Dependent rows (SHOULD)* bullet's first sentence: "A composed row (options-ui-§15, §16) takes the same tail through its composer's `needs` field (from `LibKa0s v1.130.0`), which appends it to every row the composer emits. The host passes the exact parent label and, when the parent is on another tab or page, the location. A tail is never written through `tooltips`, never by patching the returned rows, and never by copying the canonical tooltip. The inverse case needs no tail on the governed row: a row that is not read while a companion is on (a picker, slider or *Font shadow* under its `<key>FromSkin` *Use the skin's ...* companion, dimmed through `disabledIf` and showing the skin's value) is explained by the companion's own tooltip, which names the row it overrides ('<Row label> is not read while this is on.', or 'Untick it to set <Row label> yourself.'). A hand-written companion carries that sentence the way the composed ones do." Keep "This is wording only: adding or removing `disabledIf` is not a label change." (b) options-ui-§16, *When the canonical tooltip misdescribes the host's wiring* bullet: before "Any other replacement ... is anti-pattern #106" add "A dependent row's 'Needs <label>.' tail (§21) goes through the composer's `needs` field, which adds to the tooltip rather than replacing it, and is not a `tooltips` use." (c) anti-patterns #106: change "or a font, border, bar or color group's tooltip replaced other than through `tooltips`" to "or a font, border, bar or color group's tooltip replaced or extended other than through `tooltips` or, for options-ui-§21's dependent tail, `needs`". (d) library-stack-§7 Options row: add the minor-22 `needs` field and v1.130.0. (e) Changelog entry in STANDARDS.md, version and date bump, previous entry moved to CHANGELOG.md. EXECUTIVE_SUMMARY and NEW_ADDON_CONTEXT do not mention dependent rows, so neither needs an edit unless NEW_ADDON_CONTEXT lists the composer spec fields (check its library-surface paragraph). Run scripts/check-standard.sh.

#### Library change

v1.130.0. Module: LibKa0s/OptionsCompose.lua, COMPOSE_MINOR 21 -> 22, with the Options shell MINOR and the docs/api/Options members/version tuple bumped by the library's usual release convention. API: every group composer that runs through `emit` (FontGroup, BorderGroup, BarGroup, ColorPair, PositionGroup/offset pair) takes the optional `spec.needs = { label = "<exact parent label>", where = "<Page> > <Tab>" (optional) }`, or the shorthand `spec.needs = "<label>"`. Behavior: after `labels`/`defaults`/`tooltips` are applied, each row the composer emits (pickers, sliders, swatches, the class-color companion, the emitted FromSkin and shadow companions) gets the tail " Needs <label>." or " Needs <label> (<where>)." appended to its final tooltip. On a swatch the tail goes after CLASS_COLOR_NOTE, so that sentence stays intact. Host `extra` rows are not touched, because the host writes their tail itself. A nil, empty or non-string label does nothing. `needs` sets no `disabledIf`: the tail is wording only, matching options-ui-§21. Fully backward compatible, since a spec without `needs` produces byte-identical rows (the golden fixture tests/fixture_compose_golden.lua must stay unchanged). Docs: a new docs/api/Options version-<tuple>-docs.md and members json listing `needs` beside `tooltips`, plus a CHANGELOG entry and a CONSUMERS.md note. Tests: extend tests/test_options_compose_tooltips.lua (or add test_options_compose_needs.lua) to check that the tail lands on every emitted leaf of FontGroup and ColorPair, comes after CLASS_COLOR_NOTE on a swatch, combines with a `tooltips` override (override text, then the tail), honors the `where` suffix, does nothing on nil or empty input, leaves `extra` rows alone, and sets no `disabledIf`. Also add a degradation-stub parity check if the Options stub mirrors composer fields.

#### Consumers

- ConsumableMaster: after re-vendoring v1.130.0, pass needs = "Enable flyout" to the flyout shaded-band ColorPair (settings/MacroBar.lua:613-625) and to any other composed group gated on a host switch
- BankLedger: no change needed; the hand-written FromSkin companions (settings/Schema.lua:138-150) already carry the inverse wording
- Every addon with a composed group under a feature toggle: pick up needs at its next LibKa0s re-vendor (the wow-revendor-libka0s candidate list); this is a SHOULD and not a blocker

### G-30

**Cross-page shownWhen: a selector hiding rows on another page**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§22 (and options-ui-§21 Dependent rows) is silent on a selector that hides rows on another page: nothing says whether a cross-page shownWhen is allowed or what the drawing page must say (CharacterLedger's Tooltip style hides Bars > LDB tooltip's Size rows and timer with no explanation).

#### Member rows

- CharacterLedger: options-ui-§22 (and §21 Dependent rows) is silent on a selector that hides a gro…

#### Evidence

- options-ui-§22; options-ui-§21
- CharacterLedger settings/Bars.lua, settings/Tooltips.lua; docs/settings-rework/2026-12-09/01_INVENTORY.md D-2

#### Verdict and reason

**fix-standard.** The gap is real, and it is small. options-ui-§22 says "the page shows the group of every value a selector currently picks". Every bullet under it assumes the selector and the group it hides are drawn on the same page. Nothing in it allows or limits a shownWhen whose selector sits on another page or tab, and nothing says what the page that draws the hidden group owes the player.

options-ui-§21's *Dependent rows* bullet doesn't cover this either. It covers a row that disabledIf grays: that row is still visible and can carry "Needs <label> (<Page> > <Tab>)" in its own tooltip. A row that shownWhen hides has no tooltip anyone can see. So the case falls between the two rules.

options-ui-§14 already sets the matching rule for a row drawn on one page and reset by another: both pages say so (the "A row is stamped to the page that draws it" paragraph). This is the same idea for visibility.

The library needs no change. shownWhen already watches any path, and a page that is off screen picks up the current selection when it renders next (options-ui-§11). This is only a wording rule.

CharacterLedger has already solved it in its settings rework (commit 4c44243). settings/Bars.lua:519 keeps one note in the Size subsection, shown under the other style (shownWhen = WINDOW_STYLE): "These sizes apply in the Classic style. Tooltip style is on Broker > Tooltip > Style and size." That pattern works, but right now it is one addon's choice and not the house rule. Without a rule, the next tabbed addon that adds a style picker can leave an empty subsection with no explanation, and an audit has no clause to flag it. One SHOULD bullet in §22 costs very little and fixes that. I'd keep it at SHOULD, not MUST, to match §21's *Dependent rows*. No new anti-pattern is needed: AUDIT.md settings check (l) already covers §22.

#### Standard change

1. standards/standards/options-ui.md, options-ui-§22: add a new bullet after "Hidden is not disabled." and before "The page banner's band is exempt":

"- **A selector on another page or tab (SHOULD; v2.129.0).** A shownWhen MAY watch a selector drawn on another tab or page. Keep the selector on the same tab as its groups where the page allows it. Where it does not, the drawing tab keeps the player oriented: while the group is hidden, one note row in the group's place (its own `shownWhen` set to the values that hide the group) says which value the hidden rows apply under and where that value is chosen. The location is written per options-ui-§21's location strings ('<Page> > <Tab>[ > <Subsection>]', the selector quoted by its exact label), for example *These sizes apply in the Classic style. Tooltip style is on Broker > Tooltip > Style and size.* A subsection or tab that comes up empty, or loses rows, because of a choice made out of sight, with nothing there that names the choice, is the finding. Moving the selector, or adding the note, is no migration: no stored path moves (options-ui-§14 states the same rule for Defaults, for a row reset from another page). The note is text, not a setting: no page's Defaults resets it, and it closes nothing."

2. Same section, in the first bullet ("Through the library's row key"), extend the sentence "A change to any selector the key watches re-renders the on-screen page once, on the next frame (§11)." by adding: "; a page off screen reads the current selection the next time it renders, so a cross-page selector needs no extra wiring."

3. options-ui-§21, *Dependent rows*: add a final sentence: "A row a selector elsewhere hides, and does not gray, has no tooltip anyone can see; options-ui-§22 says what the drawing tab carries instead."

4. Ripple, standards/NEW_ADDON_CONTEXT.md:
   - Line ~1678: after "the unpicked groups are hidden through `shownWhen` (options-ui-§22)", add "; where the selector is on another tab or page, a note in the hidden group's place names the selector's location".
   - Line ~1839 checklist item: append "(with a note naming the selector's location when it is on another tab or page)".

5. Release v2.129.0: changelog entry in STANDARDS.md (the previous entry moves to standards/CHANGELOG.md). EXECUTIVE_SUMMARY does not cite options-ui-§22, so it needs no edit. No anti-pattern is added; AUDIT.md settings check (l) already covers §22. Run scripts/check-standard.sh.

#### Consumers

- CharacterLedger (already complies through the note at settings/Bars.lua:519; check its wording against the new bullet on the next standards re-vendor, nothing to fix)
- Every addon with a tabbed settings page: AUDIT.md settings check (l) picks up the new options-ui-§22 bullet at each addon's next audit, no sweep needed

### G-31

**"First tab is General" and the page band: do they bind a feature page with no nav rail?**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§13's "Tab names under a rail" bullet is headed rail-only but its text says the first tab of "a feature page or rail entry" holding the switch, identity and acts is General, so whether a feature page with no rail (or with no switch) must name its first tab General is unstated; options-ui-§14's page-band MUST and its General-tab escape are written for a page editing one instance of many, so whether they bind a plain feature page's page-wide switch is unclear.

#### Member rows

- CombatTrail: options-ui-§13's "Tab names under a rail" bullet says the first tab of "a featur…
- TradeCraft: options-ui-§13's "Tab names under a rail" bullet is headed for rail pages, but i…

#### Evidence

- options-ui-§13 (standards/standards/options-ui.md:346); options-ui-§14 (:371-381)
- CombatTrail settings/Log.lua:85-92, settings/Race.lua:58,117-130
- TradeCraft settings/PageMatsBar.lua:104

#### Verdict and reason

**fix-standard.** The gap is real, but it is only a wording problem. Neither addon is non-compliant. Both already put the page switch unheaded on a first tab named General: CombatTrail settings/Log.lua:85-92 (TAB.sequence) and settings/Race.lua:58 (race = L["General"]) with the switch at :117-130, and TradeCraft settings/PageMatsBar.lua.

The problem is two places in the text.

1. options-ui-§13 (options-ui.md:346). The bullet is headed "Tab names under a rail", but its body also covers "a feature page". A reader cannot tell whether a page with no rail must name its first tab General, or what happens when the first tab holds no switch.

2. options-ui-§14. The paragraph "Controls that apply to every tab MUST sit in that band" names "enable" as page-wide. It is not limited to pages that edit one instance of many. NEW_ADDON_CONTEXT.md:1676 repeats "enable" in the band list. A literal auditor would file a MUST failure against every plain feature page whose enable switch leads its first tab, which is exactly what options-ui-§7's "A leading master switch MAY sit unheaded" permits. The General-tab escape doesn't rescue that page either: its first condition, "the band keeps the picker", has no meaning on a page with no picker.

So two rules contradict each other at MUST level, and every addon's feature pages are exposed. The fix is a cheap scope clarification. No library seam is involved: the band and the tabs are already drawn by O.PageBanner and O.RenderTabbedSchema.

#### Standard change

Release v2.129.0. Minor bump; the changelog entry calls it a clarification with no new obligation.

1. options-ui-§13 (standards/standards/options-ui.md:346). Replace the "Tab names under a rail" bullet with:

"- **The first tab is General where it holds the basics, rail or no rail.** On any page except the General page (whose first tab is *Master controls*, options-ui-§15), a first tab that holds the page's or the rail entry's switch, identity or acts is named *General*. That holds on a plain feature page with no nav rail as much as under a rail entry, and also under a rail entry itself named *General* (the breadcrumb *General › General* is accepted). A first tab that holds none of these, as on a page with no switch, is named for what it holds. A rail entry's other tabs are named for what they hold, not after the entry. A tab that is not first and does not hold the basics gets a real name (U-07, XC-31)."

2. options-ui-§14. Directly after the paragraph that begins "**Controls that apply to every tab MUST sit in that band too**", insert:

"**A page that edits no instance has no band to fill.** This section's banner MUST, its one-row rule and its `General` escape bind a page that edits one selected instance out of many. A plain feature page, which edits one fixed thing, draws no band for its switch. Its page-wide on/off switch is the leading master switch of its first tab, named `General` (options-ui-§13), unheaded per options-ui-§7. That satisfies the paragraph above for the same reasons the escape does: the tab is first, so the page opens on it, and no page-wide control is drawn on any other tab. A plain feature page that needs a page-wide act beyond its switch puts it on that `General` tab too, and never on a later one. Its Defaults button stays where options-ui-§13 puts it."

3. Ripple, NEW_ADDON_CONTEXT.md:1676 (the chrome-block bullet). After "create, enable, unlock, copy, reset, delete", add: "on a page that edits one instance of many; a plain feature page has no band, and its switch leads its first tab, `General`, unheaded (options-ui-§7, §14)". Add the same clause to the checklist item at NEW_ADDON_CONTEXT.md:1824, and to NEW_ADDON.md:343 if that line carries the same list.

4. Ripple, EXECUTIVE_SUMMARY.md:23. After "plus every control that applies to all of its tabs", add: "(a plain feature page, editing no instance, draws no band: its switch leads its first tab, `General`)".

No anti-pattern change; #68 is about the General page and is unaffected. Run scripts/check-standard.sh afterwards. Move the v2.128.0 changelog entry to standards/CHANGELOG.md per the usual release step.

#### Consumers

- CombatTrail (no code change; already compliant, adopt on the next standards re-vendor)
- TradeCraft (no code change; already compliant, adopt on the next standards re-vendor)
- dev-copilot wow-standards-audit / wow-settings-rework (consume the clarified scope at runtime; no plugin edit required)

### G-32

**Rail entry that is itself a styled status-bar surface: General (U-07) or Bar (U-10a)?**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§13 U-07 (first tab of a rail entry is General) and options-ui-§16 U-10a (a status-bar surface has one tab named Bar with Fill, Background, Border) give two names when the rail entry itself is the styled surface; the standard should say which wins.

#### Member rows

- AuraMaster: options-ui-§13 U-07 (first tab of a rail entry is General) and options-ui-§16 U-…

#### Evidence

- options-ui-§13 U-07; options-ui-§16 U-10a
- AuraMaster settings/Bars.lua:27; docs/settings-rework/2026-12-09/02_PROPOSAL.md Q3

#### Verdict and reason

**fix-standard.** The gap is real, but it is about wording, not a contradiction. The U-07 bullet in options-ui-§13 (options-ui.md:346) reads "The first tab of a feature page or rail entry, holding the entry's switch, identity and acts, is *General*". The participle sits between commas, so it reads as a description of every first tab, not as a condition on which first tabs get the name. On that reading every first tab under a rail is *General*. U-10a in options-ui-§16 (options-ui.md:480) gives a status-bar surface one tab named **Bar** (Fill, Background, Border). When the rail entry is itself the styled surface, as in AuraMaster's Bars rail entry (settings/Bars.lua:27, G_BAR; header comment at :39-42), its first tab holds no switch, identity or acts, only the bar's look. Both rules then claim that tab, and neither says which one wins. AuraMaster's APPROVAL.md Q3 ruled *Bar* by reading U-07 as conditional. That reading is right and matches U-07's own principle that tabs are named for what they hold. The text should say so, so the next audit doesn't file the opposite finding (the proposal's Q3 (b) would have needed a deviation row). The fix is one sentence plus a back-reference, with no library side. LibKa0s v1.129.0 already handles this through group names, which the AuraMaster proposal confirms ("No library gap").

#### Standard change

1) standards/standards/options-ui.md, options-ui-§13, the "Tab names under a rail" bullet (line 346). Make the condition restrictive and add the tie-break. Replace "The first tab of a feature page or rail entry, holding the entry's switch, identity and acts, is *General*, also under a rail entry itself named *General* (the breadcrumb *General › General* is accepted)." with: "The first tab of a feature page or rail entry is *General* when it holds the entry's switch, identity or acts, also under a rail entry itself named *General* (the breadcrumb *General › General* is accepted). A first tab that holds none of them is named for what it does hold: on a rail entry that is itself a styled status-bar surface, with no switch, identity or acts of its own (a style section such as a *Bars* entry), the first tab is options-ui-§16's **Bar**, and *General* is not used. Where an entry has both, *General* comes first and **Bar** follows. Two sibling entries opening on different first-tab names is not a defect, because each name says what its tab holds." Keep the closing sentence and the "(U-07, XC-31)" tag.
2) Same file, options-ui-§16, the "One tab per styled surface (SHOULD)" bullet (line 480). Append: "The name holds when the surface is a whole rail entry, where **Bar** is that entry's first tab unless the entry also has a *General* tab for its switch, identity or acts (options-ui-§13)."
3) Changelog: add an entry to v2.129.0 in standards/STANDARDS.md (cluster G-32, from the AuraMaster settings rework of 2026-12-09, gap G-2 / Q3).
Ripple: none needed in EXECUTIVE_SUMMARY.md or NEW_ADDON_CONTEXT.md, since neither restates U-07 or U-10a (checked by grep). No anti-pattern changes: #68 covers the General page's Master controls tab and stays as it is. Run scripts/check-standard.sh afterwards.

#### Consumers

- AuraMaster: already ruled Q3 (a) *Bar* in docs/settings-rework/2026-12-09/APPROVAL.md, and the rework's Phase 2b keeps that name. No deviation row is needed. Close its gap G-2 as resolved upstream in v2.129.0 when it next re-vendors the standard.

### G-33

**Text-only surface: "a tab styling a surface's text is named Text" yields Text label > Text**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§16 (U-10d area) names a tab styling a surface's text Text; on a surface that is itself a text this gives "Text label > Text" holding the font block but not the label's text (kept on General). A text-only surface is not addressed, so KickCD keeps the tab named Font.

#### Member rows

- KickCD: On a surface that is itself a text (KickCD's Text label entry), options-ui-§16's…

#### Evidence

- options-ui-§16
- KickCD settings/Label.lua:97-118, :203

#### Verdict and reason

**fix-standard.** The gap is real, and the fix is one sentence. The last sentence of options-ui-§16 line 483 sits under a bullet marked MUST: "A tab styling a surface's text is named *Text* (U-10d, XC-20)". That rule assumes a surface that has text, like a bar's spell name or timer. It does not cover a surface that is a text. KickCD's label entry, as declared in settings/Label.lua, has three tabs: General (Show label, and Label text as an EditBox at :97-118), Placement, and Font (the composed FontGroup at :203). Renaming Font to Text, as the rule says, would produce "Text label > Text". That reads as if it holds the label's words, but those stay on General. A player looking for the string would open the wrong tab, which is the findability problem U-10d exists to fix. As written, the next audit would flag KickCD under a MUST for picking the clearer name. A deviation row is the wrong fix, because the case recurs anywhere a surface is a text (labels, captions, standalone texts). A blanket exception would get mis-read. No library change is needed: the tab name is the host's `group` string, and OptionsCompose has no say in it. EXECUTIVE_SUMMARY, NEW_ADDON_CONTEXT, NEW_ADDON.md and AUDIT.md don't repeat the Text-tab rule (grep found it only at options-ui.md:483 and in CHANGELOG.md history), so the change ripples only into the changelog.

#### Standard change

standards/standards/options-ui.md, options-ui-§16, the bullet "**A show toggle leads its block (MUST).**" (line 483). Replace its last sentence, "A tab styling a surface's text is named *Text* (U-10d, XC-20).", with:

"A tab styling a surface's text is named *Text* (U-10d, XC-20). On a surface that is itself a text (a label, a caption, a standalone text entry), that tab is named *Font* and holds only the Font block and any rows after it. *Text* would repeat the surface's name and promise the text content, which stays on the surface's first tab (*General*) with its show toggle. A tab named *Font* there is the rule, not a deviation, and needs no register row."

Ripple: STANDARDS.md version bump to v2.129.0 with a changelog item saying that options-ui-§16's Text-tab rule now names the text-only surface's *Font* tab, from KickCD's label entry (settings/Label.lua:97-118, :203). The previous entry moves to standards/CHANGELOG.md as usual. No anti-pattern change. The rule isn't restated in EXECUTIVE_SUMMARY.md or NEW_ADDON_CONTEXT.md, so neither needs an edit. Run scripts/check-standard.sh afterwards.

#### Consumers

- KickCD: no code change. Keep the label entry's Font tab (settings/Label.lua:203). On the re-vendor of the v2.129.0 standard, cite options-ui-§16 in the comment there or in docs/settings-panel.md, and drop any deviation row or audit finding about the tab name

### G-34

**Two-line tab floor vs lines hidden by shownWhen**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§13 "A tab holds at least two lines (SHOULD)" is silent on lines options-ui-§22 shownWhen hides: a tab of two lines under one selector value becomes one line under another.

#### Member rows

- ItemSearch: options-ui-§13 "A tab holds at least two lines (SHOULD)" is silent on lines that…

#### Evidence

- options-ui-§13; options-ui-§22
- ItemSearch settings/ItemSearchArrowRows.lua:69; docs/settings-rework/2026-12-09/02_PROPOSAL.md §4

#### Verdict and reason

**fix-standard.** The gap is real. options-ui-§13's floor bullet ("A tab holds at least two lines (SHOULD)...", standards/standards/options-ui.md:344) lists its exceptions but never says when the lines are counted. options-ui-§22 (options-ui.md:568-576) requires shownWhen to hide a group's rows depending on the selector value. So a tab that passes under one value fails under another, and the text does not say which state an auditor should judge. ItemSearch hit exactly this. Under TomTom its Waypoints tab drops to Map pins alone, because SHOWN_WHEN = { path = WP.SETTING, equals = { "auto", "arrow" } } at settings/ItemSearchArrowRows.lua:69 hides the arrow rows. It made its own call ("two lines in its default state", 02_PROPOSAL.md:99-101) and filed the silence upstream as S-2 (02_PROPOSAL.md:119). Without a ruling, the next audit agent could file a SHOULD finding against a layout that §22 requires, and each addon would invent its own answer. The fix is cheap: one sentence in one bullet, no library seam, no ripple. EXECUTIVE_SUMMARY, NEW_ADDON_CONTEXT, AUDIT.md and NEW_ADDON.md do not restate the floor, and it has no anti-pattern. The ruling below matches what ItemSearch already chose. It counts every row the tab declares, so the floor keeps doing its real job of stopping one-row tabs that should be subsections, and it cannot push an addon to break §22 or stuff in filler rows just to stay at two lines under every selector value.

#### Standard change

standards/standards/options-ui.md, options-ui-§13, the bullet "A tab holds at least two lines (SHOULD)." Add this sentence after the exception list "(U-06a)":

"The floor counts the lines the tab declares, read in its default state: a line options-ui-§22's `shownWhen` hides while a selector picks another value still counts, so a tab that falls to one line only under such a selection meets the floor and is not a finding."

Optionally, add a pointer at the end of options-ui-§22's first bullet: "Lines it hides still count toward options-ui-§13's two-line floor." Version: fold this into the run's v2.129.0 entry in STANDARDS.md's Changelog, one line citing options-ui-§13 and the ItemSearch settings-rework S-2. No ripple to EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md, anti-patterns, AUDIT.md or NEW_ADDON.md, since none of them restates the floor (grep for "two lines" / "U-06a" finds no match in that sense). Run scripts/check-standard.sh after the edit.

#### Consumers

- ItemSearch: no code change. Its Waypoints tab already meets the clarified rule (two lines in the default Automatic state). Optionally close S-2 and the Waypoints trade-off note in docs/settings-rework/2026-12-09 as resolved by v2.129.0 when the rework lands (do not edit the frozen bundle; record it in the rework's follow-up or commit message).

### G-35

**MasterControls extras on a library-absent load: composed rows that vanish, or host rows kept?**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§1 (hollow composers; no page loses the rows it declares itself) and options-ui-§15 (an extra MUST come through MasterControls{ extra }; a hand-written row is not this extension) are silent on whether host extras vanish with the hollow composer on a library-absent load; AuraMaster registers them directly when the composer emits none.

#### Member rows

- AuraMaster: options-ui-§1 (hollow composers, "no page loses the rows it declares itself") an…

#### Evidence

- options-ui-§1; options-ui-§15
- AuraMaster settings/General.lua (BLIZZARD_FRAME_ROWS, emitted fallback); tests/test_optionssetup.lua

#### Verdict and reason

**fix-standard.** The gap is real but small. options-ui-§1 (standards/standards/options-ui.md:57) says the hollow stub composer answers {} and that "no page loses the rows it declares itself". options-ui-§15 (line 432) requires an addon-wide extra to come through MasterControls{ extra }. Neither says which side owns a row the host writes and then passes through a composer's `extra` slot. The phrase "rows it declares itself" can be read either way, and AuraMaster read it the generous way. On a library-absent load its settings/General.lua:104-121 re-registers BLIZZARD_FRAME_ROWS directly into H.MASTER_GROUP. Its tests/test_optionssetup.lua:394-398 then has to carve those two paths out of the composed-delta count, while the same file treats every other composer's extras as "block-local and leave with the block". So one addon now applies two rules. The extras slot is collection-wide (FontGroup/BarGroup/BorderGroup/ColorPair extras in AbsorbTracker, AuraMaster, BankLedger, CharacterLedger, ...), so if this stays unruled the conditional fallback will spread one addon at a time.

My ruling: extras leave with the hollow composer. Reasons:
(1) It keeps §1's delta pin honest. The pinned gap stays "everything the composers emitted", with no per-addon exclusions.
(2) Reaching a path on a degraded load is already handled by route (a) writeThrough, which is path data and not a second row registration. AuraMaster's own fallback doesn't buy much: tests/test_slash_verbs.lua:846 shows `/am set` already refuses without the library.
(3) Values survive anyway, because profile defaults come from the AceDB defaults table (§1).
(4) A row that is registered only on a degraded load gets a second registration path that §15's "hand-written into the Master controls group is not this extension" already disfavors, and the full-load panel never exercises it.

No library change is needed. The stub contract (composer answers {}) already covers this.

#### Standard change

v2.129.0. Make three edits.

1. standards/standards/options-ui.md, options-ui-§1: add a new bullet directly after the bullet that starts "The stub's composer members **MUST** exist and **MUST** answer an **empty row list**." (line 57). Wording:

"- **A row handed to a composer goes with the composer (MUST NOT re-register).** A row the host writes and passes in a composer's `extra` slot (a `MasterControls` extra under options-ui-§15, a `FontGroup`/`BarGroup`/`BorderGroup`/`ColorPair` extra, a follow-the-skin companion) is a **composed row** for this ruling. On a library-absent load it is absent with the block it was handed to. *The rows a page declares itself* are the rows the page file registers directly, not the rows it hands a composer. A host **MUST NOT** detect the empty answer and register its extras directly as a fallback. That is a second registration path for the same row, exercised only on the degraded load, and it puts per-addon exclusions into the delta the suite pins (below). A host verb that must still reach such a path on that load takes route (a) or (b), below, like any other composed path, and its value keeps its AceDB default."

2. Same file, options-ui-§15, first sub-bullet under "An addon MAY append addon-wide rows ..." (line 432, the one ending "...is not this extension."): append one sentence:

"On a library-absent load the extra is absent with the rest of the composed set, and it is not registered by hand in its place (options-ui-§1)."

3. In the §1 bullet "The suite MUST pin both counts and the delta between them" (line 64), after "attributed to the composers it belongs to", insert ", extras included".

Ripple:
- standards/NEW_ADDON_CONTEXT.md:1673 (the Options UI item): after "Its composer members answer `{}` (hollow, never a host copy: anti-pattern #73)", add "and a row handed to a composer's `extra` slot is absent with it, never re-registered by hand".
- Add no new anti-pattern number (the MUST NOT stands on its own in §1).
- No EXECUTIVE_SUMMARY change (it carries no hollow-composer text).
- STANDARDS.md: version bump and changelog entry. Move the previous entry to standards/CHANGELOG.md.
- Run scripts/check-standard.sh.

#### Consumers

- AuraMaster: remove the library-absent fallback in settings/General.lua:104-121 (emitted() plus the direct registration of BLIZZARD_FRAME_ROWS) and its header comment. In tests/test_optionssetup.lua:394-427, drop the MasterControls-extra exclusion so the two Blizzard-frame paths count as composed, and re-pin the full and library-absent counts and the delta. If a host verb or reset must reach hideBlizzardBuffs/hideBlizzardDebuffs on a degraded load, add them to the Schema writeThrough list (settings/Schema.lua:76) instead. Update the docs/settings-panel.md and docs/schema.md text that describes the fallback.
- All other addons: no change expected. No other MasterControls extra was found, and the other composer extras already leave with their block. Confirm at the next audit.

### G-36

**O.PageHeader band offers no AceGUI container for library row widgets**

- Verdict: **fix-library** (gap real: yes)
- Size: M
- Raised as: library

#### Merged gap

O.PageHeader hands the host a plain Frame and library row widgets (O.IconChooser, O.RenderGrid) draw only into AceGUI containers, so a library row cannot sit in the page band options-ui-§14 says page-wide controls MUST use without the host hand-building, sizing, re-flowing and releasing a SimpleGroup.

#### Member rows

- ConsumableMaster: O.PageHeader hands the host a plain Frame, and O.IconChooser (like every library…

#### Evidence

- libs/LibKa0s/OptionsHeader.lua:66; libs/LibKa0s/OptionsIconChooser.lua:466
- ConsumableMaster settings/Category.lua:1136
- options-ui-§14

#### Verdict and reason

**fix-library.** The gap is real, and the code shows it's collection-wide, not one addon's quirk. O.PageHeader (LibKa0s/LibKa0s/OptionsHeader.lua:66-111) gives the builder a pooled plain Frame. O.IconChooser(ctx, spec, parent) (OptionsIconChooser.lua:466) and every row widget that calls parent:AddChild need an AceGUI container. So any page-wide control, which options-ui-§14 says MUST sit in the band, has to be bridged by hand.

Five consumers carry the same bridge, about 30-40 lines each, all with the same bug history:
- ConsumableMaster: settings/Category.lua:1136-1180. Hand-parents a SimpleGroup, sets width, adds an OnSizeChanged relayout because the group is "no AceGUI container's child", and releases it at the next render.
- KickCD: settings/Spells_Header.lua:209-217 ("band hands over a raw frame, so a SimpleGroup bridges the two").
- PanelMaster: settings/PanelEditor.lua:520-535. The band lost its picker because AceGUI's pool hands back a hidden SimpleGroup that nothing re-shows.
- QuickComms: settings/Groups.lua:683-700. Widgets parented by hand did not draw; it copied PanelMaster's workaround.
- RangeMaster: settings/BandSets.lua:886.

Five copies of a fix for one library seam, two of them carrying in-game bugs, is the library's job. The standard is not at fault. options-ui-§14 already says where page-wide controls go and that only one chrome block is allowed, and options-ui-§14's "Acts beside the picker" bullet shows the habit of citing library seams there. No rule is missing, so no standard edit is required. One optional sentence is listed below for discoverability.

Not declined: the rework is small, additive and backward compatible, and it removes duplicated, bug-prone code from five addons.

#### Standard change

None required. Optional discoverability sentence for v2.129.0, appended to options-ui-§14 after the at-most-one-block paragraph: "A library row widget (`O.IconChooser`, a `RenderGrid` make) drawn in the band goes through `O.PageHeader{ layout = "Flow" }`, whose builder receives an AceGUI container the library parents, sizes, re-flows and releases (OptionsHeader minor 2, LibKa0s v1.130.0). A host does not hand-build that bridge." If added, it is a changelog-only ripple (no EXECUTIVE_SUMMARY, NEW_ADDON_CONTEXT or anti-pattern change), and library-stack-§7 counts are refreshed if v1.130.0 changes them.

#### Library change

Module: LibKa0s/LibKa0s/OptionsHeader.lua. HEADER_MINOR 1 -> 2, and MODULES.OptionsHeader follows. It stays paired on the shell minor as now, and OptionsTabs.lua does not move unless releaseChrome must pass a new helper.

API: O.PageHeader(ctx, spec) takes a new optional field, spec.layout = "Flow" | "List" | "Fill" (absent means today's behavior exactly). When it is set:
- The library acquires an AceGUI SimpleGroup with that layout, through the skin seam its other widgets use.
- It parents the group's frame to the header frame and anchors TOPLEFT/BOTTOMRIGHT.
- It calls frame:Show() explicitly. This is the pool-hands-back-hidden trap PanelMaster and QuickComms hit.
- It sets the group's width from the frame, plus an OnSizeChanged hook that sets content.width and calls DoLayout. The hook is guarded by identity so a stale group does nothing.
- It calls the builder as build(ctx, frame, group). The new arg is third, so existing two-arg builders are unaffected.
- It calls group:DoLayout() after the builder.

Release: the group is held in ctx.__headerGroup. releaseChrome moves it to a one-slot ctx.__staleHeaderGroup and hides it rather than releasing it at once. It is Released, with the OnSizeChanged script cleared first, on the next render or release, the same deferral releaseStaleBanner uses. That way a widget whose callback triggered the re-render (PanelMaster's create box) is never pooled mid-callback.

Return values: frame, group. The group is nil when layout is absent or AceGUI is missing. Without O.AceGUI and with layout set, the library draws the band frame, passes group=nil, and prints nothing extra. Hosts feature-detect via lib.MODULES.OptionsHeader >= 2.

Docs: a new docs/api/Options/version-<next>-docs.md describing the layout field, the build third arg, the deferred release and the explicit Show. The docs/api/README.md row moves Current to it with OptionsHeader 2 and v1.130.0, and the old row becomes Superseded. CONSUMERS.md: the PageHeader row gets a note on the five bridge consumers. CHANGELOG v1.130.0.

Tests, extending tests/test_header_band.lua:
(a) layout absent: build gets exactly 2 args and no SimpleGroup is acquired (backward compat).
(b) layout="Flow": group is parented to the frame, shown even when the pool hands it back hidden (the harness must return a hidden pooled widget, or the case is green against nothing, per testing-§12), and has the frame's width.
(c) O.IconChooser(ctx, spec, group) inside build draws its label and row into the group.
(d) OnSizeChanged re-flows the current group and is a no-op on a stale one.
(e) A re-render releases the previous group one render late, never the one just built, and clears its OnSizeChanged.
(f) Band height and divider are unchanged with or without layout.
Name the mutation each case dies under. Add a testkit stub update if tests/_kit mirrors PageHeader's signature.

#### Consumers

- ConsumableMaster (settings/Category.lua:1136-1180: replace buildEmptyIconBand/releaseEmptyIconBand with PageHeader{layout='Flow'}; adopt on re-vendor)
- KickCD (settings/Spells_Header.lua:209-217 SimpleGroup bridge)
- PanelMaster (settings/PanelEditor.lua:508-535 hand-parented SimpleGroup; note its build-once band, so adopt only if the deferred release covers the mid-callback create; otherwise record the decline)
- QuickComms (settings/Groups.lua:677-700 PanelMaster-shaped bridge)
- RangeMaster (settings/BandSets.lua:886-905 SimpleGroup block)
- AbsorbTracker (settings/OptionsSetup.lua:299-304: check whether its Unit-picker block hand-builds the same bridge)

### G-37

**Library combat refusal (O.__combatRefused) is private, so host-confirmed acts roll their own**

- Verdict: **fix-both** (gap real: yes)
- Size: M
- Raised as: library

#### Merged gap

A host act confirmed through a StaticPopup must refuse in combat itself, but the library's refusal (O.__combatRefused: one gray notice per combat plus the [Cfg] line, options-ui-§2) is __-private, so hosts write divergent checks and words. Publish it.

#### Member rows

- ConsumableMaster: A host act confirmed through a StaticPopup (the Macros page's page-wide Defaults…

#### Evidence

- libs/LibKa0s/Options.lua:520
- ConsumableMaster settings/Category.lua:413-417
- options-ui-§2

#### Verdict and reason

**fix-both.** The gap is real. LibKa0s/LibKa0s/Options.lua:512-536 defines O.__combatRefused(kind, ...). Its docblock calls it "the library talking to itself", and the Options API doc lists it under "On the instance, equally internal". The library already uses it for its own popup accepts: OptionsAppearance.lua:580 and :740 refuse the "copy" confirmation's click and its accept in combat. A host has no public way to do the same. options-ui-§2 says the library owns the lock and that hosts MUST NOT hand-roll a second page-level lock. It says nothing about a host's own StaticPopup, which sits at DIALOG above the combat cover and can be accepted mid-pull. The library's write seam never sees that accept. So every host rolls its own check, and the words already differ in three addons:
- ConsumableMaster/settings/Category.lua:413-417: "in combat — the Macros page was not reset. Press Defaults again after combat."
- AuraMaster/settings/Containers.lua:141-143: "cannot delete a container during combat — ..."
- CharacterLedger/settings/Bars.lua:600-602: "Not available in combat."
None of them gets the once-per-combat gray notice or the library's Cfg refusal line. The fix is cheap: one public name on the instance plus one standard bullet. It removes drift the standard already exists to prevent ("eight phrasings of one act"). Slash verbs keep the addon's own combat rules (options-ui-§2 already says so), so this binds only a confirmation opened from a settings-page control.

#### Standard change

1. options-ui-§2 (Combat lockdown): add one bullet directly after "The lock is owned by the options library, not by each host." and before the setter-level SHOULD bullet. Wording: "**A host confirmation is refused in combat too (MUST, from LibKa0s v1.130.0).** A StaticPopup that a settings-page control opens sits at `DIALOG`, above the page's cover, so it can be accepted after combat starts, and the library's write seam never sees that accept. A host act confirmed this way (a page-wide Defaults, a delete, a list clear) **MUST** check twice: once on the press before `StaticPopup_Show`, and again at the top of `OnAccept`. Both checks go through the options instance's public `O.RefuseInCombat(kind, subject[, subject2])`, and a refused act returns without writing anything. That call prints the library's gray notice at most once per combat and writes the one `Cfg` refusal line. The host **MUST NOT** print its own combat sentence beside it or ask `InCombatLockdown()` for this case. A slash verb that runs the same act is not the options surface and keeps the addon's own combat rule (the bullet above)." Also append to the existing "lock is owned by the options library" bullet: "A host refusal for a host-owned act it confirms goes through the library's public refusal (below). It is not a second lock."
2. anti-patterns: add one entry at the next free number: "A host-confirmed settings act whose `OnAccept` does not refuse in combat, or refuses in its own words through `InCombatLockdown()` instead of `O.RefuseInCombat` (options-ui-§2)." Update the anti-pattern range wherever STANDARDS.md and EXECUTIVE_SUMMARY.md state it.
3. Ripple: add one clause to EXECUTIVE_SUMMARY.md's options-ui/combat line. NEW_ADDON_CONTEXT.md's settings scaffold: if the scaffold shows a confirm popup, its OnAccept starts with `if O.RefuseInCombat("<kind>", "<subject>") then return end`. In STANDARDS.md, bump to v2.129.0 and add a changelog entry that cites LibKa0s v1.130.0. Run scripts/check-standard.sh.

#### Library change

Module: LibKa0s/LibKa0s/Options.lua. Bump the Options LibStub minor from 40 to 41, update the MODULES table, and release as LibKa0s v1.130.0.
- API: publish `O.RefuseInCombat(kind, subject[, subject2]) -> boolean` on the instance. It is the same function as `O.__combatRefused`: it returns true when `lib.__IsCombatLocked()`, prints `lib.STRINGS.COMBAT_LOCKED_NOTICE` (gray) through the host's printer at most once per combat, and writes "<kind> <subject>[/<subject2>] refused (in combat)" through `d.debug` once per combat per text. It returns false and builds nothing when unlocked.
- Implementation: one line, `O.RefuseInCombat = O.__combatRefused`, so every internal caller and the `O.__combatRefused and ...` feature probes in OptionsAppearance, OptionsDrawer and OptionsIconChooser stay unchanged. The change is backward compatible.
- Docs: in docs/api/Options/, write the new version doc and members json. Move the refusal out of "equally internal" into the public instance table, row "`O.RefuseInCombat(kind, subject[, subject2])` → boolean | O41 | The refusal a host asks for a host-owned act the library cannot see: the press that opens a confirmation and that confirmation's OnAccept (options-ui-§2)". Add a short example (press-gate plus OnAccept-gate) and a note that `__combatRefused` stays as the internal alias. Update docs/measurements.md for Options.lua's line count and member count.
- Tests: in the headless suite, (a) `O.RefuseInCombat == O.__combatRefused`; (b) unlocked, it returns false, prints nothing and calls debug nothing; (c) locked, two calls return true, print the notice once and write one Cfg line per distinct kind/subject text; (d) the notice and the line re-arm after PLAYER_REGEN_ENABLED; (e) the members json lists the new public name.

#### Consumers

- ConsumableMaster: settings/Category.lua:413-417 (resetMacrosPage OnAccept) to call O.RefuseInCombat("defaults", "macros") and drop its own sentence; also check settings/MacroBarSlots.lua:168 and settings/General.lua:72-75 (inCombatNotice, which defers rather than refuses, so possibly out of scope)
- AuraMaster: settings/Containers.lua:139-143 delete-container popup OnAccept (the /am delete slash path keeps its own rule)
- CharacterLedger: settings/Bars.lua:599-602 popup OnAccept ("Not available in combat.")
- Every other addon with a settings-page StaticPopup gets a sweep at re-vendor: AbsorbTracker, AuraMaster (General, GeneralUserCategories, Layout, PresetPicker), BankLedger, CharacterLedger (General), CombatTrail (General, History, Lanes), DpsRace (General, History), DropWatcher (Panel) and the rest of the roster

### G-38

**O.Section always draws into the page scroll; bespoke editors cannot use it**

- Verdict: **fix-library** (gap real: yes)
- Size: S
- Raised as: library

#### Merged gap

O.Section(ctx, label, opts) always calls O.EnsureScroll(ctx), so a bespoke editor emitting into its own releasable container cannot use it, while options-ui-§7 (U-05e) requires one Heading per subject through the library's Section; add a parent option or sibling maker.

#### Member rows

- PanelMaster: `O.Section(ctx, label, opts)` always draws into the page scroll (`O.EnsureScroll…

#### Evidence

- libs/LibKa0s/OptionsWidgets.lua:611-629; LibKa0s docs/api/Options Section (W1, W47)
- PanelMaster settings/PanelEditor.lua:260-277
- options-ui-§7 U-05e

#### Verdict and reason

**fix-library.** The gap is real. LibKa0s/LibKa0s/OptionsWidgets.lua:611-629 has O.Section start with `local scroll = O.EnsureScroll(ctx)`, so the heading and both spacers always go into the page's scroll. Meanwhile options-ui.md:178 (U-05e) says a bespoke editor "draws one `Heading` per subject through the library's `Section`". Nobody can follow that rule when the editor draws into its own releasable container. PanelMaster shows the cost: settings/PanelEditor.lua:260-277 rebuilds Section by hand as `editorHeading`, using the same Heading widget, SECTION_HEADING_H and LabelFont, and its own comment says it does this only because Section writes to the page scroll. It is used at six or more sites in PanelEditorTabs.lua, which keeps the letter of anti-pattern #71 but copies library internals and breaks the letter of U-05e. The library already has a temporary-retarget trick (SideTabs points ctx.scroll at its body, Options docs line 240), but asking addons to swap ctx.scroll by hand is worse than a real seam. The fix is a small, backward-compatible option on the existing maker, not a new sibling. The standard needs no change: once Section takes a parent, U-05e can be met as written.

#### Library change

Module: LibKa0s/LibKa0s/OptionsWidgets.lua, O.Section(ctx, label, opts). Add `opts.parent`, an AceGUI container (anything with AddChild). When it is set, Section skips O.EnsureScroll(ctx) and adds the gap spacer, the Heading and SECTION_BOTTOM_SPACER (all through O.AddSpacer, so the spacer registry still sees them) to `opts.parent`, in the same order and at the same constants as on the page. In parent mode, `ctx.lastGroup` does not count toward the top gap because it tracks the page, not the container. The top gap is drawn only when `opts.gapAbove == true`, and it is still one gap at most. If parent mode reads ctx at all, ctx may be nil there. Return the Heading as now. A non-table or AddChild-less parent falls back to today's page behavior. Callers that do not pass a parent get exactly what they get today. Version: WIDGETS_MINOR 47 to 48 (W48), carried in LibKa0s v1.130.0. Docs: write the next docs/api/Options/version-...-docs.md, which supersedes version-40.5.47..., with a "What changed" entry for `O.Section(ctx, label, { parent = container })` (W48). Update the Section table row (currently line 2679: "W1 (opts.gapAbove: W47; opts.parent: W48)"). At line ~3471, change "an AceGUI `Heading` in a host" to point at `O.Section` with `parent`. Keep the O.LabelFont text, since hosts still use it for other text widgets. Add a CHANGELOG entry. Tests (tests/test_options.lua or test_options_flow_seams.lua): (1) with parent set, the Heading and spacers land in the parent, nothing is added to ctx.scroll, and EnsureScroll is never called (ctx.scroll stays nil); (2) in parent mode the top gap is drawn only with gapAbove, whatever ctx.lastGroup is; (3) the Heading has SECTION_HEADING_H and the title font; (4) regression: calls without a parent behave the same, with and without gapAbove; (5) a parent with no AddChild falls back to the page scroll.

#### Consumers

- PanelMaster: re-vendor LibKa0s v1.130.0, replace settings/PanelEditor.lua editorHeading (260-277) with O.Section(ctx, text, { parent = group, gapAbove = ... }) at its PanelEditorTabs.lua call sites (350, 449, 505, 530, 545, 566, ...), drop the paired EDITOR_HEADING_GAP spacers that the library spacers now replace, and update its smoke/test rows
- LibKa0s: the W48 change, the docs/api/Options page, tests and CHANGELOG at v1.130.0

### G-39

**Flow engine silently draws a no-subgroup row under the previous subsection heading**

- Verdict: **fix-library** (gap real: yes)
- Size: S
- Raised as: library

#### Merged gap

OptionsFlow.lua:107 startSubgroup returns early on nil subgroup and keeps ctx.lastSubgroup, so trailing unsubgrouped rows read as part of the last subsection with no report (LootHistory Toasts > Behavior shipped six such rows); options-ui-§7 allows only a leading master switch unheaded, so the library should report or require a subgroup.

#### Member rows

- LootHistory: The flow engine draws a setting row with no `subgroup` that follows a subgrouped…

#### Evidence

- libs/LibKa0s/OptionsFlow.lua:107
- LootHistory settings/SchemaToasts.lua:393-406
- options-ui-§7

#### Verdict and reason

**fix-library.** The standard already settles the rule, so it needs no edit. options-ui-§7 ("A leading master switch MAY sit unheaded ... It is the only setting row that may (U-05b)", plus the note-row carve-out added in v2.124.0) forbids an unheaded row after a subsection heading. The library, though, accepts that layout without a word. At LibKa0s/LibKa0s/OptionsFlow.lua:107-112 (OptionsFlow minor 3), startSubgroup returns early when row.subgroup is nil and leaves ctx.lastSubgroup set. startGroup clears it only at a group boundary (:91). So any row with no subgroup that follows a subgrouped row in the same group draws under the previous heading, and nothing reports it. LootHistory shipped six such rows under Toasts > Behavior. The addon has already fixed itself: settings/SchemaToasts.lua:393-406 now gives every row ST.ON_SCREEN_SUBGROUP, commit 817c1697. So the addon side is done. What's left is the library seam, so the next addon gets a report instead of a silent mis-render. The fix is small and backward compatible: report, but keep drawing.

#### Library change

Module: LibKa0s/LibKa0s/OptionsFlow.lua, FLOW_MINOR 3 -> 4. The Options shell stays at 40 and no public instance member is added or removed. Behavior: in flowRows, before startSubgroup, check each rendered row (not row.skipRender, and not dropped by shownWhen, which switchedRows already removes). If row.subgroup == nil while ctx.lastSubgroup ~= nil, and the row is in the same group (startGroup has already reset the tracker at a boundary), report through geterrorhandler. Use the same guarded pattern as OptionsScroll.lua:472 (`local h = type(geterrorhandler)=="function" and geterrorhandler(); if type(h)=="function" then h(msg) end`), with a message such as "LibKa0s-Options: row '<path or label>' in group '<group>' has no subgroup but follows subsection '<lastSubgroup>'; it draws under that heading (options-ui-§7: only a leading master switch, or the note explaining it, may sit unheaded)". Dedupe once per group per render with a call-local set like firedSub, so a re-render reports again but one render never floods. Rendering is unchanged: the row still draws where it did, so no current layout breaks. Rows before the first subgroup heading (the master switch and its note) are never reported, because lastSubgroup is nil there. Update the startSubgroup docblock and the field-list comment at :231 to state the rule. Docs: add docs/api/Options/version-40.5.47.4.7.2.9.18.3.1.4.21.1.13.7.5.8.8.12.2.1.2.5.2-docs.md and the matching members-*.json. OptionsFlow moves 3 -> 4, and the doc gives the "Files and minors", "Version key" and MODULES lines plus a change note that names the new report. Also update the CHANGELOG.md entry for v1.130.0 and docs/api/README.md / CONSUMERS.md if they carry the key. Tests: tests/test_options_flow.lua gets (1) group A with subgroup X rows followed by a row with no subgroup: exactly one handler call naming the row and X, and the row still added under X; (2) a leading row with no subgroup before the first subgroup: no report; (3) a row with no subgroup that opens a new group after a subgrouped group: no report, because the tracker reset at the boundary; (4) a skipRender row and a shownWhen-hidden row with no subgroup: no report; (5) two offending rows in one group: one report per render, and a second render reports again. Run luacheck and the harness, and keep scripts/check-standard.sh's library counts in step if the file count or majors change (they should not).

#### Consumers

- LootHistory (already compliant at settings/SchemaToasts.lua:393-406; adopt on re-vendor, and the report must stay silent)
- Every addon that vendors LibKa0s-Options: on the v1.130.0 re-vendor, open each settings page headless or in-game and fix any rows the new report names by adding subgroups (addon-side, options-ui-§7)
- WowAddonStandards: library-stack-§7 counts are unaffected (no new file or major); optional one-clause mention in options-ui-§7 that the flow engine reports the violation, not required

### G-40

**ReorderList supports only one boundary (two drag groups)**

- Verdict: **addon-side** (gap real: no)
- Size: S
- Raised as: library

#### Merged gap

LibKa0s-Widgets-1.0 ReorderList takes one boundary (row count of the first group) and dropIndex clamps to two groups; a six-feed pins list needs five boundaries to replace chevrons with a drag list (options-ui-§18, anti-pattern #75 forbids a hand-rolled clamp). Needs boundaries = {...} or groupOf(index).

#### Member rows

- CharacterLedger: LibKa0s-Widgets-1.0 ReorderList takes one `boundary` (the row count of the FIRST…

#### Evidence

- libs/LibKa0s/WidgetsReorder.lua:227-231, :582-584 (Widgets minor 32, Reorder minor 7)
- CharacterLedger settings/BrokerPins.lua:46-58; docs/settings-rework/2026-12-09/APPROVAL.md amendment 6
- options-ui-§18; anti-pattern #75

#### Verdict and reason

**addon-side.** Neither the library nor the standard is missing anything. CharacterLedger's pins are six separate data lists, one per feed. NS.Pins.Move(fid, from, to) moves a pin inside its own feed (settings/BrokerPins.lua:46-58), so a pin can never cross feeds. Each feed's pins also sit under their own heading row (Page.Render: Header, then the rows). One ReorderList with five boundaries would not work for this page anyway. dropIndex is plain arithmetic on a uniform row stride (LibKa0s/WidgetsReorder.lua:227-238, :449), and options-ui-§18 says rows in one list are a uniform height. The heading rows between feeds would break that arithmetic. A boundary only fits one contiguous run of equal rows whose sections have fixed membership. MultiMeters' shown/hidden columns are that case.

The library already supports the right shape, which is one controller per feed. Each lib.ReorderList(opts) keeps its own rows, handles, boxes, line and dead flag (:609-660). The pooled ghost is shared but only shows during a drag, and only one drag can happen at a time. Each feed's list would be a flat list with boundary=nil, which is the case the docs call common (:582-584). The single-controller limit is in CharacterLedger's own wrapper. settings/BoxList.lua:143-162 keeps one ctx.clList, and List.Cancel cancels only that one. The fix is in the addon. Let List.Begin collect controllers in a ctx.clLists array, and have List.Cancel cancel all of them in the page's beforeRender, before the first widget is created (options-ui-§18's cancel-first rule). Then each feed gets its own List.Begin with onMove = function(from, to) NS.Pins.Move(fid, from, to) end. This puts no hand-rolled clamp in the addon: each flat list's ends are the feed's ends, so anti-pattern #75 is met through the widget. Under APPROVAL.md amendment 6, SF-2 can go ahead because the library supports the per-feed boundary, as separate lists. No library gap or GitHub issue needs filing for LibKa0s.

Optional, and not worth a release by itself: the next LibKa0s release that touches WidgetsReorder.lua could change the docstring's "One controller per RENDER, not one per list" (:572) to say that several controllers can share one page and must all be canceled before the render. Today that line could be read as allowing only one controller per page, which is probably how this gap got raised.

#### Change

None to the standard or the library.

#### Consumers

- CharacterLedger: SF-2 (APPROVAL.md amendment 6) goes ahead without a library change. In settings/BoxList.lua, keep a list of controllers per ctx and cancel them all. In settings/BrokerPins.lua, build one flat ReorderList per feed, with onMove calling NS.Pins.Move(fid, from, to), and drop the chevron-up/chevron-down marks. Add a test that drags inside one feed and checks no other feed changes. Record no library gap and file no LibKa0s issue.

### G-41

**Ellipsis rule vs the mandated Defaults label on a confirmed reset**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§21 requires a button that opens a confirmation to end in "…" and exempts only Reset all settings, but options-ui-§5 mandates the header Defaults label and options-ui-§12 makes the General page's Defaults the confirmed global reset, so every addon breaks §21 by construction; §21 needs a second exception or §5 an ellipsis.

#### Member rows

- PrettyChat: options-ui-§21 requires a button that opens a confirmation to end in "…" and exe…

#### Evidence

- options-ui.md:561 (options-ui-§21), :136 (options-ui-§5), :315 (options-ui-§12)
- PrettyChat settings/Panel.lua:866-879, :911-917

#### Verdict and reason

**fix-standard.** The gap is real. options-ui-§21 (options-ui.md:561) says a button that opens a confirmation MUST end in "…", and its only exception is *Reset all settings*. Its scope line (:555) covers "button text the settings draw", so the header button is included. On the other side, options-ui-§5 (:136) mandates a header **Defaults** button, and LibKa0s draws its label as a fixed constant (LibKa0s/Options.lua:222 `DEFAULTS_LABEL = "Defaults"`). options-ui-§12 (:293, :315) then makes the General page's Defaults the confirmed global reset. So every addon breaks §21 through code the library owns and the host cannot change. Per-page Defaults buttons can also confirm: PrettyChat's Categories page asks first (settings/Panel.lua:911-917). Adding the ellipsis is the wrong fix. The Defaults label is quoted verbatim in options-ui-§1, §5, §13 and §20, and in the library's fixed Keybindings intro sentence ("Defaults and Reset all settings leave them alone", options-ui.md:535). That is the same reason *Reset all settings* got its exception. Blizzard's own footer Defaults control also opens a confirmation without an ellipsis. Changing the label would also need a library change and a release in every addon to fix a cosmetic contradiction. The cheapest correct fix is a second named exception in §21. PrettyChat does nothing wrong.

#### Standard change

1) options-ui-§21, the bullet "A button that opens a confirmation ends in '…' (MUST)" (options-ui.md:561). Replace it with: "**A button that opens a confirmation ends in '…' (MUST)** (U+2026). There are two exceptions, and both keep a name the standard and the library quote verbatim. One is the canonical *Reset all settings* (§12, §15): §12, §20 and the library's Keybindings intro sentence quote its name (recorded v2.88.0). The other is the header **Defaults** button (§5): the library draws its label (`DEFAULTS_LABEL`), not the host, and §1, §5, §13 and §20 and the same intro sentence quote it. It keeps the bare label on every page, whether or not the page's click asks first, and the General page's Defaults does ask, because it is §12's global reset. Blizzard's own footer Defaults control is labeled the same way (recorded v2.129.0). No other button takes either exception." 2) options-ui-§15 (options-ui.md:426), the sentence that ends "options-ui-§21's one exception (U-09f)". Change "one exception" to "first exception", so the count matches. 3) NEW_ADDON_CONTEXT.md:1679. Change '"…" on a button that confirms' to '"…" on a button that confirms (except *Reset all settings* and the header Defaults, options-ui-§21)'. 4) No anti-pattern change: §21 says it has none. No EXECUTIVE_SUMMARY change unless it quotes the exception count, so grep for "one exception" before committing. 5) The usual release ripple: STANDARDS.md moves to v2.129.0 and gets a changelog line, and the previous entry moves to CHANGELOG.md. Run scripts/check-standard.sh.

#### Consumers

- PrettyChat (drop the finding at its next audit; no code change)
- dev-copilot wow-standards-audit / AUDIT.md settings check (l): stop flagging the header Defaults label

### G-42

**Host content under the library Skin tab: not ruled, and AppearanceTab has no seam**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: both

#### Merged gap

skinning-§3 says the Skin tab is library-drawn and bans a hand-built picker beside it (anti-pattern #47) but is silent on whether a host may append its own lines under the library's rows (e.g. EllesmereUI skin advice); O.AppearanceTab(spec) accepts only get/set/owner/strings/key/before and O.RenderTabbedSchema never fires afterGroup/afterSubgroup on a host tab, so the only route is wrapping the entry's render. Proposed AppearanceTab{ after = fn(ctx, view) }.

#### Member rows

- PremadeGroupsFilterExtension: skinning-§3 says the Skin tab is drawn by the library and bans a hand-built skin…
- PremadeGroupsFilterExtension: O.AppearanceTab(spec) takes only get/set/owner/strings/key/before and offers no…

#### Evidence

- skinning-§3; options-ui-§13; anti-pattern #47
- libs/LibKa0s/OptionsAppearance.lua:851-886; libs/LibKa0s/OptionsTabbed.lua:157-168
- PremadeGroupsFilterExtension settings/Panel.lua:292-300, :368-384; docs/settings-rework/2026-12-09/02_PROPOSAL.md D1

#### Verdict and reason

**fix-standard.** The standard gap is real. skinning-§3 ("Drawn by the library" and "What it holds") lists exactly what the Skin tab holds and calls a hand-built skin picker beside it anti-pattern #47. It says nothing about a host adding its own lines under the library's rows. Read strictly, an audit could flag PGF's skin advice (Panel.lua:296-305, wrapped at :387-400) as a #47 or as a "Drawn by the library" breach, even though it draws no picker, no heading and none of the library's words.

The library seam is not worth adding. The composition route already exists and is documented. O.AppearanceTab's render is just `O.AppearanceRows(ctx, spec)` (OptionsAppearance.lua:851-860). O.AppearanceRows(ctx, spec, parent) is public, returns the view (:874-898), and skinning-§3 already names it as the body for a host-drawn strip. A host that wants lines under the rows only needs an entry whose render calls the library's render, or O.AppearanceRows, and then draws its own lines. That is what PGF does in 8 lines. Its shallow copy already carries any field a later LibKa0s adds to the entry. One consumer does not justify a permanent additive `after` hook, which anti-pattern #55 warns against (promote because shared, not because one host wants it). The library keeps the hook forever, and the wrap costs nothing.

So the fix is a short rule in the standard that blesses the wrap and fences it in. The library is unchanged. PGF's comment "When the library offers a host seam on AppearanceTab, a re-vendor swaps this wrap for it" (Panel.lua:386) should then point at skinning-§3 instead, because no seam is coming.

#### Standard change

1. standards/standards/skinning.md, skinning-§3. Add a new bullet directly after "**Drawn by the library.**":

"- **Host lines under the rows (MAY, v2.129.0).** A host MAY draw lines of its own under the library's rows, such as advice that depends on its own addon or client state (PremadeGroupsFilterExtension's PGF skin advice, 2026-12-09). It does this with an entry whose `render` first calls the library entry's `render` with every argument, or `O.AppearanceRows(ctx, spec)`, and then draws its own lines. It copies every other field of the `O.AppearanceTab` entry unchanged (key, label, tooltip, `before`, and any field a later LibKa0s adds), so the tab's place and label stay the library's. What the host draws there MUST NOT be a skin, source, font, texture, outline or Scope control, or any other row that reads or writes the skin choice: that is a hand-built picker (anti-pattern #47). It MUST NOT add a heading that repeats one of the library's, change or re-translate the library's strings (`spec.strings` stays the only translation route), or draw anything above the library's rows. Its lines are not schema rows unless they are settings, and a setting that belongs under a host feature belongs on that feature's page, not here. The lines count toward nothing in options-ui-§13: the tab already meets the two-line floor."

2. standards/standards/anti-patterns.md #47: no edit. Its general form ("hand-rolling ... an options toolkit") is unchanged, and the new skinning-§3 bullet cites it.

3. Ripple: NEW_ADDON_CONTEXT.md item 24b. After "the General page carries `O.AppearanceTab` (the **Skin** tab, ...)", add: "(a host MAY append its own non-skin lines under the library's rows by wrapping the entry's `render`, never above them and never a skin control, skinning-§3)". EXECUTIVE_SUMMARY.md: no edit, because it does not go down to the Skin tab's contents. Changelog entry in STANDARDS.md for v2.129.0: "skinning-§3: a host MAY draw its own lines under the Skin tab's library rows by wrapping the entry's render; no skin control, no heading, nothing above (G-42, PremadeGroupsFilterExtension)." Run scripts/check-standard.sh.

#### Consumers

- PremadeGroupsFilterExtension: keep the withPGFSkinAdvice wrap (settings/Panel.lua:380-400), which already meets the new rule. Reword the :386 comment to cite skinning-§3 instead of waiting for a library seam. Also update docs/settings-rework/2026-12-09 D1 follow-up text if it promises a re-vendor swap.

### G-43

**O.AppearanceTab cannot keep Skin last when a host group follows the skin rows**

- Verdict: **decline** (gap real: yes)
- Size: S
- Raised as: library

#### Merged gap

collectTabs/placeTab give a host tab keyed by a group that group's slot and ignore `before`, so a group declared after the skin rows pushes Skin off last against skinning-§3; hosts must fix it by declaration order.

#### Member rows

- KickCD: O.AppearanceTab cannot keep Skin last on its own. collectTabs gives a host tab k…

#### Evidence

- libs/LibKa0s/OptionsTabbed.lua:83-113
- KickCD settings/General.lua:288-358
- skinning-§3 (Where)

#### Verdict and reason

**decline.** The behavior is real but it is documented, and the host can already control it. In LibKa0s/LibKa0s/OptionsTabbed.lua:90-116, collectTabs gives a host tab keyed by a group that group's slot and calls placeTab with `before` only for tabs that are not keyed by a group. The RenderTabbedSchema docstring already states this contract at OptionsTabbed.lua:200-203: "One keyed by a group takes that group's place in the strip ... any other is placed ahead of the tab `before` names". So the docs are not stale.

Making `before` win for group-keyed tabs is not backward compatible. AuraMaster/settings/GeneralSpells.lua:945 has a group-keyed host tab (SPELLS, the group of the rows at :761) that also carries `before = DISPEL`. Its strip order would change silently under a global semantics change. An opt-in flag would add API surface for a one-time host concern that declaration order already solves.

skinning-§3 ("Where") already puts the placement on the host. KickCD complies: settings/General.lua:280-282 declares the Simulator group before the skin rows, and the comment says why. A host that adds a group after the skin rows breaks skinning-§3 visibly, and its own test or smoke row for the strip order should catch that. No standard edit is needed either. skinning-§3 says where Skin goes, and the library docstring says how a group-keyed tab is placed.

#### Change

None to the standard or the library.

#### Consumers

- None.

### G-44

**Per-instance visibility Never duplicates an Enable this <noun> switch**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§21 Shared family names says per-instance visibility values match General visibility's four (Always / Only in combat / Only out of combat / Never), but is silent on an instance that already has an Enable switch, where Never duplicates it; RangeMaster offers three values.

#### Member rows

- RangeMaster: options-ui-§21 Shared family names says per-instance visibility values match Gen…

#### Evidence

- options-ui-§21 (Shared family names; Acts on an instance)
- RangeMaster settings/Containers_Visibility.lua:16-17, settings/Containers.lua:178-180

#### Verdict and reason

**fix-standard.** The gap is real. options-ui-§21, Shared family names (options-ui.md:565), says per-instance visibility values "match General visibility's (Always / Only in combat / Only out of combat / Never)" and allows no exception. The literal reading makes RangeMaster's three-value Show row a SHOULD stray. That row is at settings/Containers.lua:170-171 and 212-213; the cluster cited Containers_Visibility.lua, which does not exist. RangeMaster still sits under the container's own master switch, container.enabled (Containers.lua:191-ish, "the container's master switch"). Never is worth keeping at the addon level (options-ui.md:403/417) because there the Enable switch is the total disable of slash-commands-§7, so hidden-but-running is a different state. On an instance with its own enable switch, Never is just a second off switch in a different place. A good owner would not make RangeMaster add a redundant value. This is a one-sentence clarification of a SHOULD, it costs almost nothing in the v2.129.0 release that is already going out, and it stops future audits from raising and lowering the same finding. Nothing else restates the rule: EXECUTIVE_SUMMARY, NEW_ADDON_CONTEXT and AUDIT.md carry no copy, so there is no ripple beyond the version and changelog. RangeMaster is already compliant under the new wording.

#### Standard change

standards/standards/options-ui.md, options-ui-§21, the "Shared family names (SHOULD)" bullet (line 565). Replace the clause "their values match *General visibility*'s (*Always* / *Only in combat* / *Only out of combat* / *Never*), the hover toggle is ..." with: "their values match *General visibility*'s (*Always* / *Only in combat* / *Only out of combat* / *Never*), in that order and wording, except that an instance with its own enable switch drops *Never*, which that switch already answers, and offers the other three (the addon-wide *Never* stays, because *Enable <AddonName>* off is the total disable of slash-commands-§7, not a hide); the hover toggle is ...". No anti-pattern change. No EXECUTIVE_SUMMARY, NEW_ADDON_CONTEXT or AUDIT.md ripple, since grep finds no restatement. Bump the standard to v2.129.0 with a changelog line in STANDARDS.md (moving the v2.128.0 entry to standards/CHANGELOG.md, shared with the rest of the run), then run bash scripts/check-standard.sh.

#### Consumers

- RangeMaster (already compliant: its three-value Show row under container.enabled; nothing to change beyond the next standards re-vendor)

### G-45

**Unlock preview for an addon whose display is entirely player-authored content**

- Verdict: **fix-standard** (gap real: yes)
- Size: S
- Raised as: standard

#### Merged gap

preview-mode and options-ui-§15 word the unlock exception as showing the display "with its placeholder content" and *Kept current at every release* assumes a placeholder data set; neither says what an addon with no placeholder data (player-authored panels) owes for its empty state, or which release answer fits when Coverage and Currency have nothing to count (Not applicable is reserved for frameless addons).

#### Member rows

- PanelMaster: preview-mode and options-ui-§15 word the unlock exception as unlocking "shows th…

#### Evidence

- preview-mode (opening bullets; Kept current at every release); options-ui-§15 Test mode bullet
- PanelMaster settings/Schema.lua:723-727, modules/Unlock.lua:8-10, :415-428, settings/Slash.lua:195; docs/test-sim/2026-12-09/02_COVERAGE.md

#### Verdict and reason

**fix-standard.** The gap is real but small. Every text that grants the unlock exception is worded around placeholder data. The preview-mode opening requires "representative placeholder data". The exception bullet and the options-ui-§15 Test mode bullet say unlocking "shows the display with its placeholder content". *Kept current at every release* says the addon "MUST re-look at its placeholder data". PanelMaster has no placeholder data at all. Its unlock view draws the player's own panels with an outline and a name label (settings/Schema.lua:723-727, modules/Unlock.lua:8-10). Read literally, an auditor could fault it under the opening MUST, or dispute its use of `lockIsPreview`, even though it does what the exception intends. Nothing in the standard says what such an addon owes when there is nothing to draw. PanelMaster found that case itself in its test-sim (02_COVERAGE.md row 21: "draws nothing, says nothing") and fixed it addon-side with one chat line (modules/Unlock.lua:415-428, settings/Slash.lua:195 NO_PANELS_LINE). The release answer is unclear too: Not applicable is reserved for frameless addons, and Currency has no game content to check. The right answer is Current or Refreshed, with Coverage and Fidelity applied to the edit chrome, but the text never says so. A few sentences remove a likely false finding and turn PanelMaster's fix into the rule, so this is cheap enough to fold into v2.129.0. It gets no anti-pattern number and needs no library change: `lockIsPreview` already covers the switch.

#### Standard change

1. preview-mode, opening paragraph. After the "MUST ship a preview mode ... representative placeholder data" sentence, add: "**A display made entirely of player-authored content** (panels, layouts or widgets the player creates and places, with nothing a game event fills in) has no placeholder data to invent. For it, the representative content is the player's own content drawn with its edit chrome (outline, name label, drag handle). It ships no made-up sample rows. Its preview **MUST** also handle the empty case: when there is nothing to draw (a profile with no items yet), turning the preview on **MUST** say so, in one chat line or on-screen text that names the verb or control that creates the first item, and that wording **SHOULD** be the same string the addon's listing verb prints for the same state. A preview that draws nothing and says nothing reads as a broken switch."

2. preview-mode, the Test mode bullet's **Exception** sentence. Change "when unlocking already shows the display with its placeholder content" to "when unlocking already shows the display with its placeholder content (for a player-authored display, the player's content with its edit chrome, above)".

3. options-ui-§15, Test mode bullet, the "Two kinds of addon omit the row" passage. Change "unticking *Lock frame* shows the display with its placeholder content" to "unticking *Lock frame* shows the display with its placeholder content, or, for a display made entirely of player-authored content, that content with its edit chrome (preview-mode)".

4. preview-mode, *Kept current at every release*. After the **Not applicable** answer line, add: "An addon whose display is entirely player-authored (above) is not frameless and never answers *Not applicable*. Its re-look applies **Coverage** and **Fidelity** to the edit chrome and the empty-state line the preview draws. **Currency** is satisfied, not skipped, when that preview names no game content. When nothing needed changing it answers **Current**, and it lists the files reviewed like any other addon."

Ripple: add the same parenthetical to AUDIT.md around line 1258, where it restates the exception, so the audit checklist does not grade on the narrow wording. Optionally add "(or the player's own content with its edit chrome)" to NEW_ADDON_CONTEXT.md:1677 and :1698, where they say "already shows the placeholders". EXECUTIVE_SUMMARY.md needs no change: its wording ("whose unlocked view is not already its preview") is already generic. No anti-pattern. Write a changelog line in the v2.129.0 entry, then run scripts/check-standard.sh.

#### Consumers

- PanelMaster (already compliant: NO_PANELS_LINE on an empty unlock, modules/Unlock.lua:415-428; needs only a re-vendor of the standards reference and, at its next release, the Current/Refreshed answer under ## Preview and simulation data)
- AUDIT.md (restates the exception near line 1258; add the parenthetical in the same release)

### G-46

**No canonical heading for the performance (throttle) subject on the Behavior tab**

- Verdict: **decline** (gap real: no)
- Size: S
- Raised as: standard

#### Merged gap

options-ui-§7 lets only a leading master switch sit unheaded, yet the Behavior tab shape from options-ui-§15 (performance knobs, last bullet) and options-ui-§21 (Simulator heading) names no heading for the performance subject, so AbsorbTracker and MultiMeters leave their throttle unheaded above Simulator; the standard should name one (proposed "Performance").

#### Member rows

- AbsorbTracker: options-ui-§7 lets only a leading master switch sit unheaded, yet the Behavior t…

#### Evidence

- options-ui-§7; options-ui-§15 last bullet; options-ui-§21 Shared family names
- AbsorbTracker settings/General.lua:346-391
- MultiMeters settings/Schema_General.lua:243-264

#### Verdict and reason

**decline.** On the current text and code, the standard already covers this and both addons already comply.

**The standard already covers it.** options-ui-§7 requires a subsection heading for every subject on a multi-subject tab. Only a leading master switch may sit unheaded (U-05b). That leaves no unheaded slot for a throttle above the Simulator heading. options-ui-§15 (extras sub-bullet) puts performance knobs on the General page's Behavior tab, and options-ui-§21 (Shared family names) fixes the Simulator heading's name. The standard does not fix the name of the heading above it. That is a deliberate free choice of the kind §7 leaves open, not silence: the heading names the subject, and the subject differs from addon to addon.

**Both addons are already compliant.**
- AbsorbTracker/settings/General.lua:374 sets `subgroup = "Performance"` on `throttleWindow` (commit 54a0323).
- MultiMeters/settings/Schema_General.lua:243-264 heads `data.mergePets` and `data.throttle` under `subgroup = L["Meter data"]`. The comment there cites options-ui-§7.

So the gap's premise, that the throttle sits unheaded, is stale.

**A mandated "Performance" heading would be wrong for MultiMeters.** Its pair includes merge-pets, which changes what a pet's numbers mean. It is not a performance knob, even though §15 lists it with them for placement. A forced "Performance" heading would either mislabel that row or split the pair into a one-row subsection, which options-ui-§7's one-row merge SHOULD (U-05c) argues against.

**It is not worth a rule.** Two addons in the collection have this shape, and each picked an apt heading under the existing rule. Pinning a name would add wording for no player-facing gain and could cause a forced rename.

#### Change

None to the standard or the library.

#### Consumers

- None.

### G-47

**OptionsCompose FontGroup tooltips do not give an options-ui-§21 location string for the skin override**

- Verdict: **fix-both** (gap real: yes)
- Size: S
- Raised as: library

#### Merged gap

OptionsCompose's FontGroup Font flags tooltip ("From skin follows the Font outline setting on this addon's Skin tab") is not an options-ui-§21 location string (General > Skin), and the Use the skin's font / texture companions never say where the skin override is set; the words are library-owned (options-ui-§16), so no host fix.

#### Member rows

- AbsorbTracker: OptionsCompose's FontGroup "Font flags" tooltip ("From skin follows the Font out…

#### Evidence

- libs/LibKa0s/OptionsCompose.lua (FontGroup flags row, fromSkin companions)
- options-ui-§21 Location strings; options-ui-§16

#### Verdict and reason

**fix-both.** The gap is real. LibKa0s/LibKa0s/OptionsCompose.lua:170-171 (FLAGS_SKIN_TIP) sends the player to "the Font outline setting on this addon's Skin tab". options-ui-§21, Location strings, requires '<Page> > <Tab>[ > <Subsection>]' with the control quoted by its exact label, and that sentence uses neither. The tab's location is fixed by skinning-§3, Where: a tab on the General page labeled exactly Skin, so the library can write it as a constant. The companion tooltips at OptionsCompose.lua:402-410 ("Use the skin's font" and "Use the skin's texture") say "the skin's font" and "the skin's texture". Through S.Resolve those values include the Skin tab's own font and texture overrides, and no tooltip says where those are set. options-ui-§16 and §21 make composed words library-owned and forbid a host rewrite (anti-pattern #106), so only the library can fix this. No library string has written a location before (grep finds none). That leaves one problem the standard has to settle. The form §21 requires depends on whether the addon also has a General tab or rail entry ("the General page > ..."), and a composer reads no state, so it cannot know. The cheapest honest answer is a one-line §21 ruling: a library-owned string that names the Skin tab always writes 'the General page > Skin', which is correct in every addon. Adding a host parameter or reading state would cost more than this wording is worth. Leave the border companion alone: the Skin tab has no border override to point at.

#### Standard change

options-ui-§21, Location strings bullet. Add after "...every control quoted by its exact on-screen label.": "A library-owned string that names the Skin tab (skinning-§3), such as a composed group's tooltip (§16), writes 'the General page > Skin', and the Skin tab's control by its exact label (*Font outline*). The tab's place is fixed, so the string is constant, and that form is correct whether or not the addon also has a General tab. The library cannot see which form a given addon needs, so a host never rewrites it." No change to skinning-§3/§6, anti-patterns, EXECUTIVE_SUMMARY or NEW_ADDON_CONTEXT, which quote no tooltip text. In the changelog, record it under v2.129.0 with the LibKa0s v1.130.0 tag it pairs with.

#### Library change

Module: LibKa0s/OptionsCompose.lua. Bump COMPOSE_MINOR from 21 to 22 (LibKa0s-Options-1.0 compose shell) and add a header line for minor 22 citing G-47. Wording only: no signature, key, default or stored path changes, so it is backward compatible. (1) FLAGS_SKIN_TIP becomes "Outline and monochrome rendering. From skin follows Font outline on the General page > Skin; any other choice is drawn as picked." (2) Each FROM_SKIN tooltip gets one more sentence. font: "Draw this text in the skin's font. The font picker is not read while this is on. The skin and its font are set on the General page > Skin." barTexture: the same, ending "The skin and its texture are set on the General page > Skin." borderStyle stays as it is. The tooltips= override seam still replaces a row's whole tooltip, as before. Tests: in tests/test_options_compose_flags.lua (line 63 already finds "Font outline"), also assert that the tooltip contains "the General page > Skin" and does not contain "Skin tab". In the compose skin test (tests/test_options_compose_skin.lua), assert that the font and barTexture companion tooltips contain "the General page > Skin" and the borderStyle one does not. Docs: write the next docs/api/Options version page, following the repo's versioned-doc convention. Its FontGroup paragraph (the "From skin follows the Skin tab's *Font outline*" sentence) changes to name 'the General page > Skin > Font outline', and it records compose minor 22. Release in LibKa0s v1.130.0 with a CHANGELOG entry.

#### Consumers

- AbsorbTracker (re-vendor LibKa0s v1.130.0; no host edit, composed words)
- Every skin-adopted addon that composes FontGroup or BarGroup through LibKa0s-OptionsCompose picks up the wording on its next re-vendor; no host code change and no smoke-test wording update unless a smoke row quotes the old tooltip

## STD-129 work list

Every `fix-standard` and `fix-both` change (35 clusters), grouped by the file it edits in WowAddonStandards. The full wording is in each cluster's section above. All of it ships as one release, v2.129.0.

### Merge notes (read first)

Several clusters edit the same passage. Write each passage once, folding all of its rulings together:

- **options-ui-§7, the U-05b paragraph** ("A leading master switch MAY sit unheaded"): G-08 (governing row: switch, selector, shared input) and G-09 (an instance's Name row beside the switch) each replace it. Write one paragraph that admits the governing row and the Name row, and keeps the v2.124.0 note-row sentence.
- **options-ui-§7, the paragraph at line 172** (subgroup must not restate its tab): G-06 (two-subject exception) and G-07 (what restating means) both edit it.
- **options-ui-§13, "Tab names under a rail"**: G-09, G-31 and G-32 all rewrite this bullet. G-31 widens it to pages with no rail, G-32 makes the condition restrictive and adds the Bar tie-break, G-09 adds the unheaded-Name clause.
- **options-ui-§13, "A tab holds at least two lines"**: G-05 (Simulator-tab exception) and G-34 (count declared lines in the default state).
- **options-ui-§13, "The per-page Defaults button stays page-wide"**: G-26 (curated data confirms first) and G-28 (tooltip opens with the fixed sentence).
- **options-ui-§15, Test mode bullet**: G-12, G-13 and G-45 each add a clause; G-41 changes "one exception" in §15 to "first exception".
- **options-ui-§21, Shared family names**: G-05, G-25 and G-44 each edit this bullet; G-29, G-30, G-41 and G-47 edit other §21 bullets.
- **preview-mode marker passages and anti-pattern #97**: G-16, G-17, G-18 and G-19 all edit *Where the strip sits*, the marker paragraph and #97. Write #97 once with all four widenings.
- **preview-mode test-mode Exception sentence and anti-pattern #80**: G-12, G-13 and G-45.
- **G-36** (fix-library) offers an optional discoverability sentence for options-ui-§14; take it or leave it with the rest.

### standards/standards/options-ui.md

- **§1**: G-35 (new bullet: a row handed to a composer's `extra` goes with it; "extras included" in the delta-pin bullet).
- **§2**: G-37 (new bullet: host confirmations refuse in combat through `O.RefuseInCombat`; append to the "lock is owned by the library" bullet).
- **§4**: G-01 (rename heading to "Lazy options loading"; MAY on measured evidence; absence never a finding).
- **§7**: G-04 (U-05c standing exception for Layer), G-06 (two-subject subsections), G-07 (restating defined), G-08 (governing row), G-09 (Name row unheaded), G-10 (acts on a subsectioned tab).
- **§13**: G-05 (Simulator-tab exception to the two-line floor), G-09 (Name clause in "Tab names under a rail"), G-26 (curated data confirms first), G-28 (nav-rail tooltip addendum), G-31 (first tab is General rail or no rail), G-32 (Bar tie-break), G-34 (floor counts declared lines).
- **§14**: G-31 (a page that edits no instance has no band to fill); G-36 optional sentence.
- **§15**: G-12 (General visibility and Test mode bullets point at the preview-mode placement rule), G-13 (lock verbs take no state argument), G-35 (an extra is absent on a library-absent load), G-41 ("one exception" becomes "first exception"), G-45 (player-authored display in the omit-the-row passage).
- **§16**: G-04 (strata bullet scope), G-06 (Size and position subsections are the two-subject case), G-29 (`needs` is not a `tooltips` use), G-32 (Bar as a whole rail entry's first tab), G-33 (text-only surface's tab is Font).
- **§21**: G-05 (Simulator placement), G-06 (Two subjects bullet), G-25 (Retention tab), G-29 (Dependent rows: composer `needs`, inverse explained by the companion), G-30 (Dependent rows pointer to §22), G-41 (Defaults as second ellipsis exception), G-44 (instance with an enable switch drops Never), G-47 (library strings write 'the General page > Skin').
- **§22**: G-30 (new bullet: selector on another page or tab; off-screen page note in the first bullet), G-34 (optional pointer: hidden lines still count).

### standards/standards/preview-mode.md

- **Opening paragraph**: G-45 (player-authored display; empty-state line).
- **Test-mode MUST bullet / Exception**: G-12 (placement outranks a visibility rule out of combat), G-13 (placeholder may show more than one state; no state argument on lock verbs), G-45 (Exception parenthetical).
- **Main contract list**: G-15 (new bullet: no invented game-content id to the client).
- **A test mode MUST say so on the display**: G-16 (toasts and call-outs carry the tag in their own text), G-18 (a surface the test mode alone shows owes the marker), G-19 (line 16 summary).
- **What is not a marker**: G-17 (rule covers flavors and one-shot previews).
- **Where the strip sits**: G-16 (HUD definition excludes toasts and call-outs; new toast/call-out bullet), G-17 (new bullet: previews wear the amber strip), G-18 (first sentence), G-19 (drag-handle bullet: locked display, marker words; line 35 exception).
- **The in-game simulator**: G-03 (refusal bullet: combat always, instance/group waivable), G-21 (marker bullet: pin rule with `close = "session"`; host-members bullet: the panel frame is the library's).
- **Sample characters**: G-14 (new paragraph "What the rules name, and what they do not"; suite SHOULD wording).
- **Kept current at every release**: G-13 (Coverage: uncovered states), G-15 (Fidelity sentence), G-45 (player-authored display never answers Not applicable).

### standards/standards/anti-patterns.md

- **#80**: G-12 (a test mode or unlocked view a visibility rule keeps hidden), G-13 (state argument on `unlock` is the duplicate; per-instance placeholder states are not).
- **#97**: G-16 (toast or call-out without the tag), G-17 (flavors and one-shot previews), G-18 (surface the test mode alone shows), G-19 (locked handle with drag refused; marker words; handle kept shown while drag accepted).
- **#106**: G-29 (replaced or extended other than through `tooltips` or `needs`).
- **#128**: G-14 (invented non-person content and a type-class placeholder are not this).
- **New entry at the next free number**: G-37 (host-confirmed act whose OnAccept does not refuse through `O.RefuseInCombat`). Update the anti-pattern range wherever it is stated.

### standards/standards/skinning.md

- **§3**: G-42 (new bullet: host lines under the rows, MAY, fenced).

### standards/standards/documentation.md

- **§3**: G-23 (out-of-scope list names `docs/test-sim/<date>/` and `docs/settings-rework/<date>/`, with the sentence on who writes them).
- **§5**: G-23 (notation-sweep pathspec; line-number exempt list points at §3's list).

### standards/standards/library-stack.md

- **§7**: G-29 (Options row: compose minor 22 `needs`, v1.130.0); G-16 and any LG item that changes counts (refresh after LibKa0s v1.130.0 is tagged).

### standards/standards/audit-review-history.md

- G-23, only if it enumerates the stores the shared commands write.

### standards/STANDARDS.md and standards/CHANGELOG.md

- Bump to v2.129.0 with the date; one v2.129.0 changelog entry carrying every cluster above; move the v2.128.0 entry verbatim to the top of standards/CHANGELOG.md. G-01 also asks to check the Sections-map blurb for options-ui.

### standards/EXECUTIVE_SUMMARY.md

- G-12 (preview line: shows out of combat whatever the visibility setting says), G-16 (line 28: toasts and call-outs carry the tag), G-17 (line 28: flavors and one-shot previews in amber), G-31 (line 23: plain feature page draws no band), G-37 (options-ui/combat clause; anti-pattern range). G-18 only where the marker rule is restated.

### standards/NEW_ADDON_CONTEXT.md

- G-12 (show decision applies test mode/unlock before visibility), G-13 (item 18: placeholder states, no `unlock <state>`), G-14 (item 24f: invented non-person content), G-15 (item 18: real client ids or none), G-16 (preview/test-strip passage), G-17 (item 18: flavors owe the marker), G-18 (only where the marker rule is restated), G-23 (Documentation map out-of-scope sentence), G-26 (per-page Defaults scaffold: confirmed popup for curated lists), G-29 (only if it lists composer spec fields), G-30 (lines ~1678 and ~1839), G-31 (lines 1676 and 1824), G-35 (line 1673), G-37 (scaffold OnAccept gate), G-41 (line 1679), G-42 (item 24b), G-45 (optional, lines 1677 and 1698).

### Playbooks

- **AUDIT.md**: G-21 (line 1447: pinned with `close = "session"` or `close = false`), G-45 (around line 1258: player-authored parenthetical), G-23 (only if it lists frozen stores to skip).
- **NEW_ADDON.md**: G-31 (line 343, if it carries the band list).

### Gate

- Run `bash scripts/check-standard.sh` after the edits; it must exit 0. Cite preview-mode, anti-patterns and the other unnumbered files by bare name only.

## LG work list

Every `fix-library` and `fix-both` change (13 clusters), as LibKa0s v1.130.0 items, grouped by module. Several items move the same minor or the same docs page; the merge notes say which.

### Merge notes (read first)

- **Sim**: LG-02 moves Sim to minor 8 with a new docs page (version-8.3.13.6). LG-01 corrects the 7.3.12.5 page in place; carry the same corrections into the new 8.x page so the stale contract does not come back.
- **Options**: LG-03 to LG-09 all touch LibKa0s-Options-1.0 and each writes "the next docs/api/Options version page". Write one new Options version page and one members json for v1.130.0 carrying all seven changes. LG-04 and LG-05 both bump COMPOSE_MINOR 21 to 22; make it one bump, minor 22, carrying both `needs` and the reworded skin tooltips. LG-07 moves the Options shell minor from 40 to 41; LG-09 assumed the shell stays at 40, so its docs key follows LG-07.
- **Testkit**: LG-12 and LG-13 both bump the kit revision; make it one revision, 73, carrying both.
- After tagging, refresh library-stack-§7's counts in the standard if any count line moved.

### LibKa0s-Sim-1.0

- **LG-01 (G-02)**: Docs and comments only, no minor. Correct docs/api/Sim/version-7.3.12.5-docs.md in place: host wiring and H7 (three surfaces onto one handler), the C.11 ruling renamed "Unsaved (C.11, narrowed)", H8 and the marker row (docked cyan TestStrip), H5 and the refusal row (all three refusals, every surface), "What a consumer owes" (no named sample person when the library is absent), the "Not in Sim-1.0" rows; reword SimTimeline.lua:83 and :447-448. Add a prose guard test.
- **LG-02 (G-21)**: Sim 7 to 8, SimPanel 12 to 13, SimPanelRender 5 to 6. `d.panel.close` accepts `"session"`: pinned (no close mark, no Escape) only while a session runs, via a new `setPinned(frame, active)` renderer hook; optional `sim:IsPanelPinned()`. New docs page 8.3.13.6 and members json; extend tests/test_sim_panel_close.lua.

### LibKa0s-Options-1.0

- **LG-03 (G-11)**: OptionsComposeMaster minor 1 to 2. The composed Test mode row declares `default = false`, so Reset all settings ends test mode; `spec.defaults` still overrides. Fix the stale Schema.lua:650-651 comment. Tests in tests/test_options_compose_master.lua.
- **LG-04 (G-29)**: OptionsCompose minor 22. Every `emit` composer takes `spec.needs` (label, optional where) and appends " Needs <label>." to each emitted row's final tooltip, after CLASS_COLOR_NOTE on a swatch; `extra` rows untouched; no `disabledIf`. Golden fixture unchanged without `needs`.
- **LG-05 (G-47)**: OptionsCompose minor 22 (same bump as LG-04). FLAGS_SKIN_TIP and the font/barTexture FROM_SKIN tooltips name 'the General page > Skin'; borderStyle unchanged. Tests in test_options_compose_flags.lua and test_options_compose_skin.lua.
- **LG-06 (G-36)**: OptionsHeader minor 1 to 2. `O.PageHeader{ layout = "Flow"|"List"|"Fill" }` hands the builder a library-parented, shown, sized, re-flowed AceGUI SimpleGroup as a third argument, released one render late. Extend tests/test_header_band.lua.
- **LG-07 (G-37)**: Options shell minor 40 to 41. Publish `O.RefuseInCombat(kind, subject[, subject2])` as an alias of `O.__combatRefused`; move it into the public instance table in the docs. Headless tests for the alias, notice and Cfg line.
- **LG-08 (G-38)**: OptionsWidgets W47 to W48. `O.Section(ctx, label, { parent = container })` draws the heading and spacers into the container, skips EnsureScroll, top gap only with `gapAbove`. Five test cases.
- **LG-09 (G-39)**: OptionsFlow minor 3 to 4. Report, through geterrorhandler, a rendered no-subgroup row that follows a subsection in the same group; once per group per render; rendering unchanged. Five test cases in tests/test_options_flow.lua.

### LibKa0s-Callout-1.0 (and Toast docs)

- **LG-10 (G-16)**: Callout minor 7 to 8. `Show(what, { tag })`, `Countdown{ tag }` and custom entries draw the tag as a smaller second line under the word and keep the stock voice line; `Stats().tag`. New docs page 8.1.1.7; Toast version-5 docs get a note that a host's `build` draws the tag (no Toast minor).

### LibKa0s-WaypointArrow-1.0

- **LG-11 (G-20)**: WaypointArrow minor 3 to 4. Opt-in descriptor key `sampleStrip` docks a `TestStrip` (`kind = "test"`, `dock = "hud"`) while ShowSample is up and hides it on HideSample, Suspend and takeDown; `lib.STRINGS.SAMPLE_STRIP`; `SampleStrip()`; `Stats().sampleStrip`. New docs page 4.4 and members json.

### Testkit (tests/_kit)

- **LG-12 (G-22)**: Kit revision 73. `Kit.expose` carries SECRET_ERROR, secret, isSecret, reveal, installSecretValue and installSecretType (without overwriting); `Kit.installSecretValue([env])` also installs on the mock env; new `Kit.installSecretType(env)`. Tests in tests/test_kit_secrets.lua; docs/api/testkit/version-73-docs.md.
- **LG-13 (G-23)**: Same revision 73. `SKIPPED_DIRS` adds docs/seed-research/, docs/test-sim/ and docs/settings-rework/; README "What it reads"; self-test cases. Lands after STD-129 names the stores (the kit lists only what the standard names).

## Late rows (raised by AbsorbTracker's P3 after triage)

| ID | Row | Ruling |
|---|---|---|
| G-02 (joined) | AbsorbTracker, library: the Sim API document still says slash-only (H7/C.11), "never a schema row" and an old H8 marker. | Same gap as G-02, fixed by LG-01 in LibKa0s v1.130.0. AbsorbTracker joins G-02's consumers. |
| G-48 | AbsorbTracker, standard: preview-mode's simulator MUST refuse "while test mode is on", yet under the unlock-is-preview Exception the unlocked view IS the test mode, while preview-mode's strip-docking bullet describes a sim strip beside a shown drag handle (a sim on an unlocked display). | Queued: fix-standard, size S, as a v2.129.0 follow-up commit with its own review, after the LibKa0s release. |
