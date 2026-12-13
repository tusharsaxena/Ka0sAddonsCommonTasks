# M1 (LibKa0s v1.132.0): what each consumer owes, from the release agent (LK-TAG)

## LK-TAG: LibKa0s v1.132.0 is released and tagged locally

The work is on `feat/2026-12-13-issue-batch` in /mnt/d/Profile/Users/Tushar/Documents/GIT/LibKa0s. The local annotated tag **v1.132.0** points at commit **0c70eaf4**. The tree is clean. Nothing was pushed, merged or written to GitHub, and no addon repo was edited.

**Commits.** There are two, because `docs/releasing.md` step 7 asks for two: the release, then its record, with the tag on the record.
- `9371f3da` "LK-TAG: v1.132.0"
  - `CHANGELOG.md`: the heading is now dated `## v1.132.0 — 2026-12-13` and the version block is written.
  - `docs/releasing.md`:
    - the Repo semver row and the provenance template now read v1.132.0;
    - step 8 has a new v1.132.0 note on what consumers owe.
  - `README.md`:
    - the standards pointer is now v2.131.1;
    - the kit line says "v1.132.0 carries revision 75";
    - the module table links the current documents for Skin, Widgets, Options, Perf and Sim. Three of those links were already stale before this release.
  - The new OptionsTabs document's "(v1.132.0, unreleased)" is now "(v1.132.0)".
  - `docs/test-cases.md` needed no change; regenerating it gave identical output.
- `0c70eaf4` "LK-TAG: v1.132.0's release record (bundle 20261213-225640, ANALYSIS, RESULTS row, release-notes line)"
  - `docs/automated-tests/20261213-225640/`: the bundle from `tests/_kit/run-automated-tests.sh --release 1.132.0`, run on the clean tree at 9371f3da, plus its `ANALYSIS.md`.
  - The new `RESULTS.md` row.
  - The Release gate line and the Preview and simulation re-look line ("Current") at the end of the CHANGELOG block.

**Tag preconditions, read from the manifest.** Release is 1.132.0, the tree was clean (dirty false), and the sha is 9371f3da, the parent of the tagged commit. Lint, tests and complexity all pass with 0 complexity warnings; perf was skipped because the repo has no `tests/perf.lua`. `ANALYSIS.md` is present.

**Version block (CHANGELOG.md):**
> Versions in this block: `LibKa0s-Options-1.0` key **41.5.48.4.7.2.9.19.3.2.4.22.3.13.7.5.8.8.13.3.1.2.5.2** (OptionsTabs minor 19, OptionsComposeMaster minor 3); `LibKa0s-Widgets-1.0` key **32.4.7.19.3.8.8.8.5.2.3.1** (WidgetsHeader minor 5, and the new WidgetsFramePick minor 1, a twelfth number); `LibKa0s-Skin-1.0` key **19.1.28.11.20.19.2.1.21.1.5.10** (SkinEUI minor 5); `LibKa0s-Sim-1.0` key **9.3.13.7** (Sim minor 9); `LibKa0s-Perf-1.0` key **19.1.1.14** (Perf minor 19); every file not named here at its v1.131.1 minor, and the test kit at revision **75**. One payload file is added (`WidgetsFramePick.lua`, loaded by `LibKa0s.xml` directly after `WidgetsDragPlace.lua`), no major is new, and no `NEEDS_*` floor rises.

Release notes line:
> Release gate (`docs/automated-tests/20261213-225640/`): lint pass, 0/0 in 499 files; tests pass, 6377 tests, 0 failed; complexity pass, 0 over CCN 15. Perf SKIPPED, not measured — no `tests/perf.lua` — so the gate covered three suites, not four.

**Gate:**
- `lua tests/run.lua` (bounded): 6373 passed, 0 failed, 4 skipped, 6377 total. Run before each commit and in the release bundle.
- `ka0s-bounded luacheck .`: 0 warnings / 0 errors in 499 files.
- Complexity: 0 functions over CCN 15. 13 files are in the 1000–1500 band and none is over the 1500-line cap.

**What each consumer must do at the v1.132.0 re-vendor:**
- **Every addon:**
  - Where its tests load library files by name, add `WidgetsFramePick.lua` after `WidgetsDragPlace.lua`.
  - Re-pin any suite that pins OptionsTabs 18→19, OptionsComposeMaster 2→3, WidgetsHeader 4→5, SkinEUI 4→5, Sim 8→9, Perf 18→19 or `KIT_VERSION` 74→75.
  - A stub of the Widgets table by name adds `Fold` and the ten frame-pick members: `FramePick`, `FramePickTarget`, `FramePickStop`, `FramePickActive`, `MouseFocus`, `ResolveFrame`, `FRAME_PICK`, `FRAME_PICK_STRINGS`, `ANCHOR_POINTS`, `ANCHOR_POINT_LABELS`.
  - A stub of the Sim table adds `SAMPLE_YOU`, `SampleYou` and `SampleYouAs`.
  - A suite that counts a Perf report's or start message's context lines counts one more (the new `client:` line). A suite matching the old Forever `who:` line (`Name-`) re-pins it.
  - A suite or smoke row that compares the `lockIsPreview` Lock frame tooltip byte for byte re-pins the new sentence.
  - The whole-folder `tests/_kit/` copy brings kit revision 75 (`Kit.guardRealName`, `Kit.assertNoRealName`, `Kit.REAL_NAME`).
