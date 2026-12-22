# Follow-up research: LibKa0s#163 (ExportWindow chat, whisper and memory), the OutfitterReborn side tab and Item Search worth per kill

I changed nothing in any repo and ran no suites. Everything below comes from reading the code. Repo heads I read: LibKa0s `180e53b7` (v1.138.0 merge), MultiMeters master, OutfitterReborn `8cfed75`, ItemSearch `8beed1c`.

---

## Part A: LibKa0s#163, growing ExportWindow so MultiMeters can adopt it

### A.0 Corrections to the task's assumptions

1. **ItemSearch does not use ExportWindow.** A grep for `LibKa0s-Export`, `ExportWindow`, `Export.Window` and `X.Window` in ItemSearch (outside `libs/` and `tests/_kit`) finds nothing. Its only copy surface is `modules/Wowhead.lua:95-100`, which calls `Widgets.CopyWindow` directly. The current consumers are:
   - **BankLedger**: `modules/Export.lua:397-427`
   - **LootHistory**: `core/WidgetsSetup.lua:260-311`
   
   The issue's "BL/LH/IS unchanged" therefore comes down to BL and LH.
2. **MultiMeters does not remember "format and columns".** It remembers four choices: `export.metric`, `export.channel`, `export.whisperTo` and `export.lines` (`settings/Schema_General.lua:297-338`, defaults at `defaults/Profile.lua:891-900`).
   - It has no Format choice: the export is always CSV.
   - It has no column choice: the CSV columns are fixed by `Export.Columns()` (`modules/Export.lua:227`).
   - Metric and Lines exist only for the chat output.
3. **MultiMeters' chat output is not a serialization of the CSV table.**
   - `Export.ChatLines` (`modules/Export.lua:546`) builds a ranked list. Its header line is `Multi Meters — <Metric> — <segment> (<duration>)`, and each rank line looks like `3. Name 4.8M (240.1K, 31.2%)`, using abbreviated numbers.
   - The lines come from a second `Aggregator.Build` sorted by the chosen metric (`Export_Modal.lua:632`).
   - So the library cannot make the chat lines from the dataset by itself. The host has to supply them.
4. **LibKa0s has no chat-send helper, and promoting one was declined on record.**
   - `docs/api/Compat/version-6-docs.md:554` ("What is not here") records the decline of `Compat.ChatSender`. It says: "Addon chat-send policy is real shared content, and it belongs in the standard". The re-check trigger is "a third roster addon sends chat through the API".
   - Building a chat sender into Export is a new library sender. That row should be re-ruled or cross-referenced in the same change.
   - A grep of `LibKa0s/` for `SendChatMessage|ChatSender|ChatThrottle|GetUnitName|ERR_CHAT_PLAYER_NOT_FOUND` finds nothing.

### A.1 What the player sees today: the library ExportWindow (`LibKa0s/LibKa0s/ExportWindow.lua`, WINDOW_MINOR 3)

The geometry is `lib.WINDOW = { WIDTH = 372, TITLE_H = 30, ROW_H = 24, GAP = 8, PAD = 16, TOP = 40, HEIGHT = 182, SHORT = 150 }` (`:80`). Rows sit at `rowY(i) = -(40 + (i-1)*32)` (`:205`). Each row is anchored 16 px in from both sides, so every control is 340 px wide.

| Row | y (top) | Control | Text |
|---|---|---|---|
| Title band | 1..31 | `titleBar` (drag unless `isLocked()`), a centered `GameFontNormal` caption, and `HeaderButtons` with `companion = true` (the close mark alone, `:176-194`) | `view.title`, else "Export" |
| 1 | -40 | `W.Dropdown` 340x24, **shown only when the view has more than 1 dataset** | `Data set: <label>` |
| 2 (or 1) | -72 (or -40) | `W.Dropdown` 340x24 | `Format: CSV / TSV / Markdown / Plain text` |
| 3 (or 2) | -104 (or -72) | One full-width button, 340x24: the host's `makeButton(parent, text, w, h, onClick, "spreadsheet")`, else `UIPanelButtonTemplate` | `Export to <FORMAT_LABEL>`. During a stepped build it reads `Preparing... N% (click to cancel)` |

