# LibKa0s#120 unlock mode: design spec (draft for the owner grill)

Mockup: `03_UNLOCK_MODE_MOCKUP.html` (published as a private artifact). Inputs: `inputs/unlock-survey/`. Owner answers go in `EXECUTION_RECORD.md`; where they differ from a recommendation below, the answer wins.

# LibKa0s#120 design brief: unlock anchors and the test mode strip

**Scope (issue body, `gh issue view 120`):** this is a library-level redesign of the anchor and the strip. The issue asks for a design pass, a mockup and /grillme before any code. The reference is LH `docs/superpowers/specs/2026-11-29-feedback-round-mockups.html:403-436`.

I read the four surveys and checked the cited code myself on `master`: `LibKa0s/FeedInput.lua:30-130,195-290`, `LibKa0s/FeedModel.lua:255-297`, `LibKa0s/Feed.lua:98`, LH commit `1049149`, LibKa0s commit `a0a96941`, `AuraMaster/modules/Anchors_Snap.lua:1-40`, `CharacterLedger/modules/GroupsSnap.lua:1-96`.

## 1. Current state

There are two unrelated widgets:
- **`DragHandle`** (`WidgetsDragHandle.lua:958-998`, minor 17) is born hidden, unanchored and with no width. After the constructor returns, the host owns every SetPoint, Show and width (WDH:25-34). It has no snapping and saves nothing (WDH:27-28).
- **`TestStrip`** (`Widgets.lua:562-599`) and **`DockTestStrip`** (`Widgets.lua:601-805`). `dock="hud"` always uses the target's top edge and flips only near the screen top (`Widgets.lua:691-705`). It never reads the grow direction.

Feed (LH) is the only host that already does goals 1, 2 and 4 in the library (`FeedInput.lua:79-88,228-256`).

### Goal 1: the anchor is as wide as the frame it moves
- **Natural width, independent of the frame:**
  - KickCD grid (`IconGrid_Handle.lua:232`) and cast bar (`Castbar_Handle.lua:173`)
  - RangeMaster (`Anchors_Screen.lua:141-157`)
  - Callout, over a 900px frame (`Callout.lua:186,708-709`)
- **Frame width used as a floor (already fine):**
  - AbsorbTracker (`Display.lua:275-282`)
  - ConsumableMaster (`MacroBar.lua:444`)
  - QuickComms (`Pad.lua:570-585`)
  - Feed (`FeedInput.lua:84-87`)
- **Wrong extent:**
  - AuraMaster's anchor frame is a single element, not the whole block (`Anchors.lua:315-316,988-1008`).
  - KickCD's grid shrinks to the primary-icon square when empty (`IconGrid.lua:510-521`).
  - Feed's container is 1px tall when empty (`FeedModel.lua:337`).
- **Hand-built, not the library widget:**
  - CombatTrail lanes use a whole-lane overlay (`LaneAnchor.lua:359-383`).
  - PanelMaster drags the whole panel (`Unlock.lua:131,341-358`).
  - PartyFrameEnhanced's grip is the label box (`Anchor.lua:301-336`).
  - OutfitterReborn's drag area is the title band (`Bar_Chrome.lua:145-160`).
- **No standard rule exists.** Placement and size "stay the host's" (`library-stack.md:107`).

### Goal 2: the anchor sits on the side the frame grows away from
Grow-aware placement exists only in AuraMaster, QuickComms and Feed:
- AuraMaster puts it on the start edge (`Anchors.lua:826-842`).
- QuickComms moves it below when the pad grows up (`Pad.lua:396-413`).
- Feed puts it opposite the growth (`FeedInput.lua:81-82`). Feed only knows UP and DOWN (`FeedModel.lua:110,144`); the mockup's "center grow" was never built.