- **Drop Watcher, Party Frame Enhanced, Multi Meters, and whatever the roster-wide grep finds** (`UnitName("player")`, `UnitFullName`, `GetRealmName`, `CharacterKey` on test and sim paths), from LK-138:
  - Draw `Sim.SampleYouAs(nil, <real classFile>, <real specID or tree>)` or `SampleYou()` wherever test or sim data would name the player.
  - Swap only the drawn label. Keep the real name or GUID in "is this me" checks (DW's `[YOU]`; PFE's secure attributes stay as they are).
  - Wrap each fixture case in `T.assertNoRealName(M, fn)`, installed before any code caches `UnitName` or `CreateFrame`.
- **Multi Meters** (LK-137): one `W.Fold` per window replaces `ApplyMinimized`.
  - Fold spec: `header = collapsedHeight`, `body = { body, headerFrame }`, `grip`, `gripShown = not locked`, `get`/`set` through `frame.minimized`, `resize = false`.
  - `onFold` re-pins the anchors, hides the notice and the empty state, and places the test strip and the title.
  - Call `fold:Apply()` where `ApplyMinimized` runs now.
  - Pass `minimize = { fold = fold, shown = showMinimize ~= false }` to HeaderButtons.
  - `ApplyLock` asks `fold:IsFolded()`.
  - Declare the icons `minimise` and `expand`.
- **Aura Master** (LK-FP):
  - Replace `modules/FramePicker.lua`'s overlay with `W.FramePick({ owner="AuraMaster", edge="am.pick", onPick, onCancel, L={PICK, POINT} })`, and drop the leading `"\n"` from its hint.
  - `NamedAncestor`→`W.FramePickTarget(f,{owner="AuraMaster"})`, `Stop`→`W.FramePickStop`, `IsActive`→`W.FramePickActive`; `Compat.GetMouseFocus` may become `W.MouseFocus`.
  - `PickFor` keeps its combat line and container writes.
  - Remove the `OnLooksChanged(paint)` hook, the AM-G5 outline entry and the `DrawEdge` mention, and update the `STRATA.CURSOR` comment.
  - Tests that reach `AuraMasterFramePicker` drive `W.__framePick.overlay` instead: test_anchors, test_framepick, skin_gate, test_disabled, test_debug_coverage.
- **AbsorbTracker #6** (LK-FP):
  - Store `position.relativeTo` as a frame name.
  - Add a typed-name input and a "Pick a frame" button that calls `W.FramePick({owner="AbsorbTracker", onPick})`.
  - Build the point dropdowns from `ANCHOR_POINTS` / `ANCHOR_POINT_LABELS`.
  - Re-resolve the frame with `W.ResolveFrame` on ADDON_LOADED and PLAYER_ENTERING_WORLD, falling back to UIParent.
  - Guard its own `GetPoint` reads and refuse a re-attach in combat.
- **Panel Master #13** (LK-FP, LK-135):
  - Same picker with `owner="PanelMaster"`. For targets that are its own panels, pass `rejectPrefix = {}` or a narrower prefix, plus a cycle guard in `reject`.
  - Re-resolve with `ResolveFrame`; anchor TOPLEFT/BOTTOMRIGHT to the target with the four paddings.
  - Re-pin PANEL-38 to the new Lock frame sentence.
- **PrettyChat (PC-21)** (LK-TABS):
  - Set `muted = not <category enabled>` on each Categories tab in `settings/Panel.lua`.
  - On a `<Cat>.enabled` write, redraw the page structurally, keeping `ctx.activeTab` and the active string selection.
- **Premade Groups Filter Extension** (LK-EUI): no code needed. `S.Checkbox(cb, {borderInset = CHECK_INSET})` gets EllesmereUI's inset border after a `/reload`. The PGFE-28 accent ring and square mark are still PGFE's own work.
- **Every host with a Perf probe** (LK-136): no code needed; captures record `client` from the re-vendor on.

**Left undone or for decision:**
- **Standards pointer:** the README now names v2.131.1, which is only on WowAddonStandards' unmerged `feat/2026-12-13-issue-batch` branch (master is at v2.131.0). If the standard is renumbered before finalize, renumber the README too.
- **Missing record:** `ANALYSIS.md` records that `v1.131.1` was tagged with no release bundle. It is not backfilled, and `docs/releasing.md` step 7's list of tags without a record was not extended.
- **Sim.lua size rule:** LK-138 re-ruled the 1000–1500 band entry for Sim.lua in `docs/automated-tests/RESULTS.md` (re-check now at 1200 lines, or when the next change adds to its sample-people section). That still needs your confirmation.
- **Follow-up issues not filed:**
  - the standalone-windows rule and the per-addon HUD rollout for the minimize mark;
  - the dev-copilot `wow-perf-analysis` wording for the new `client:` line;
  - a LibKa0s issue for the frame picker.
