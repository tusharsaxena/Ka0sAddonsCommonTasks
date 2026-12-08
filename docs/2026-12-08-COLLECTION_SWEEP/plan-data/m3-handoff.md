# M3 hand-off: LibKa0s v1.129.0 notes for M6/M7

Written by the M3 package executors (forLater fields), the M3 review and the release step. Read in full before re-vendoring a consumer.

## P1-hygiene (LibKa0s v1.129.0, M3)

Items: LKA-7:committed, LKA-9:committed, LKA-8:committed, LKA-10:committed, LKA-12:committed, LKA-13:committed, LKA-11:committed, LKA-1:committed

MINOR RULE, later M3 packages: the files above have already moved on this branch and must not be bumped again: Core.lua, Lifecycle.lua, Bus.lua, Schema.lua, Verdict.lua, Charts.lua, Skin.lua, SkinAce.lua, WidgetsDragHandle.lua, WidgetsCopyWindow.lua, DebugLog.lua, DebugLogDiagnostics.lua, Slash.lua, Launcher.lua, Options.lua, IconBrowser.lua, Perf.lua, and testkit (Kit.VERSION 72, revision doc docs/api/testkit/version-72-docs.md). A later item that changes only these files amends the current, unreleased API doc for that key (Shipped in 'v1.129.0 (unreleased)') and its 'What changed' section. A later item that changes a different file of the same major (for example OptionsWidgets, WidgetsHeader, SimPanel) moves that major's key again: a new doc, and the LKA-7 doc becomes superseded with a Moving-to section. The CHANGELOG '## v1.129.0 — unreleased' block has a 'Versions in this block' line that each later item must extend. It also has '### No top-level lint ignore (LKA-7)' and '### Documentation hygiene (LKA-8 to LKA-13, LKA-1)' sections. releasing.md step 8 has an open v1.129.0 entry ('The rest of the release is added here as it lands').

NEW GATES that later work can trip:
(1) tests/test_lintconfig.lua: no top-level ignore, no warning class switched off wholesale, stanza ignores narrowed to one file or one name, no bare inline luacheck ignore. Write an unread receiver as `function X.M(_, ...)`.
(2) test_versioning: every file in tests/majors.lua must appear in releasing.md step 2 as '`<CONST>` in `<File>.lua`', and the constant must be declared in that file. A new module such as LibKa0s-Export-1.0 (ISS-LK122) must add its files there.
(3) test_register: no register row cites code by line number.
(4) test_prose: no `<file>-§N` into the 11 unnumbered sections (compat, lint, packaging, preview-mode, public-api, standalone-windows, and the rest), and no unpinned `path:line` in the 12 live pages (CLAUDE.md, README.md, DEPENDENCIES.md, docs/releasing.md, docs/adoption-prompt.md, docs/adoption-report.md, docs/validate-seeds.md, docs/record-schema.md, docs/fast-gate-adoption-prompt.md, docs/api/README.md, docs/skins/README.md, docs/automated-tests/README.md). Cite by path plus symbol, or pin as Repo@<sha>:path:line. This matters for ISS-LK130's new adoption-prompt sections and for releasing.md entries.
(5) The shipped-payload British-spelling case now also reads every LibKa0s/media/**/*.md.

RELEASE (LK-REL-129): README now names standard v2.128.0. That version is on WowAddonStandards' feat/2026-12-08-collection-sweep (df3839f), not master; re-check step 7 against the sibling at tag time. The README module table already links the 14 new docs; the remaining moved majors still need their links moved at step 7.

M6 ADOPTERS: re-vendor and re-pin any suite that pins the moved minors listed above, or KIT_VERSION at 71 (now 72). No member, signature or floor moved, and colon calls work unchanged. Per LKA-1, the sweep's declines go to Ka0sAddonsCommonTasks docs/2026-12-08-COLLECTION_SWEEP/DECLINES.md (owner-directed run register), not GitHub issues. Owed outside this repo, not done here: the dev-copilot plugin's wow-revendor-libka0s skill text ('Declines are filed as GitHub issues') should gain the same owner-directed register option.

No exception rows were written to plan-data/exceptions/LibKa0s.tsv.

## P2-records

Items: LKA-14:committed, LKA-15:committed, LKA-16:committed, LKA-6:committed

Release step (LK-REL-129):
(1) The release bundle must be taken with tests/_kit/run-automated-tests.sh --release 1.129.0 on a clean tree. Its ANALYSIS.md must name the seven-tag gap: v1.73.0, v1.75.1, v1.75.2, v1.92.0, v1.93.0, v1.94.0 and v1.124.1. That is the rest of LKA-14 and is now written into step 7 of docs/releasing.md.
(2) Name every future branch feat/<date>-<topic> (LKA-15).
(3) CHANGELOG v1.129.0 now has two new sections: 'Records (LKA-14, LKA-15, LKA-16)' and 'CLAUDE.md is a working brief (LKA-6)'.