- **Height** is 182 with three rows and 150 with two (`layout`, `:274-287`). That leaves 54 px under the last row.
- **Memory** is session only: `state.lastFormat` and `state.lastDataset[view.title]` (`:299`, `:354-360`, `:396-397`). Nothing is persisted. The docs say so on purpose (`version-2.3-docs.md`, "Memory": "no schema row and no settings-panel row are needed").
- **Strata** is `DIALOG` and the frame is Toplevel. It is added to `UISpecialFrames`. Its OnHide closes the shared menu, cancels any build, then calls `onHide` (`:236-241`).
- **The copy window** is `W.CopyWindow` with copyName, font and fontSize, and an `anchorTo` that follows the view (`:301-311`). No width or height is passed, so it uses the CopyWindow defaults of 640x420 with `editWidth = width - 50` (`WidgetsCopyWindow.lua:90`, `:119-145`). MM's sizes (640, 420, 590) are the same, so nothing is lost there.
- **The stepped build** (`:415-532`) runs on its own Stepper with `combat = "run"`, so it is never in the click's frame. This matters for chat (see A.4).
- **No availability or refusal hook exists.** A `get` that answers nil exports an empty table (docs: "A get that answers nil exports an empty table").

How BL and LH call it:
- **BankLedger** (`modules/Export.lua:399-425`) passes `addonName`, `name`, `copyName`, `copyTitle`, `font`, `strata`, `anchorTo`, `makeButton`, `onShow`, `lifecycle`, `debug` and `onExport`. Its `makeButton` **ignores the `icon` argument** and always draws `NS.Icon("export")`. A second, chat button built through BL's `makeButton` would show the wrong icon. This only matters if BL ever opts in.
- **LootHistory** (`core/WidgetsSetup.lua:264-311`) passes the same kinds of fields plus `isLocked` and `onHide`. Its `makeButton` does pass `icon` through.

### A.2 What the player sees today: MultiMeters' own modal (`modules/Export_Modal.lua`, 933 lines)

The geometry is the `GEOM` table at `:136-146`. The width is 372 (`:150`).

| Row | y (top) | Control | Text and behaviour |
|---|---|---|---|
| Title band | 1..31 | `makeTitleBar` with `HeaderButtons` `companion = true` (`:194-235`), painted by `NS.Skin.Shell`, `Header` and `TitleBar` (`:811-819`) | "Export" |
| 1 | -40 | `W.Dropdown` 340x24 with the chevron icon (`makeSelector`, `:691-699`) | `Metric: <stat>`: the stat the chat dump ranks by. **On every open it is seeded from the invoking window's sort column**, and only written when that changes (`:919-922`) |
| 2 | -70 | Dropdown 340x24 | `Channel: <label>`. Options come from `Const.EXPORT_CHANNELS` (`core/Constants.lua:506-515`): Say, Party, Raid, Instance, Guild, Whisper, Whisper my target, Self only. The default is **SELF**. There is no Yell or Channel entry |
| 3 | -100 | Dropdown 340x24 | `Lines: N`, from `{3, 5, 10, 20, MAX_ROWS(40)}` (`:52`). The default is 5 |
| 4 | -130 | **Only while Channel = WHISPER**: a `BackdropTemplate` row 340x24, painted by `S.Inset`. It holds the caption `Whisper to: ` (`S.Text` accent) and a bare EditBox (`S.EditBox`). It is hidden, not disabled (`:747-775`). Enter stores the name, and so does losing focus. Esc only clears focus | It is not shown for "Whisper my target" |
| warning | -162 (-192 with the whisper row) | A centered, wrapping `GameFontNormalSmall` line in the `mm.warn` colour | Empty, unless `Export.Available()` is false. Then it shows "Export is not available while the game restricts combat data." |
| buttons | bottom 14, 16 px in from each side | Two buttons, each 160x24 (`makeButton`, `:248-278`) with a 14x14 icon 10 px from the left and a centered label | **Export to CSV** (spreadsheet icon, bottom-left) and **Print to Chat** (chat icon, bottom-right). Both are disabled while the game restricts combat data |

- **Height** is 240, or 270 with the whisper row (`heightWithWhisper`).
- **The modal repaints itself** on `RESTRICTION_CHANGED` through a private bus target (`:852-856`), and Escape closes it.
- **Combat refusal happens at three points.** `Export.Open` refuses to open while restricted (`:881-885`). Each click checks again (`:566`, `:613`). `Export.CSV` and `ChatLines` check a third time (`Export.lua:423-428`, `:547`). This refusal is about Retail secret values, not about frame time: `tostring` on a secret answers a poisoned string (`Export.lua:28-48`).
- **An empty segment is refused** with "There is nothing to export." (`:577-580`, `:633-636`).
- **The copy path** is `Export.Build(invoker)`, then `Export.Table`, then `Lib.Serialize(..., "csv")` (`Export.lua:376-431`). It is at most 40 rows and is never stepped.