Hosts that always put it on top, whatever the growth:
- AbsorbTracker (`Bar.lua:185`), though its bars do not grow
- ConsumableMaster (`MacroBar.lua:356`), although its grid fills downward
- KickCD (`IconGrid_Handle.lua:120-130`), with 8 grow directions (`IconGrid.lua:405-447`)
- RangeMaster (`Anchors_Screen.lua:135-139`)
- PartyFrameEnhanced (`Anchor.lua:301-336`), which grows DOWN, UP, LEFT or RIGHT (`Anchor.lua:51`)

There is no standard rule (`preview-mode.md:30` fixes the strip to the top edge).

### Goal 3: the strip sits outside the anchor and never covers content
- **Feed growing UP (the case in the LH build):** the handle is under the stack but the strip is on the container's top edge (`FeedInput.lua:37-42,73-77`; `Widgets.lua:690-705`). The two are on opposite sides. The mockup wants toasts, then the anchor, then the strip (`mockups.html:409-415`). `clear` only helps when the handle is on the same edge (`Widgets.lua:671-681`).
- **AuraMaster:** the strip docks on the placeholder block, which is not where the handle sits (`Anchors.lua:1184-1209`).
- **Markers are inconsistent:**
  - RangeMaster hides the strip while the handle is tagged (`Container.lua:101-103,658`).
  - QuickComms has no strip. Its handle carries the tag and shows even while locked (`Pad.lua:468,570-583`).
  - AuraMaster shows the tag and the strip, which doubles the marker against `preview-mode.md:18`.
  - DropWatcher draws one strip per toast (`Toast.lua:384`).