P3-bands (LKA-2 to LKA-5) needs to know:
(1) CLAUDE.md's '### Files over the 1500-line cap' is now short. It keeps one line per band file, measured 2026-12-08, as path, LOC, ruling, seam and trigger. Fired triggers are marked as fired but not ruled: Skin 1121 > 1100; IconBrowser 1205, both halves (#128); test_media 1117, both halves (#128); WaypointArrow, the minor half; ForeverDB, the minor half.
(2) Register rows 7 and 8 now carry only current state. Row 8 says Skin's trigger fired on 2026-11-08 and that the ruling is the owner's. When LKA-2 re-rules or peels Skin, update row 8 and the band line.
(3) All history goes to docs/measurements.md, appended under a dated heading. It must never go back into CLAUDE.md.
(4) A new test, test_register.lua's 'CLAUDE.md stays a working brief', fails if CLAUDE.md reaches 40,000 bytes or any non-table line exceeds 400 characters. CLAUDE.md is at 37,864 bytes now, so about 2 KB of headroom.
(5) The band must stay prose, not a table, because test_layout_cap reads backticked-path table rows under that heading as census rows.
(6) RESULTS.md Disposition cells still cite 'CLAUDE.md's band census'. That census still exists (the band list), so the citations resolve. LKA-5's rewrite of those cells is still owed.

M6: nothing to adopt; no API changed.

## P3-bands

Items: ISS-LK128:committed, LKA-4:committed, LKA-2:committed, LKA-3:committed, LKA-5:committed

RELEASE (LK-REL-129):
- The IconBrowser key is 1.3.4.1: IconBrowserSources 1, IconBrowserWindow 3, IconBrowser 4, IconBrowserLease 1.
- The current doc is docs/api/IconBrowser/version-1.3.4.1-docs.md. It replaced this branch's unreleased 1.3.4 doc and manifest, which no longer exist.
- If a later package (LIB-ORB-17, LIB-QCS-15) edits IconBrowser.lua, its minor stays at 4. Those packages edit the 1.3.4.1 doc in place and re-run lua tools/gen-api-members.lua.
- Regenerating RESULTS.md at the release run should drop the band rows for test_media, test_feed_style and test_verdict_kernel (all now under 1000). It carries the other dispositions forward.
- Check these triggers against the release's own changes:
  - Skin 1200 lines (LIB-TC-35 adds Escape).
  - ForeverDB 1200 lines, or the next minor that adds a public member. LKA-21 adds only a reason string, so it should not fire.
  - Sim 1100 lines, or the next minor that adds a public member. LIB-ABT-13's panel notification may add a member: if it does, peel the sample-people section or re-rule the Sim cell in that commit.
  - IconBrowser 1150 lines, or the next IconBrowser minor that adds a function.
  - SkinPaint 1050 lines, or the next minor that adds a function (that change peels first).
  - OptionsSkinPicker 1400 lines.
- The band rulings now live only in the Disposition cells of docs/automated-tests/RESULTS.md. CLAUDE.md register rows 7 and 8 name their members only.
- docs/releasing.md step 2 now names LEASE_MINOR in IconBrowserLease.lua.

M6 ADOPTERS: no source change and no API change (IB.Resolve, IB.Lease, IB.FALLBACK_ICON and IB.ValidFileId are the same members). Test harnesses that hand-type the library's file list must add "libs/LibKa0s/IconBrowserLease.lua" right after IconBrowser.lua in the re-vendor commit:
- LootHistory tests/test_libka0s.lua (list near :214-219). Also change tests/test_libka0s_releases.lua:842 from assertEqual(IconBrowser, 3) to IconBrowser 4 and IconBrowserLease 1.
- LibKa0sSkinTester tests/loader.lua:121-123. Its test_harness.lua requires the same order as the XML.
- PremadeGroupsFilterExtension tests/loader.lua:111-113.
- WhatGroup tests/loader.lua:199-201.
- OutfitterReborn tests/run.lua:37 required-files list: add "IconBrowserLease.lua".
Any suite pinning LibStub("LibKa0s-IconBrowser-1.0").MODULES should expect { IconBrowserSources = 1, IconBrowserWindow = 3, IconBrowser = 4, IconBrowserLease = 1 }. Nothing to adopt and no DECLINES row.

## P4-testkit

Items: LIB-DW-18:committed, LIB-ORB-3:committed

Release: no payload minor moved. Kit revision 72 now covers LKA-7 + LIB-ORB-3 + LIB-DW-18, and CHANGELOG has the section "Test kit: a cheaper M.__fire, and one-way registrations recorded (LIB-ORB-3, LIB-DW-18)" under v1.129.0 unreleased. Every test-only re-vendor adds the new members (copy tests/_kit whole).

New kit API, both since revision 72:
- M.__hooks(): returns { kind = "hooksecurefunc"|"HookScript", target, name, fn } rows in install order. target is nil for hooksecurefunc("Global", fn). The result is a copy.
- M.__fireHooks(filter, ...): returns the number of hooks that ran. filter is nil (all hooks), a hooked-name string, or a table { target=, name=, kind= } whose given fields must all match. A HookScript hook is called fn(frame, ...). A hooksecurefunc hook is called fn(...) with the arguments verbatim, so the caller passes a method's receiver. Only the hook runs, never the original or the chained script. Errors are not caught.
- If a suite assigns its own m.hooksecurefunc, it replaces the recorder and those hooks are not listed.
- The recorder adds one small table per HookScript or hooksecurefunc call. A consumer whose perf scenario installs hooks on a hot path may see a slight allocation rise.

