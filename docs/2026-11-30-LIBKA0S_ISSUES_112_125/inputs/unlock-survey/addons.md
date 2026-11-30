# Unlock mode and test/sim strip inventory: every roster addon except DpsRace (read-only, 2026-11-30)

Paths are relative to `/mnt/d/Profile/Users/Tushar/Documents/GIT/`. The roster comes from `WowAddonStandards/standards/ADDONS.md:19-38`.

## Library primitives (LibKa0s source)

- **`W.DragHandle(parent, spec)`**
  - Defined at `LibKa0s/LibKa0s/WidgetsDragHandle.lua:957-997`. It is a Button `HEIGHT=18`, and the host keeps `GAP=2` between it and its frame (`:202-210`).
  - It is born hidden and unanchored (`:994`). The host owns every SetPoint, Show/Hide and width (`:26-34`).
  - Width comes from `ApplyWidth(floor)`. With no floor (or 0) it is the natural label width plus reserve. The width re-fits on a skin repaint and on show, unless the host passes `spec.onRefit` (`:36-58`).
  - Marks run `[?][gear][X]` (minor 15, `:116-124`). The X only appears with `onClose`. The gear is built unless `settings == false`.
  - Right-click: with no `onRightClick`, it runs the gear's action (minor 17, `:131-132`, `dhRightClick` `:589`). The standard makes this MUST from v1.111.0 (`WowAddonStandards/standards/standards/standalone-windows.md:62`).
- **`W.TestStrip(parent, opts)`** (`LibKa0s/LibKa0s/Widgets.lua:562-597`) and **`W.DockTestStrip`** (`:785-806`).
  - `dock="title"` puts the strip under a title bar, full width, and reports `BodyOffset`.
  - `dock="hud"` puts it on the target's top edge, outside, spanning its width (`placeHud` `:681-700`). It stacks beyond `clear` and adds `gap`. It flips under the bottom edge only when the top would leave the screen. It takes no mouse.
  - A move fires no script, so the host must call `strip:Place()` after every move (`:623-624`).
  - It never reads grow direction: the top edge is the default whatever the grow.
- **Feed** (`LibKa0s/LibKa0s/FeedInput.lua:79-94, 238-258`).
  - The handle sits on the edge the stack grows away from: under it when growing UP, over it when growing DOWN, `CHROME_GAP=2`, `ApplyWidth(layout.width)`.
  - Strips dock as hud on the container's top edge, with `clear=handle`.
  - An empty container is 1px tall (`FeedModel.lua:337`).
  - Rows anchor `BOTTOM` (UP) or `TOP` (DOWN) (`Feed.lua:262-271`).
  - Right-click and gear both go to the host's `onAnchorClick` (`FeedInput.lua:229-235`).
- **Callout** (`LibKa0s/LibKa0s/Callout.lua:697-713`): the handle is anchored `BOTTOM` to `TOP` +2 with natural width (`ApplyWidth()`) over a frame that is `lib.WIDTH=900` wide (`:186, :642`). Callout has no TestStrip.
- **Toast** (`LibKa0s/LibKa0s/Toast.lua:296-308, 345-360`): dragging any toast moves the head. Followers chain UP or DOWN (`anchorFollower` `:238-246`). There is no DragHandle and no right-click drag affordance (right-click closes).
- **Standard rules that apply.**
  - The strip sits on the top edge of a HUD and under the title of a window (`WowAddonStandards/standards/standards/preview-mode.md:26-34`).
  - A tagged handle (`TEST`/`SIM`) MAY replace the strip (`preview-mode.md:31`, v2.114.0).
  - The strip's marks and right-click: `standalone-windows.md:57-62`.

## Per-frame table

"Natural" means `ApplyWidth()` or `ApplyWidth(0)`: label width plus marks, independent of the frame.