- **Not done:** the consumers re-sweep and `docs/api/CONSUMERS.md` census (releasing.md step 9). The step 8 re-vendors are for the addon-side items.
- **In-game smoke is still owed:** LK-138, PC-21, AT-6 and PM-13 on both clients, and the PGFE EllesmereUI check.
- **Push:** the tag and branch push, and the merge, wait for the owner's go-ahead.

# Independent review (LK-REV)

LK-REV review of the 2026-12-13 issue batch branches: approved after fixes. I found three confirmed defects and fixed all of them. Both gates pass and both trees are clean.

**Commits**
- LibKa0s `af5e44a2` LK-REV: a frame pick always hands the keyboard on; the real-name recorder reaches metatable methods
- WowAddonStandards `287f548` LK-REV: options-ui-§15 quotes LibKa0s v1.132.0's Lock frame preview sentence

I added review notes (`refs/notes/ka0s-review`) on HEAD in both repos. Nothing was pushed, tagged or merged, and I did not write to GitHub.

**Confirmed and fixed**
1. **Frame picker could leave the keyboard swallowed** (`LibKa0s/WidgetsFramePick.lua`, minor 1).
   - Keyboard propagation was turned on only when the overlay was first built.
   - Escape turns it off and hands it back one frame later through `C_Timer.After(0)`. If that hand-back was lost (blocked by combat in that frame), the next pick's overlay ate every key.
   - Fix: `FramePick` now calls `SetPropagateKeyboardInput(true)` at every start.
   - New red-first case in `tests/test_widgets_framepick.lua`.
   - Minor 1 has not been released, so I did not bump it.
2. **Real-name check dropped lines on some host mocks** (`testkit/real_name.lua`, kit revision 75).
   - The recorder called a frame's text method only if it was a raw field; otherwise it just returned the frame.
   - A host mock whose `AddLine` or `SetText` lives on a metatable lost every line while the guard was on.
   - Fix: the method is also looked up through the metatable (under pcall). `restore()` still puts back only the raw value.
   - New red-first case in `tests/test_kit_real_name.lua`. `tests/_kit` re-copied and identical to `testkit/`.
   - Revision 75 has not been released, so I did not bump it.
   - I also updated `docs/api/testkit/version-75-docs.md`, regenerated `docs/test-cases.md` (CRLF), and added a "Independent review of the branch (LK-REV)" section under `## v1.132.0 (unreleased)` in the CHANGELOG.
   - The regeneration also brings in LK-EUI's two cases, which the old list was missing.
3. **Standard still quoted the old Lock frame tooltip** (WowAddonStandards `standards/standards/options-ui.md:435`).
   - options-ui-§15 still quoted the old `lockIsPreview` sentence word for word. LK-135 required the standard to change together with OptionsComposeMaster minor 3.
   - The quote now uses the new wording, and the v2.131.1 changelog entry in `standards/STANDARDS.md` mentions the change.

**Checked, no defect found**
- **Minor bumps:** OptionsComposeMaster 3, OptionsTabs 19, Perf 19, Sim 9, SkinEUI 5, WidgetsHeader 5, WidgetsFramePick 1 (new file), kit 75.
- **docs/api:** a document and members JSON exist for every new composite key.
- **Perf:** reads Compat when it is called, under pcall, and adds no Compat dependency floor. A record written before minor 19 prints as before.
- **Fold:** heights are read through `issecretvalue`. It refuses in combat only for windows that declare secure children. Every host callback runs under pcall.
- **Frame picker:** the outline is four strips and never reads a size. It cancels when combat starts. `GetMouseFoci` exists on Forever too: the Forever globals list does not remove it.
- **Muted tab:** the dim is an alpha change after the label is measured, and a reused tab gets its font reset.
- **SkinEUI:** the per-key filter functions drop values of the wrong type.
- **Sim `SampleYou`/`SampleYouAs`:** argument errors are reported against the caller.
- **US English:** the prose gate passes.

**Dismissed or left as notes (not defects)**
- If a consumer prunes its icons and keeps `minimise` but not `expand`, the minimize button keeps the "−" face when folded. The CHANGELOG adoption note already requires declaring both icons.
- The STD-136 changelog moves v2.131.0 into `standards/CHANGELOG.md`, which is correct.
- **For the release agent:** WowAddonStandards `check-standard.sh` still counts LibKa0s v1.131.1 (31 majors, 113 files). At the v1.132.0 release the file count in library-stack-§7 must go from 113 to 114, because `WidgetsFramePick.lua` is new.

**Gate**
- LibKa0s: `ka0s-bounded lua tests/run.lua` gave 6373 passed, 0 failed, 4 skipped.
- LibKa0s: `ka0s-bounded luacheck .` gave 0 warnings and 0 errors in 499 files.
- The eol test is green (CRLF counts match on every file I touched).
- Line cap: `WidgetsFramePick.lua` is 368 lines and `WidgetsHeader.lua` is 791.
- WowAddonStandards: `scripts/check-standard.sh` passed all checks.

**New public surface:** none (internal fixes only). **Consumer adoption:** nothing beyond what the CHANGELOG already lists for each item.

**Not done:** nothing.
