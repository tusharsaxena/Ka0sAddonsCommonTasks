# L1: LibKa0s settings, windows, charts and kit, and the standard they need

**Goal:** land the kit fix, the shared heatmap, the test/sim marker, the default sentence and the Tool window scale in LibKa0s, with the rows of the Ka0s standard that go with them.

Spec: `../03_SPEC.md` §4.1. Items run in this order, one at a time (one working tree): WS-01, LK-170, LK-169, LK-171A, LK-171B, LK-168, LK-167.

Line numbers were read at LibKa0s `564d94c5` (v1.147.0) and WowAddonStandards `3601228` (v2.151.0). Find by name first.

## Constraints of this lane

**One release.** Everything lands under v1.148.0 (or the next free minor). LK-REL cuts the local tag. No item here tags.

**The release bookkeeping, "RB" below.** Every LibKa0s item does all of this in its own commit:

- [ ] Raise the minor constant of each payload file touched, **once per release**. If an earlier unreleased item already raised it, leave it.
- [ ] Add to the CHANGELOG block `## v1.148.0 — unreleased`. The first item to land opens it, copying the shape of the v1.147.0 block (`Versions in this block:` line, then one `###` section per item).
- [ ] Write `docs/api/<Major>/version-<key>-docs.md` (Status Current, Supersedes, What changed, `Since`). Mark the old one Superseded and add its "Moving to" section. Add the row to `docs/api/README.md`. Run `lua tools/gen-api-members.lua`.
- [ ] If this run already wrote an unreleased document for the major, `git mv` it to the new key and extend it. One release leaves one new document per major (call).
- [ ] Regenerate `docs/test-cases.md` with `lua tests/run.lua --list > docs/test-cases.md`. It already writes CRLF.

The version key is the file minors in the order of that major's `files` in `tests/majors.lua`. The keys given below assume only this lane's changes. Recompute them if another lane has moved the major.

**A new payload file** also needs: a `<Script file="..."/>` line in `LibKa0s/LibKa0s.xml` directly after its major's last file; its name in `files` and a `{ file, minorField, probeField }` entry in `paired` in `tests/majors.lua`; its minor constant in the table and step 2 of `docs/releasing.md`, and the key order in step 3. Open it with the same guard as its siblings (copy `ChartsRender.lua`'s: return when the installed minor is not older **and** the shell minor is the same).

**Running tests.** The kit has no single-suite filter: its flags are `--list`, `--jobs`, `--shard` and `--layout-cap-exempt`. Run everything and filter the output:

```bash
lua tests/run.lua --jobs auto > /tmp/lk.txt; grep -E 'FAIL|passed' /tmp/lk.txt; grep -F '<suite prefix>' /tmp/lk.txt
```

A new suite must be listed in `suites` in `tests/run.lua`, or the inventory check fails.

**The gate, "GATE" below:**

```bash
lua tests/run.lua                                   # 0 failed
~/.claude/dev-copilot/bin/ka0s-bounded luacheck .   # 0 warnings / 0 errors
python3 -m pytest -q tools/seeds                    # passes
bash tests/_kit/run-automated-tests.sh --suite complexity --no-bundle   # nothing above CCN 15
```

No file may cross 1,000 lines in this lane, and none already in the 1,000 to 1,500 band may reach the trigger in its `docs/automated-tests/RESULTS.md` Disposition cell.

New files are written LF. After the commit, `rm` them and `git checkout -- <files>`, or the end-of-line test fails. WowAddonStandards is LF throughout and needs none of this.

**Smoke rows.** LibKa0s has no smoke-test document. Each item gives the row wording that the consuming addon's item adds, in that repo's id scheme, Results blank.

---

### WS-01: Standard: Tool window scale row, the kit's blind-spot row, library-stack rows for the new modules