- **No strip at all (possible AP #97):**
  - CombatTrail lanes (`LaneVisibility.lua:163-165`)
  - the CombatTrail Callout
  - the WhatGroup popup (`Frame.lua:41-47`)
  - the PGFE panel when shown alone (`Panel.lua:1071`)
- **Host must re-place the strip after every move,** because a move fires no script (`Widgets.lua:623-624`).
- **Rule gaps:** no rule sets the stacking order, the side after a flip, or the gap. `frame-layering.md:59` allows a covering strip if it is raised.

### Goal 4: right-click opens the right settings page
- The library default is right-click = gear (WDH:589-592). The standard requires it (`standalone-windows.md:62`, v2.118.0).
- The gear target is whatever the host passes. "The right page" is undefined (`standalone-windows.md:59`, "where it has one").
- Hosts that already route to a precise page:
  - LH: Toasts with the feed selected (`ToastFeed.lua:60,253-258`)
  - KickCD: unit plus tab (`IconGrid_Handle.lua:168`)
  - AuraMaster: the container (`Anchors.lua:716-721`)
  - AbsorbTracker: the unit (`Bar.lua:166-168`)
  - QuickComms: the pad (`Pad.lua:369`)
  - ConsumableMaster: the bar (`MacroBar.lua:292`)
  - OutfitterReborn: "bar" (`Bar_Chrome.lua:154-156`)
- **The mockup's complaint, "today it opens the addon's main page", came from LH before minor 2.**
- **No right-click at all:** PanelMaster, PartyFrameEnhanced, CombatTrail lanes.
- **The test strip takes no mouse when HUD-docked** (`Widgets.lua:594`), so a right-click on the strip does nothing.
- `library-stack.md:107` still says "what a right-click means ... stays the host's", which contradicts v2.118.0.

### Goal 5: dragging next to another movable frame keeps the drop
**Root cause found for LH (F11), from commit `1049149`:**
- The drop was saved as a nudge from the feed's **old** slot, clamped to `NUDGE_MAX=600` (`Feed.lua:98`, `FeedModel.lua:265-274`).
- So a feed dragged far away, typically beside another feed, was clamped back.
- The fix is `PlaceFromRect`, which re-slots to the nearest of 9 slots (`FeedModel.lua:291-297`, `FeedInput.lua:212-224`, LibKa0s `a0a96941`).
- **"Next to another feed" was correlated with the bug, not its cause.** Nothing in the library snaps.

**Residual risk (PLAUSIBLE, not tested):**
- `PlaceFromRect` still clamps through `NudgeFromRect` (`FeedModel.lua:272-274`), and the stored values are clamped as well (`FeedModel.lua:142-143`).
- The slot x-anchors sit at 0, W/2 and W, so the worst-case nudge on x is about W/4.
- UIParent W can exceed 2400 units on an ultrawide screen with a low UI scale. Then W/4 > 600 and the drop snaps back again.

**Other drop overrides on record:**
- AuraMaster attach-snap, `C.SNAP_RADIUS`:
  - measured on the **strips** (`Anchors_Snap.lua:17-21`)
  - the clamp rect is widened over the strip (`Anchors.lua:1027-1040`)
  - so a wider anchor widens the snap reach
  - an attached container whose position reads secret jumps to the cursor (`AuraMaster/docs/ARCHITECTURE.md:707-708`)
- CharacterLedger merge-snap: 24 units, detach radius 128 (`GroupsSnap.lua:41-42,83`). Dropping beside another window merges it.
- PanelMaster grid snap ("jumped slightly", `README.md:266`).
- Unsaved by design: PartyFrameEnhanced stand-in (`StandIn.lua:169-176`), OutfitterReborn test window (`Dock.lua:236-247`).
- CombatTrail HUD: when the title bar is off, the drag frame hides with it, so the HUD cannot be moved (`Hud.lua:687-690`).

There is no standard rule. The save shape is an open question, with two spellings, `relPoint` and `relativePoint`, in use (`open-evolutions.md:111-135`).

## 2. Proposed library surface

**One composite: `W.UnlockAnchor(host, spec)`.** It is built on `DragHandle` and `TestStrip`, and the library owns placement. This reverses the "touches no anchor after the constructor" rule (WDH:25-34) for this composite only. `DragHandle` stays as the low-level primitive for windows and the Callout.

### `spec`
| Field | Required | Meaning |
|---|---|---|
| `moveFrame` | yes | The frame that is dragged. |
| `extent` | no | Frame or `fn() -> frame or l,b,r,t` that defines the visible extent. Default: `moveFrame`. Solves AuraMaster's single element, KickCD's empty grid and Feed's 1px container. |
| `grow` | no | `"UP"`, `"DOWN"`, `"LEFT"`, `"RIGHT"`, `"CENTER"`, a compound such as `"right_down"`, or `fn()`. Read again on every `Place()`. |
| `side` | no | Explicit override: `"TOP"` or `"BOTTOM"`. |
| `label` | yes | String. |
| `labelGrow` | no | Default true. Appends the mockup's arrow, a middle dot and the localized grow words, e.g. "▲ Loot · grows up" (`mockups.html:411,420`). |
| `openSettings` | yes | `fn(button)`. One function drives both the gear and the right-click. It replaces `settings`, `onSettings` and `onRightClick` for this widget. |
| `onClose` | see Q5 | Close action. |
| `canDrag` | no | Default refuses in combat (`InCombatLockdown`). Today the host must remember this (WDH:751). |
| `onDrop` | yes | `fn(pos)`. Gets the dropped rect, already converted to a save record. See the drop section below. |
| `owner`, `panel`, `L` | no | As today. |
| `snap` | no | Opt-in snap config. See the drop section below. |

### Methods
- `anchor:SetUnlocked(bool)`: shows or hides the handle. Owns `SetMovable` and `EnableMouse`.
- `anchor:SetMode(nil | "test" | "sim", text)`: builds or shows the owned TestStrip.
- `anchor:Place()`: called by the library on show, on extent `OnSizeChanged`, and after drop. A host calls it after a programmatic move.
- `anchor:Refresh()`: re-reads `grow` and the label.

### Defaults and geometry
- **Width** = `max(extentWidth, Measure())`. The label truncates first, then the floor wins.
- **Side, from the vertical component of `grow`:**
  - UP → BOTTOM edge
  - DOWN → TOP edge
  - CENTER, LEFT, RIGHT → TOP edge, per the mockup note "Center grow keeps it at the top" (`mockups.html:428`)
  - Compound `x_down` or `x_up` → by the vertical part
  - Horizontal centering on the extent stays.
- **Gap:** one constant, `ANCHOR_GAP`. Today it is 2 (`FeedInput.lua:63`, `DRAG_HANDLE.GAP`); the mockup uses 4 (`mockups.html:107`). See Q1.
- **Strip:** new `dock="anchor"` mode in `DockTestStrip`.
  - The strip stacks beyond the handle on the **same** side: toasts, anchor, strip when growing up; strip, anchor, toasts when growing down.
  - While the handle is hidden (locked plus test mode), the strip takes the handle's slot on the same side.
  - Flip near the screen edge: the whole stack (handle plus strip) moves to the opposite side together. `IsFlipped()` reports it.
  - Width = the anchor's width, and the strip covers nothing (`preview-mode.md:30`).
  - **While unlocked it takes the mouse,** and its right-click routes to `openSettings`. Its right-hand hint is the mockup's "drag to move · right-click for settings" (`mockups.html:414,419`). The current `ContextMenu` stays for the sim (`Widgets.lua:532-560`).
- **Colors:** skin tokens only, with no new literals.
  - handle: `handle.bg`, `handle.edge`, `text.accent` (WDH:281-293)
  - strip: `Skin.Strip(fill, {kind})` (`Widgets.lua:576`)
  - New optional tokens: `handle.edgeStyle` (solid or dashed, dashed drawn with `__pixelLine` segments) and `strip.hint` (the mockup's muted #9a9184), defaulted in `SkinDefs.lua:438-441`. Only if Q1 chooses the mockup look.
- **Layering:** the existing `level`, `ignoreParentAlpha` and `ApplyLevel` behavior is unchanged (`frame-layering.md:55-58`).

### Drop and snap
1. **No clamp below the screen.**
   - The library saves the dropped rect as `{point, relPoint, x, y}` relative to UIParent. It uses one canonical spelling, which settles `open-evolutions.md:123`.
   - The point is chosen by the grow origin: BOTTOM edge for UP, TOP for DOWN. This way growth does not move the origin, the same idea as OutfitterReborn's corner (`Bar.lua:15-21`).
   - It runs `SetUserPlaced(false)` (`FeedInput.lua:214`), then `onDrop(pos)`.
   - Clamping is only to the screen (`SetClampedToScreen`, with the rect widened over the handle and strip, as AuraMaster does at `Anchors.lua:1027-1040`).
2. **Feed** keeps its slot model but must stop clamping a drop.
   - Either raise or retire `NUDGE_MAX` for drops (`Feed.lua:98`, `FeedModel.lua:142-143,272-274`).
   - Or add slots so that W/4 can never exceed it.
   - Add a test with an ultrawide UIParent (2600×1080 units).
3. **Snap is opt-in only:** `snap = { targets = fn() -> rects, radius = 24, onSnap = fn(hit) }`. It uses CharacterLedger's pure `Nearest` core, a port of AuraMaster's (`GroupsSnap.lua:12-24`).
   - Measure on the **extent**, never on the handle or strip. A wider anchor must not widen the snap reach; AuraMaster today measures on strips (`Anchors_Snap.lua:19-21`).
   - Default `nil`. Without it, a drop beside another anchor-hosted frame never moves it.
4. **Mid-drag lock or combat:** stop the move, then save, as Callout does (`Callout.lua:677-682`) and Feed's `I.Lock` does (`FeedInput.lua` I.Lock).

## 3. Migration notes by frame type
- **Feed (LootHistory toasts):**
  - Switch `dockHandle` and `stripDock` to the composite with `extent` = the container, or the preview rows when empty.
  - `grow` = `L.grow`. `onAnchorClick` becomes `openSettings`.
  - Remove the drop clamp.
  - LH should pass the grow label (mockup gap 1).
  - Fix the `/lh unlock` scope mismatch: F12 at `design.md:23` disagrees with `ToastFeed.lua:260-261` and `smoke-tests.md:2496`. This is LH-local; record it, no library work.
- **Fixed HUD bars (AbsorbTracker bars, KickCD FREE cast bar):**
  - `extent` = the bar, no grow, so the anchor stays on top.
  - AbsorbTracker: keep body drag (`Bar.lua:292-299`); recheck the default stacking spacing (`docs/ARCHITECTURE.md:90`) if the gap changes.
  - KickCD cast bar: becomes full width (`Castbar_Handle.lua:173`).
- **Grids and pads (ConsumableMaster macro bar, KickCD icon grid, QuickComms pads, RangeMaster containers):**
  - `grow` is mapped from each addon's own setting:
    - ConsumableMaster: grows down, so the anchor stays on top (`MacroBarLayout.lua:12-48`).
    - KickCD: the 8 compound directions decide by their vertical part.
    - QuickComms: rightUp or leftUp → BOTTOM.
    - RangeMaster: rows grow from TOPLEFT → top.
  - KickCD: `extent` = the content rect; an empty grid needs a minimum extent.
  - QuickComms: drop the `PREVIEW`/`TEST MODE` label tag and the "shows while locked" behavior, then use the strip (Q3).
  - RangeMaster: stop hiding the strip under a tagged handle (`Container.lua:101-103`); the caption lift becomes the `extent` padding.
- **AuraMaster containers:**
  - `extent` = the block (`previewExtent`), not the one-element anchor.
  - The side comes from the start edge, as today.
  - Attach-snap moves to `snap` measured on extents.
  - The "only a container with nothing joined on its top edge carries a strip" rule (`Anchors.lua:1162-1170`) must be rebased on the anchor's side.
  - Highest-risk migration: secret-rect paths (`Anchors.lua:1174-1180`) and the jump-to-cursor limitation.
- **Hand-built overlays (CombatTrail lanes, PartyFrameEnhanced holders, OutfitterReborn bar, PanelMaster panels):**
  - CombatTrail lanes and PartyFrameEnhanced holders gain the composite: lane or holder = `extent`, scroll or grow direction = `grow`, and a settings route they lack today.
  - CombatTrail lanes also gain the missing strip.
  - OutfitterReborn's bar is window-style with a header, so it stays a title-band drag (window rules).
  - PanelMaster is out of scope; see Q6.
- **Callout (CombatTrail countdown):**
  - `extent` = the text's measured width, not the 900px frame.
  - Gains a strip in test mode (an AP #97 gap).
- **Windows (BankLedger, CombatTrail windows, DropWatcher, ItemSearch, LootHistory, MultiMeters, CharacterLedger, OutfitterReborn window, WhatGroup):**
  - Unchanged: title bar plus `dock="title"`.
  - Defects to fix separately:
    - CombatTrail HUD with its title bar off has no way to move it (`Hud.lua:687-690`). Give it the composite when the title bar is off.
    - The WhatGroup popup and the PGFE panel shown alone have no strip.
- **Toasts (DropWatcher loot toasts, CombatTrail best-toast; Toast lib):**
  - One anchor and one strip per stack head, not per toast (`DropWatcher/modules/Toast.lua:384`).
  - The head moves the stack (`Toast.lua:296-308`).
- **Rollout:** per the owner, no re-vendoring now. These are adoption-phase notes.

## 4. Standard changes
- **`preview-mode.md:30`:**
  - HUD strip: replace "the display's top edge" with "beyond the unlock anchor, on the side the display grows away from, the stack flipping together near the screen edge".
  - Add: takes the mouse while unlocked, and right-click = the gear.
- **`preview-mode.md:31`:** retire the tagged-handle MAY (v2.114.0), or keep it as a deviation. See Q3.
- **`frame-layering.md:59`:** forbid a strip that covers content on a HUD; covering is allowed only for window overlays.
- **New rule, unlock anchor** (either a new section, or in `standalone-windows.md` next to `:52-63`):
  - A movable HUD display unlocks through `UnlockAnchor`.
  - The anchor is as wide as the display's extent, on the grow-away side, `ANCHOR_GAP` from it.
  - The strip sits outside the anchor.
  - New anti-patterns:
    - anchor narrower than its display
    - anchor on the growth side
    - strip separated from the anchor
    - drop clamped, re-slotted or snapped back without an opt-in snap
- **`standalone-windows.md:59,62`:** define "that display's settings" as the page that holds that display's rows, with that instance selected (feed, unit, container, pad), on the tab where its position and size rows live. Drop the "otherwise the launcher" fallback for displays that have a page.
- **`library-stack.md:107`:** rewrite. The stale right-click clause goes, and placement becomes the library's for `UnlockAnchor`.
- **`open-evolutions.md:111-135`:** close it (the anchor is the library's) and settle the position record spelling.
- **New rule on drops:**
  - A drop persists exactly where it was released, in UIParent units, clamped only to the screen.
  - Snapping or merging is an explicit, highlighted feature with a stated radius (AuraMaster and CharacterLedger already highlight).
- **Anti-pattern #97 sweep:** CombatTrail lanes, the CombatTrail Callout, WhatGroup, PGFE.

## 5. Open questions for the owner (each with a recommended answer)
1. **Look: the mockup's 22px handle with a dashed gold border on #0d0b0a and 4px gaps (`mockups.html:107,115`), or today's 18px solid skin edge with 2px gaps (WDH:197, `SkinDefs.lua:438-441`)?**
   - **Recommended:** keep 18px and the skin tokens. Add a `handle.edgeStyle="dashed"` token defaulted on under Ka0s Default, and set `ANCHOR_GAP=4`.
   - Changing `HEIGHT` ripples into AbsorbTracker's stacking and every `BodyOffset`.
2. **Label format: should every anchor show the arrow plus "grows up/down" ("▲ Loot · grows up")?**
   - **Recommended:** yes, through `labelGrow` defaulting to true wherever the display has a grow setting. Displays without growth show only the name.
3. **One marker rule: should the strip always show in test or sim mode, outside the anchor, with the tagged-handle option (`preview-mode.md:31`) retired?**
   - **Recommended:** yes. RangeMaster stops hiding its strip. QuickComms drops the label tag and the shown-while-locked handle. AuraMaster drops the TEST label tag, which fixes the doubled marker (`preview-mode.md:18`).
4. **Pure horizontal or CENTER growth (PartyFrameEnhanced LEFT/RIGHT, QuickComms horizontal right/left, mockup "center"): where does the anchor go?**
   - **Recommended:** the top edge. Compound directions decide by their vertical part.
   - Do not add a CENTER grow to Feed unless asked; F10 mentions it but `FeedModel.lua:110` has only UP and DOWN.
5. **Close (X) mark: the mockup's anchor has only info and gear (`mockups.html:411`), but the standard requires `onClose` on every host (`standalone-windows.md:59`, v2.115.0). Which wins?**
   - **Recommended:** keep X optional for `UnlockAnchor` hosts, and require it only where "close" means something other than "lock". On a HUD, X = lock is redundant with the lock setting. Amend `:57-59` accordingly.
6. **Coverage: must every movable HUD display adopt `UnlockAnchor`, including CombatTrail lanes and PartyFrameEnhanced holders?**
   - **Recommended:** yes for both. PanelMaster is exempt: its unlock is panel editing, with whole-panel drag and grid snap (`Unlock.lua:52-59,341-358`). Windows stay on title-bar drag.
7. **Snapping: should the library default be free drop with no magnetism, keeping AuraMaster attach-snap and CharacterLedger merge as explicit opt-ins measured on the extent (not the strip), and the PanelMaster grid?**
   - **Recommended:** yes. Also lift Feed's drop clamp, `NUDGE_MAX=600` (`Feed.lua:98`), so an ultrawide drop cannot snap back.
8. **Right-click target depth: page plus selected instance only, or also the specific tab?**
   - **Recommended:** page plus instance, opening on the tab that holds that display's position and size rows (normally General). The host passes it through `openSettings`, and the right-click on the strip goes to the same place.
