# Report: fade and the folded mode marker (2026-12-15)

Owner go-ahead 2026-12-15 ("Go ahead and do both of these"). Plan: `00_PLAN.md`. Mid-run, on the owner's ask, the
test/sim batch (`feat/2026-12-14-test-sim`) was merged into master in 19 addons and this repo first; every branch below
was cut from that master.

## Library and standard (M1)

- **LibKa0s v1.134.0** (local tag on a7d4b3a8, branch pushed): LK-FOLD (dad7f028, the fold's mode marker, WidgetsHeader 6),
  LK-FADE (0605e005, LibKa0s#98: `WidgetsFade.lua`, `O.FadeRows`, every library window routed), LK-REV (c3d7a6a8, two
  fader fixes from the independent review), LK-REL (release record, bundle 20261215-105244). 6428 passed / 0 failed on
  both clients, luacheck 0/0 in 505 files, 0 functions over CCN 15.
- **Standard v2.133.0** (local tag on 41803bb, branch pushed): options-ui's Window tab, every window and HUD display
  fades through the library (anti-pattern #134), preview-mode's minimized bullet names the fold's marker.
  `check-standard.sh` all pass.
- Host brief the rollout used: `plan-data/api-brief.md`.

## Rollout (M2), 21 addons

| Addon | Review | Retail | Forever | Faded families | Folded word |
|---|---|---|---|---|---|
| AbsorbTracker | PASS_AFTER_FIX | 1272 | 1272 | 5 | none to replace |
| AuraMaster | PASS_AFTER_FIX | 2676 | 2675 | 3 | none to replace |
| BankLedger | PASS | 1963 | 1941 | 6 | replaced |
| CharacterLedger | PASS_AFTER_FIX | — | 1352 | 7 | replaced |
| CombatTrail | PASS_AFTER_FIX | 2020 | 2010 | 10 | replaced |
| ConsumableMaster | PASS_AFTER_FIX | 1731 | 1731 | 3 | none to replace |
| DropWatcher | PASS | 2748 | 2636 | 6 | replaced |
| ItemSearch | PASS_AFTER_FIX | — | 584 | 7 | replaced |
| KickCD | PASS_AFTER_FIX | 2063 | 2053 | 4 | none to replace |
| LibKa0sSkinTester | PASS | 1024 | 1024 | 6 | none to replace |
| LootHistory | PASS_AFTER_FIX | 3483 | 3462 | 9 | replaced |
| MultiMeters | PASS_AFTER_FIX | 2822 | — | 4 | replaced |
| OutfitterReborn | PASS_AFTER_FIX | 1718 | 1740 | 5 | none to replace |
| PanelMaster | PASS_AFTER_FIX | 1321 | 1321 | 7 | none to replace |
| PartyFrameEnhanced | PASS_AFTER_FIX | 781 | 781 | 2 | none to replace |
| PremadeGroupsFilterExtension | PASS | 691 | — | 7 | none to replace |
| PrettyChat | PASS | 768 | 768 | 3 | none to replace |
| QuickComms | PASS_AFTER_FIX | 2276 | 2276 | 4 | none to replace |
| RangeMaster | PASS_AFTER_FIX | 987 | 987 | 5 | none to replace |
| TradeCraft | PASS | — | 864 | 5 | replaced |
| WhatGroup | PASS_AFTER_FIX | 1202 | — | 5 | none to replace |

Every addon: luacheck 0/0, libs/ and tests/_kit/ identical to v1.134.0, inventory equals the badge, a `ka0s-review`
note, tree clean (lead check, `ffverify`). Branches and notes pushed.

## Left out on purpose

- **AbsorbTracker:** Children inside a bar (status-bar fill, value text, overlay, border, drag handle, docked sim strip): they are parts of a display, not displays (C8). They ride the bar's alpha
- **AbsorbTracker:** The minimap launcher button (core/Data.lua:90, Launcher:SetShown): it is a LibDBIcon minimap icon, not an addon window or HUD display
- **AbsorbTracker:** settings/Profiles.lua:81 container.frame:Show(): an AceGUI container inside the Blizzard Settings canvas, which the library leaves out (the Options panel owns its show)
- **AuraMaster:** Container visibility rules, zone/unit gates, combat transitions and test mode: these flip the aura engine with combat-legal SetEnabled on an anchor that stays shown (per-update, C8); the fader acts only at a real Show/Hi
- **AuraMaster:** Newly created container anchors: born shown by CreateFrame; not routed because creation can happen under lockdown (a revived destroyed id does fade in through ApplyAnchorShown)
- **AuraMaster:** Preview placeholder buttons, aura icons/bars, handles, labels, outlines, test-mode strips: pooled or companion frames inside a display (C8)
- **BankLedger:** Escape via UISpecialFrames: still hides at once (library behavior, no fade-out)
- **BankLedger:** Pooled rows, the mode strips, tab panes, Insights headers/bars, tooltips and dropdown/row menus: in-window parts or transient companions, not displays (C8)
- **BankLedger:** The hidden secure key-binding button BankLedgerToggleWindow (core/LauncherSetup.lua): not a window, never shown
- **CharacterLedger:** rows, bars, headers, strips, secure overlay buttons: per-update, not displays (C8)
- **CharacterLedger:** LDB tooltip panel (modules/BrokerPanel.lua) and row tooltip: tooltips
- **CharacterLedger:** GroupsSnap glow/ghost: transient drag aids
- **CombatTrail:** Docked Combat Sequence drawer (modules/Hud_Log.lua d.frame): a child of the HUD, so it fades with the HUD rather than on its own
- **CombatTrail:** Lane icons, HUD spell rows, chart columns, Results panes and tabs (Results_Log, list/detail), the HUD state bodies: shown and hidden per update or per view inside a window or display (C8)
- **CombatTrail:** Test and sim strips, the dim cover, footers, title-bar marks: parts of a window, not windows
- **ConsumableMaster:** Macro bar flyouts (modules/MacroBarFlyout.lua:70-73): secure popups that the restricted-environment _onenter snippet shows. Lua cannot intercept them, and they are transient companions (the library also leaves popups out
- **ConsumableMaster:** Macro bar slot buttons, flyout entries, the unlock wash and the drag strip: frames inside a display that toggle per update or with the lock (C8). The strip also ignores its parent's alpha, which is the standalone-windows
- **ConsumableMaster:** Macro bar show/hide done by the state driver (combat visibility via RegisterStateDriver): the secure environment's own toggle, so it never fades (C4).
- **DropWatcher:** Toasts: LibKa0s-Toast cards are built by the library, not the host, and the library does not route them
- **DropWatcher:** Rows, pooled lines, chips, the test/sim strips and other per-tick or pooled elements: excluded by plan call C8
- **DropWatcher:** Launcher/minimap button: a library frame
- **ItemSearch:** Fold body parts (search box, panes, tab strip, footer, test strip) in modules/ItemSearchWindow.lua foldBody: parts of the window shown/hidden by the fold, not displays (C8)
- **ItemSearch:** Tab buttons, grid rows, section headers, verdict panel rows, tooltip block regions and the verdict badge frame: per-update regions inside a display (C8)
- **ItemSearch:** The test strip: follows its host window (library rule), and the fold's marker keeps it hidden while folded
- **KickCD:** Unit label (modules/UnitLabel.lua): reparented to its icon grid, so it fades with the grid; its own SetShown is a settings toggle inside a display (C8)
- **KickCD:** Icons, glows, cooldown text, charges badge, borders inside the grid; cast bar icon/spark/texts inside the bar: per-update parts of a display (C8)
- **KickCD:** Drag strips (IconGrid_Handle, Castbar_Handle) and the sim strips (modules/SimStrip.lua): children of the display frame, fade with it
- **LibKa0sSkinTester:** The showroom's samples and specimens (Controls, Overlays, Addon surfaces, Library widgets cells, the sample tooltip, the SettingsFrameTemplate miniature, AceGUI widgets seated in cells): they are content inside the showr
- **LibKa0sSkinTester:** modules/Showroom.lua:647 the key-binding toggle button: a hidden plain click target, not a window
- **LibKa0sSkinTester:** Escape (UISpecialFrames) closes the showroom at once by design; the fader sees it at its next step
- **LootHistory:** Toast feed cards: library Feed rows, not windows (call C8)
- **LootHistory:** Farm HUD (modules/FarmHud): a block drawn inside the farm panel, not a standalone display
- **LootHistory:** Rows, icons, bars and tab panes inside any window: per-tick content, not displays
- **MultiMeters:** Rows, cells, bars, notices, the empty state and the test and sim strips inside a meter window: they show and hide on each pass or follow their host window (C8). The fold's body hide is also left alone
- **MultiMeters:** Tooltips (GameTooltip and the Tooltip_Lines companion bar frame), dropdown menus and StaticPopups: transient companions, which the library also leaves out
- **MultiMeters:** The anchor frame of each meter window: an empty geometry frame that draws nothing, so it still shows and hides at once
- **OutfitterReborn:** Ammo picker (modules/QuickSlots_Ammo.lua): a flyout on its slot standing in for Blizzard's equipment flyout, which does not fade; treated like a menu
- **OutfitterReborn:** Slot check boxes (modules/SlotEnables.lua): controls overlaid on the character sheet that follow the selection, not a window
- **OutfitterReborn:** Sheet button (modules/Dock.lua): a tab control, not a window
- **PanelMaster:** The parts inside a panel (label, unlock overlay edges and name, accent bars, artwork textures): they belong to a display and are not displays themselves (C8)
- **PanelMaster:** A deleted panel: it is hidden at once and never fades out, because release tears its parts down, so a fade would only show an emptying frame. Any fade already running is completed first, as the brief requires for pooled 
- **PanelMaster:** Blizzard StaticPopups (the reset, delete-all, delete and reset confirms) and the Blizzard Settings canvas: transient companions or Blizzard-owned
- **PartyFrameEnhanced:** Cast bars (modules/CastBars.lua refreshShown): shown and hidden on each cast event, and they already have their own end-of-cast fade (Cast Bars > Fade out). Routing them through the fader would fade them twice. C8.
- **PartyFrameEnhanced:** Target and pet frames (modules/UnitButtons.lua): secure unit buttons. The client's state driver (RegisterStateDriver visibility) shows and hides them, not addon code.
- **PartyFrameEnhanced:** Per-unit and per-feature fade frames (modules/RangeFade.lua showFades): containers that parent secure buttons. Their alpha belongs to the out-of-range fade, can be secret and is never read back, so the fader's alpha ramp
- **PremadeGroupsFilterExtension:** Rows, check boxes, edit boxes, dropdowns, buttons and the amber test strip inside the filter panel: they are parts of one window, and C8 says they do not fade on their own
- **PremadeGroupsFilterExtension:** The shared dropdown menu (W.Dropdown popup), GameTooltip and the StaticPopups: short-lived companion frames, which the library also leaves out
- **PremadeGroupsFilterExtension:** PGF's own dialog and the Blizzard Group Finder: not Ka0s frames, and C4 allows no hook on a Blizzard frame
- **PrettyChat:** None of PrettyChat's own frames. The addon is frameless and builds no standalone window or HUD display. Its only two CreateFrame calls are the PrettyChatCombatWatcher event frame (modules/Override.lua:239) and the Catego
- **PrettyChat:** Blizzard StaticPopups (the reset confirms) and GameTooltip are left out as transient companions, as the library's own scope says.
- **PrettyChat:** Escape still closes the library windows at once. That is library behavior.
- **QuickComms:** Comms Dial: a secure header that its restricted snippet opens and closes on the key's edges. Insecure code never shows or hides it, and it already has its own Open and Close animation setting (#13)
- **QuickComms:** Pad drag strip (DragHandle): a companion frame that follows the lock and is set to ignoreParentAlpha. Left out to match AuraMaster's handles
- **QuickComms:** Per-update parts (C8): pad buttons, dial wedges, rings, chips, test strips and the close-animation ghost
- **RangeMaster:** Per-plate instances of a nameplates container (modules/Container.lua, plateToken): pooled frames that come and go with their plate, C8
- **RangeMaster:** Container release / delete / disable / stand-down: parked at once after fader:Finish() (pooled frame rule), not faded
- **RangeMaster:** Preview nameplate (modules/Anchors_Mockplate.lua) and frame picker overlay (modules/FramePicker.lua): anchoring aids, not displays
- **TradeCraft:** Recipe tree quiet hides (host close, stand-down, test mode): hide at once through NS.HideNow inside the quiet bracket, because a fade-out's late real Hide would read as the player's close
- **TradeCraft:** Pooled rows, tracker bands, mats-bar slots/labels, the bar's flyout, drag strip and test strip: parts of a display (C8)
- **TradeCraft:** TreeReopen side tab and the Recipe tree toggle button: controls on the Professions window, not windows
- **WhatGroup:** ESC proxy WhatGroupFrameEscape (modules/Frame.lua buildEscapeProxy): an invisible stand-in with no art, kept shown while the popup is on screen; fading it means nothing
- **WhatGroup:** Test strip, teleport note, teleport button and every region inside the popup: parts of the window, not displays (C8)
- **WhatGroup:** WhatGroupTogglePopup (modules/FrameBinding.lua): a hidden click-binding button, never on screen

## Owed

- The owner's smoke run: `06_SMOKE_TESTS.md` (218 checks). The 97 test/sim checks from the merged batch are still owed too.
- On the go-ahead: merge `feat/2026-12-15-fade-fold-marker` in LibKa0s, WowAddonStandards, 21 addons and this repo; push
  tags v1.134.0 and v2.133.0; close LibKa0s#98.