**What is remembered, and where.** The AceDB profile in `MultiMetersDB` (`.toc:9`) holds `profile.export = { metric, channel, whisperTo, lines }`. These are addon-wide, not per window (`defaults/Profile.lua:881-900`).
- Each value is a **hidden schema row** (`settings/Schema_General.lua:296-338`). `metric` checks that the stat exists in the catalog. `whisperTo` is a string of at most 48 letters. `lines` is an integer from 1 to MAX_ROWS.
- Reads go through `NS.GetSetting`, with a raw profile read as fallback (`:78-88`). Writes go **only through `NS.SetByPath`**, which validates, logs and announces `CONFIG_CHANGED`. There is no write around a refusal (`:101-104`).
- `export` is in `WINDOWLESS_GROUPS` (`modules/Window_Lifecycle.lua:37`), so a choice re-applies no meter window.
- The migration from v3 to v4 folds the retired `AUTO` channel to SELF (`Export.lua:661-724`).

**Whisper target rules** (`Export.lua:617-659`, `:661-724`; `Export_Modal.lua:600-609`):
- **WHISPER**: a blank or whitespace-only box is refused with "Enter a name to whisper to.". The name is trimmed. A cross-realm name needs the `Name-Realm` form; the schema description says so.
- **TARGET** ("Whisper my target"): the target is read **at the click** and never stored.
  - `UnitExists("target")` false gives "You have no target to whisper to.".
  - `UnitIsPlayer` false gives "Your target is not a player.".
  - Otherwise the name is `GetUnitName("target", true)` (the Name-Realm form), falling back to `UnitName`.
  - There is **no faction or reachability check**. The only server-side catch is the "player not found" system message below.
- **SELF**: lines go through `NS.Print` and nothing is sent. There is no "Exported N rows" confirmation.

**Chat pacing and limits** (`Export.lua:96-98`, `:701-1013`):
- Line 1 is sent in the click. Line `i` goes at `(i-1)*0.3 + floor((i-1)/5)*1.0` seconds (`SendDelay`), so 41 lines take about 20 s. Each line after the first has its own `C_Timer.NewTimer`, canceled together.
- **The hardware-event rule.** SAY, YELL and CHANNEL outside an instance must be sent inside the click. That path sends every line at once (`NeedsHardwareEvent`, `:740`). The modal first prints a flood warning when there are more than 5 lines (`Export_Modal.lua:647-651`).
- A new send supersedes the last one (a generation counter). `Export.CancelSend()` on stand-down cancels the queued handles.
- **A whisper to nobody.** `Export.NoteSystemMessage` is fed by `core/MultiMeters.lua`'s CHAT_MSG_SYSTEM fan-out. It matches `ERR_CHAT_PLAYER_NOT_FOUND_S` (localized, `:807-815`), cancels the tail and prints one line.
- **There is no 255-byte guard.** Lines are assumed short (EXPORT-47 "No line is cut").
- **Test mode** prints `[test] <chatType>[ -> target]: line` and sends nothing (`:936-958`).
- **The sender** is `NS.Compat.ChatSender()`, which is `C_ChatInfo.SendChatMessage`, else the global (`core/Compat.lua:912-916`). The suites and the sim swap it.

**Docs, tests and smoke rows that pin the modal:**
- `docs/ARCHITECTURE.md:309-316` is the Known-limitations entry, with the re-check trigger "when `Export.Window` can host a second action and host rows".
- `docs/schema.md:429-432`, `docs/settings-panel.md:64` (the hidden Export group), `docs/message-bus.md:36,60,69`, `docs/skins.md:45,107`, `docs/data-flow.md:846` and `docs/module-map.md`.
- Tests: `tests/test_export_modal.lua` (884 lines, about 35 cases, including the GEOM whisper-row arithmetic at `:216`, menus, metric seed, refusals and the Say warning). `tests/test_export.lua` (1466 lines: the pure half, Send, SendDelay, ResolveChannel, TargetName and NoteSystemMessage).
- Smoke rows: EXPORT-1..63 in `docs/smoke-tests.md:1632-1825`. Layout-specific rows are EXPORT-3 (three selectors and two buttons), EXPORT-4 (icons), EXPORT-15..21 (the whisper row), 38-47 (channels and pacing), 49-51 (memory and the CLI), and 56-58 and 63 (the title bar).

### A.3 Proposed library API (opt-in, Export major, ExportWindow minor 3 to 4)

All new fields are optional. A descriptor without them builds exactly today's frame, so BL and LH see no change. Each field below has options with their trade-offs.

**1. Remembered choices: `memory`.**

```lua
memory = { get = function(key) return value end, set = function(key, value) return stored end }
-- keys: "format", "dataset:" .. view.title, "channel", "whisperTo", and each host row's key
```

