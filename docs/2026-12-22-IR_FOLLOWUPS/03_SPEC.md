# 03 Spec: IR follow-ups

Read with `inputs/OWNER_DECISIONS.md`, which is binding. The file:line facts come from `inputs/recon/`, written at the v1.138.0 heads; check each line before relying on it.

## 1. LibKa0s v1.139.0

### 1.1 FU-LK-VB: the band never redraws mid-layout (owner's Lua error)
- **The fault.** `vb.Redraw` (`WidgetsVirtualBand.lua` ~:399) can run while `fullPass` or `layOut` of the same band is on the stack. A size read (`viewHeight` calls `scroll:GetHeight()`) fires a host `OnSizeChanged` hook, and the hook redraws. It can also run before the first layout covers the current items. In both cases `firstFrom` reads `ys[m]` / `hs[m]` as nil.
- **The fix.**
  - A per-band `laying` flag is set across `fullPass`, `SetItems` and `Refresh`.
  - `Redraw` (and any other public entry that paints) returns nil while it is set, and marks the band dirty. The running pass already draws the band.
  - Once the pass finishes, a dirty band runs one `Redraw(true)`, only if the viewport moved.
  - `Redraw` before any layout of the current items (`#ys < #items`, or `layouts == 0` with items present) runs `fullPass` instead of painting from stale tables.
  - `firstFrom` and `paintBand` stay safe against a short `ys`: they bound the search by `#ys`.
  - Minor bump.
- **Tests.**
  - A mock scroll whose `GetHeight` calls a hook that calls `Redraw`, during `SetItems`: no error, and the band is drawn once with the right rows.
  - `Redraw` before the first layout.
  - The same for `Refresh`.
  - Perf scenarios unchanged.

### 1.2 FU-LK-POOL: pooled-list extensions (C6, option A)
Recon: `inputs/recon/libka0s-pool-keep.md` §4, extensions E1 and E2 (a)-(d).

- **E1, WidgetsReorder 8 → 9: the drag engine.**
  - It accepts a list's own drop geometry: `list.__dropAt(row, dy)`, a hit test by tops.
  - It accepts a clamp: `list.__clamp(from, to)`, for N sections and non-droppable rows.
  - Optionally, a public `W.RowBox` / `W.ReleaseRowBox`.
  - ReorderList callers that pass neither hook behave exactly as before.
- **E2, WidgetsReorderPool 1 → 2.**
  - **(a) Mixed heights:**
    - a per-row `height` (number or `fn(index, rl)`), a per-kind height, or `measured`;
    - cumulative tops, with `Height()` the sum;
    - `__dropAt` is a binary search over the tops, sharing the band's layout core through a private helper, not a copy.
  - **(b) Kinds:**
    - `kinds` plus `kindOf(index)`, each kind with its own `create`, `bind`, height and pool.
    - A kind with `fixed = true` (a heading or rule) has no handle, is never a drop target, and splits sections; a drag stays inside its section.
    - `onMove` reports **data** indices, with headings excluded, through `rl:DataIndex(i)`.
  - **(c) The host's own widgets:**
    - `opts.release(row, rl)`, `rl:Release()` / `rl:Destroy()`;
    - `rl:Attach(parent)` / `rl:Park()`, which promotes ConsumableMaster StatPriority's attic dance;
    - `opts.restyle(row, rl)` on a skin change.
    - Rows may hold AceGUI widgets acquired in `create` and parented by frame only.
  - **(d) Stepped first build:**
    - `opts.firstRows` and `opts.step` build K rows now and the rest through LibKa0s-Stepper, at 5 ms a step;
    - drops are clamped to the built rows;
    - cancel on hide and stand-down.
- **Compatibility.** Callers that pass none of the new options behave exactly as in v1.138.0; existing tests must not change.
- **Tests and perf.**
  - About 25-35 new cases.
  - Perf scenarios:
    - a mixed-height pool open and repaint;
    - a heading-split drag;
    - a 48-row stepped first build, with the first frame at 16 ms or less and each step at 5 ms or less.
- **Docs.** The new Widgets docs page, with a migration section for "a site that stayed on ReorderList".