| Addon | Frame | Grows | Anchor (handle) size vs frame | Handle / strip position | Right-click | Notes (file:line) |
|---|---|---|---|---|---|---|
| AbsorbTracker | player / target / focus bars (`NS.bars[unit]`) | fixed bar, no grow | DragHandle width = `barWidth` floor, so as wide as the bar or its natural width if wider (`modules/Display.lua:275-282`) | Handle `BOTTOM`→bar `TOP` +GAP (`modules/Bar.lua:185`). Sim strip only (no test mode: unlock is the preview), hud-docked on the bar top, `clear=handle` (`Bar.lua:207-218`) | lib default → `onSettings` = `NS.OpenUnitSettings(unit)` (`Bar.lua:166-168`) | The bar body is draggable too (`Bar.lua:292-299`). Default stacking spaces bars by bar height + HEIGHT+GAP+8 so a strip never covers the bar above (`docs/ARCHITECTURE.md:90`). Host re-`Place()`s the sim strip after a drop (`Bar.lua:41-42, 235-238`) |
| AuraMaster | each container (anchor frame + aura block) | any: growH left/right × growV up/down, axis horizontal/vertical, per-row count (`modules/Anchors.lua:826-835`, `modules/Anchors_Attach.lua:293-300`) | The **anchor frame is one element** (`Anchors.lua:315-316`), not the block. Strip width = `RowSpan` (one element, or the whole row when there is a per-row count), capped, with the label shortened. Otherwise natural, floored at that width (`Anchors.lua:988-1008`), host-sized through `onRefit` (`:737`) | Handle on the **start edge** (V0): above when growing down, below when growing up, lined up with H0 (H1 for a behind follower), pushed past the name label (`Anchors.lua:826-842`). Test strip hud-docked on the **placeholder block** (`previewExtent`), `clear` = handle or label (`:1184-1209`). Only a container with nothing joined on its top edge carries one (`:1162-1170`). Hidden when edges read secret (`:1174-1180`) | lib default → `settings` = open the Containers page on this container (`Anchors.lua:716-721`) | Drag-to-attach snapping over 12 outside pairs, measured on the **strips** (`modules/Anchors_Snap.lua:1-30`). The clamp rect is widened over the strip (`Anchors.lua:1027-1040`). Re-`Place` on drop (`Anchors_Snap.lua:1162`). Known limitation: a container on a named frame cannot be dragged, and an attached one whose position reads secret **jumps to the cursor** on drag start (`docs/ARCHITECTURE.md:707-708`) |
| BankLedger | Browser window; Session window | windows (fixed or resizable) | title bar is the drag area (`modules/Browser.lua:997-1006`, `modules/SessionWindow.lua:552-563`) | strip `dock="title"` (`Browser.lua:763-766`, `SessionWindow.lua:498-500`) | n/a (title bar) | Export modal is a companion, title-bar drag (`modules/Export.lua:383-392`) |
| CombatTrail | DPS HUD (window) | fixed height (auto-grow retired, `modules/Hud.lua:124-128`) | drag frame on the title band (`Hud.lua:546-553`) | test/sim strip `dock="title"` under the band (`Hud.lua:653-662`) | n/a | **When the title bar is turned off, the drag frame hides with it (`Hud.lua:687-690`), so the HUD has no move affordance.** Drag is gated by `locked` |
| CombatTrail | Race window, Combat Sequence (Log) window, Results / Compare / Timeline / Gear | windows | drag band (`modules/RaceWindow.lua:292-293`, `modules/LogWindow.lua:246-247`, `modules/Results.lua:220-221`, `modules/Results_Compare.lua:387`, `modules/Results_Timeline.lua:153`, `modules/Results_Gear.lua:346`) | title-docked strips (`Results.lua:559-561`, `RaceWindow.lua:366`) | n/a | — |
| CombatTrail | player / pet **lanes** | fixed-length lane; icons scroll left (default) / right / up / down (`modules/LaneRender.lua:500-504`, `defaults/Profile.lua:79-80`) | Hand-built **edit overlay = the whole lane** (`SetAllPoints`) with a centered label (`modules/LaneAnchor.lua:359-383`) | Overlay over the lane. **No TestStrip on the lanes**, although test/sim force them visible (`modules/LaneVisibility.lua:163-165`; no `TestStrip` in `modules/Lane*.lua`) | none wired | Its own unlock: Blizzard Edit Mode or `/ct lanes unlock`, separate from `/ct lock` (`LaneAnchor.lua:33-41`). Dock or unit-frame lanes are not draggable (`:326-330`). The drop saves CENTER/CENTER (`:336-350`) |
| CombatTrail | Countdown call-out (`CombatTrailCallout`) | n/a | lib Callout: natural-width handle over a 900px frame | handle `BOTTOM`→`TOP` +2 (`LibKa0s/LibKa0s/Callout.lua:708`); no strip | lib default → `NS.CalloutSettings` (`core/CalloutSetup.lua:76-95`) | `modules/Countdown.lua:88` |
| CombatTrail | New-best toast | Toast lib stack | whole toast | — | right-click closes | Draggable only as a sample or in preview (`modules/BestToast.lua:320-322`) |
| ConsumableMaster | Macro bar | grid from TOPLEFT: HORIZONTAL fills rows (right then down), VERTICAL fills columns (`core/MacroBarLayout.lua:12-48`, `modules/MacroBar.lua:479-497`) | handle `ApplyWidth(bar:GetWidth())` (`MacroBar.lua:444`) | handle `BOTTOM`→bar `TOP` +gap (`MacroBar.lua:356`). Gold wash over the whole bar while unlocked (`:228-236`). No strip (no test mode) | lib default → `openBarSettings` (`MacroBar.lua:292`) | Bar body is draggable too (`:216-226`). The saved point is whatever `GetPoint(1)` returns after StopMoving (`:108-115`), so growth follows that point |
| DropWatcher | Drop feed window | window (minimize grows/shrinks from the top edge, `modules/Window.lua:263`) | title bar (`modules/WindowTitleBar.lua:534-543`, `Window.lua:325-335`, lock-gated) | test + sim strips `dock="title"`, body relaid by `onOffset` (`Window.lua:364-388`) | title-click handler (`WindowTitleBar.lua:543`) | — |
| DropWatcher | Loot toasts | stack DOWN (default) or UP (`modules/Toast.lua:517-521`) | whole toast; draggable only in test mode (`Toast.lua:559`) | **Per-toast** hud strip on its own top edge (`Toast.lua:384`, placeholder only) | right-click closes (Toast lib) | — |
| DropWatcher | Roll popup stand-ins / side card | stand-ins stacked upward (`modules/RollPopup.lua:511-513`) | whole frame (`RollPopup.lua:515-523`) | test + sim hud strips on each frame's top (`RollPopup.lua:428-432`) | none | The card flips sides on drop (`:511-513`) |
| ItemSearch | Item Search window | window | title bar (`modules/ItemSearchWindow.lua:328-333`) | `dock="title"` (`ItemSearchWindow.lua:356-360`) | n/a | — |
| KickCD | target / focus **icon grid** | primary icon plus a secondary block on one of 12 anchors; grow is one of 8 compound directions (`right_down` default) (`modules/IconGrid.lua:405-447`) | Grid frame sized to its content (`IconGrid.lua:510-521`; empty = primary-size square). Handle **natural, `ApplyWidth(0)`** (`modules/IconGrid_Handle.lua:232`) | handle `BOTTOM`→`TOP` of the unit label if it sits above, else the grid, +GAP (`IconGrid_Handle.lua:120-130`). **Always on top, whatever the grow.** Sim strip only (unlock is the preview): hud on the grid, `clear` = label or anchored cast bar (`modules/SimStrip.lua:62-108`) | lib default → `OpenUnitSettings(unit,"icons")` (`IconGrid_Handle.lua:168`) | Grid body draggable (`IconGrid_Handle.lua:206-213`). Sim refused while unlocked, so strip and handle never meet (`SimStrip.lua:23-24`) |
| KickCD | cast bar (FREE mode only) | fixed bar | natural `ApplyWidth(0)` (`modules/Castbar_Handle.lua:173`) | `BOTTOM`→`TOP` of the label above, else the bar (`Castbar_Handle.lua:185`). Own sim strip only when FREE (`SimStrip.lua:76-78`) | lib default → `OpenUnitSettings(unit,"castbar")` | PRIMARY mode is pinned to the grid's primary icon and not draggable (`modules/Castbar_Frame.lua:34-41`) |
| LibKa0sSkinTester | Showroom window | window | title bar (`modules/Showroom.lua:281-292`) | sample strips in cells only (`modules/ShowroomOverlays.lua:118`) | n/a | DragHandle samples are fixed at 220px (`modules/ShowroomWidgets.lua:78-80`) and move nothing |
| LootHistory | 3 toast **feeds** (Loot / Progress / Third) | UP (default) or DOWN per feed (`modules/ToastModel.lua:126`) | Feed lib: handle width = feed width | handle on the edge opposite growth: **under** the stack growing UP, **over** it growing DOWN. Test/sim strip hud on the container top, `clear=handle` (`LibKa0s/LibKa0s/FeedInput.lua:79-94`) | `onAnchorClick` → `OpenFeedSettings(fid)` for both right-click and gear (`modules/ToastFeed.lua:60`) | Shows a sample preview while an unlocked feed is empty (`ToastFeed.lua:15-17`). Growing UP, the strip is on the top and the handle on the bottom, so the two sit apart |
| LootHistory | History browser, Farm panel (+ docked sessions panel), Farm details, Export | windows | title bar, gated by the Browser lock (`modules/Browser.lua:626-642`, `modules/FarmPanel.lua:284-288, 847-851`, `modules/FarmDetails.lua:504-508`) | browser strip via `MakeTestStrip` (`Browser.lua:580`) | n/a | — |
| MultiMeters | meter windows (N) | rows grow DOWN or UP (`rows.growthDirection`, `modules/Window.lua:335`, `modules/Window_Render.lua:122`) | `dragBar` over the header band moves a separate `anchor` frame (`modules/Window_Frame.lua:132-143, 244-290`) | test + sim strips `dock="title"` on `headerBand` (`Window_Frame.lua:220-221, 395-397`) | n/a | Unlock shows the resize grip. Drag is cleared by `RegisterForDrag()` while locked (`modules/Window_Placement.lua:165-182`). Per-window lock; Master lock is a view (`docs/ARCHITECTURE.md:616`) |
| OutfitterReborn | Outfit bar | growH / growV: auto = away from the saved corner (QUADRANT), or explicit, re-saving the corner so the bar does not jump (`modules/Bar.lua:15-21, 154-159`) | **Hand-built drag strip** covering the title band left of the marks (`modules/Bar_Chrome.lua:145-160`). The old handle above the bar is retired (`:30`) | test strip `dock="title"` under the band (`Bar_Chrome.lua:230-241`) | `NS.OpenOptionsPanel("bar")` (`Bar_Chrome.lua:154-156`) | Window-style bar with a header lock mark |
| OutfitterReborn | Outfit window (test, alone) | docked to the character sheet | whole window, only when alone in test mode (`modules/Dock.lua:223-262`) | `dock="title"` (`modules/Window.lua:141-142`) | n/a | Spot is session-only, not saved (`Dock.lua:236-247`) |
| PanelMaster | each backdrop panel | fixed rectangle | **Whole panel** is the drag target, with outline + centered name (`modules/Unlock.lua:131, 341-358`) | no handle, no strip (unlock = the test mode, `Unlock.lua:1-3`) | none | **Snap to grid** on drop (`Unlock.lua:52-59`). README documents the "jumped slightly" effect (`README.md:266`). Panels yield the mouse under popups (`Unlock.lua:300-320`) |
| PartyFrameEnhanced | 3 free-mode holders (cast bars, target frames, pet frames) | DOWN (default) / UP / RIGHT / LEFT (`modules/Anchor.lua:51, 172-173`) | holder = the stacked block. Hand-built **grip = the label box** (label `BOTTOM`→holder `TOP` +2), plus a plate over the holder (`Anchor.lua:301-336`) | label/grip **always above**, whatever the growth. No strip (unlock = preview) | none | Holder and each element drag while unlocked + free (`Anchor.lua:360-372`). Secure elements are deferred out of combat |
| PartyFrameEnhanced | Stand-in party frame | n/a | whole frame (`modules/StandIn.lua:164-177`) | — | none | Drop is **not saved**; re-placed from the imitated frame (`StandIn.lua:169-170, 176`) |
| PremadeGroupsFilterExtension | attached panel | n/a | not movable (attached to PGF; alone and centered in test mode, `modules/Panel.lua:1071`) | **No TestStrip found** in `modules/` or `core/` | — | — |
| PrettyChat | none | — | — | — | — | Frameless (`docs/ARCHITECTURE.md:180`) |
| QuickComms | Comms Pads (N) | orientation horizontal / vertical / grid; growth right, left, rightUp, leftUp (Up moves the header to the bottom) (`modules/Pad_Layout.lua:116-129`) | handle `ApplyWidth(inst.width)`, so pad width or wider (`modules/Pad.lua:570-585`) | handle `BOTTOM`→root `TOP`, **or `TOP`→root `BOTTOM` when the pad grows up** (`Pad.lua:396-413`). **No TestStrip: the handle's label carries the `PREVIEW` / `TEST MODE` tag** (`Pad.lua:468`), and it **shows even while locked** when marked, with canDrag refusing (`Pad.lua:570-583`) | lib default → `Pad.OpenSettings(id)` (`Pad.lua:369`) | The pad also has its own header (lock / settings / close) (`Pad.lua:347-352`) |
| QuickComms | Preview window | window | whole frame (`modules/PreviewWindow.lua:199-210`) | — | — | — |
| RangeMaster | each container (screen / mockplate modes draggable) | elements in a `row` (default) or `column` from TOPLEFT; size fit or fixed (`defaults/Profile.lua:89-90`, `modules/Container.lua:511-560`) | handle **natural, `ApplyWidth()`**, label empty until shown (`modules/Anchors_Screen.lua:141-157, 199-213`) | handle `BOTTOM`→root `TOP` + 2 + lift. The lift clears an outside-top caption and the mockplate stand-in (`Anchors_Screen.lua:135-139`, `modules/Anchors_Mockplate.lua:118`). Test/sim strip hud on the root, `clear=handle`, gap = caption lift (`modules/Container.lua:631-640`). **Strip hidden while the handle shows tagged** TEST/SIM (`Container.lua:101-103, 658`) | lib default → `openSettings(inst)` | Nameplate / frame / cursor modes are not draggable (`Anchors_Screen.lua:53`). Root body is draggable when no handle exists (`:182-192`). A plate root cannot be measured, so the strip never flips there (`Container.lua:95-99`) |
| CharacterLedger | Professions (main) window, Detached block windows, merged Group windows, Journal, Broker panel, Trainer popup | windows | **whole frame** drag, lock-gated (`modules/Window.lua:211-221, 512-515`; `modules/Detached.lua:116-122, 477-478`; `modules/Groups.lua:557-563, 753-754`; `modules/Journal.lua:1156, 1278`; `modules/TrainerPopup.lua:356-358`) | `dock="title"` strips (`Window.lua:429-442`, `Journal.lua:1112-1116`, `modules/BrokerPanel.lua:224-227`) | n/a | Detached and Group windows **snap-merge** on drop (`modules/GroupsSnap.lua:1-20`, ported from AuraMaster). Waypoint arrow: lib WaypointArrow drag (`LibKa0s/LibKa0s/WaypointArrow.lua:515, 541-543`) with its own lock (`docs/ARCHITECTURE.md` deviations, slash-commands-§8) |
| WhatGroup | group popup | window | title bar via OnMouseDown/Up (not RegisterForDrag), lock read at drag time (`modules/FrameLayout.lua:113-126`) | **No TestStrip found** (test mode exists, `modules/Frame.lua:41-47`) | n/a | — |

