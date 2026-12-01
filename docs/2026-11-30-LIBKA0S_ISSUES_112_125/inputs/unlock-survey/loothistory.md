# Loot History toast unlock anchors: what the owner approved, and what was built

Paths below are relative to `/mnt/d/Profile/Users/Tushar/Documents/GIT/LootHistory`. LH is on `master` at `7ed9a4e`. The feedback round is merged (`6055507`) and LibKa0s v1.122.0 is vendored (`CLAUDE.md:60`).

## 1. What the owner approved (spec and mockup)

### Spec rows (`docs/superpowers/specs/2026-11-29-feedback-round-design.md`)
- **F10, line 21:** "The anchor is as wide as the feed's toasts and sits on the side the feed grows away from (grow up: below; grow down and center: above). The Test mode strip sits outside the anchor. Right-click on the anchor opens Settings > Toasts with that feed selected."
- **F11, line 22:** "A feed can be dropped anywhere, including next to another feed, and stays there (the current snap-back is a bug to root-cause and fix)."
- **F12, line 23:** "`/lh toasts unlock`, `/lh toasts lock`, `/lh toasts test` act on the toast feeds only. `/lh unlock` keeps unlocking everything movable."
- **F20, line 31** (later amended by F28, line 39): the library-wide unlock redesign is LibKa0s#120. The Unlock act sits on the per-feed General tab.

### Mockup section (`docs/superpowers/specs/2026-11-29-feedback-round-mockups.html:403-436`, `id="toast-unlock"`)
- **Heading (`:405`):** "Toasts: unlock mode and anchors", with the small grey note "Toast 3, 5, 6".
- **Ask line (`:406`):** "The anchor is as wide as the toast and sits on the side the feed grows away from. The Test mode strip sits on the outside of the anchor."

**Two columns, captioned in green uppercase (`.cap.new`, `#4ade50`):**

| Column | Caption | Order, top to bottom |
|---|---|---|
| Left | "Grow up: anchor at the bottom" (`:409`) | toast "+1,500 XP" (purple), toast "+250 Sample faction" (green +250, cyan name), then the **anchor**, then the **strip** (`:410-415`) |
| Right | "Grow down: anchor at the top" (`:418`) | **strip**, then **anchor**, toast "Leatherworking +1", toast "+1,500 XP" (`:419-424`) |

**Anchor text:**
- Grow up: `&#9650; Loot &middot; grows up`, which renders as "▲ Loot · grows up".
- Grow down: `&#9660; Progress &middot; grows down`, which renders as "▼ Progress · grows down".
- Each anchor ends in a right-aligned group (`margin-left:auto; gap:6px; padding-right:6px`) of two 12×12 stroke icons in currentColor (stroke-width 2, round caps):
  - info: a circle r=9 with `M12 11v6M12 7.5v.5`
  - gear: a circle r=3 with 8 spokes
- There is no close (X) mark.

**Strip text (`:414`, `:419`):** `<b>Test mode</b>` on the left; on the right, "drag to move · right-click for settings".

**Notes list (`:426-433`), verbatim:**
- "**Anchor width** matches the feed's toast width, so you can see exactly where the column will sit. It shows the feed name, its grow direction, and the info and gear marks."
- "**Position:** grow up puts the anchor below the toasts, grow down puts it above. Center grow keeps it at the top."
- "**Test mode strip** goes outside the anchor: below it when growing up, above it when growing down, so it never covers a toast."
- "**Right-click the anchor** opens Settings > Toasts with that feed already selected (today it opens the addon's main page)."
- "**Dragging near another feed** (your screenshots 44 to 46): the drop is undone and the feed jumps back. I have not found the cause yet; the fix will let a feed be dropped anywhere, including right next to another feed, and keep it there."
- "**Slash commands:** `/lh unlock` unlocks everything movable. New: `/lh toasts unlock`, `/lh toasts lock` and `/lh toasts test` act on the toast feeds only."

**Filed for later (`:549`):** "a library-wide redesign of the unlock anchors and test mode strip (LibKa0s#120). Loot History builds its own versions now, shaped so they can move into the library."