- **Option M1 (accessor functions; my lean).** MM maps each key to `NS.GetSetting` and `NS.SetByPath("export." .. key)`, so validation, logging, `CONFIG_CHANGED`, `WINDOWLESS_GROUPS` and the hidden schema rows all keep working. There is **no SavedVariables migration**, because the keys stay `export.metric`, `export.channel`, `export.whisperTo` and `export.lines`. A refused `set` (for example `"format"`, which MM has no row for) falls back to the existing in-session memory.
- **Option M2 (a raw host table, as the issue words it: "a host-owned saved-variable table passed in").** This is simpler for future hosts, but MM's writes would bypass its single write seam. The schema validators and `CONFIG_CHANGED` announcements would be skipped, which goes against MM's `writeExport` contract (`Export_Modal.lua:90-104`). It could be accepted as a shorthand that is wrapped into M1 internally.
- **Rule:** a remembered value the view no longer offers falls back exactly as today (`choose`, `:354-360`).

**2. Host rows: `rows`**, for MM's Metric and Lines.

```lua
rows = { { key = "metric", label = "Metric: %s", options = function(view) return {{value,label}...} end,
           default = function(view) end }, ... }
```

- Each row is a `W.Dropdown` the library draws in the grid. Picks go through `memory.set(key)`, and the current values reach the chat `lines` builder.
- **Trade-off:** this is generic, so any future host gets extra selectors. The alternative, `onBuild(frame, y)` with the host drawing its own controls, breaks the library's ownership of the layout and is what the Known-limitations trigger asks to avoid.

**3. Chat output: `chat`.** If this field is absent, there is no chat button and no channel row.

```lua
chat = {
  channels  = { {key,label,chatType,needsName,usesTarget,selfOnly}, ... }, -- default lib.CHAT_CHANNELS (MM's 8)
  lines     = function(view, choices) return lines | nil, reason end,      -- host renders, in the click
  print     = function(line) end,         -- SELF output and notices (host's prefixed printer)
  sender    = function() return sendFn end, -- default C_ChatInfo.SendChatMessage, else global; test/sim seam
  noteSystem = "auto" | false,            -- library arms its own CHAT_MSG_SYSTEM listener while a whisper tail is queued,
                                          -- or false and the host feeds win:NoteSystemMessage(msg)
}
```

- **The library owns:** the Channel row, the Whisper-to row, the target rules from `TargetName`, the refusal sentences, the pacing (STAGGER, BATCH, GAP as `lib.CHAT_*` constants), the hardware-event burst and its warning, supersede, latch cancel (the existing `lifecycle` read at each timer), the whisper-not-found cancel, the 255-byte guard (cut on a UTF-8 boundary with `...`, the same way Export's `cut` already works) and an optional `lib.CHAT_MAX_LINES` cap.
- **The host owns:** the lines and the words. The library has no locale, so every sentence is a `strings` key the host overrides. MM passes its `L[...]` strings.
- **Where the code lives:**
  - (a) inside ExportWindow.lua. It is 589 lines now and would reach about 1000, under the 1500 cap.
  - (b) a third paired file, **`ExportChat.lua`**, which publishes a headless `Export.ChatSend(lines, spec)` and the `Window` uses it. This keeps the pure send policy testable without a frame, and DropWatcher's Asks could reuse it later. **My lean is (b)**, with the Compat decline row (`version-6-docs.md:554`) re-ruled to point at it.
  - (c) a Compat member. This contradicts the recorded decline and Compat's "no content" rule.
- **The chat path is never stepped.** The lines are built and line 1 is sent in the click's own frame, because SAY, YELL and CHANNEL need a hardware event (MM's bug history, `Export.lua:701-724`). The Stepper's first step is always a later frame (`ExportWindow.lua:16`). The stepped Job still drives the copy path, which satisfies the issue's "Done when". The docs should state that `chat.lines` must be cheap, the way MM's 41 lines are.
- **Hide does not cancel a send in flight.** This is MM's current behaviour. A new send, the latch, or `win:CancelSend()` does.

**4. Availability: `available = function() return ok, reason end`**, read at Open, at each click and on `win:Refresh()`.
- While it answers false, both buttons are disabled and the warning line shows `reason`.
- MM calls `win:Refresh()` from its `RESTRICTION_CHANGED` bus target, which replaces `refreshModal`'s repaint.
- **This is not the same thing as call 5.** Call 5 ("keep running in combat") is about the stepped build's frame budget. MM's refusal is a secret-value correctness rule and stays a host predicate. The docs should say so, so that call 5 is not read as removing it.

**5. Refusing an empty dataset.** A dataset's `get` may answer `false, reason`, which is distinct from nil. Nil keeps today's "export an empty table". On `false`, the library calls `chat.print(reason)` (or a new `onRefuse(act, reason)`) and opens nothing. MM uses this for "There is nothing to export." Making it a distinct value keeps BL and LH byte-identical.