## Patterns across addons

1. **Handle width.** There are three modes.
   - Frame width as the floor: AbsorbTracker, ConsumableMaster, QuickComms, Feed, AuraMaster (element or row span).
   - Natural: KickCD (both), RangeMaster, Callout.
   - Hand-built:
     - CombatTrail lanes and PanelMaster: the whole body is the target.
     - PartyFrameEnhanced: the grip is the label box.
     - OutfitterReborn: the band left of the marks.
2. **Grow-aware placement exists only in AuraMaster, QuickComms and Feed (LootHistory).**
   - AuraMaster puts the handle on the start edge.
   - QuickComms puts it below when the pad grows up.
   - Feed puts it opposite the growth.
   - AbsorbTracker, ConsumableMaster, KickCD, RangeMaster, PartyFrameEnhanced and Callout always put it on top.
   - The library's `dock="hud"` strip is always on the top edge, flipping only near the screen top, and never reads growth.
3. **Anchor frame differs from the displayed extent.**
   - AuraMaster's anchor is one element, and the block grows from it.
   - MultiMeters drags a separate `anchor` frame that the window follows.
   - KickCD's grid frame is sized to content: an empty grid shrinks to the primary-icon square.
   - Feed's container is 1px when empty.
4. **Markers.** RangeMaster (strip suppressed) and QuickComms (handle only, shown even while locked) use the tagged handle as the marker. AuraMaster puts a TEST tag in the label and also shows the strip.
5. **Strip gaps.**
   - Possible AP #97 gaps (HUD or window shows test data with no strip found):
     - CombatTrail lanes in test or sim.
     - CombatTrail's Callout.
     - WhatGroup popup.
     - PGFE panel shown alone.
   - DropWatcher: one strip per toast, on each toast's own top edge.
6. **Right-click.**
   - Every DragHandle host relies on the library default, except Feed, which passes `onRightClick` = the same host function as the gear.
   - Of the hand-drawn strips, only OutfitterReborn wires a right-click.
   - PanelMaster, PartyFrameEnhanced and CombatTrail lanes have none. They have no settings mark, so none is owed.
7. **Snapping and drop problems on record.**
   - AuraMaster: attach-snap, and the secret-position jump to cursor (`AuraMaster/docs/ARCHITECTURE.md:707-708`).
   - CharacterLedger: window merge-snap.
   - PanelMaster: grid snap ("jumped slightly", `README.md:266`).
   - CombatTrail HUD: no drag affordance when its title bar is off.
   - PartyFrameEnhanced stand-in and OutfitterReborn test window: drops are not persisted (by design).
   - Every host must call `strip:Place()` after a drop because a move fires no script. AbsorbTracker and AuraMaster do. RangeMaster re-places through `RefreshLift`.
