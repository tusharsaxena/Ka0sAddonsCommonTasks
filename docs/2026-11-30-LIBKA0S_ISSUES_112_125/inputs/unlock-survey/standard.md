# Standard rules on unlock, drag handles, strips, snapping and preview

All paths are relative to `/mnt/d/Profile/Users/Tushar/Documents/GIT/WowAddonStandards/standards/standards/`. Nothing was changed.

## 1. Preview, test mode and the unlocked view (`preview-mode.md`)
- **Preview MUST** (`:5`): every positionable on-screen display ships a preview mode with placeholder data, so the player can see it and place it. The reference is the cast bar's preview "while the frame is unlocked" (`:7`).
- **SHOULD auto-preview while unlocked** (`:9`), and/or a `/<slash> preview|test` verb.
- **Test mode MUST** (`:10`):
  - It is independent of the lock, lasts the session only, ends when combat starts and is refused during combat.
  - Its switch is the `Test mode` checkbox in Master controls.
  - **Exception:** when unlocking already shows placeholder content, the unlocked view is the test mode and *Lock frame* is its switch.
- **The display says so** (`:11-24`, v2.86.0): a visible, localized text marker in every layout that shows placeholder data. In a window or a HUD display the marker is the library's strip (v2.110.0). A marker that overlays sits in the chrome band. Anti-pattern #97 (`anti-patterns.md:126`) grades a missing marker.
- **One marker per mode SHOULD NOT be doubled** (`:18`): no mode word in the header while the strip shows.
- **Where the strip sits (MUST, v2.110.0)** (`:26-34`):
  - Amber `TestStrip` for test mode, cyan for a sim (`kind="sim"`). It is placed by the library's docking and never anchored by hand.
  - **Window** (`:28`): full width inside the edge, directly under the title bar. Content moves down by `TEST_STRIP.HEIGHT`, and "nothing is covered".
  - **Minimized window, or title bar hidden** (`:29`): the window keeps a badge or the strip.
  - **HUD display** (`:30`): "docks to the display's top edge, outside its bounds ... spanning the display's width, and flips under the display's bottom edge when the top would leave the screen. It takes no mouse ... moves with the display ... It never overlaps the drag handle an unlocked display shows."
  - **Tagged drag handle MAY be the marker** (`:31`, v2.114.0): when the `DragHandle` label ends in `TEST`/`SIM`, the strip MAY hide. It returns when the handle hides. Keeping both, "the strip stacked beyond the handle", stays compliant.
  - **Sim** (`:32`): the step panel stays on screen as well.
- **Launcher right-click menu** (`:35`): its *Test mode* and *Locked* entries drive the addon's own handler, and both are grayed while the addon is disabled.
- **Skin picker** (`:36`): enters test mode, or the unlocked view, and restores the mode on close.
- **Clearing** (`:38`): re-locking clears the preview only where unlocking is the preview. Test mode ends only by its own switch, by combat, or by *Reset all*.
- **Sim marking** (`:62`): the step panel plus the cyan strip, placed per *Where the strip sits*.
- **Sim surfaces** (`:67`): `/sim`, the launcher entry and the Master-controls checkbox, all onto one handler.

## 2. Edit-mode chrome layering (`frame-layering.md` §2, `:51-59`)
- **Placement in the band** (`:53`): chrome sits at the top of the display's band, above every overlapping content level of the same addon.
- **Strata floor** (`:55`): mouse-enabled chrome is floored at `max(display, MEDIUM)`. A child with its own strata needs `SetFixedFrameStrata(true)` and a re-lift.
- **Alpha** (`:56`): a drag affordance SHOULD NOT inherit the content alpha (`ignoreParentAlpha`). `DragHandle` takes a `level` field and `ApplyLevel()`. Anti-pattern #101 (`anti-patterns.md:130`) covers a handle that fades to invisible while still clickable, or a drag plate drawn over the display it moves.
- **Backplate** (`:57`): a drag backplate sits at the root level, under every element.
- **Order** (`:58`): outline < overlaying marker < handle and its marks.
- **Strips** (`:59`): a strip that displaces content stays at content chrome level. One that covers content is raised. One docked outside a HUD edge covers nothing, sits in the chrome band and takes no mouse.
- **Exception, player-layered backdrops** (`:45`): such an addon keeps its confirmations answerable while unlocked.

## 3. Drag strip marks and right-click (`standalone-windows.md`)
- **HUD with no title bar** (`:52`): close and settings go on the drag strip. Locking hides the strip, so the strip carries no lock mark.
- **Primary window** (`:51`): close, settings and a lock mark in the header. The lock click goes through the same seam as `/lock` and the launcher's *Locked* entry.
- **Drag strip marks: `?` · settings · close (MUST, v2.115.0)** (`:57-63`):
  - The `DragHandle` "is that display's title bar".
  - Marks are right-aligned, 14 px frames (`:58`).
  - Every host passes `onClose`. The settings mark "opens that display's settings: the addon's page for it where it has one, otherwise the addon's settings through its launcher" (`:59`).
  - Tints follow the header's marks (`:60`). Tooltips open above the strip, and the host must not re-place them (`:61`).
- **Right-click opens what the gear opens (MUST, v2.118.0)** (`:62`): "A right-click anywhere on an unlock strip, on its band or on any of its marks ... runs exactly what the settings mark's left click runs."
  - `DragHandle` hosts pass no `onRightClick` (library default from `LibKa0s v1.111.0`, WidgetsDragHandle minor 17).
  - A hand-drawn strip wires its right-click to the gear's function. A strip with no gear registers no right-click.
  - Anti-patterns #122 (`anti-patterns.md:151`) and #123 (`anti-patterns.md:152`, measured cases: Absorb Tracker, KickCD, QuickComms).
