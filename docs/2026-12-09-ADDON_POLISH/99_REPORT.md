# Addon polish 2026-12-09: final report

Inputs: `00_PLAN.md`, `checkpoints.tsv`, `GAPS.md`, `STATUS.md`, `RESUME.md`, and the per-addon side-finding and
gap files under `plan-data/`. Companion files in this folder:

- `SMOKE.md`: every in-game check still owed, grouped by addon.
- `SIDE_FINDINGS.md`: every side finding, by addon, most severe first.
- `OWNER_CHECKS.md`: the decisions and confirmations only you can make.

## 1. What was asked

You asked for five things across the Ka0s addons (`00_PLAN.md`):

1. `/dev-copilot:wow-automated-tests`;
2. `/dev-copilot:wow-settings-rework`;
3. a re-look at test mode and sim mode data and scenario coverage, built as a new plugin command,
   `/dev-copilot:wow-test-sim-mode-data`;
4. `/dev-copilot:sync-docs`;
5. a README refresh for the player-facing changes since the last release, with unreleased addons following
   AuraMaster's README.

The scope was the 20 roster addons, with LibKa0sSkinTester left out by your ruling. Your rulings for the run:
the lead approves settings-rework and test-sim proposals on your behalf and records why; the automated tests run
once, at the end; a LibKa0s v1.130.0 release was pre-authorized; standard gaps go into WowAddonStandards v2.129.0
on the run branch; no addon gets a version bump or a tag; nothing merges without your go-ahead.

## 2. What was delivered

STATUS.md shows every phase done in all 20 addons: SR, TS, LG, DOC and AT each 20 done, 0 partial, 0 open. Each
phase counts as done only when its independent review note (`<PHASE> review: pass`) exists. In total the run
made 514 commits across the 20 addon branches.

### P1: the new command (dev-copilot 2.14.0)

`/dev-copilot:wow-test-sim-mode-data` is written, in dev-copilot commits `a20891d..10e6334`. Like
settings-rework, it runs in two phases: an audit of test mode and simulator data and scenario coverage, then the
approved fixes. The plugin is bumped to 2.14.0 with a CHANGELOG entry, and every place that lists the plugin's
commands now includes the new one. An independent review passed with three nits. The branch is pushed. The
`v2.14.0` tag waits for your merge go-ahead.

### P2: settings rework (20 of 20)

Every addon has a frozen `docs/settings-rework/2026-12-09/` bundle with its proposal, an APPROVAL.md written by the
lead on your behalf, the executed moves and an `SR review: pass` note. The rule held everywhere: **no schema
path moved, no default changed and no profile migrates.** The work ranged from wording-only passes (PartyFrameEnhanced,
PrettyChat, BankLedger) to real regrouping: CharacterLedger went from 11 settings pages to 9; RangeMaster's
Containers rail went from four entries to two; QuickComms' Dial strip went from ten tabs to eight; CombatTrail's
Lock the lanes and DPS HUD rows moved to their own pages; AbsorbTracker gained a Size and position tab and moved
the Enable this unit boxes to Appearance. The per-addon table in section 3 has one line for each.

### P3: test and sim mode (20 of 20)

Every addon ran the new command's audit and fix phases and has a frozen `docs/test-sim/2026-12-09/` bundle with
a `TS review: pass` note. The common themes:

- Every surface that shows sample or simulated data now carries its marker (the amber TEST strip, the cyan SIM
  strip, or a TEST/SIM tag in a toast's own text).
- Samples use real ids from each client, so Forever no longer shows Retail spells or zones, and nothing invented
  reaches a game read.
- Samples cover states they never reached before, such as caps, losses, empty profiles and overflow.
- The simulator refuses to start where it should (test mode, combat, a group, an instance), and its step panel
  stays pinned for the whole session.
- Reset all settings now ends test mode.

The 79 gap rows these phases raised went to P4. Items that were deferred or declined are recorded in each
bundle's 03_FIX_LIST.md or 04_PLAN.md.

### P4: gaps, the standard and the library

- **Gap triage.** 79 rows became 47 clusters: 29 fix-standard, 7 fix-library, 6 fix-both, 2 addon-side and
  3 declined. 35 clusters fed the STD-129 work list and 13 fed the LG work list (LG-01 to LG-13). Two late rows
  came from AbsorbTracker after triage: one joined G-02, and the other became G-48 (simulator refusal under the
  unlock-is-preview exception).
- **Standard v2.129.0** is written on the WowAddonStandards run branch (`f179612`). Its review passed on the
  first round. G-48 and the library-stack-§7 rows at LibKa0s v1.130.0 followed (`f754dd1`, `c04e96c`), each
  with its own review pass. It is **not on master** yet.
- **LibKa0s v1.130.0 is released** under your pre-authorization. It carries LG-01 to LG-13 plus review fixes. The
  review took three rounds: one restored a truncated v1.129.0 Options page and added a page-integrity gate. The
  release gate was met after three functions were brought under CCN 15. It is merged `--no-ff` to master
  (`97540632`), tagged `v1.130.0` (`b59690cd`) and pushed.
- **Re-vendor.** All 20 addons now vendor LibKa0s v1.130.0 (test kit revision 73) and the standards reference
  v2.129.0. Each closed its own GAPS.md consumer items, including the two addon-side ones (G-27 in MultiMeters,
  G-40 in CharacterLedger). Each has an `LG review: pass` note. The most common adoption was
  `O.RefuseInCombat`. It closed a live defect in several addons: a settings confirmation left open into a pull
  could reset the profile mid-combat.

### P5: docs and READMEs (20 of 20)

`/dev-copilot:sync-docs` and the README refresh ran in every addon, and each passed with a `DOC review: pass`
note. The 15 released addons each gained one **Unreleased** Version History row listing the player-visible changes
since their last tag. Their older rows were left as they were. Five addons got a first README in AuraMaster's
shape: CombatTrail, ItemSearch, RangeMaster, CharacterLedger and TradeCraft. Screenshots are still placeholders on
the unpublished ones.

### P6: automated tests (20 of 20)

Each addon has a frozen `docs/automated-tests/<YYYYMMDD-HHMMSS>/` bundle, an updated RESULTS.md and an ANALYSIS.md,
committed as `AT:`. Every commit gate is green: luacheck 0/0, and the headless suites have 0 failures on every
client each addon ships. Three runs came back **amber**: BankLedger (complexity), PremadeGroupsFilterExtension
(perf) and WhatGroup (perf). The first reports showed **the release gate would have refused a tag in 13 addons**:
AuraMaster, BankLedger, CombatTrail, ConsumableMaster, DropWatcher, ItemSearch, LootHistory, MultiMeters,
PanelMaster, PremadeGroupsFilterExtension, RangeMaster, TradeCraft and WhatGroup. Most of these were functions the
test-sim work had pushed above CCN 15.

**Release-gate step (RG), added by the lead:** every one of the 13 was brought back under the gate without a
behavior change. Over-limit functions were split, behind characterization tests where the behavior was not already
pinned, and BankLedger's lizard-blind test file was made readable. No ceiling was loosened. Each addon re-ran its
automated tests into a fresh bundle labeled "release gate": lint, tests, perf and complexity all pass, with 0
complexity warnings and max CCN 15. Each passed an independent review (note `RG review: pass`). ConsumableMaster's
interim bundle came back amber when one split raised a perf figure; the follow-up commit fixed it, and the amber
bundle is kept as the record. These are not release records: the real `--release X.Y.Z` run, with its
*Preview and simulation data* section, belongs to `/dev-copilot:bump-version` when you tag. The other seven passed
the gate already, with watch items: AbsorbTracker's perf headroom is 5.8 bytes, CharacterLedger has 13 functions
sitting exactly at CCN 15, and KickCD's manifest misreads its perf scenario count.

## 3. Per addon

| Addon | Commits | Tests (newest run) | Settings | Test/sim | Re-vendor | README |
|---|---|---|---|---|---|---|
| AbsorbTracker | 29 | Green; 1183 pass / 1 skip on both clients; perf appearancePass 436.2 of 442 bytes | New Size and position tab first; Enable this unit boxes moved to Appearance; Performance heading on Behavior | Sim stops in combat, shows all enabled bars when locked, sized to your max health; new [Sim] diagnostics section | v1.130.0; RefuseInCombat on Reset all; Appearance band via PageHeader Flow (UnitPanel.lua 534 to 459 lines) | Usage rewritten for players; Unreleased row |
| AuraMaster | 26 | Green; Retail 2661 pass, Forever 2660 pass; 2 functions above CCN 15 block the tag | Blizzard frames tab gone (rows on Master controls); Bar style opens on one Bar tab; Font tab renamed Text | Forever samples now Forever spells; TEST badge without LibKa0s; pandemic sample; new /am test full | v1.130.0; six confirmations refuse in combat; two stray-row blockers in the new library fixed | Unreleased row; test-mode Usage |
| BankLedger | 26 | Amber; Retail 1921 pass, Forever 1899 pass; complexity fails (2 functions, 1 unreadable file) | Shape unchanged; Items and gold heading on Capture; tooltip fixes | Real per-client items, every class, near-cap gold; step panel stays up during a run; coverage gaps 9 to 0 | v1.130.0; four confirmations refuse in combat; library waiver retired TS-2 deviation | Usage rewritten; Unreleased row |
| CombatTrail | 37 | Green; Retail 1960 pass, Forever 1950 pass; 2 functions at CCN 17 block the tag | Lock the lanes and Show DPS HUD in combat moved off Master controls; Combat Sequence 8 to 7 tabs, Race mode 4 to 5 | Strips on lanes and the detached window; sim refusals; Forever-shaped samples; new sample states | v1.130.0; three confirmations refuse in combat; TEST/SIM tags on call-outs and toasts | First AuraMaster-shaped README |
| ConsumableMaster | 24 | Green; 1691 pass / 1 skip on both clients; 5 functions above CCN 15 block the tag | Empty macro icon once in a band; page-wide Macros Defaults with a confirm; Labels tab renamed Text | Unlocking the bar (the test mode) now shows it even when visibility hides it | v1.130.0; RefuseInCombat fixes two in-combat resets; needs tails; PageHeader Flow band | Usage refresh; Unreleased row |
| DropWatcher | 28 | Green; Retail 2666 pass, Forever 2554 pass; 2 functions at CCN 16 block the tag | Forever Role moved to Comparison > Scoring; Situations headings; four renames; storage readout in Retention | Coverage gaps 4 to 0 on each client; SIM strip on toasts; 39 test drops; byte-identical saved data proven | v1.130.0; three confirmations refuse in combat; step panel pinned only while a session runs | Usage refresh; Unreleased row |
| ItemSearch | 19 | Green; Forever 549 pass / 1 skip; CCN 21 and a tooltip allocation rise block the tag | Sections tab renamed Contents; three heading renames; Waypoint pins before Waypoints | Sample set 4 to 11 real Forever items; stable badges; many new source types shown | v1.130.0; Reset all now ends test mode; RefuseInCombat on Reset all | First AuraMaster-shaped README |
| KickCD | 21 | Green; Retail 1996 pass, Forever 1986 pass; manifest misreads perf count as 0 | Skin back to last General tab; Bar block renamed Fill; Label color renamed Font color | Spell resets refuse during a sim; boss pushback and miss-shield steps | v1.130.0; RefuseInCombat; library session pin replaces private pin; PageHeader List | Unreleased row; new Cast bar colors paragraph |
| LootHistory | 28 | Green; Retail 3346 pass, Forever 3325 pass; 2 functions above CCN 15 block the tag | Tooltip, Toasts and Farm pages gain headings; one rename | No made-up ids reach game tooltips; client-own farm zones; new edge toast and craft scenario | v1.130.0; confirmations refuse in combat; stray-row guard; needs tails | Unreleased row; API paragraph removed |
| MultiMeters | 32 | Green; Retail 2746 pass; 3 functions above CCN 15 block the tag | Headings, tab names, row order and unit labels only; Meter data heading | Test mode can no longer send chat or open Blizzard's recap; current-season sim; new contexts scenario | v1.130.0; two confirmations refuse in combat; G-27 window unlock kept as documented | Usage rewritten; Unreleased row |
| OutfitterReborn | 21 | Green; Retail 1673 pass, Forever 1671 pass; CCN max 15 | Tooltips tab folded into Behavior; flyout and highlight rows moved to their owners | Worn highlight, disabled and banked samples; Forever icon fallback test | v1.130.0; test mode outranks hiding visibility; two confirmations refuse in combat | Unreleased row; new setting locations |
| PanelMaster | 23 | Green; 1241 pass / 1 skip on both clients; U.SetUnlocked CCN 20 blocks the tag | Panels editor 6 to 5 tabs; Visibility and Panel headings; library wording | Empty-profile unlock hint; Forever secret-strata tests can now fail | v1.130.0; four acts refuse in combat; O.Section and PageHeader adopted | Usage presents unlock as the test mode; Unreleased row |
| PartyFrameEnhanced | 24 | Green; 720 pass / 1 skip on both clients; CCN max 14 | Wording only: Position heading, (px) labels, Needs tails | Per-member cast and target preview states; secret pet-name fix | v1.130.0; Reset all refuses in combat (live defect); kit secret installers | Refresh; Unreleased row |
| PremadeGroupsFilterExtension | 18 | Amber; Retail 639 pass; perf combatEvents 71 bytes over its ceiling | PGF skin status moved to the Skin tab; Needs tails on region colors | Amber test strip when shown alone; unknown-realm ? in the preview | v1.130.0; Reset all refuses in combat | Usage rewritten; Unreleased row |
| PrettyChat | 17 | Green; 736 pass / 1 skip on both clients | Wording only; Test renamed Test messages; Categories rename declined | %s previews as a green Sample link; Forever skin-picker smoke row | v1.130.0; both resets refuse in combat; stray-row suite | Usage refresh; Unreleased row |
| QuickComms | 23 | Green; 2180 pass / 1 skip on both clients | Dial 10 tabs to 8 (Wheel, Layout and animation, Text); Auto-thank 3 tabs to 2 | Amber strip on the dial; click feedback that sends nothing; no Forever Arena callouts | v1.130.0; confirmations refuse in combat; TEST tag on toast; PREVIEW strip | Usage rewritten; Unreleased row |
| RangeMaster | 28 | Green; 934 pass / 1 skip on both clients; 2 functions above CCN 15 block the tag | Containers rail 4 entries to 2; Visibility and Sounds on General; many new headings | Sim refusals on every route; 7 yd and unknown sweep steps | v1.130.0; four confirmations refuse in combat; library band header | First AuraMaster-shaped README |
| CharacterLedger | 37 | Green; Forever 1258 pass / 1 skip; 13 functions exactly at CCN 15 | 11 pages to 9; Layout has one tab per window; Pins reorder by drag | 21 fixes: markers everywhere, real Forever ids, /cl test empty, fuller fishing trip | v1.130.0; all six candidates adopted | First AuraMaster-shaped README (still 0.1.0 Unreleased) |
| TradeCraft | 29 | Green; Forever 812 pass / 1 skip; 3 functions above CCN 15 block the tag | Every feature page opens on General; Mats bar gains a General tab; Defaults confirms | Test mode covers every surface; per-reagent sources; Reset all ends test mode | v1.130.0; Mats bar Defaults confirms and refuses in combat; arrow sampleStrip | First AuraMaster-shaped README |
| WhatGroup | 24 | Amber; Retail 1181 pass; perf combatGateFlipping fails, runTest CCN 17 | Delay leads Notifications; chat rows gray without Print to chat; logo size fix | Amber test strip; /wg test sparse; secret-title case | v1.130.0; Reset all refuses in combat (live defect) | Usage refresh; Unreleased row |

Test counts are from each addon's newest bundle. Forever counts for some addons came from a console run that
wrote no bundle (noted in their RESULTS.md and in `OWNER_CHECKS.md`).

## 4. What was declined, and why

Three gap clusters were declined at triage (GAPS.md):

- **G-24, a History-family maker in LibKa0s** (DropWatcher). The gap is real, but a maker would only wrap two
  building blocks the library already ships, and the parts that differ between addons can't be shared.
  options-ui-§21's shared family names already fix the words and order. DropWatcher added its storage readout
  addon-side.
- **G-43, AppearanceTab keeping Skin last after a host group** (KickCD). The behavior is documented in the
  RenderTabbedSchema docstring. Changing `before` for group-keyed tabs would silently reorder AuraMaster's
  Spells strip, and declaration order already solves it. KickCD complies.
- **G-46, a canonical heading for the throttle row** (AbsorbTracker). Not a real gap: options-ui-§7 already
  requires a heading and deliberately leaves the name free. Both AbsorbTracker ("Performance") and MultiMeters
  ("Meter data") comply.

Each addon also declined some LibKa0s v1.130.0 features during its re-vendor. These were usually composer
`needs`, `PageHeader{layout}`, `Section{parent}`, the kit's secret installers, the Callout tag and the
WaypointArrow sampleStrip, declined where the addon has no use for them. The reasons are in each addon's
`docs/revendor/2026-12-09-v1.130.0/` bundle. Several addons declined `needs` only for now, in favor of one later
wording pass over composed and hand-written rows together (AuraMaster S-4, KickCD RV130-1, MultiMeters MM-RV130-1,
QuickComms RV130-1, RangeMaster RV130-1). Deferred and declined test-sim items are in each
`docs/test-sim/2026-12-09/` bundle. **None of these was filed on GitHub**, per the run's ruling.

## 5. Process notes

- **The blocked-check flaw.** In the first P1-P3 workflow, each agent returned a free-text `blocked` field. The
  script treated anything other than "none" as a hard stop. Settings-rework proposal agents stop at their
  normal "waiting for approval" point, so they reported that as blocked, and 12 addons halted after Phase 1. The
  resume workflow (`plan-data/p2-p3-resume-workflow.js`, run `wf_3a0885b2-4e5`) fixed it two ways. It told
  agents that the lead approves and that waiting for approval is not a stop. It also replaced the free-text field
  with a `hardStop` boolean that is true only for a real failure: a red gate the agent cannot fix, a dirty tree it
  did not make, or a missing prerequisite. All 12 then finished, and the later milestones used the same shape.
- **The agent push block.** A workflow agent's push in WowAddonStandards was refused by the permission
  classifier. From then on, every push was done by the lead, after each milestone. Agents committed only.
- **No GitHub writes.** Per the plan, no issue was filed. Side findings went to `plan-data/side-findings/`, library
  and standard gaps to `GAPS.md`, and declines to each bundle's decision log.
- **Repairs.** P2 needed one lead fix (AbsorbTracker's last stale comment, `76343ba`). P4's review loop repaired
  ItemSearch twice and AuraMaster, KickCD, PanelMaster and TradeCraft once each. The LibKa0s release took three
  review rounds.

## 6. What is not merged yet, and the finalize order

Merged: only LibKa0s v1.130.0 (pre-authorized, tagged and pushed). Every other branch,
`feat/2026-12-09-addon-polish`, is pushed but **not merged**. That covers the 20 addons, dev-copilot,
WowAddonStandards and this repo. A few per-addon reports describe their branch as unpushed. Those reports were
written before the lead's milestone pushes, and `checkpoints.tsv` records the pushes. No addon was version-bumped
or tagged.

On your go-ahead, finalize in this order (from `RESUME.md`):

1. WowAddonStandards (standard v2.129.0). This must land first: 20 addons now cite v2.129.0, which is only on the
   run branch.
2. LibKa0s. The release is already on master, so only the run branch is cleaned up.
3. dev-copilot, then tag and push `v2.14.0`.
4. The 20 addons.
5. Ka0sAddonsCommonTasks (this run record).
6. Delete every run branch.

## 7. What you owe

- **The 2026-12-08 sweep's DECLINES.md review** (`docs/2026-12-08-COLLECTION_SWEEP/DECLINES.md`). It is still
  waiting.
- **The merge go-ahead** for the finalize order above, and the dev-copilot `v2.14.0` tag.
- **The in-game smoke checks in `SMOKE.md`.** 266 checklist lines across the 20 addons. No agent fills a Result.
- **A look over the approvals made on your behalf.** Every settings-rework APPROVAL.md, every test-sim plan and
  every re-vendor adoption interview was decided by the run lead or its delegate. Each one is reversible at merge
  review.
- **Nothing blocks a release tag** after the RG step. Each tag still needs its own
  `/dev-copilot:bump-version` release run.
- **The rulings listed in `OWNER_CHECKS.md`.** For example: whether Reset all settings should lock an
  unlock-is-preview addon (AbsorbTracker S-6), whether toasts must carry the tag in their own text (LootHistory
  RV130-SF-1), whether a reset should refuse during a sim (DropWatcher LG-SF-1), and the GitHub issues that a
  normal run would have filed.
