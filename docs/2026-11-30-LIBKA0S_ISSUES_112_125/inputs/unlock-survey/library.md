# LibKa0s unlock/move machinery (master)

All paths are under `/mnt/d/Profile/Users/Tushar/Documents/GIT/LibKa0s`, read with `git show master:`. "WDH" means `LibKa0s/WidgetsDragHandle.lua` (998 lines, DRAG_MINOR 17). "Tip" means `LibKa0s/WidgetsDragHandleTip.lua` (207 lines, minor 3). "W" means `LibKa0s/Widgets.lua` (998 lines, MINOR 30). "Doc" means `docs/api/Widgets/version-30.4.7.17.3.8.8.7.2.2-docs.md` (the latest).

There are two separate widgets, and they are not the same thing:
- **`lib.DragHandle`** is the unlock strip. It is dark with a gold edge and a centered label, and you drag it to move a frame.
- **`lib.TestStrip`** is the test/sim mode strip. It is an amber or cyan wash with text, and it does not move anything.

## 1. DragHandle: the unlock/move strip

### Construction (`lib.DragHandle(parent, spec)`, WDH:958-998)
- Returns nil when there is no `parent` or no `CreateFrame` (WDH:959).
- The handle is a `Button` (`CreateFrame("Button", spec.name, parent)`, WDH:961) with height `DRAG_HANDLE.HEIGHT` = 18 (WDH:963).
- Build order (WDH:970-993):
  - level (`dhLevel`)
  - `ignoreParentAlpha`
  - chrome
  - label
  - label font
  - `EnableMouse(true)`, then `RegisterForDrag("LeftButton")`
  - drag scripts
  - OnEnter/OnLeave tooltip
  - right-click
  - marks, built right to left: close, settings, help
  - methods
  - fit-on-show
  - `SetLabel`
  - skin repaint hook
  - owner check
- It ends with `handle:Hide()` (WDH:996). It is **born hidden, unanchored and with no width**.
- **After birth the library never calls SetPoint, Show, Hide, SetShown or SetWidth itself** (WDH:25-34, Doc:1874-1886). There is one exception, the re-fit described below.

### Size and placement relative to the moved frame
- **The library does not place it.** The host anchors it, sizes it and shows it (WDH:27-29, Doc:1979-1983).
- `DRAG_HANDLE.GAP = 2` is published for the host to use; the library never uses it itself (WDH:197, Doc:1729-1730).
- Width comes from `handle:Measure()`, which is `ceil(labelWidth) + FIT_SLACK(2) + Reserve()*2` (WDH:840-842).
- `handle:ApplyWidth(minWidth)` sets the width to `max(Measure(), minWidth)` and records the fit (WDH:856-861).
- `Reserve()` (WDH:637-642) is `RESERVE` (29), plus `HELP_HIT+CLOSE_GAP` (14) for the X and another 14 for the gear. With all three marks it is 57 per side (Doc:1971).
- Measuring is done on an off-screen, shown 1x1 host parented to UIParent. The host is scaled to match the strip's effective scale (WDH:313-342, 397-403), so secret geometry is never read (WDH:301-307).
- How in-library hosts place it:
  - Callout: `handle:SetPoint("BOTTOM", S.frame, "TOP", 0, HANDLE_GAP=2)`, then `ApplyWidth()` (`LibKa0s/Callout.lua:239,708-709`).
  - Feed: `TOP` at the container's `BOTTOM -2` when the feed grows up, else `BOTTOM` at its `TOP +2`, with `ApplyWidth(L.width)` (`LibKa0s/FeedInput.lua:63,79-88`).
- Level:
  - With a numeric `spec.level`, the level is the parent's level + offset, read through `spec.number`. It is set before the marks are built (WDH:782-791).
  - `handle:ApplyLevel()` re-applies that level and sets every mark to level + 1 (WDH:867-875).
  - `ignoreParentAlpha` calls `SetIgnoreParentAlpha(true)` (WDH:795-798).

### How the strip is drawn
- `lib.DRAG_HANDLE` (WDH:195-230):
  - HEIGHT 18
  - GAP 2
  - HELP (mark art) 8
  - HELP_HIT (mark frame width) 14
  - HELP_INSET 6
  - HELP_CLEAR 12
  - FIT_SLACK 2
  - CLOSE_GAP 0
  - computed: HELP_GUTTER 3, RESERVE 29