M6, DropWatcher DRW-20: in tests/test_disabled.lua case 3, after the event loop:
  assertEqual(m.__fireHooks("NotifyInspect", "party1"), 1)
  m.activeLootRolls = { 11 }; assertEqual(m.__fireHooks({ target = m.GroupLootFrame1, name = "OnShow" }), 1); m.__fireHooks({ target = m.GroupLootFrame1, name = "OnHide" })
then assert #m.__svWrites()==0, #m.prints==0, #m.__shownFrames()==shownBefore. Red-under line: drop `if stoodDown() then return end` from modules/RollPopup.lua onShow. The NotifyInspect hook is only recorded if the mock defines NotifyInspect, because core/Compat.lua:413 guards `hooksecurefunc and NotifyInspect`.

M6, OutfitterReborn: re-vendor tests/_kit whole in its own commit. Then re-measure and re-pin the equipPlan / triggerFanout ceilings downward in tests/perf.lua (today 240000 / 109500), and record the new figures in docs/performance.md. LibKa0s's own offline perf scenarios that fire through M.__fire may also measure lower at the release bundle.

## P5-core-widgets

Items: ISS-LK132:committed, ISS-LK131:committed

RELEASE: the CHANGELOG v1.129.0 block now names Core 21.3 (CorePixel 3), Widgets 32.4.7.19.3.8.8.8.4.2.3 (Widgets 32, WidgetsDragPlace 3) and IconBrowser and others as before. The docs/api/README.md rows are marked "v1.129.0 (unreleased)" and need dating at release. No NEEDS_* floor rose. Widgets.lua and WidgetsDragHandle.lua are each at 999 lines, one under the 1000-line trigger; the next Widgets change must peel the search box (its named seam) or be re-ruled. docs/api/CONSUMERS.md was not touched; #129 should list the new surfaces with their adopters (Core.PixelStop and Core.RefreshPixels: TradeCraft, PGFE; Footer opts.pixelStopAt: TradeCraft; place.width: AuraMaster). Not done from the design: the comment edit in SkinPaintExtras.lua, skipped because it would have forced an EXTRAS_MINOR bump (and so a new Skin key) for a comment alone. No kit change was made: the fake non-owned ProfessionsFrame is built inside each suite, not as a kit helper.