### Exact visuals, to reproduce (CSS at `mockups.html:6-12`, `:106-119`)
- **Palette:** `--gold2:#e8b84a`, `--muted:#9a9184`, `--text:#e9e3d6`, sheet `#1c1916`. Font Fira Sans (`--ui`).
- **`.feed` (`:107`):** a flex column, `gap: var(--gap,4px)`, width **330px**. The anchor and the strip are children of the feed column, so they share the 4px gap.
- **`.toast` (`:108-109`):**
  - background `linear-gradient(90deg,#2a221d,#201a16)`
  - border `1px solid #000`, inset ring `0 0 0 1px #3d342c`
  - padding 5px, min-height 44px, gap 8px
  - icon 36×36 with a 1px black border
- **`.anchor` (`:115`):**
  - flex, centered, gap 8px
  - height **22px**, width **100%** (the toast width)
  - background **`#0d0b0a`**
  - border **`1px dashed #e8b84a`**
  - text color **`#e8b84a`**, weight 600, size **12px**
- **`.strip` (`:116-117`):**
  - font-size 11.5px, color `#9a9184`
  - background **`rgba(0,0,0,.45)`**, padding 3px 8px
  - full width (`align-self:stretch`), `justify-content:space-between`
  - its `<b>` is `#e8b84a`, weight 600
- **Toast text colors used:** purple `#b26bff`, green `#4ade50`, cyan `#4fd1e8`, blue `#5aa9ff`.

## 2. What was built

LH draws nothing itself: the anchor and the strip are LibKa0s's.
- `core/FeedSetup.lua:5-8`: the library owns "unlock and drag, the strips and the preview".
- The work was tracked as N2.2, "done", LibKa0s commit `a0a96941` (`docs/superpowers/plans/2026-11-29-feedback-round.md:46`).

**LH host side (`modules/ToastFeed.lua`):**
- **Descriptor (`:47-64`):**
  - `onMoved = function(x, y, slot) Toasts:_Moved(...)` (`:59`)
  - `onAnchorClick = function() Toasts:OpenFeedSettings(fid) end` (`:60`)
  - `strings = { HANDLE = L[C.TOAST_FEED_LABEL[fid]], HANDLE_TIP = L["Drag to move this feed. Lock it again on the Toasts page."] }` (`:61-62`)
  - Labels: `C.TOAST_FEED_LABEL = { main = "Loot", progress = "Progress", extra = "Third feed" }` (`core/Constants.lua:241`)
- **`SetUnlocked` (`:160-169`):** session state in `NS.State.toastUnlocked`. An unlocked, empty feed previews its samples (`:173-188`).
- **Strips (`:191-205`):** "sim" (the sim wins) or "test", with the text `L["Test mode"]` / `L["Sim mode"]`, shown only on enabled feeds.
- **`_Moved` (`:232-251`):** saves x, y and slot in one `Schema.SetMany` batch. It sets `NS.SchemaToasts.dropping = true` so the slot row's onChange does not reset the grow and offsets. This is the F11 fix.
- **`OpenFeedSettings` (`:253-258`):** `NS.ToastsPage.Select(fid)`, then `O.OpenOptionsPanel("Toasts")`.
- **`/lh toasts unlock|lock|test` (`:260-300`):** acts on enabled feeds only. The usage message is "Usage: /lh toasts unlock | lock | test" (`:274`). The comment at `:260-261` says the windows' `/lh lock` / `/lh unlock` are unchanged.

**Library side (`libs/LibKa0s/FeedInput.lua`, INPUT_MINOR 2; minor-2 notes at `:46-49`):**
- **`CHROME_GAP = 2` (`:63`):** px between the stack and the handle or the strip.
- **`dockHandle` (`:79-88`):**
  - `up = L.grow ~= "DOWN"`.
  - Up: `SetPoint("TOP", c, "BOTTOM", 0, -2)`. Down: `SetPoint("BOTTOM", c, "TOP", 0, 2)`.
  - Width: `f:ApplyWidth(L.width)`, the toast width used as a floor.
- **`buildHandle` (`:235-256`):**
  - `W.DragHandle(container, {label, moveFrame, owner, tooltip={title=label, body={tip}}, canDrag, onDragStart, onDragStop, onRightClick, onSettings})`
  - It passes no `onClose`, so there is no X; the marks are [?][settings].
  - `anchorClicks` (`:228-232`) routes the right-click ("RightButton") and the gear's left click ("LeftButton") to `d.onAnchorClick` under pcall.