- **Chrome** (`dhBuildChrome`, WDH:646-658):
  - a BACKGROUND fill over all points
  - four 1-physical-pixel edges drawn as textures with `lib.__pixelLine`, never a BackdropTemplate (WDH:433-454)
  - or the host's `spec.edge(frame,1,r,g,b,a)` if it passes one
- **Default palette** (`DH_PAL`, WDH:274-276):

  | Part | Color |
  |---|---|
  | bg | 0,0,0,0.75 |
  | edge | 1,0.82,0,0.6 |
  | label | 1,0.82,0 (gold) |
  | mark tint | 0.7,0.7,0.72 |
  | hover | 1,0.5,0 |
  | close hover | 1,0.3,0.3 |
  | tooltip | title gold, body white, footer 0.6 grey |

- **Skinned palette** (owner set), skin tokens (WDH:281-293):
  - `handle.bg`, `handle.edge`
  - `text.accent`
  - `icon.tint`, `text.link`
  - `close.rest`, `close.hot`
  - `gtip.title`, `gtip.value`, `gtip.footer`
- **Label** (`dhBuildLabel`, WDH:731-745):
  - FontString, OVERLAY, face `spec.labelFont` or `GameFontNormalSmall`
  - LEFT at `+Reserve`, RIGHT at `-Reserve`
  - JustifyH CENTER, no wrap, MaxLines 1, so a long label truncates
  - an owned strip draws it in the skin's body face (WDH:662-667)
- **Marks**, left to right `[?][settings][X]` (WDH:985-988):
  - Each mark is a Button 14×18 holding an 8×8 OVERLAY icon at CENTER (WDH:496-518).
  - The X sits at `RIGHT -HELP_INSET`. Each other mark is anchored with RIGHT to its right-hand neighbour's LEFT (WDH:501-505).
  - Every mark copies the strip's OnDragStart and OnDragStop (WDH:506-508).
  - Hover changes the tint and shows the tooltip (WDH:523-532).
  - Art comes from the host path if given, else the owned Ka0s icon, else a Blizzard fallback (WDH:266-268). The fallbacks are InformationIcon (WDH:234), UI-StopButton (WDH:238) and UI-OptionsButton (WDH:566).
  - The X is built only when the host passes `onClose` (WDH:548).
  - The gear is built unless `settings == false` (WDH:583-585, 598-611).
- **Tooltip** (Tip):
  - Three bands (title, body, footer). Each entry is a string, a function evaluated on every hover, or `{v,r,g,b}` (Tip:84-132).
  - Owned by UIParent at ANCHOR_NONE and attached centered **above the strip** with `LibKa0s-Tooltip-1.0`'s `PlaceAttached`; it goes below only when there is no room above (Tip:177-184).
  - If the strip's rect is secret, the tooltip is placed above the nearest readable ancestor, up to 32 levels; if none is readable it is hidden (Tip:153-169).
  - Default mark words (Tip:193-205): `DRAG_HANDLE_STRINGS = { HELP_TIP="Drag to move", SETTINGS_TIP="Open settings" }`. The X uses `Tooltip.CloseTip(owner)` or "Close".
  - Retired fields, accepted but never read: `tooltipOwner`, `tooltipAnchor`, `tooltipPlace`, and a descriptor's `owner`, `anchor` and `place` (Tip:27-37).

### Right-click
`dhRightClick` (WDH:589-592):
- If `spec.onRightClick` is set, that runs.
- Otherwise, if the strip has the gear, a right-click does what the gear does (`dhOpenSettings`). This is minor 17.
- Otherwise there is no click at all; nothing is registered for it (WDH:472-479).

`dhOpenSettings` (WDH:570-579) tries, in order:
1. `spec.settings` if it is a function
2. `spec.onSettings`
3. `Core.OpenSettings(settingsOwner or owner)`

Each runs under pcall.

How each part handles clicks:
- The strip registers `RightButtonUp`, gated on the right button (WDH:983).
- The `?` passes the right-click through (WDH:628).
- The X and the gear run their own action on a left click. They pass a right click to `rc` (WDH:554-561, 604-609).