M6 ADOPTERS:
(1) TradeCraft, hardening only. Its deviation row was already retired at v0.2.0 M3, so there is no row to retire. In core/WidgetsSetup.lua NS.MakeFooter, use `NS.Widgets.Footer(parent, { owner = addonName, pixelStopAt = parent })`. In tests/test_tree_chrome.lua:517-518, assert `Core.__pxStops[RT.Frame()] == true` instead of the UIParent post-hook. Add the tests "tree chrome: the Footer's pixel watch stops at our window (LibKa0s#132)" and "shopping window: the Footer's pixel watch stops at our window", each a snapshot of rawget(UIParent,"SetScale") before and after. Docs to update: taint.md (the walk is window-only; the one Blizzard touch is the UIParent OnSizeChanged HookScript; #132 shipped), smoke TREE-20 ("stops at our window"), and the TreeChrome header.
(2) PremadeGroupsFilterExtension (recommended; if declined, record it in DECLINES.md). In modules/Panel.lua, right after CreateFrame(... FRAME_NAME, dialog) and BEFORE the body or any Dropdown is built: `local Core = LibStub("LibKa0s-Core-1.0", true); if Core and Core.PixelStop then Core.PixelStop(f) end`. Call `Core.RefreshPixels()` where it re-reads the dialog's docked scale. Fix tests/wow_mock.lua:279 so SetScale is a shared method; until then a key-diff test passes no matter what.
(3) AuraMaster: add `width = function() return container.stripExtent and container.stripExtent.span end` to the place spec (modules/Anchors.lua:763-766). Delete extentWidth and `ext.GetWidth = extentWidth` but keep ext.span. Gate canPlaceStrip on `WidgetsDragPlace >= 3`. Rewrite the comments at :1047-1056 and :1210-1213. Add tests for the overhang and for "no GetWidth override" (`rawget(inst.stripExtent, "GetWidth") == nil`).
Other spec.place hosts owe nothing (record as DECLINES.md rows).

API NAMES:
- Core.PixelStop(root) -> root|nil (dot or colon call)
- Core.RefreshPixels()
- Core.__pxStops, a weak table
- internal __WatchPixels(frame, stopAt) and __PixelBackdrop(frame, stopAt)
- Widgets.Footer opts.pixelStopAt
- internal __pixelEdged(f, stopAt) and __pixelLine(tex, holder, horizontal, n, stopAt)
- place.width
- handle.__appliedWidth (internal)

A host suite that pins CorePixel 2, Widgets 31 or WidgetsDragPlace 2 must re-pin.

## P6-options

Items: ISS-LK127:committed, ISS-LK133:committed, LIB-LKST-17:committed, LIB-PCS-25:committed

RELEASE STEP:
- The branch's unreleased Options doc is now docs/api/Options/version-40.5.47.3.7.2.9.18.3.1.4.21.1.13.7.5.8.8.12.2.1.2.5.1-docs.md. Re-key it again if any later package moves another Options file.
- Verdict doc is now version-4.1.1.1.1.1.1.1.1.2.3. Callout has a new doc, 7.1.1.7 (7.1.1.6 is superseded).
- The kit 72 docs and both kit READMEs now describe flush_notes.lua.
- OptionsWidgets.lua is at 1250 lines. Its RESULTS.md cell was re-ruled 2026-12-08 to a trigger of 1300 lines or the next maker; the seam is still the choice grid.
- OptionsSkinPicker.lua is still 1399 against its 1400 trigger and was not touched.
- Options.lua is 1285 lines; its trigger (next member or 1400) did not fire.
- docs/api/CONSUMERS.md (LK-129: TextRow consumer count) and docs/adoption-prompt.md (LK-130: gapBelow/gapAbove line) were not edited.
- Visible pixel changes: VerdictSettings note gap 6 -> 8; new 8px gaps under the Callout sample line and under the Skin tab's skin note.

M6 ADOPTERS:
(1) ISS-LK127, 13 addons (site list in inputs/issue-LK-127.md). No new member binding.
- First write a red case: assertEqual(#T.flushNotes(ctx.scroll), 0) (optional args: allow set, isSpacer predicate).
- Then change each site to O.TextRow(ctx, text, { gapBelow = true }) and delete any hand-written AddSpacer(scroll, O.ROW_VSPACER) it replaces, so the gap does not double.
- Use O.Section(ctx, label, { gapAbove = true }) in place of a copied 10 or a hand-set ctx.lastGroup.
(2) ISS-LK133:
- TradeCraft: list.elsewhere tooltip becomes a function. Add a pure NS.Holdings:Current() so hovering arms no holdings bump. Host schema tests must accept a function answering a non-empty string.
- ItemSearch: waypoints tooltip = function() return BASE .. " " .. L["Now: %s."]:format(WP.MethodLabel(WP.Method())) end.
(3) LIB-LKST-17, LibKa0sSkinTester: in modules/ShowroomControls.lua, acquirePicker becomes
  local O = LibStub("LibKa0s-Options-1.0", true); return O and O.CreateMediaPicker and O.CreateMediaPicker(kind, { lazy = true, ace = AceGUI })
  Proof: grep '__createLazyMedia\|__MediaWidgetType' modules/ comes back empty.
(4) LIB-PCS-25, 14 addons with NOTICE_RETRY in core/SkinSetup.lua: AuraMaster, BankLedger, CombatTrail, ConsumableMaster, DpsRace, KickCD, LootHistory, MultiMeters, OutfitterReborn, PanelMaster, PartyFrameEnhanced, PrettyChat, QuickComms, WhatGroup. Adoption snippet:
  local notice
  function NS.MaybeShowSkinNotice()
    local O = NS.Helpers
    if not (O and type(O.SkinNoticeArm)=="function" and noticeGlobal()) then return nil,"unavailable" end
    notice = notice or O.SkinNoticeArm(NS.SkinPickerSpec, noticeStore, { isStoodDown = NS.IsStoodDown })
    return notice.Ask()
  end
  function NS.CancelSkinNoticeRetry() if notice then notice.Cancel() end end
Option keys: isStoodDown, retry (default 5), schedule(delay, fn) -> handle, cancel(handle).
- QuickComms keeps its AceTimer: schedule = function(d, fn) return NS.addon:ScheduleTimer(fn, d) end, cancel = function(h) NS.addon:CancelTimer(h) end.
- LootHistory: schedule = NS.After, or the default timer with notice.Cancel() called from NS.StandDown.
- AuraMaster keeps offerTimer and calls notice.Cancel() in NS.CancelSkinOffers.
- Ask answers "standdown" while stood down (it still records a notice another addon claimed). A retry that fires while stood down does nothing.
- Per the owner's ruling, a decline goes in that addon's docs/ARCHITECTURE.md ## External dependencies, not a GitHub issue.

## P7-iconbrowser

Items: LIB-ORB-17:committed, LIB-QCS-15:committed

API names: IconBrowser Browser:Open(req) accepts req.fileIdOnly (boolean). Browser:State() returns a new fileIdOnly field. New spec fields on IB:New / IB.Lease are onPickerOpen(swatch) and onPickerClose(swatch). trackPicker and releasePicker are kept for hosts that have not moved, but they are now discouraged: if a host passes trackPicker, the browser does no tracking of its own and calls onPickerOpen/onPickerClose never. OptionsIconChooser minor 2 adds no new member. A fileIdOnly row now sends fileIdOnly = true in its Open request.

Release step: the IconBrowser key stays 1.3.4.1. The Options key is now 40.5.47.3.7.2.9.18.3.1.4.21.1.13.7.5.8.8.12.2.1.2.5.2. CHANGELOG has the entry 'The icon browser: a FileDataID-only request and a pool-safe swatch picker', and the Versions line names OptionsIconChooser minor 2. LibKa0s/IconBrowser.lua is now 1104 lines. That is under the 1150-line trigger in its RESULTS.md cell. I read the cell's other clause, 'next IconBrowser minor that adds a function', as not fired because the minor is still 4. The release should confirm or re-rule that reading.

M6 OutfitterReborn, C-001b: in modules/IconBrowserSetup.lua, DefaultOpener should set req.fileIdOnly = true before lease:Open(req); the chooser row in settings/OutfitWindow.lua already sends it because it has fileIdOnly = true. Then delete the glyph-refusing onChoose wrapper and its L line 'The default outfit icon takes a game icon; a glyph is not kept'. Gate on (IB.MODULES.IconBrowser or 0) >= 4. Add a test that the glyphs tab is not offered for that request (b.byKey.glyphs == nil).

M6 QuickComms, QC-40: in settings/IconBrowser.lua, remove trackPicker and releasePicker from B.Lease's IB.Lease spec. Then remove Ed.TrackPicker's HookScript in settings/Editors.lua (and Ed.ReleasePicker if nothing else uses it). The library now hides the picker its own swatch opened. If QuickComms still needs to know who owns the picker, pass onPickerOpen = function(s) ... end and onPickerClose = function(s) ... end. Re-pin MODULES.OptionsIconChooser to 2 in any host suite that pins it.

## P8-majors-a

Items: LIB-ABT-6:committed, LIB-PCS-10:committed, LIB-ABT-13:committed, LIB-RNG-3:committed, LIB-CM-17:committed

RELEASE: CHANGELOG v1.129.0 now has four new sections: 'The perf-hold refusal (LIB-ABT-6, LIB-PCS-10)', 'The step window says when it is shown (LIB-ABT-13)', 'A pinned step panel, said in the descriptor (LIB-RNG-3)' and 'The change gate counts what it held back (LIB-CM-17)'. The versions line now includes Sim key 7.3.12.5 (Sim 7, SimPanel 12, SimPanelRender 5) and DebugLog key 24.17.2.5 (adds DebugLogGates 2). Sim.lua is 1050 lines, under its 1100-line trigger. Only descriptor fields were added, not public members, so its 'next Sim minor that adds a public member' clause has not fired. The preview re-look (releasing.md step 5) applies because Sim and SimPanel moved. No host behavior changes unless it adopts. Suites pinning MODULES.Sim=6, SimPanel=11, SimPanelRender=4 or DebugLogGates=1 must re-pin to 7/12/5/2.

SLASH (M6: AbsorbTracker, PrettyChat):
- New API: descriptor isPerfHeld = function() -> bool. Lib-level: lib.PERF_HELD_LINE = "Not available during a performance capture." and lib.STRINGS.PERF_HELD, the same string as a locale key (a host L.PERF_HELD overrides it). New instance member: Sl:PerfHeldLine().
- Stub warning: Sl:PerfHeldLine is a new INSTANCE member. A by-name Slash stub checked with Kit.assertSurfaceParity must add it or list it in ignore at the re-vendor.
- AbsorbTracker settings/Slash.lua: isPerfHeld = function() return NS.lifecycle:IsHeld("perf") end
- PrettyChat settings/Slash.lua: isPerfHeld = function() return NS.Lifecycle:IsHeld(NS.HOLD_PERF) end
- Step-7 test in tests/test_disabled.lua: enable, take the perf hold alone, dispatch a feature verb (/at lock, /pc test). Assert exactly one line equal to PERF_HELD_LINE, no DisabledLine match and no SavedVariables write. Pin with T.assertLibraryConstant(line, "LibKa0s-Slash-1.0", "PERF_HELD_LINE").

SIM onShown (M6: AbsorbTracker):
- modules/Sim.lua: add onShown = function() Host.RefreshPage() end to the Lib:New panel table.
- Then delete Host.PANEL_NAME, Host.HookPanel and the NS.Sim.ShowPanel wrapper.
- Proof: rawequal(NS.Sim.ShowPanel, <the instance's original>), and one page refresh per show and per hide.
- Sim 6 raises at New on an unknown panel key, so adopting needs the v1.129.0 payload.

SIM close (M6: RangeMaster, KickCD):
- Add close = false to the Lib:New descriptor's panel table.
- RangeMaster modules/Sim.lua: delete PANEL_NAME, pinPanel and its calls in prepare and OnStop.
- KickCD modules/Sim.lua: the same deletion (its frame.closeButton sites are near lines 381 and 400).
- Behavior change to tell them: close is fixed per instance, so the idle panel from the bare sim verb is pinned too and closes through the host's toggle or HidePanel.

DEBUGLOG (M6: ConsumableMaster):
- core/DebugLogSetup.lua: pass unchangedSuffix = true to lib:New.
- Replace the three Q.Changed/Q.Suffix callers with plain DebugChanged calls:
  - KCM.DebugChanged("calc", "Calc", "%s", summary)
  - KCM.DebugChanged("scan", "Scan", ...)
  - KCM.DebugChanged("oversize:"..catKey, "Macro", fmt, ...)
- traceBodyFits calls KCM.DebugForget("oversize:"..catKey).
- Delete KCM.DebugQuiet and its three Reset() calls in DebugLogSetup.lua.
- Wording changes from "pass(es)" to "pass"/"passes", so tests/test_debugcoverage.lua's pins move. Every other DebugChanged line in that instance also gains the suffix after held passes.
- The constant is lib.UNCHANGED_SUFFIX_FORMAT = " (after %d unchanged pass%s)".
- No new instance member, so DebugLog stubs need no change.

## P9-majors-b

Items: LIB-IS-43:committed, LIB-TC-35:committed, LKA-21:committed, LKA-20:committed, LKA-24:committed, LKA-23:committed, LKA-22:committed, LKA-25:committed

RELEASE STEP:
- Five new or superseded API docs were written this package: TooltipBlock/version-2, ForeverDB/version-6, Recipes/version-2.1.1, Feed/version-5.8.8.3.3.3, Toast/version-5. Skin 19.1.28.11.20.19.2.1.21.1.4.10, Core 21.3 and Widgets 32.4.7.19.3.8.8.8.4.2.3 were edited in place (still unreleased).
- README.md's module table links stale or dead doc versions. Fix these at step 7: DebugLog version-24.17.1.5 (file renamed, link is dead), Options 40.5.46..., Verdict 4.1.1.1.1.1.1.1.1.2.2, Sim 6.3.11.4, Callout 6.1.1.6, plus TooltipBlock 1, ForeverDB 5, Recipes 1.1.1, Feed 3.5.4.1.2.1 and Toast 4. Not touched here.
- RESULTS.md band cells still show the old measured sizes: Skin.lua is now 1144 (trigger 1200), ForeverDB.lua 1133 (trigger 1200 or a new public member; none added).
- FeedRow.lua, Core.lua and WidgetsDragHandle.lua are each exactly 999 lines. Any further line in any of them enters the 1000-line band and needs a ruling.

M6 ADOPTERS:
- TradeCraft (LIB-TC-35), core/SkinSetup.lua: `function NS.SkinEscape(token, text) if NS.Skin and NS.Skin.Escape then return NS.Skin.Escape(token, text) end <keep current body as library-absent stub> end`. The lib-level form is `LibStub("LibKa0s-Skin-1.0"):Escape(token, text, owner)` (owner last; a dot call works too). Output is byte-identical to NS.SkinEscape, so test_skinsetup's expectations hold.
- TradeCraft (LKA-21), modules/Classify.lua: once vendored, may drop its own 'Refused in combat (the load is a 12 MB hitch)' guard around the first ForeverDB lookup. Any host should read Available() returning false, "combat" as 'ask again later', not 'absent'. It is never cached.
- ItemSearch (LIB-IS-43): re-vendor, re-run tests/perf.lua and compare itemSearchTipWarm minus tooltipFillOnly in one run against the recorded 0.2571 / 0.0052 ms. Then take an in-client tooltip capture with /dev-copilot:wow-perf-analysis. A suite pinning MODULES.TooltipBlock=1 re-pins to 2.
- Loot History (LKA-24/LKA-23): live-client smoke check. A highlighted toast at style.glowThickness = 4 should show no bright corner dots. At glowIntensity = 0 the glow holder is now hidden and the clock sleeps.
- Recipes (LKA-20): empty answers are fresh tables. A host comparing two empty answers by identity should use #t == 0.
- Suites that pin old minors re-pin: TooltipBlock 2, ForeverDB 6, Recipes 2, FeedRow 8, Toast 5.

No exception rows were written.

## P10-export

Items: ISS-LK122:committed

API (docs/api/Export/version-1.1-docs.md is the contract): LibStub("LibKa0s-Export-1.0") gives Serialize(data, format, opts) -> text, info. info = {tables, rows, cells, secrets}. The other members are Cell(v) -> text, wasSecret; Plain(s); IsBook(data); FORMATS {csv,tsv,markdown,text}; FORMAT_LABEL {csv="CSV",tsv="TSV",markdown="Markdown",text="Plain text"}; Window(descriptor) -> handle or nil; WINDOW {WIDTH=372,TITLE_H=30,ROW_H=24,GAP=8,PAD=16,TOP=40,HEIGHT=182,SHORT=150}; WINDOW_STRINGS {title,dataSet,format,button="Export to %s"}. Serialize opts are raw (default true for csv/tsv), eol (default CRLF for csv, LF otherwise), header, layout ("blocks"|"sections"), sectionLabel ("Section") and maxWidth (60, floor 4). A column is {key,label,export=fn(row),text=fn(row),raw=fn(row),rawLabel,align="RIGHT"}. The cell comes from export, else text (Plain-stripped), else row[key]. A table is {title,columns,rows} and a book is {title,tables}. An unknown format, wrong data, or mismatched sections column keys raise at the call. Descriptor fields are addonName (required), name (default addonName.."ExportWindow"), copyName (default ..ExportCopyWindow), copyTitle, font, fontSize, anchorTo, isLocked, strata="DIALOG", makeButton(parent,text,w,h,onClick,icon), onShow(frame) (called on every Open before Show), onHide(frame) (called after Widgets.CloseMenu), onExport(info + {format,dataset,chars}, never the text), formats and strings. View fields are title, datasets={{key,label,get}}, default, formats, opts and anchorTo. Handle methods are Open(view) -> true | false,"view"|"widgets" (nothing is built without Widgets.Dropdown/CopyWindow), Hide, Export(key,format) -> text, GetFrame, GetCopyWindow and GetChoice. A host button gets icon "spreadsheet"; its label goes to btn.text:SetText when present, else btn:SetText; btn.icon is shown for csv/tsv only. Frame fields are title, titleBar, dataset, format, button, closeButton and headerButtons. Departures from the design note: the text ellipsis is "..." (the prose gate forbids U+2026); a markdown table always keeps its header; every format ends every line in eol. LootHistory M6 adoption snippet: NS.ExportWindow() = Export.Window{addonName=addonName, name="LootHistoryExportWindow", copyName="LootHistoryExportCopyWindow", font=NS.Constants.FONT_MONO, anchorTo=function() return NS.Browser:GetWindow() end, isLocked=function() return NS.Browser:IsLocked() end, makeButton=function(p,t,w,h,cb,icon) return NS.Browser.MakeFlatButton(p,t,w,h,cb,{icon=icon}) end, onShow=function(f) NS.Browser:ApplyChrome(f) end, onHide=<ledger-reset re-offer>, onExport=<debug line>}. E:CSV(records) = Export.Serialize({columns=<{key=h,label=h,export=fn}>, rows=records}, "csv"); this matches the old header bytes for LH's plain labels, and the goldens must stay green. Give History formats={"csv","tsv"}. A degraded install prints LIBKA0S_MISSING when Open returns false. A consumer harness that hand-types the library's file list must add Export.lua and ExportWindow.lua after WidgetsDragPlace.lua. A library-absent stub owes the nine members in members-1.1.json. For the release step: docs/api/CONSUMERS.md was NOT edited, because it is a stamped, generated census. The Export row lands at its next run, and releasing.md's Consumers table carries an Export row saying "none yet". README's DebugLog table row still points at 24.17.1.5 (pre-existing drift from another item, left alone). The DECLINES.md rows for BankLedger and MultiMeters are listed in inputs/issue-LK-122.md for the M5/M6 lead to add. Smoke S-EXP-3 and S-EXP-4 (whether pipes and tabs survive the EditBox) still need in-game verification before the release notes promise Markdown or TSV.

## P11-docs

Items: ISS-LK130:committed, LKA-17:committed

Release (LK-REL-129): adoption-prompt.md now has a gate. tests/test_versioning.lua is red if a registered major has no row between <!-- majors-index:start --> and <!-- majors-index:end -->, if a row's Contract cell is not exactly [`api/<Folder>/`](api/<Folder>/), or if its Since is not a '## vX.Y.Z — ' CHANGELOG heading. Export's row says Since v1.129.0, which works against the 'unreleased' heading and keeps working once the heading is dated. Any new major also needs an index row and an entry under 'The majors shipped after v1.78.0' (releasing.md step 3). Members added after this commit should get a row in 'Members since v1.78.0 in majors you already wired', though that is the reviewer's call and no test checks it. M7 (ISS-LK129): the thinly-consumed section points at docs/api/CONSUMERS.md as the live census and says LibKa0s#129 re-runs it over 21 roster addons. Once the census is re-stamped, either replace the v1.67.0/v1.75.0 figures or leave them marked as history. M6 adopters and re-vendor sessions can use the index's 'Do not hand-roll' column as their candidate list. The v1.129.0 members it names (exact API): place.width = n|fn (WidgetsDragPlace); Core.PixelStop(root), RefreshPixels(), Footer(parent, { pixelStopAt = frame }); O.TextRow(ctx, text, { gapBelow = true }); a row's tooltip/desc as fun(): string?; lib.CreateMediaPicker(kind [, opts]); O.SkinNoticeArm(spec, store, opts); Slash descriptor isPerfHeld; Sim d.panel.onShown(shown) and d.panel.close = false; DebugLog descriptor unchangedSuffix; Skin.Escape(token, text, owner) / S.Escape; IconBrowser req.fileIdOnly, spec.onPickerOpen/onPickerClose; ForeverDB Available() -> false, "combat"; Recipes empty answers are fresh tables (compare #t == 0); Export Serialize(data, format, opts), Cell, Plain, Window(descriptor):Open(view); kit rev 72 M.__hooks()/M.__fireHooks(...). Open follow-up outside this repo: the dev-copilot wow-revendor-libka0s command still files declines as GitHub issues, as the LK-130 design note records.

## M3 review (verdict: pass)

- **NIT-1** The authored Disposition cell for LibKa0s/IconBrowser.lua in docs/automated-tests/RESULTS.md (line 307) says '1205 -> 1052 at minor 4 (v1.129.0)'. That was true at eda5a786, the #128 peel. Later in the same minor 4, 70cd7d20 (LIB-ORB-17 + LIB-QCS-15) took the file to 1104 lines and added functions (notify, useTabs, requestTabs). The trigger ('1150 lines, or the next IconBrowser minor that adds a function') has not fired, because the next minor is 5. The figure the cell gives for v1.129.0 is still wrong. Fix: When LK-REL-129 regenerates RESULTS.md, change the cell to read 1205 -> 1052 at the peel and 1104 after LIB-ORB-17's per-request fileIdOnly and picker seam, both in minor 4. State that the trigger counts from minor 5.
- **NIT-2** CLAUDE.md's 'Out of the band, with a standing trigger' paragraph (around line 183), written by LKA-5, gives LibKa0s/Slash.lua as 922 lines and LibKa0s/DebugLog.lua as 727. Slash.lua is now 958 after LIB-ABT-6's perf hold, and DebugLog.lua is 732 after LIB-CM-17. Both are still under their 1000-line triggers. The figures are stale prose of the kind LKA-5 meant to stop. Fix: At LK-REL-129, update the two figures to 958 and 732, or drop the sizes and point at RESULTS.md, as LKA-5 intended.

## Release (LK-REL-129)

Gate: PASS. The release run is docs/automated-tests/20261208-174215/manifest.json at 06292add, the parent of the tagged commit. release=1.129.0, git.dirty=false. Lint pass (0/0 in 483 files). Tests pass (6187 passed, 0 failed, 4 skipped, 6191 total). Complexity pass with 0 functions over CCN 15 (max 15, 0 blind, 0 crashed). Perf was skipped and not measured because the repo has no tests/perf.lua. That is the standing recorded hole in the gate, not a pass. ANALYSIS.md is present, the release-gate line and the 'Preview and simulation re-look' line are inside the v1.129.0 CHANGELOG block, and grep -l '"release": "1.129.0"' finds both 1.129.0 bundles, this one among them. The first release run (20261208-173207 at 4819cd20) failed the gate with 5 functions over CCN 15. All five came from this release, so they were fixed and the run repeated.

Repo /mnt/d/Profile/Users/Tushar/Documents/GIT/LibKa0s. Tagged v1.129.0 (annotated tag object a47890cf72e870806e9f00f348045ffe8e24dbce). It points at the record commit 1e8cca1116748ae4ace9700e4b81724cdaca6628, as docs/releasing.md says ('tag the second commit'); v1.128.0 was cut the same way. The merge commit d0e4d0931eb8991bcc8d2a5698ba78f2e3bb747b (--no-ff, both trailers) has a tree identical to the tagged commit. Pushed master, the tag, and the run branch, which was fast-forwarded to master for M7. Before merging, origin/master was e61a8c7c, this branch's base, so it had not moved.

Commits added on the branch:
- 4819cd20 LK-REL-129, steps 4 to 7 (version lines):
  - CHANGELOG heading changed to '## v1.129.0 — 2026-12-08' and the provisional note dropped.
  - docs/releasing.md: repo semver row and provenance template moved to v1.129.0, and step 8's v1.129.0 paragraph now describes the whole release.
  - README.md: ten stale 'Current version' cells corrected (TooltipBlock, ForeverDB, Recipes, Verdict, Toast, Feed, Callout, DebugLog, Options, Sim), and the kit sentence now reads v1.129.0 / revision 72.
  - '(unreleased)' removed from every v1.129.0 API doc, docs/api/README.md and the testkit 71 doc.
  - docs/test-cases.md regenerated; nothing changed.
- a152fd62: frozen record of the failed first release run (20261208-173207), with its ANALYSIS.md and the RESULTS.md dispositions.
- 06292add LK-REL-129: split the five functions under CCN 15 with no behavior change. These are Sl.OnSlash, Browser.Open, Kit.flushNotes, M.__fire and the band case in tests/test_register.lua. tests/_kit was re-synced and a CHANGELOG entry added. No minor or kit revision moved again: Slash 24, IconBrowser 4 and kit 72 were already this release's bumps.
- 1e8cca11: the release record (bundle 20261208-174215, ANALYSIS.md, RESULTS.md row, release-gate and preview re-look lines).

Step 8 (re-vendor every consumer) was not done here. That is recorded in the ANALYSIS.md Actions and in the commit message as the sweep's M6. Hosts affected by the preview re-look, for step 8: AbsorbTracker, RangeMaster and KickCD.

One item for the owner: the README's standards pointer v2.128.0 matches the sibling WowAddonStandards checkout. However, v2.128.0 exists only on its unmerged and unpushed branch feat/2026-12-08-collection-sweep at 14ac08b; WowAddonStandards master is still v2.127.0. The tagged LibKa0s names a standard version that is not yet on that repo's master until it is merged.

A small slip stays in the frozen first bundle's ANALYSIS.md: it says a Widgets.lua move came from LKA-7. The next bundle's ANALYSIS corrects it, as the never-edit-a-bundle rule requires.