**6. Hiding a one-choice Format row: `hideSingleFormat = true`.** MM's view offers `formats = {"csv"}`.
- **Option F1:** hide the row, matching MM's layout today.
- **Option F2:** offer MM all four formats. This gains Markdown and text, but the 34-column stat table is unreadable in text, which goes against adopter rule 5 in the docs.
- The flag must be opt-in. Auto-hiding would change any future single-format BL or LH view, though neither passes one today.

**7. A second button through `makeButton`.** It is called with `icon = "chat"`. The docs should say the host's `makeButton` must honour the `icon` argument (BL's does not).

**New handle methods:** `win:Print(choice)` (the chat button's body, headless-testable), `win:CancelSend()`, `win:IsSending()`, `win:Refresh()`, `win:NoteSystemMessage(msg)` and `win:GetChannel()`. **New members:** `lib.CHAT_CHANNELS`, `lib.CHAT_STAGGER = 0.3`, `lib.CHAT_BATCH = 5`, `lib.CHAT_BATCH_GAP = 1.0`, `lib.CHAT_HW = {SAY,YELL,CHANNEL}`, `lib.CHAT_MAX_BYTES = 255`, and new `WINDOW_STRINGS` keys (`channel`, `whisperTo`, `print`, `noName`, `noTarget`, `notPlayer`, `burstWarn`, `sent`, `notFound`, `noSender`).

### A.4 Proposed window layout with the additions on

This keeps the library's grid: 24-high rows at a 32 px pitch from y = -40, 340 wide. Rows that are not offered take no space.

| # | Row | Shown when |
|---|---|---|
| 1 | Data set | more than 1 dataset (as today) |
| 2 | Format | more than 1 format, or `hideSingleFormat` is not set |
| 3..k | Host rows, in `rows` order (MM: Metric, Lines) | `rows` is given |
| k+1 | Channel | `chat` is given |
| k+2 | Whisper to: inset with caption and EditBox (`S.Inset`, `S.Text` accent, `S.EditBox` from the owner's skin) | the channel row has `needsName` (WHISPER only, as in MM) |
| status | a centered, wrapping small line 16 px high plus the 8 px gap, in a skin colour (MM: `mm.warn`) | `available()` gives a reason |
| last | Buttons: **[Export to CSV] [Print to Chat]**, each (340 - 8) / 2 = 166 x 24 | `chat` is given; otherwise one 340 px button as today |

- **Height:** `86 + 32 * rows` (+24 when the status line shows). This keeps today's 182 and 150 exactly.
- **MM's case** (Format hidden; Metric, Lines, Channel; buttons) gives 4 rows = **214**, 246 with the whisper row, and +24 while restricted. Today it is 240 or 270. The modal gets a little shorter and moves to a 32 px pitch from MM's 30 px.
- **Order trade-off:**
  - **Option O1:** host rows first, then Channel, then Whisper (shown above). The whisper box then sits directly under Channel, which reads better.
  - **Option O2:** let the host interleave rows by name (`order = {"metric","channel","lines"}`), which keeps MM's current order of Metric, Channel, Lines.
  - O2 means more API surface for one host, so O1 is simpler. Either way, EXPORT-3 and EXPORT-15 must be reworded.

### A.5 How MultiMeters moves over

**What it keeps:**
- `Export.Available` as the `available` predicate, plus the open-time refusal before `win:Open`.
- `Export.Build`, `Table`, `CSV`, `ChatLines`, `ResolveMetric` and `SessionLabel` (the view's dataset `get` and `chat.lines`).
- The metric seed on open (written through `SetByPath` before `win:Open`, as now).
- The four profile keys and hidden schema rows (`memory` maps 1:1, so no migration).
- `Const.EXPORT_CHANNELS` (passed as `chat.channels`, labels through `L`).
- Its localized sentences (`strings`).
- The test-mode printer (the `sender` seam, or a `chat.print`-wrapping sender).
- The CHAT_MSG_SYSTEM fan-out (it can feed `win:NoteSystemMessage`, which matches architecture-§4's "core gets every game event", or set `noteSystem = "auto"` and drop the call).
- The stand-down (`lifecycle` = NS.Lifecycle; `CancelSend` delegates).
- The copy window's mono font, the strata `Const.LAYERS.STRATA.MODAL`, and `anchorTo` set to the invoker's **anchor** frame, never its visible frame (rule R3, `Export_Modal.lua:296-317`).

**What it retires:**
- Almost all of `Export_Modal.lua` (EnsureFrame, the selectors, the whisper row, the buttons, refreshModal, GEOM and `Export.__geometry`, `__copyWindow` and `__showCopy`).
- From `Export.lua`: Send, SendDelay, NeedsHardwareEvent, ChatBatch, cancelQueue, NoteSystemMessage, TargetName, ResolveChannel and playerNotFoundPattern, if the library owns the send.
- The ARCHITECTURE Known-limitations bullet (`:309-316`).

**Tests:**
- Re-point `test_export_modal.lua` cases at the handle seams (`GetFrame`, `win:Print`).
- The GEOM test (`:216`) becomes the library's layout test.
- The pure send cases in `test_export.lua` move into a new LibKa0s `tests/test_export_chat.lua`.

**Smoke:**
- Reword EXPORT-3, 4, 15-21, 38-47, 49 and 63.
- Add LibKa0s rows for a BL and LH regression (the modal is unchanged).

**Risks to call out:**
- MM's dropdowns pass `chevron = NS.Icon("chevron-down")` (`Export_Modal.lua:694`). The library's `W.Dropdown(f, w, { owner })` (`ExportWindow.lua:225`) passes none, so MM's chevron art would change unless the descriptor gains a `chevron` field.
- The title bar's paint differs: MM uses `S.TitleBar` with `place = true`, and the library uses `S.Header` only. That is a skin check for EXPORT-56 and EXPORT-63.

---

## Part B: OutfitterReborn, drawing the Forever side tab's icon whole (owner call 2)

**Where it is cropped** (`modules/Dock.lua`; the Forever template is `SIDE_TAB_TEMPLATE = NS.PerClient({ forever = "LargeSideTabButtonTemplate" })` at `:318`; the look is `"sidetab"` from `modules/Sheet.lua:178,182`):
1. `:491-494`, `applyLook`'s `sidetab` branch: `NS.SetIcon(own, NS.DefaultOutfitIcon())`. This came from 75dc254 and was `own:SetTexture(...)` before. `DefaultOutfitIcon` always answers a fileID (`modules/Outfits.lua:710-714`, `ValidFileId`). `Core.SetIcon` (`LibKa0s/CoreIcon.lua:108-115`) therefore always crops it 0.08.
2. `:759-760`, `paintDefaultIcon` (runs on a settings change and on resume): `if own then NS.SetIcon(own, tex) end`.
3. The fallback inside the sidetab look, used when the template has no `Icon`: `button.icon` was cropped once in `buildLooks` (`:421`, `NS.CropIcon(button.icon)`) and keeps those coords through `:757`'s `SetTexture`. In the client the template always has `Icon`, so this only matters defensively.

**Change:**
- At sites 1 and 2: `own:SetTexture(tex); own:SetTexCoord(0, 1, 0, 1)`. The reset keeps a re-placed look clean. `NS.SetIcon(own, tex, 0)` also works, because `inset(0)` gives 0 and so coords of 0..1, but it reads as a hidden trick.
- Optionally, in the sidetab branch: `button.icon:SetTexCoord(0, 1, 0, 1)`, with `NS.CropIcon(button.icon)` again in the `tab` branch, because Forever can switch between `chonkytab` and `sidetab`.
- Leave the Retail `tab` look cropped (`:421`; IR-OR-2 and `tests/test_dock.lua:498-509` pin 0.08), and leave Chonky's masked round icon as it is.
- Update the comment block at `:299-303`, which talks about the Retail tab and is still accurate, and add a line at the sidetab branch saying "drawn whole like the strip's neighbours (owner call 2, 2026-12-22)".
- The hand-crop source scan (`tests/test_outfit_icons.lua:351-366`) only matches `0.0[5-9], 0.9[1-5]`, so `SetTexCoord(0, 1, 0, 1)` passes it.

**Tests that pin the current behaviour:**
- `tests/test_dock_forever.lua:52-83` ("the template's unsized Icon takes the outfit icon"), lines 74-78, assert 0.08 and 0.92 on `button.Icon`. Flip them to 0, 1, 0, 1 with a red-under note ("red under: NS.SetIcon, the 0.08 crop of 75dc254").
- Add a case where `paintDefaultIcon` (a settings write of `outfits.defaultIcon`) keeps the template Icon whole.
- Optionally, a case where a sidetab fallback (`button.icon` with no template `Icon`) draws whole.

**Smoke rows to reword** (`docs/smoke-tests.md`):
- **IR-OR-3** (`:1206`) currently reads "now cropped (no bevel at its edge). Owner's call: ...". Reword to: "The outfit icon fills the tab as the mode tabs' icons do, **drawn whole like its neighbours** (owner call 2); on ChonkyCharacterSheet the round masked icon is unchanged".
- IR-OR-1 (`:1204`) says "every game icon is cropped". Add "except the Forever side tab (IR-OR-3)".
- SM-IC-OR-3 (`:880`) is unaffected.

---

## Part C: ItemSearch, making worth per kill match the Keep/Sell verdict (owner call 4)

**Today:**
- `modules/NPCSearchModel.lua:223-245` (`dropRows`) reads `auction = ctx.auctionPrice(d.id, info)`, which is Auctionator's **raw** price, then `valueOf(sell, auction)` = `auction > sell and auction or sell` (`:201-204`), and `perKill = chance * value`.
- `NPC.Worth` (`:154-169`) sums these and sets `best` when `auction > sell` (`:161`).
- `modules/NPCSearch.lua:302-317` (`staticContext`) sets `ctx.auctionPrice` whenever **Auctionator is loaded or test mode is on**. It never reads `auction.enabled`, the cut, the deposit, the margin, the bind type or the stack count.
- **The cache:** `NPC.Static` (`NPCSearch.lua:453-461`) keys kept facts **only on `IAU.Stamp()`**, which moves only on `AUCTION_HOUSE_CLOSED` while Auctionator is loaded (`ItemSearchAuction.lua:163-172`). The settings' `auctionChanged` (`settings/ItemSearchRows.lua:116-120`) bumps the verdict generation, not the stamp.

**The verdict's rule** (`modules/ItemSearchAuction.lua`):
- `IAU.Rule()` (`:198-206`) returns `on` (`auction.enabled`, default true), `duration` (8 h), `cut` (5) and `margin` (10).
- `IAU.Deposit(vendor, hours, stack)` = `max(vendor * DEPOSIT[h], 100 / stack)`, with DEPOSIT 2 h 0.05, 8 h 0.20, 24 h 0.60 and MIN_DEPOSIT 100 (`core/Constants.lua:217-226`).
- `IAU.Net` = `price * (1 - cut/100) - deposit` (`:79-81`).
- `IAU.Via(item, rule)` (`:88-96`) answers vendor when the rule is off, the item is bound (BOUND bind types 1, 4, 7, 8, 9) or there is no price. Otherwise it answers **auction when `net > vendor * (1 + margin/100)`**.
- `IVD.ClientFacts` (`ItemSearchVerdict.lua:921-945`) reads the price only when `rule.on`. The test-mode path is `cannedFacts` (`:888-899`).

**Change:**
1. **Context** (`NPCSearch.lua:311-317`): set `ctx.auctionRule = { on, duration, cut, margin }`, a copy of `IAU.Rule()` (that function returns one shared table it refills). Set `ctx.auctionPrice` only when `rule.on` and (Auctionator loaded or test mode).
2. **Model** (`dropRows`): build `{ sellPrice = sell, bindType = info and info.bindType, stackCount = info and info.stackCount, auctionPrice = auction }` and call `NS.ItemSearchAuction.Via(item, ctx.auctionRule)`, which is pure. Then `value = via == "auction" and net or sell`. Store `auctionNet = net` (or `via`) on the row so the hovers and `Worth.best` can read it.
   - **Option W1 (my lean):** use `Via` with its margin. The drop's Verdict badge word and its Value then never disagree, which is what "Match the verdict" means.
   - **Option W2:** `max(vendor, net)` with no margin. This gives a slightly higher worth, but an item the badge calls "Vendor" could still be counted at its auction net.
   - In test mode `info` is nil for canned items, so either pass the canned `bindType` and `stackCount` from `NS.TestMode.ClientFacts`, or let the glue supply `ctx.auctionVia(itemID, sell, info)`, which builds the facts the way `IVD.ClientFacts` does. That keeps the model pure and in one place.
3. **`NPC.Worth`** (`:161`): `best = best or d.via == "auction"`, or `(d.auctionNet or 0) > (d.sell or 0)`. `vendor` stays chance times sell.
4. **Cache:** add an unconditional `IAU.Restamp()`, or let `Touch` take a `force` argument, and call it from `auctionChanged`. Otherwise toggling the setting, or changing cut, duration or margin, leaves kept worths stale until the auction house closes. `NPCSearchTipCache` is also stamp-keyed (header `:15`), so it follows.
5. **Words:**
   - The Value hover (`NPCSearchCells.lua:265-272`) shows the **net** as `Auction ~<net>`, matching `IAU.PriceLines`/`NetText`. Its hint "Per kill: the chance times the better of the two prices." becomes "...times the vendor price, or the auction price after the cut and deposit when the Keep or Sell comparison says Auction".
   - The column tip (`NPCSearchTabs.lua:63`), the worth hint (`NPCSearchPane.lua:299`), "in drops (best of vendor and auction)" (`NPCSearchTip.lua:272`) and "Drops (best)" (`NPCSearchCells.lua:224`) all need the same rewording, plus the comments at `NPCSearchModel.lua:24-27,143-150` and `NPCSearchTip.lua:43`.

**Effect on the existing fixtures:**
- With stack 1 the minimum deposit is 100c a unit, so an invented price of 20c gives `net = 19 - 100 = -81`, and the tonic counts at its vendor price of 8.
- Every auction-wins assertion that uses tiny prices flips. The fixtures need prices well above 100c, for example 2000 against a sell price of 8: net 1800, perKill 1080.
- Real cheap drops (under about 1s 5c) will no longer count at auction. That is exactly the verdict's behaviour.

**Tests that pin the current behaviour:**
- `tests/test_npc_search_model.lua:55-68` (Worth's `best` and `vendor`), `:118-146` (best of raw prices: 20 > 8, 3 < 8, sell 0 with auction 50 gives `0.6*50`, and no auction read) and `:148-163` (the glue with prices 20 then 50, `worth.drops` 12 then 30). `:165-171` should still hold.
- `tests/test_npc_search_tip.lua:127-140` ("Worth per kill | 912c", "in drops (best of vendor and auction) | 12c"). Under the new rule this reads 905c with plain "in drops" unless the price is raised.
- `tests/test_npc_search_pane.lua:359-393` (the Value hover shows the raw "4321c"; under the new rule it shows the net, e.g. "~4005c" with the default 8 h rule, a client stack and the deposit).
- `tests/test_npc_test_mode.lua:133-137` and `tests/test_npc_search_world.lua:161-170` only check that worth exists and how it is summed, so they are unaffected.
- **New cases needed:**
  - `auction.enabled = false` with Auctionator loaded gives vendor only and no "best".
  - A bound drop (bindType 1) counts at vendor.
  - Below the margin counts at vendor (W1).
  - A cut or margin change moves the stamp, and `NPC.Static` builds a new table.
  - The badge's look and the Value agree for the same drop.

**Smoke rows to reword** (`ItemSearch/docs/smoke-tests.md`):
- **NS-TIP-20** (`:740-746`): "at the best of vendor and auction" becomes "at the vendor price, or the auction price after the cut and deposit when Compare with Auctionator prices is on and the drop's badge would say Auction". Add the step "turn Compare with Auctionator prices off → the plain vendor figure, at once (no /reload)".
- **NS-TIP-21** (`:747-751`) is unchanged, apart from adding "or a cut, margin or duration change moves it at once".
- **NS-WIN-16** (`:947-953`): "Value is its chance times its Auction price" becomes "times its auction net (the Value hover's Auction ~figure)". The "Drops (best)" wording follows the rename.
- The Value hover row in the window rows at `:812-818` ("Vendor, then Auction when Auctionator knows a price") becomes "Auction ~<net> when the comparison is on".
- NS-WIN-9 and NS-WIN-22/23 are unaffected, since only the worth's value changes.

---

## Key files
- /mnt/d/Profile/Users/Tushar/Documents/GIT/LibKa0s/LibKa0s/ExportWindow.lua
- /mnt/d/Profile/Users/Tushar/Documents/GIT/LibKa0s/docs/api/Export/version-2.3-docs.md
- /mnt/d/Profile/Users/Tushar/Documents/GIT/LibKa0s/docs/api/Compat/version-6-docs.md (line 554, the ChatSender decline)
- /mnt/d/Profile/Users/Tushar/Documents/GIT/MultiMeters/modules/Export_Modal.lua
- /mnt/d/Profile/Users/Tushar/Documents/GIT/MultiMeters/modules/Export.lua
- /mnt/d/Profile/Users/Tushar/Documents/GIT/MultiMeters/settings/Schema_General.lua (296-338)
- /mnt/d/Profile/Users/Tushar/Documents/GIT/MultiMeters/docs/ARCHITECTURE.md (309-316)
- /mnt/d/Profile/Users/Tushar/Documents/GIT/BankLedger/modules/Export.lua (397-427)
- /mnt/d/Profile/Users/Tushar/Documents/GIT/LootHistory/core/WidgetsSetup.lua (260-311)
- /mnt/d/Profile/Users/Tushar/Documents/GIT/OutfitterReborn/modules/Dock.lua (318, 421, 491-494, 759-760)
- /mnt/d/Profile/Users/Tushar/Documents/GIT/OutfitterReborn/tests/test_dock_forever.lua (52-83)
- /mnt/d/Profile/Users/Tushar/Documents/GIT/ItemSearch/modules/NPCSearchModel.lua (154-169, 201-245)
- /mnt/d/Profile/Users/Tushar/Documents/GIT/ItemSearch/modules/NPCSearch.lua (302-317, 453-461)
- /mnt/d/Profile/Users/Tushar/Documents/GIT/ItemSearch/modules/ItemSearchAuction.lua (79-96, 198-206)
- /mnt/d/Profile/Users/Tushar/Documents/GIT/ItemSearch/settings/ItemSearchRows.lua (116-150)