- **Tooltip placement** (`:181`): a tooltip sits directly above the chrome element, including "a HUD display's drag strip or mover handle".
- **Window strip** (`:65-69`): full width, directly under the title bar, pushes content down by `TEST_STRIP.HEIGHT` and covers nothing. Anti-pattern #118 (`anti-patterns.md:147`) covers a strip anchored by hand or placed anywhere else.

## 4. Lock rows, verbs, launcher and skin picker
- **options-ui.md**
  - Master-controls grid with *Lock frame* and *Reset position* (`:405`, `:408`). Frameless addons omit the frame rows (`:415`).
  - *Lock frame* stays singular, and `notes.locked` names the frames it covers (`:429`).
  - The `lockIsPreview` tooltip is fixed text (`:430`). Anti-pattern #106 covers rewriting it.
  - Positions live in the profile, and no `ResetPositions` hook may be re-added (`:325`).
- **slash-commands.md §8** (`:338-357`): `lock`/`unlock` verbs MAY exist and MUST write the same stored path through the same seam as the checkbox. Where unlocking is the preview, they drive that switch.
- **Disabled state** (`slash-commands.md:260`): *Locked* and *Test mode* are grayed while the addon is disabled.
- **launcher.md**
  - *Locked* shows only where a lock exists (`:32`).
  - The right-click menu toggles through the addon's own handler (`:43`, `:62-63`). Anti-pattern #89 (`anti-patterns.md:118`) covers a host-drawn launcher tooltip, including its own *Locked* or *Test mode* line.
- **skinning.md §10** (`:171`, `:175-181`): the picker's mode is `unlock` only where there is no test mode. "Unlock is a stored setting", so a `/reload` leaves the frames unlocked.
- **library-stack.md:107**: `DragHandle` is "the unlock anchor ... geometry published as `Widgets.DRAG_HANDLE`". "Every string, where the strip sits, when it shows, what a right-click means and where the moved frame's position is saved stay the host's, and the widget touches no anchor of its own after the constructor returns."
  - The "what a right-click means" clause predates the v2.118.0 right-click MUST, so the two disagree.
- **open-evolutions.md:111-135**: open question, "Whether an unlock anchor has to be the library's handle".
  - `DragHandle` is required nowhere: 4 addons consume it, 8 do not.
  - Position save/restore is written 14 times in 13 addons, with `relPoint` and `relativePoint` both in use (F1-04).
  - It says a handle rule "and the preview rules must agree about when the strip is on screen".

## 5. Snapping
No rule anywhere. A grep for `snap|magnet` (excluding "snapshot") finds nothing about frame snapping in any section file.

## 6. What the rules leave unspecified, against the five owner goals
1. **Anchor as wide as the frame it moves: unspecified.** The width rule exists only for the test strip on a HUD (`preview-mode.md:30`, "spanning the display's width") and in a window (`:28`, `standalone-windows.md:66`). `DragHandle` placement and size "stay the host's" (`library-stack.md:107`). Only the 18 px height and 2 px gap are recorded, as history (`open-evolutions.md:116`). Nothing covers multi-frame displays, icon grids or frames that resize at runtime.
2. **Placed on the side the frame grows away from: unspecified.**
   - Nothing ties the handle side, or the strip side, to a frame's growth direction.
   - The HUD strip is fixed to the top edge, flipping to the bottom only for screen space (`preview-mode.md:30`), not for growth. A bar or grid that grows upward gets its strip on the edge it grows into.
   - The handle's side is entirely the host's (`library-stack.md:107`).
3. **Strip outside the anchor, never covering content: partly specified.**
   - Specified: a HUD strip sits outside the display and "never overlaps the drag handle" (`preview-mode.md:30`). A window strip covers nothing (`:28`). A stacked strip "beyond the handle" is allowed (`:31`).
   - Unspecified:
     - the stacking order when both show (handle nearest the frame, or strip nearest?);
     - which side the pair goes on after the bottom flip;
     - the gap between them;
     - whether the handle itself may cover content. The handle has no outside-the-bounds rule; only the backplate has a rule (`frame-layering.md:57`).
   - Covering is permitted for a covering strip: `frame-layering.md:59` assigns it a level rather than forbidding it.
4. **Right-click opens the right settings page: mostly specified.**
   - Specified: right-click equals the gear (`standalone-windows.md:62`), and the gear opens "that display's settings ... page for it where it has one" (`:59`).
   - Unspecified:
     - what "the right page" means for a display with several pages (General vs Appearance, a tab within a page). "Where it has one" is undefined;
     - a right-click on the test strip itself, which takes no mouse (`preview-mode.md:30`), or on the window title bar, which is excluded (`standalone-windows.md:62`);
     - a right-click on a tagged handle acting as the marker.
   - `library-stack.md:107` still says the right-click is the host's (stale).
5. **Dragging next to another movable frame keeps the drop: unspecified.**
   - Nothing in any section file covers snapping, magnetism, a drop being overridden by a nearby frame or by the client's Edit Mode, the anchor relative-frame choice (UIParent vs a sibling), or what is saved on drop.
   - The position save/restore shape is an open question with two field spellings (`open-evolutions.md:123`).
   - `DragHandle` "touches no anchor of its own after the constructor returns" (`library-stack.md:107`), so drop behavior is wholly the host's, with no rule and no anti-pattern.