**Files** (repo `WowAddonStandards`)
- Modify `standards/STANDARDS.md` (line 1; `## Changelog`, entry at line 107), `standards/CHANGELOG.md` (top), `README.md` (line 174), `standards/EXECUTIVE_SUMMARY.md` (lines 11, 29), `standards/NEW_ADDON_CONTEXT.md` (lines 1, 1763, 1803, 1903, 1940), `CLAUDE.md` (line 172)
- Modify `standards/standards/options-ui.md` (§24, lines 605-621; §32, near line 716; §33 glossary, line 729)
- Modify `standards/standards/automated-tests.md` (table, lines 148-155, and the sanitizer bullet below it)
- Modify `standards/standards/library-stack.md` (lines 98, 106, 109, 112, 118, near 345)
- Modify `standards/standards/standalone-windows.md` (after *Fading in and out*, line 216)
- Modify `AUDIT.md` (check (n), lines 1879-1893), `NEW_ADDON.md` (line 247)
- For the saved-index table (SM#19), modify `standards/standards/savedvariables.md` (§4, from line 96), `toc-file.md` (§2, line 53), `lint.md` (the `globals` example, line 25), `naming-cheatsheet.md` (line 16), `NEW_ADDON.md` (line 514), `standards/NEW_ADDON_CONTEXT.md` (line 1746)

**Interfaces**
- Consumes: names from this lane (`O.FadeRows{ toolScale = true }`, `W.ToolScale`, `Ctx:renderHeatmap`, the export `marker`) and from L2 (`StepperIndex.lua`, `ForeverDBSources.lua`).
- Produces: standard **v2.152.0**, the number LK-REL cites in LibKa0s' README, and the savedvariables-§4 carve-out for `<Addon>IndexDB` that SM-19B's precondition needs.

**Steps**
- [ ] `git fetch`. If `origin/master` is past v2.151.0, take the next free minor number and use it everywhere below.
- [ ] Baseline: `bash scripts/check-standard.sh` exits 0.
- [ ] options-ui §24 table, fourth row: `| *Tool window scale* | <base>.toolScale | slider, 0.5 to 2 in steps of 0.05 | 1 |`, with the key in backticks. Change "returns three rows, in this order" to: "returns these rows, in this order; the fourth needs `toolScale = true` in the call, from `LibKa0s v1.148.0`". Change "The three keys" to "The keys", and "Its three rows" to "Its rows".
- [ ] §24, new bullet: "**Tool window scale (MUST from the re-vendor of `LibKa0s v1.148.0`).** One value per profile, separate from Master scale. It scales the debug console and the library's copy, export, simulator, performance, icon browser and skin picker windows. An addon whose export dialog follows Master scale passes `scale` in the export descriptor, so the two multiply. A host **MUST NOT** scale these windows itself. The fader's `source` must answer `toolScale` too, so a `source` that builds a table of its own copies the key." On an older vendor a missing row is a re-vendor item, not a finding.
- [ ] §32: replace "from the `LibKa0s` release that adds it" with "from `LibKa0s v1.148.0`". §33, Scale row: add *Tool window scale* (§24) after *Master scale* (§15).
- [ ] automated-tests table: add this row **above** the two function-literal rows, so "The second row" and "both rows" in the text below can be made exact:
  `a while or for header that spans lines before its do | opens one block for the line break and another for the do, so the function never closes | while a ⏎ or b do`. Change "The second row is not a blind spot" to "The last row is not a blind spot" and "both rows" to "the last two rows".
- [ ] The sanitizer bullet: add "and, from kit revision 83 (`LibKa0s v1.148.0`), puts `_ ` before such a header, which keeps its line numbers and its decision points".
- [ ] library-stack file lists: ForeverDB row gains `ForeverDBSpots.lua` (already missing today), `ForeverDBSources.lua` and `ForeverDBStore.lua`; Charts gains `ChartsHeatmap.lua` and `Ctx:renderHeatmap`; Widgets gains `WidgetsMarker.lua` and `WidgetsToolScale.lua`; Options gains `OptionsDefaultLine.lua` and `OptionsWindowTab.lua`; Stepper gains `StepperIndex.lua` and `Stepper.Index`. The paragraph near line 345 that names the files loaded only from `LibKa0sForever.xml` gains `ForeverDBSources.lua` and `ForeverDBStore.lua`.
- [ ] **Do not touch the counts** ("one hundred and thirty files", line 86 and its restatements). `check_libka0s_counts` (`scripts/check-standard.sh:284-363`) compares them with the newest **local** LibKa0s tag, which is still v1.147.0.
- [ ] standalone-windows, new short part *A window that shows samples says so*: "While test or sim mode runs, an export dialog and its copy window carry the mode's strip under the title bar, through the export descriptor's `marker` (`LibKa0s v1.148.0`). The exported text carries no label." MUST from that re-vendor, for an addon that can export sample rows.
- [ ] savedvariables §4, a second carve-out: "**A saved index table, `<Addon>IndexDB`.** An addon that hands a table to `ForeverDB.UseIndexStore` (`LibKa0s v1.148.0`) **MAY** declare one more top-level global for it, outside AceDB. It holds only indexes the library can rebuild; the library owns its key and shape. It **MUST** have a setting that turns it off and empties it, and it **MUST NOT** hold a user setting or a record." In the same section, "exactly **one** carve-out", the heading's "the one sanctioned" and "one diagnostics global per addon" must agree with it. Keep the heading's number.
- [ ] toc-file §2: "two when wired, one when exempt, never three" becomes "two when wired, one when exempt, and one more only for the saved index table of savedvariables-§4"; declared last. Bring the four mirrors in the Files list into line (lint and NEW_ADDON say "only with an index store"; NEW_ADDON_CONTEXT drops "Exactly those two; a third is non-compliant"). `grep -rnE 'one sanctioned|never three|Exactly those two' standards AUDIT.md NEW_ADDON.md`, frozen changelog entries aside, shows no line that still forbids it.
- [ ] AUDIT.md (n): "its rows are the `O.FadeRows{ base = ..., toolScale = true }` returns", "the keys in the profile's defaults", and `ToolScale` added to the grep pattern. Say the fourth row is a re-vendor item below v1.148.0. Mirror it in NEW_ADDON.md:247, NEW_ADDON_CONTEXT.md and EXECUTIVE_SUMMARY.md:29.
- [ ] Release it: v2.152.0 and the date in the six places listed first. The new entry goes in STANDARDS.md's `## Changelog`; the v2.151.0 entry moves verbatim to the top of `standards/CHANGELOG.md`.
- [ ] Gate: `bash scripts/check-standard.sh` exits 0.
- [ ] Commit `WS-01: standard v2.152.0: Tool window scale, sample marker, saved index table, multi-line loop headers`.

---

### WS-01B: Standard: library file count at the run's LibKa0s tag

Runs after LK-REL.

**Files:** `standards/standards/library-stack.md` line 86 and its restatements.

**Interfaces:** consumes the local tag `v1.148.0`. Produces a green standard gate for M2.

- [ ] Set the file count to what `ls LibKa0s/*.lua | wc -l` gives in LibKa0s at the tag. Expected 138: 130, plus `ForeverDBStore`, `ChartsHeatmap`, `WidgetsMarker`, `OptionsDefaultLine`, `WidgetsToolScale`, `OptionsWindowTab`, `StepperIndex`, `ForeverDBSources`. The majors stay thirty-two. Run the gate. Commit `WS-01B: library counts at LibKa0s v1.148.0`. Until it lands the gate is red in any checkout that has the new tag.

---

### LK-170: Kit: lizard_sighted handles while/for headers that span lines

**Files**
- Modify `testkit/lizard_sighted.lua` (header comment; `S.sanitize`, lines 126-145), `testkit/framework.lua` (`Kit.VERSION` 82 to 83), `testkit/README.md` (lines 63, 145-151, 544-556)
- Test `testkit/test_lizard_sighted.lua` (`POSITIVE` line 42, `NEGATIVE` line 60, `FIXTURE`)
- Copy `testkit/` to `tests/_kit/`, byte for byte
- Create `docs/api/testkit/version-83-docs.md`

**Interfaces**
- Produces: `S.sanitize(src) -> string`, same signature. No payload file changes.

**Why.** Lizard's reader opens a block at the line break in the header and another at `do`, so the function never closes and is lost. Measured on lizard while planning: `while a⏎or b do`, `while a or⏎(b) do` and `for _, v in⏎ipairs(a) do` each lose the function. With `_ ` in front, each is listed with its right CCN (3, 3 and 2). `while a or b⏎do` is **not** affected.

**Steps**
- [ ] Add to `POSITIVE` (⏎ is `\n`):

```lua
{ "while a\n  or b do", "_ while a\n  or b do" },
{ "  while a\n    and not b do", "  _ while a\n    and not b do" },
{ "while a or\n  (b) do", "_ while a or\n  (b) do" },
{ "while (a\n  or b) do", "_ while (a\n  or b) do" },
{ "for _, v in\n  ipairs(a) do", "_ for _, v in\n  ipairs(a) do" },
{ "for _, v in ipairs({\n  1, 2 }) do", "_ for _, v in ipairs({\n  1, 2 }) do" },
```

- [ ] Add to `NEGATIVE`: `"while a or b do"`, `"while a or b\n  do"`, `"while a or b -- why\n  do"`, `"repeat x() until a\n  or b"`, `"if a\n  or b then"`, `"x = 1 while a\n  or b do"` (not first on its line), `"-- while a\n-- or b do"`.
- [ ] New case `"lizard sighted: a multi-line loop header keeps its line count"`: the number of `\n` is the same before and after, and a `\r\n` source keeps every `\r\n`.
- [ ] Add to the lizard-driven `FIXTURE` a function with `while a⏎or b do` and a function after it. Assert both are listed, the first at CCN 3, and that `S.parity` answers an empty list.
- [ ] Run. Expect the six positive forms and the fixture case to fail.
- [ ] Implement. When a `name` piece is `while` or `for` and only whitespace stands between it and the last newline (or the start of the source), scan ahead with `piece`:
  - Count nested `function` ... `end`, and the blocks inside such a function, so that a `do` inside a literal is not taken for the header's.
  - The header's `do` is the first `do` name at depth 0. With none before the end of the source, change nothing.
  - Emit `_ ` before the keyword when a newline stands between the keyword and the **last code token before `do`**. A break directly before a lone `do` does not count (call).
  - Put the scan in a file-local `headerSpans(src, i)`, so `S.sanitize` stays under CCN 15.
- [ ] The nested-function count must leave the documented function-literal limit as it is: parity still flags such files.
- [ ] Header comment and README: a third family beside `#` and the Ruby words, the fix in one bullet, and the note that Avg.token rises by one per rewritten header.
- [ ] Copy the kit: `cp -a testkit/. tests/_kit/`, then `diff -r testkit tests/_kit` is empty.
- [ ] RB (testkit has no payload minor; its key is 83; document 82 becomes Superseded). GATE.
- [ ] Commit `LK-170: lizard_sighted counts a loop whose header spans lines`.

---

### LK-169: Charts: Ctx:renderHeatmap (ChartsHeatmap.lua), ported from Better Who

**Files**
- Create `LibKa0s/ChartsHeatmap.lua` (`HEATMAP_MINOR = 1`, `__heatmapMinor`, `__heatmapShellMinor`), loaded after `ChartsRender.lua` (`LibKa0s.xml:43-44`; `tests/majors.lua:164-169`)
- Modify `tests/fixture_charts.lua` (load the new file after ChartsRender) and `tests/test_charts.lua:12` (two files become three)
- Create `tests/test_charts_heatmap.lua`, listed after `test_charts_host`
- Source: `git -C ../BetterWho show master:modules/Heatmap.lua`. BetterWho may be mid-merge: read it only this way.

`Charts.lua` and `ChartsRender.lua` do not change. The key becomes **6.4.1**.

**Interfaces. Produces:**

```lua
lib.K.HEAT_STEPS = 9; HEAT_CELL_H = 15; HEAT_CELL_GAP = 2; HEAT_LABEL_W = 34; HEAT_AXIS_H = 14
lib.K.HEAT_ALPHA = 0.95; HEAT_LEGEND_CELL = 14; HEAT_LEGEND_H = 10; HEAT_LEGEND_LABEL = 60
lib.HeatShade(count, max, steps)   -> number 0..steps       -- steps nil = 9
lib.HeatColor(level, ramp, steps)  -> { r, g, b } | nil     -- nil for level 0
lib.HeatCellWidth(innerW, cols)    -> number >= 3
Ctx:renderHeatmap(pool, header, grid, y, w, pad) -> y, cells
-- grid = { rows = { "Mon", ... }, cols = 24, max, count(r, c) -> number, colLabel(c)? -> string|nil,
--          info(r, c, n)? -> tooltip (nil: the count), rowTip(r)?, colTip(c)?, rowColor()?,
--          ramp()? -> { low, mid, high }, legend = { few, many, tip }? }
-- cells: row-major array of the cell frames drawn
```

**Steps**
- [ ] Write the pure cases: `HeatShade(0, 10) == 0`; `(1, 1000) == 1`; `(10, 10) == 9`; `(5, 10) == 5`; `(nil, 10)` and `(5, 0)` are 0. With ramp `{ {0,1,0}, {1,1,0}, {1,0,0} }`: `HeatColor(1)` is `0,1,0`; `(5)` is `1,1,0`; `(9)` is `1,0,0`; `(0)` is nil. `HeatCellWidth(538, 24) == 19` and `HeatCellWidth(40, 24) == 3`.
- [ ] Write the drawing cases on `F.env()` and `F.content()`:
  - 7 row labels by 24 columns answers 168 cells. Neighbors in a row are the cell width plus 2 apart, rows are 17 apart.
  - The answered `y` is the axis line, less `HEAT_AXIS_H`, less `lib.K.SECTION_GAP` (16).
  - A zero cell has the track color; the largest cell has the ramp's high color at alpha 0.95.
  - `rows = {}` or `cols = 0` hides the header and answers `y, {}` with `y` unmoved. A `max` of 0 still draws the grid, every cell in the track color.
  - With no `ramp`, a top cell takes `ctx:paletteColor(1)` and a step-1 cell `ctx:paletteColor(4)`.
  - A skin change repaints cells with the new ramp, with no new render.
  - Rendering twice with fewer columns leaves no extra cell shown.
  - `grid.shades` is still nil after a render: the caller's table is not written to.
  - Hovering a cell calls `info(r, c, n)` once; hovering row and column labels shows `rowTip` and `colTip`; no `legend` draws no legend.
- [ ] Run. Expect every new case to fail on the missing members.
- [ ] Port. Keep the pool names (`<pool>`, `<pool>Labels`, `<pool>Legend`): Better Who's tests read them. Keep the axis label pitch and the legend's place at the right end of the heading line.
- [ ] Three changes from the source: the names above; the step colors stay in a local; and `grid.ramp` is optional. The default ramp is `paletteColor(4)`, `(3)`, `(1)`, which is Better Who's own `RAMP = { 4, 3, 1 }` (InsightsTab.lua:63): green, yellow, red. So the four other consumers pass no ramp (call).
- [ ] RB: Charts document 6.4.1, with the grid table and the note "add nothing to `grid`; it is only read". GATE.
- [ ] Consumer smoke wording (BW-169, DW-169, CT-169, BL-169, LH-12): "Open Insights with a week of data. The heatmap shows days down and hours across, quiet hours green, the busiest red, empty hours dark. Hover a cell, a day and an hour: each names itself and its count. Change the skin: the map recolors at once."
- [ ] Commit `LK-169: Charts: Ctx:renderHeatmap, from Better Who`.

---

### LK-171A: ExportWindow: test/sim marker strip on the export dialog

**Files**
- Create `LibKa0s/WidgetsMarker.lua` on the **Widgets** major (`MARKER_MINOR = 1`, `__markerMinor`, `__markerShellMinor`), after `WidgetsVirtualBand.lua`
- Modify `LibKa0s/ExportWindow.lua` (959 lines, `WINDOW_MINOR` 4 to 5): `lib.WINDOW_STRINGS` (86), `descriptor` (151), `rowY` (245), `layout` (335), `deliver` (635), `writeNow` (653), `buildDone` (708), `win.Start` (771), `win.Export` (798), `win.Refresh` (913), `win.Open` (922)
- Test: create `tests/test_export_window_marker.lua` and `tests/test_widgets_marker.lua`; modify the minor pin at `tests/test_export_window_step.lua:107`
- `ExportChat.lua` does not change. `tests/test_export_window_pin.lua:137` must stay green **unedited**.

Both windows need the same strip and live on different majors, so the helper goes on Widgets, which both already use (call). `ExportWindow.lua` must stay under 1,000 lines: at most 40 lines here.

**Interfaces**
- Consumes `W.TestStrip(parent, opts)` and `lib.TEST_STRIP.HEIGHT` (18).
- Produces:

```lua
W.TitleMarker(frame, spec) -> number   -- 18 while a strip shows, else 0
-- spec = { kind = "test" | "sim" | nil, text, owner, titleBar }
-- export descriptor, optional:
marker = function() return kind, text end          -- kind "test", "sim" or nil
strings.markerTest = "Test mode: these rows are samples."
strings.markerSim  = "Simulation: these rows are not real."
```

**Steps**
- [ ] `test_widgets_marker.lua`: no kind answers 0 and creates no frame; `"test"` answers 18 with the given text shown; changing to `"sim"` hides the first strip and shows a second one with kind `sim`; back to `"test"` reuses the first (two frames ever); any other kind is the same as nil; text can change on a shown strip.
- [ ] `test_export_window_marker.lua`:

| Case | Expect |
|---|---|
| no `marker` in the descriptor | height 182 with two pickers, 150 with one; `W.TitleMarker` never called |
| `"test"` | height 200 (two pickers) and 168 (one); first row at y -58, not -40 |
| `marker` answers nil | height 182 |
| kind with nil or `""` text | the library's string for that kind |
| kind turns nil, then `win:Refresh()` | strip hidden, 182 again |
| kind changes, then `win:Start()` or `win:Export()` | the dialog shows the new kind |
| a whisper row and a status line are shown (chat descriptor) | every row, including the buttons, is 18 lower than without the marker |
| the exported text | identical with and without a marker |
| a Widgets major with no `TitleMarker` | today's window, no error |

- [ ] Run. Expect both suites to fail.
- [ ] `W.TitleMarker`: keep `frame.__markers = { test = strip, sim = strip }`, made on first need with `W.TestStrip(frame, { kind, text, owner, dock = "title", titleBar, window = frame })`. Pass neither `onEnd` nor `sim`, so the strip has no right-click menu (call). Set the text with `strip.text:SetText`, show it, hide the other.
- [ ] ExportWindow: a file-local `top` (0) is read by `rowY(i)`, which becomes `-(G.TOP + top + (i - 1) * (G.ROW_H + G.GAP))`. `layout(f, n, x)` first sets `top = f.__markerTop or 0`, then adds `top` to the frame height. `rowY` and `place` run only inside `layout`, also from ExportChat, so one shared value is safe (call).
- [ ] In the handle, `readMarker()` answers `{ kind, text }` or nil, and `applyMarker()` stores it in `state.marker`, calls `W.TitleMarker` and sets `frame.__markerTop`. Both do nothing when `desc.marker` is not a function.
- [ ] Call `applyMarker()` in `win.Open` before `fill()`, in `win.Refresh` before `relayout()`, and in `win.Start` and `win.Export` once the dataset is known usable, followed by `relayout()`.
- [ ] A host's `marker` that raises is the host's error and is not caught (call), like its `get`.
- [ ] RB: Export key **2.5.1**, Widgets key `35.4.9.19.3.8.9.9.8.2.3.1.1.2.1.1.2.2.1`. In the Export document, say that a host calls `win:Refresh()` when its test or sim mode starts or ends. GATE.
- [ ] Consumer smoke wording (BL-171, BW-171, MM-171, LH-16): "Turn test mode on and open Export. An amber strip under the title says the rows are samples, and no row is covered. Turn test mode off with the dialog open: the strip goes and the dialog shrinks back."
- [ ] Commit `LK-171A: export dialog says when its rows are samples`.

---

### LK-171B: CopyWindow: the same marker on the copy window

**Files**
- Modify `LibKa0s/WidgetsCopyWindow.lua` (344 lines, `COPY_MINOR` 9 to 10): `buildCopyFrame` (the scroll's anchors), `win:Show` (near line 308)
- Modify `LibKa0s/ExportWindow.lua`: `deliver`, `writeNow`, `win.Start`, `buildDone` (minor already 5)
- Test: extend `tests/test_export_window_marker.lua` and `tests/test_widgets_marker.lua`

**Interfaces**
- Consumes `W.TitleMarker(frame, spec) -> number` and `state.marker` (LK-171A).
- Produces `copyWindow:Show(text, marker) -> frame`, where `marker` is `{ kind = , text = }` or nil.

**Steps**
- [ ] Copy window cases: `Show("x")` leaves the scroll's top at -34 and makes no strip; `Show("x", { kind = "test", text = "T" })` puts it at -52 and shows the strip; a following `Show("y")` puts it back at -34 and hides the strip; the edit box's text is exactly what was passed; the text is still highlighted after the show.
- [ ] Export cases:
  - A sync export under `"test"` hands the copy window that marker.
  - A **stepped** export started under `"test"` while the host's marker turns nil before it ends: the copy window still shows `"test"`.
  - After an export, changing the host's marker and calling `win:Refresh()` changes the dialog and **not** the copy window.
- [ ] Run. Expect the new cases to fail.
- [ ] `win:Show(text, marker)`: call `lib.TitleMarker(f, ...)` only when `marker` is a table or a strip was made before. Then set the scroll's points again, top at `-(TITLE_H + 4 + offset)`. The bottom right point stays at -28, 18. Do this before the text is set: the header comment there says the rest of the order is load-bearing.
- [ ] Keep `f.titleBar` on the frame if `buildCopyFrame` holds it only as a local.
- [ ] ExportWindow: `win.Start` stores the marker in `pending.marker` for a stepped build. `deliver(key, format, text, info, stepped, marker)` passes it on. With no marker, call `c:Show(text)` with one argument, as today, so the pin test stays green.
- [ ] The debug console's own copy window passes no marker (call): its text is a log, not sample rows.
- [ ] RB: Widgets key `35.4.9.19.3.8.9.10.8.2.3.1.1.2.1.1.2.2.1`; Export stays 2.5.1, its document extended. GATE.
- [ ] Consumer smoke wording (same items as LK-171A): "Export while test mode is on. The copy window carries the same strip. Turn test mode off while it is open: its strip stays, because its text is still samples. The copied text holds no such line."
- [ ] Commit `LK-171B: copy window keeps the marker its text was made under`.

---

### LK-168: Options: composed rows end their tooltip with the default sentence, resolved at hover

**Files**
- Create `LibKa0s/OptionsDefaultLine.lua` (`DEFAULT_LINE_MINOR = 1`, `__defaultLineMinor`, `__defaultLineShellMinor`), after `OptionsIconChooser.lua`
- Modify `OptionsWidgets.lua` (1,262 lines, trigger 1,300; minor 48 to 49): `tooltipBody` (131-138)
- Modify `OptionsCompose.lua` (925; 22 to 23): `decorate` (314), the companion emitter (612)
- Modify `OptionsComposeMaster.lua` (408; 4 to 5): `emitNoted` (~65), the debug console row (~221)
- Modify `OptionsAppearance.lua` (986; 9 to 10): the `row` helper in `FadeRows` (~516)
- Modify `CalloutSettings.lua` (962; 8 to 9): `bind`'s callers (360-625), words at 170-175
- Modify `WaypointArrowSettings.lua` (466; 4 to 5): rows at 165, 243, 274, 305-342, word at 76
- Modify `VerdictSettings.lua` (664; 3 to 4): `baseRow` (203)
- Test: create `tests/test_options_default_line.lua`; modify `tests/fixture_compose_golden.lua` and the tooltip suites that go red

**Interfaces. Produces** (row fields, all optional; a shallow copy of the row keeps them):

```lua
row.defaultAfter = "<the library's words>"   -- the stamp: the sentence goes right after this prefix
row.defaultSkin  = function() return "font" | "texture" | "border" | "color" | nil end
row.defaultText  = "off"                     -- a fixed value for a row that must keep default = nil
lib.__defaultSentence(row) -> string | nil   -- "Default: 12 px."
lib.__withDefault(row, body) -> string       -- body with the sentence put in, or body unchanged
lib.DEFAULT_WORDS = { LINE = "Default: %s.", ON = "on", OFF = "off", SKIN = "the skin's %s" }
```

**Steps**
- [ ] Sentence cases:

| Row | Sentence |
|---|---|
| bool `true` / `false` | `Default: on.` / `Default: off.` |
| `isPercent`, 1 / 0.45 | `Default: 100%.` / `Default: 45%.` |
| 12, label `Font size (px)` | `Default: 12 px.` |
| 0.25, label `Fade-out duration (seconds, 0 = no fade)` | `Default: 0.25 seconds.` |
| 0.2, label `Fade-in duration (s)` | `Default: 0.2 seconds.` |
| 1, label `Master scale` | `Default: 1.` |
| `"THICKOUTLINE"` with on-screen label `Thick outline` | `Default: Thick outline.` |
| `"@skin"` font flags | `Default: From skin.` |
| font picker whose companion defaults on | `Default: the skin's font.` |
| the same picker with the companion's default off | `Default: Ka0s Prototype.` |
| color, companion default on | `Default: the skin's color.` |
| color, no companion or companion off | nil |
| `default` nil, or a table | nil |

- [ ] Placement cases: words, then sentence, then `Needs Enable flyout.`; the same with a host tail added afterwards (`" Multiplied by Master scale on General > Master controls."`); words that already hold `Default: ` are unchanged; a tooltip the host replaced whole is unchanged; `row.default` changed **after** composing shows the new value at the next hover; a row copied field by field with `pairs` still shows it; a hand-written row with no stamp is unchanged.
- [ ] The debug console row reads `... Default: off.` and its `row.default` is still nil.
- [ ] Run. Expect failures on the missing members.
- [ ] Formatter: a unit is the first word in the label's last parenthesis, up to a comma. `px`, `yards` and `degrees` are used as they are; `s`, `sec` and `seconds` read `seconds`, or `second` for exactly 1; any other word gives no unit (call). Numbers print with `%.2f`, trailing zeros cut. An enum's label comes from the same list the dropdown draws. `enumList` is a local of OptionsWidgets, so publish it as `lib.__enumList`; do not write a third copy.
- [ ] `tooltipBody(row)`: with a stamp, answer a closure and record it in `tipRow`, as function bodies are today. It reads the body, then `lib.__withDefault`. Without the stamp, or without the new file, today's path. Nothing is worked out until the hover.
- [ ] `__withDefault`: only when the body **starts with** `row.defaultAfter`. Insert `" " .. sentence` directly after that prefix and keep the rest.
- [ ] Compose: in `decorate`, when `row.tooltip` is a string (a host may hand a function, which gets no stamp and must not raise), set `row.defaultAfter = row.tooltip` after `withTooltip` and **before** the Needs tail. Pickers and swatches get `defaultSkin`, a closure over the companion row that answers the word while `companion.default == true`. No companion, no field.
- [ ] Master: `emitNoted` sets `defaultAfter` again after the host's note, so the note counts as words and stands before the sentence. The console row gets `defaultText = "off"`. **Do not give it `default = false`:** Reset all settings writes every session row's default, so it would close the console the player is reading.
- [ ] `appendExtra` rows are the host's own and are not stamped.
- [ ] FadeRows: stamp from `r.desc` (these rows use `desc`). Callout, Waypoint and Verdict rows: stamp where the tooltip is set, after any class-color note. Verdict's two map rows give nil by themselves.
- [ ] Remove the typed sentences: `ALPHA_TIP`, `TAG_SCALE_TIP` and `FADE_TIP` (CalloutSettings.lua:171-175) and `ALPHA_TIP` (WaypointArrowSettings.lua:76). Their cases must read the same text through the hover path as before: 100%, 45%, 0.25 seconds, 100%.
- [ ] `fixture_compose_golden.lua`: skip the three stamp keys in `G.serialize` and say why in its header. The recorded strings do not change.
- [ ] RB: Options key `43.5.49.5.7.3.10.19.6.2.4.23.5.15.8.5.8.10.15.4.1.2.6.3.1`; Callout `9.1.1.9`; WaypointArrow `6.5.1`; Verdict's last component (VerdictSettings) 3 to 4. Tell hosts: do not type a default into a composed row, and a schema that rebuilds rows field by field must carry the three fields. GATE.
- [ ] Consumer smoke wording (every RV item): "Hover three rows the library composes: Master scale, Font size, Fade-in duration. Each tooltip gives the default once, and before any 'Needs ...' line."
- [ ] Commit `LK-168: composed rows say their default`.

---

### LK-167: Options: Tool window scale row (opt-in) and one scale helper in the tool windows

**Files**
- Create `LibKa0s/WidgetsToolScale.lua` (`TOOL_SCALE_MINOR = 1`, `__toolScaleMinor`, `__toolScaleShellMinor`), after `WidgetsMarker.lua`
- Create `LibKa0s/OptionsWindowTab.lua` (`WINDOW_TAB_MINOR = 1`, `__windowTabMinor`, `__windowTabShellMinor`), after `OptionsDefaultLine.lua`. It takes `WINDOW_STRINGS`, `FadeDefaults` and `FadeRows` out of `OptionsAppearance.lua` (lines 457-534), which at 986 lines has no room for a row.
- Modify each window in the table below, and `ExportWindow.lua` (descriptor field `scale`)
- Test: create `tests/test_widgets_tool_scale.lua` and `tests/test_tool_scale_windows.lua`; extend `tests/test_options_fade_rows.lua`

**Interfaces. Produces:**

```lua
W.TOOL_SCALE = { MIN = 0.5, MAX = 2, STEP = 0.05, DEFAULT = 1 }
W.ToolScale(owner) -> number            -- the RegisterFade source's `toolScale`, clamped; 1 when absent
W.ApplyToolScale(frame, owner, factor) -> number   -- factor: optional function() -> number
W.RefreshToolScale(owner) -> number     -- re-applies to every window built for owner; how many
O.FadeRows{ base, toolScale = true }    -- a fourth row, key "toolScale"
lib.FadeDefaults({ toolScale = true })  -- the three keys and toolScale = 1
-- export descriptor, optional: scale = function() return masterScale end
```

**The windows and every placement offset.** An offset given in screen units is divided by the window's scale `s`, so the window opens where it does today.

Rows 1, 4 and 5 place the frame once, when it is built. There, call `ApplyToolScale` **first** (the frame has no center yet, so only the scale is set) and then set the point with the `/s` offsets. Doing it the other way round keeps the center of the divided offsets at scale 1, which is the wrong place. The "apply in" call on each later show changes nothing unless the scale changed, and then it keeps the center.

| # | Window | Where | Today | Change |
|---|---|---|---|---|
| 1 | Debug console, 700 x 344 | `DebugLogWindow.lua:643` (minor 6 to 7); show in `DebugLog.lua` `D.Show`, ~683 (27 to 28) | CENTER 220, -80, once at build | CENTER `220/s, -80/s`; apply in `D.Show` |
| 1b | its fold | `DebugLogWindow.lua:408-415` `pinTopLeft`, `foldedHeight` | reads and sets in the frame's own units | none; pin with a test at 1.5 |
| 2 | Copy window | `WidgetsCopyWindow.lua` `win:Show` | CENTER 0, 0 on the opener or UIParent | apply before anchoring; no offset |
| 3 | Export dialog | `ExportWindow.lua` `win.Open` (~935) | CENTER 0, 0 on the anchor or UIParent | apply with `desc.scale`; no offset |
| 4 | Performance panel | `PerfPanel.lua:294` (15 to 16); `P.ShowPanel` ~376 | CENTER -320, 0, once at build | CENTER `-320/s, 0`; apply in `P.ShowPanel` |
| 5 | Sim panel, first build | `SimPanelRender.lua:392` (8 to 9), `CENTER_X = -320` at :97 | CENTER -320, 0 | `CENTER_X / s`; apply in `panel.Show` |
| 5b | Sim panel, docked | `SimPanel.lua:594-603` (13 to 14), `DOCK_GAP = 8`, `FLOAT_X = 420` | edges, width and gap all taken as one unit | see the sim step |
| 5c | Sim panel, dragged | `SimPanel.lua:587-592`, `remember` 607 | the point as `GetPoint` gave it | keep the scale it was read at; multiply x and y by `old/new` |
| 6 | Icon browser | `IconBrowser.lua` `fadeOpen` ~922 (6 to 7) | CENTER 0, 0, set in `IconBrowserWindow.lua:376` | apply before the fade; no offset. `IconBrowserWindow.lua` does not change; its full-screen catcher keeps scale 1 |
| 7 | Skin picker | `OptionsSkinPicker.lua:418-426` `place` (15 to 16) | CENTER on UIParent's BOTTOM, 0, `h * 0.75` | `place(f, owner)`: apply, then `h * 0.75 / s` |

**Steps**
- [ ] Helper cases, on the kit's `mock_screen`: no source, a nil key, a string, NaN and a secret all read 1; 0.1 reads 0.5; 9 reads 2; a function source is read on every call. A window built for owner A is not touched by a refresh of B. A frame centered at 960, 540 at scale 1, refreshed to 2, gets CENTER on UIParent's BOTTOMLEFT at `480, 270`. A factor of 1.5 on a tool scale of 2 sets 3.
- [ ] **An addon that has not opted in sees no change:** with `toolScale` nil, no factor and no earlier apply, `SetScale` is never called.
- [ ] Window cases, one per table row, at `s = 2` and `s = 0.5`: the points are the converted figures (console `110, -40` and `440, -160`; perf `-160, 0`; picker at half its `h * 0.75`). At `s = 1` every point is today's. For 5b, set the anchor's scale to 1.5 and the panel's to 2, and assert the panel goes left when the right no longer fits. For 5c, a drag remembered at 1 and shown at 2 has half the offsets.
- [ ] Export: with `scale` answering 1.2 and a tool scale of 1.5 the frame's scale is 1.8, and it stays so when `onShow` calls `frame:SetScale(1.2)`. Without `scale`, the host's own `SetScale` in `onShow` still wins.
- [ ] Row cases: `FadeRows{ base = "window" }` still answers three rows. With `toolScale = true` the fourth has path `window.toolScale`, label `Tool window scale`, default 1, min 0.5, max 2, step 0.05 and no `disabledIf`. Writing it resizes an open console, then calls the host's `onChange("toolScale", v)`. `FadeDefaults()` still has three keys.
- [ ] Run. Expect the new cases to fail.
- [ ] Move the Window tab code to its new file first, with no change in behavior, and run the suite. The attach in `OptionsAppearance.lua` reads `lib.FadeRows` when called, so it stays.
- [ ] `ApplyToolScale`: record the frame under weak keys with its owner and factor. If the scale already matches, stop. Else read `GetCenter()` times the old effective scale, call `SetScale`, and anchor CENTER to UIParent's BOTTOMLEFT at that point over the new effective scale. If the center cannot be read as plain numbers, change the scale and leave the points. A caller that places its window does so after this call.
- [ ] The row's `onChange` calls `W.RefreshToolScale(owner)` first. A profile switch sends no change, so each window also applies on every show. Nothing is done in between (call).
- [ ] Sim, docked: `dockSide(left, right, width, screen)` compares in UIParent units. Pass the anchor's edges times its effective scale over UIParent's, and `WIDTH * s`. Then set the gap as `DOCK_GAP / s` and the float offset as `FLOAT_X / s`. A live change keeps the center; the panel docks again on its next show (call). After a live change to a dragged panel, call `remember`, so the next show agrees with what the player sees.
- [ ] Export: apply **before** `desc.onShow` for a host with no `scale`, and **after** it for a host with one.
- [ ] Every call is guarded (`type(W.ApplyToolScale) == "function"`), so a window file newer than its Widgets major opens as today.
- [ ] Skin picker budget: at most 8 lines and no new function (1,416 lines; its trigger is 1,425 or a new function). Icon browser: 1,147 lines, trigger 1,200 or a new function; add neither. Update both Disposition cells with the new line counts.
- [ ] Words: `TOOL_SCALE = "Tool window scale"`, `TOOL_SCALE_TIP = "Scales this addon's debug console, copy, export, simulator, performance, icon and skin picker windows. Separate from Master scale."` LK-168 adds "Default: 1."
- [ ] `docs/fixed-by-design.md`: any row that calls a tool window's size fixed now says its layout is fixed and its scale is the player's. Add one row: "Dropdown menus opened from a tool window | WidgetsDropdown.lua `newMenuFrame` | scale 1 | one shared menu for every addon, parented to UIParent; it opens under its button at any scale" (call).
- [ ] RB: Widgets key gains a last `.1` (WidgetsToolScale); Options key `43.5.49.5.7.3.10.19.6.2.4.23.5.15.8.5.8.10.16.4.1.2.6.3.1.1`; DebugLog `28.19.2.7.1`; Perf `19.1.1.16`; Sim `9.3.14.9`; IconBrowser `2.4.7.1`; Export stays 2.5.1. GATE, and `lua tests/perf.lua` with every budget line within (the icon browser and the skin picker are measured there).
- [ ] The documents tell hosts four things: pass `toolScale = true`; add `toolScale = 1` beside the fade defaults; make sure the `RegisterFade` source answers `toolScale` (in the addons checked while planning it is the stored table itself, so nothing changes); and, if the host replaces the row's `onChange`, call `W.RefreshToolScale(addonName)` itself. A host with `scale` in its export descriptor calls the same function when Master scale changes, instead of `SetScale`.
- [ ] Consumer smoke wording (every RV item): "General > Window: set Tool window scale to 1.5 with the debug console open. It grows around its own center. Open the copy window, the performance panel and the skin picker: all are larger, and each opens where it did before. Fold the console: its title bar stays put. Set it back to 1." Add the simulator, icon browser and export dialog where the addon has them. For Bank Ledger and Loot History add: "Set Master scale to 1.2 too: the export dialog grows by both."
- [ ] Also in one addon: "At scale 2, on the smallest screen you use, the console's title bar and close mark can still be reached", and "Drag the console, /reload, open it: it is on screen."
- [ ] Commit `LK-167: Tool window scale for the library's own windows`.