- **Drop (`:212-224`):** `PlaceFromRect` gives the nearest slot and a nudge, the container is re-anchored from that slot, then `onMoved(x, y, slot)` is called. This is the snap-back fix.
- **Strip (`:37-42`, `:90-94`, `:117-127`):**
  - Built with `W.TestStrip(container, {dock="hud", target=container, gap=2, clear=handle, kind, owner, text})`.
  - **It always docks on the container's top edge**, flipped under the bottom edge only when the top would leave the screen (`libs/LibKa0s/Widgets.lua:611-615`, `:690-705`).
  - `clear` stacks it beyond the handle only when the handle is on that same edge (`Widgets.lua:671-681`).

**Widget look (library constants and skin defaults):**
- **DragHandle (`libs/LibKa0s/WidgetsDragHandle.lua:196-201`):**
  - `HEIGHT = 18`, `GAP = 2`
  - mark art 8px in a 14px-wide hit frame, corner inset 6
- **Skin defaults (`libs/LibKa0s/SkinDefs.lua:438-441`):**
  - `handle.bg = {0,0,0,0.75}`
  - `handle.edge = {1,0.82,0,0.6}`: a gold edge one physical pixel wide, solid (not dashed)
  - the label is gold (`text.accent`) in the skin's body face (`WidgetsDragHandle.lua:6-10`, `:82-91`)
- **Right-click without `onRightClick`:** runs the gear's action (minor 17, `WidgetsDragHandle.lua:150-152`). LH passes one.
- **TestStrip (`libs/LibKa0s/Widgets.lua:457-466`):**
  - `STRIP_H = 18`
  - test fill `{1.00,0.65,0.15,0.12}` (amber wash), sim fill `{0.35,0.80,1.00,0.12}`
  - icon 12, inset 6
  - no mouse when HUD-docked (`:611-614`)

**Smoke check TOAST-7 (`docs/smoke-tests.md:2489-2498`):**
- It expects a handle "as wide as its toasts, on the side the feed grows away from (growing up: below the cards; growing down: above)", with the Test mode strip "outside the handle (F10)".
- It expects a right-click to open Settings > Toasts with that feed picked, and the drag to stick, including next to another feed.
- Its Result line is blank.

## 3. Where the build differs from the approved mockup

1. **Label text.** The mockup shows "▲ Loot · grows up" (an arrow, the feed name and the grow direction). The build passes only the feed name, "Loot" (`ToastFeed.lua:61`), so the arrow and the direction words are missing.
2. **Handle size and look.** The mockup's handle is 22px tall with a dashed gold border on `#0d0b0a`. The build's DragHandle is 18px tall with a solid gold edge at 0.6 alpha (`WidgetsDragHandle.lua:197`, `SkinDefs.lua:438-441`).
3. **Gaps.** The mockup's gaps are the feed's 4px; the build's are 2px (`FeedInput.lua:63`).
4. **Strip placement when growing up.** The mockup puts the strip **below the anchor** (the order is toasts, anchor, strip). The build always docks the strip on the **container's top edge**, above the toasts, so the strip and the handle sit on opposite sides (`FeedInput.lua:37-42`, `:90-94`; `Widgets.lua:690-705`). When growing down they match: strip, then handle, then toasts, via `clear`.
5. **"Center grow."** F10 and the mockup both mention a center grow, but `FeedModel` only accepts `GROW = {"UP","DOWN"}`, defaulting to UP (`libs/LibKa0s/FeedModel.lua:110`, `:144`). `dockHandle` treats anything other than DOWN as UP (`FeedInput.lua:81`).
6. **Strip wording.** The mockup's right-hand hint "drag to move · right-click for settings" is not in the strip. The build carries the hint in the handle tooltip instead: "Drag to move this feed. Lock it again on the Toasts page."
7. **Scope of `/lh unlock`.** F12 (`design.md:23`) and the mockup (`:432`) say `/lh unlock` "unlocks everything movable". The smoke check (`smoke-tests.md:2496-2497`) and the code comment (`ToastFeed.lua:260-261`) say it frees the windows only and leaves the toasts alone.

**Kept as approved:** the toast width, the side the anchor sits on for up and down, info and gear marks with no X, right-click opening Settings > Toasts with the feed picked, a drop sticking anywhere including next to another feed, and the `/lh toasts` verbs.

LibKa0s#120 is the follow-up the owner filed for a library-wide redesign of the anchors and the strip (`mockups.html:549`; `design.md:31`).