### Drag/drop and snapping
- `dhSetDragScripts` (WDH:750-765):
  - OnDragStart: asks `spec.canDrag()` (a false answer moves nothing), then calls `spec.moveFrame:StartMoving()`, sets `__dragging`, then calls `spec.onDragStart()`.
  - OnDragStop: only if `__dragging` is set, calls `moveFrame:StopMovingOrSizing()`, then `spec.onDragStop()`.
- **The library has no snapping, no clamp and no grid.** The host keeps the clamp (Doc:1981).
- The only "snap" anywhere is Feed's own nearest-slot logic (`PlaceFromRect`), which runs in its `moved` (`LibKa0s/FeedInput.lua:206-224`).

### Saving the position
- **The library never saves.** The host saves in `onDragStop` (WDH:27-28 and WDH:889 "where a host saves the position"; Doc:1979-1987).
- Examples:
  - Callout: `savePosition` reads `GetPoint(1)` and writes it through its route (`LibKa0s/Callout.lua:654-673`). `endDrag` saves when a lock lands mid-drag (`Callout.lua:677-682`).
  - Feed: `moved` sets `SetUserPlaced(false)`, works out the slot and nudge, re-anchors, then calls `d.onMoved(x,y,slot)` (`LibKa0s/FeedInput.lua:214-224`).

### Combat behavior
- The drag scripts do no combat check. A combat refusal is the host's job, through `canDrag` (WDH:751).
- The fit-on-show is skipped in combat (WDH:816-823).
- The skin-repaint re-fit **can** run in combat. That is safe because the strip is not protected. A host that anchors a protected frame to the strip must pass `onRefit` and defer the work itself (WDH:48-52, 671-679).
- In-library hosts: Feed refuses an unlock in combat (`LibKa0s/FeedInput.lua:184,270-272`). Callout's `SetLocked` has no combat gate (`LibKa0s/Callout.lua:979-997`).
- The host owns lock/unlock: `SetShown` and `EnableMouse` (`Callout.lua:989-990`), or `Show`/`Hide` and `SetMovable` (`FeedInput.lua:258-282`).

### Every public `spec` option (WDH:879-956; Doc `### spec` at 1733)
- **Required:**
  - `label` (string)
  - `moveFrame` (frame)
- **Optional:**
  - `name`
  - `helpIcon`
  - `canDrag`
  - `onDragStart`
  - `onDragStop`
  - `onRightClick`
  - `onClose` (minor 3; every host MUST pass it)
  - `closeIcon`
  - `settings` (true, a function or false; minor 14, standard from 15)
  - `onSettings`
  - `settingsOwner`
  - `settingsIcon`
  - `settingsTooltip`
  - `closeTooltip`
  - `tooltip` (`{title, body={}, footer={}}`)
  - `helpTooltip`
  - `edge` (fn)
  - `number` (a secret-safe guard fn)
  - `labelFont`
  - `level` (an offset; minor 5)
  - `ignoreParentAlpha` (minor 5)
  - `owner` (skin owner; minor 6)
  - `panel` (minor 7)
  - `onRefit` (minor 8)
  - `L` (HELP_TIP, CLOSE_TIP, SETTINGS_TIP; minor 14)
- **Retired** (accepted, not read): `tooltipOwner`, `tooltipAnchor`, `tooltipPlace`.

### Instance methods and readable fields (WDH:826-875; Doc:1861-1878)
- Methods: `SetLabel(text)` (does not change the width), `Measure()`, `Reserve()`, `ApplyWidth(minWidth)`, `ApplyLevel()`.
- A host calling `SetWidth` or `SetSize` itself clears the auto re-fit (WDH:803-813).
- Readable fields: `handle.label`, `handle.bg`, `handle.help(.icon)`, `handle.close(.icon)`, `handle.settings(.icon)`.
- `lib.__DragHandleMeasurer(face)` is a test seam (WDH:332).

## 2. TestStrip: the test/sim mode strip (W:452-599)
- **Constants** (W:457-466):
  - `STRIP_FILL.test = {1,0.65,0.15,0.12}` (amber)
  - `STRIP_FILL.sim = {0.35,0.80,1.00,0.12}` (cyan)
  - `STRIP_H 18`, `STRIP_ICON 12`, `STRIP_INSET 6`
  - `lib.TEST_STRIP = {HEIGHT=18}`, which is read-only