### 1.3 FU-LK-KEEP: kept bodies with host-owned objects (C6, QC pages)
Recon §4, extension E3.
- `O.KeepOwn(ctx, { onDetach, onReshow, onRelease })` is recorded into the body.
  - `releaseBody` and the off-scroll release paths call `onRelease`.
  - `detach` calls `onDetach`, and `reshow` calls `onReshow`.
- `O.KeepDefer(ctx)` returns `part(fn)` and `done()`.
  - Later host fills are recorded into the open body.
  - The body is keepable only after `done()`.
  - A `ClearScroll` before `done()` releases it.
- OptionsTabbed 5 → 6.
- Tests: a page with a reorder controller and a stepped fill survives a tab switch, a skin switch and a profile change, and its handles still drag after a re-show.

### 1.4 FU-LK-163: the export window's chat, whisper and memory (C7)
Recon: `inputs/recon/export-or-is.md` Part A, §A.3-A.5. The lead's calls are in OWNER_DECISIONS.
- **New paired file `ExportChat.lua`.** It provides `Export.ChatSend(lines, spec)` and owns:
  - the channel list (`lib.CHAT_CHANNELS` = MultiMeters' eight);
  - the target rules (WHISPER needs a name; TARGET resolves `GetUnitName("target", true)` and refuses "no target" and "not a player");
  - the pacing (`CHAT_STAGGER 0.3`, `CHAT_BATCH 5`, `CHAT_BATCH_GAP 1.0`);
  - the hardware-event burst for SAY, YELL and CHANNEL, with a flood warning above 5 lines;
  - supersede, and a latch cancel;
  - the "player not found" cancel (`noteSystem = "auto"` arms its own CHAT_MSG_SYSTEM listener while a whisper tail is queued, or the host feeds `win:NoteSystemMessage`);
  - a 255-byte UTF-8-safe cut;
  - a `sender` seam.
- **The library has no locale.** Every sentence is a `strings` key the host overrides.
- **ExportWindow minor 3 → 4, all opt-in.** BankLedger and LootHistory must render byte-identical frames.
  - New descriptor fields:
    - `memory = { get, set }`;
    - `rows`: host dropdown rows (key, label, options, default);
    - `chat = { channels, lines(view, choices), print, sender, noteSystem }`;
    - `available()`: returns ok, reason (both buttons disabled, plus a status line);
    - a dataset `get` that answers `false, reason` refuses;
    - `hideSingleFormat`;
    - `chevron`.
  - Layout **O1**:
    - Data set (only with more than one dataset), Format (unless hidden), the host rows, Channel, Whisper-to (WHISPER only), the status line;
    - then [Export to CSV] [Print to Chat], each 166×24;
    - height `86 + 32 × rows`.
  - New handle methods: `win:Print`, `win:CancelSend`, `win:IsSending`, `win:Refresh`, `win:NoteSystemMessage`, `win:GetChannel`.
  - The chat path is never stepped: the lines are built and line 1 is sent in the click's frame.
- **Docs.** The Compat docs' ChatSender decline row is re-ruled to point at `ExportChat`.
- **Tests.** About 30 cases, moved from MultiMeters' `test_export.lua` send cases and its modal layout cases.

### 1.5 FU-LK-REV, then FU-LK-REL
- **FU-LK-REV:** a review with three lenses (correctness, API and docs, perf), then fixes.
- **FU-LK-REL:** v1.139.0 on the repo's release conventions, with an automated-tests bundle and a RESULTS row. Five functions went over CCN 15 last time, so split any new ones first. A **local** annotated tag.

## 2. Addons (after FU-LK-REL)

Every addon gets **FU-RV-<Addon>**: a re-vendor of v1.139.0 from the local tag through the installed `dev-copilot:wow-revendor-libka0s` skill, run non-interactive.
- Keep the provenance, icons and `LibKa0s forever:` lines, plus the TOC Forever entry for ItemSearch and TradeCraft.
- Contract fixes go only as far as green.
- The standards reference stays at v2.137.0, so no standards step.

### 2.1 ItemSearch
- **FU-IS-TYPE (F4).**
  - First reproduce, in the headless suite, the in-game path: typing through the **library** search box (`W.SearchBox` with `debounce = 0` and `onChange`), the 0.25 s window debounce, `runSearch(false)`, `ISW.RefreshMatches`.
  - Find why the in-game list does not update as you type, then fix the cause.
  - The candidates found so far are not proven:
    - the library box's `userInput` path;
    - `pick()` / `BR.PickTab` waiting on unanswered tabs;
    - a repaint memo;
    - "Indexing…" never re-run for the items tab (`WS.IndexStep` is driven only by the creature stepper).
  - Bisect against `3442497` (pre-run) if needed.
  - The commit body states the cause in plain words.
  - Add a regression test that fails on today's code.
- **FU-IS-PANE (F2, F3).**
  - In the Items tab with an item shown, the left pane below the search box and tabs splits 60% matches and 40% verdict (each scrolls).
  - For any other tab or subject, or with nothing selected, the matches take the full height and the verdict section is hidden.
  - This replaces R7's "every item + NPC drop row": the verdict no longer follows an NPC drop row in the left pane.
  - Recompute on resize. Tests for the geometry.
- **FU-IS-GAP (F1).**
  - A gap of 4 px (a constant) between the hung icon and the text on Top drops and Still need rows.
  - The "for <quest>" subline indents to the name.
  - Test the text offset.
- **FU-IS-WORTH (C4, W1).** Recon Part C: the context rule copy, the model calling `IAU.Via`, the net, `NPC.Worth.best`, a re-stamp on settings change, the words, the tests and the smoke rows listed there.
- **FU-IS-REV:** review and fixes.

### 2.2 ConsumableMaster: FU-CM-LISTS (C6), then a review
- Category, CategoryComposite and CategoryPoison move onto `W.ReorderPool` with the host's own widgets, using E2(c) and the stepped first build (d), which replaces its own Stepper fill.
- MacroBarSlots uses two pools (shown and draggable; hidden and dimmed) with the existing rule between them, or E2(b).
- The rows look identical. Keep the degraded arm (without the library, plain rows with no handle).
- Rewrite the ARCHITECTURE "stays on ReorderList" notes.
- Recon: `inputs/recon/consumablemaster.md`.

### 2.3 QuickComms: FU-QC-LISTS (C6), then a review
- ReorderRows (Callouts, Groups) moves onto the pool, with the stepped first build.
- TableRows ("What it sends") takes mixed-height measured rows with headings, or `W.RowBox`.
- The Groups, Pad and Dial pages become kept (`keep = true`, through `KeepOwn` and `KeepDefer`).
- Update `06_REVIEW_ADDENDUM`'s open sign-offs (C1 and C6 ruled) and the known-limitations entry.
- Recon: `inputs/recon/quickcomms.md`.

### 2.4 CharacterLedger: FU-CL-BOX (C6), then a review
- BoxList moves onto the pool, with heading kinds and the host's own widgets. Only Block order drags.
- Recon: `inputs/recon/characterledger.md`.

### 2.5 MultiMeters: FU-MM-EXPORT (C7), then a review
- It moves onto the library window per Recon Part A §A.5.
- It keeps its `Export.Build`/`Table`/`CSV`/`ChatLines`, its four profile keys through `memory`, its channels, its strings, its test-mode printer and its stand-down.
- It retires `Export_Modal.lua` and the send code that moved to the library.
- Reword the smoke rows EXPORT-3, 4, 15-21, 38-47, 49 and 63, and remove the Known-limitations bullet.

### 2.6 OutfitterReborn: FU-OR-TAB (C2), then a review
- Recon Part B.
- The `sidetab` look's icon is drawn whole at both sites; the Retail `tab` look stays cropped.
- Tests are flipped, with a "red under" note. Reword IR-OR-1 and IR-OR-3.
- Exempt it in `docs/ARCHITECTURE.md`'s icon section, citing owner call C2.

### 2.7 DropWatcher: FU-DW-BAND
- A host-level regression test: the compact view's scroll size hook firing during a `SetItems` (simulate it with the kit's mock) raises nothing and draws the band.
- Smoke row: loot a skinned item with the window open.

## 3. Record: FU-REC
- `06_SMOKE_TESTS.md`, plus the CSV at `/mnt/d/Profile/Users/Tushar/Documents/Ka0sPendingSmoke-2026-12-22-IR-FOLLOWUPS.csv`.
- `M2_RECORD.md`, with the per-repo commits, the gates, the reviews and the deviations.