- **Build** (W:562-599):
  - a `Frame` of height 18
  - a BACKGROUND fill over all points
  - when owned, `Skin:For(owner).Strip(fill,{kind,panel})` (W:576)
  - the optional icon: 12×12 at LEFT+6 (W:476-498)
  - the text: OVERLAY `GameFontNormalSmall`, LEFT at icon+6 (or strip+6), RIGHT at -6, JustifyH LEFT, no wrap
  - when owned, the text is `text.accent` (W:582)
  - born hidden (W:595); the mouse is enabled only when there is a menu
- **Right-click** (W:532-560):
  - Opens `lib.ContextMenu` at the cursor.
  - Rows: `END_TEST`/`END_SIM` (from `opts.onEnd`, which wins over `sim:Stop("stop")`), `STEP` (when the sim has steps), `RESTART`. The sim rows appear only while `sim:IsActive()`.
  - With no `onEnd` and no `sim`, it takes no mouse.
  - A strip docked to a HUD never gets the menu (W:594).
- **Docking** (`opts.dock` or `lib.DockTestStrip(strip, spec)`, W:601-805):
  - `"title"`: TOPLEFT/TOPRIGHT under the `titleBar`, with `inset`. If the title bar is hidden, it goes on the `window`'s top edge instead (W:713-724).
  - `"hud"`: BOTTOMLEFT/BOTTOMRIGHT at the `target`'s top edge, `gap` plus `clear`'s reach above it. It flips under the display when it would leave the top of the screen. It takes the target's strata and level+5. No mouse (W:691-711, 793-797).
  - Every measurement is pcall-guarded and checked for secret values (W:629-663).
  - It re-places itself on OnShow/OnHide/OnSizeChanged of the titleBar, window, target and clear frames (W:745-756).
  - Methods: `strip:Place()`, `strip:BodyOffset()`, `strip:IsFlipped()` (W:785-805).
  - `onOffset(offset, strip)` runs on show and hide (W:740-743, 770-775).
- **TestStrip `opts`** (W:513-520; Doc:1478-1496):
  - `text`, `icon`
  - `kind` (`"test"` or `"sim"`)
  - `owner`, `panel`
  - `sim`, `onEnd`, `L` (END_TEST, END_SIM, STEP, RESTART)
  - dock fields: `dock`, `titleBar`, `window`, `inset`, `onOffset`, `target`, `gap`, `clear`
- Public surface: `strip.text` and `strip.kind` (Doc:1506-1517).
- Deliberately not built: tooltip, color option, `ModeStrip` alias, `SetKind`, word wrap or measuring, test-mode state, icon fallback (W:45-54, 14-17; Doc:1535-1549).
- Feed docks its strips with `dock="hud"`, `gap=2` and `clear=S.handle`, so the strip stacks beyond the drag handle (`LibKa0s/FeedInput.lua:37-43,91-100,120-121`).

## 3. Related unlock/test toggles outside the widgets
- `LibKa0s/Launcher.lua:121,140,171,341-344,528-530`: `isTestMode`/`toggleTestMode`, the tooltip line `Test mode: %s` and the menu row.
- `LibKa0s/OptionsComposeMaster.lua:46,148-151,280-335,349-350`: the `testModePath` row, `lockIsPreview` (the Lock frame tooltip says that the unlocked view is the test mode), and the Sim row placed beside Test mode or Lock frame.
- `LibKa0s/CalloutSettings.lua:129,595-615`: a session-only `unlocked` toggle. Its UNLOCK_TIP reads "Shows the call-out with a drag strip...".
- Tests on master:
  - `tests/test_widgets_draghandle*.lua`: base, fit, layers, marks, place, rightclick
  - `tests/fixture_draghandle.lua`
  - `tests/test_widgets_teststrip.lua`
  - `tests/test_widgets_teststrip_dock.lua`

## 4. Doc locations (Doc file)
- DockTestStrip spec table and methods: 286-306
- TestStrip: 1471-1549
- DragHandle:
  - 1697-1706 (intro)
  - `DRAG_HANDLE` table: 1707-1731
  - `spec`: 1733-1824
  - tooltip descriptor: 1825-1860
  - instance methods: 1861-1892
  - measurer: 1894-1907
  - chrome: 1909-1918
  - marks: 1920-1931
  - label: 1933-1945
  - drag passthrough: 1947-1950
  - close mark: 1952-1977
  - what the host keeps: 1979-1993
- Minor 17 right-click change: 45-56
- Marks and tooltip change at 15 and 2: 115-134
