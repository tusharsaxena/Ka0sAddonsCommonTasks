# Round 8b (2026-12-16): addendum after the round 8 merge

Inputs: `inputs/owner-feedback-8b.md`, images 32-37. Branch everywhere: `feat/2026-12-16-owner-feedback-r8b`.

| ID | Repo | Item |
|---|---|---|
| R8B-CL1.. | CharacterLedger | Tooltip regressions from R8-CL2 (missing skill bar, table header overlapping the target-defense row, band/rule placement); audit every CL tooltip kind |
| R8B-LH1 | LootHistory | Farm tabs: Save/Reset/Clear three equal buttons, Export spanning the same width below |
| R8B-LH2 | LootHistory | Farm tabs row 1: Search grows so the last dropdown ends one gap before Save |
| R8B-LK1.. | LibKa0s | `Core.MakeResizable` `isLocked`: grip hidden and press refused while locked, `grip:Sync()` / `Core.SyncResizeGrips`, OnShow re-read; Fold defaults gripShown to the lock; Footer inset follows; Lock frame tooltip "dragged or resized"; markerString doc fix (#143.1). Release v1.135.0 (local tag) |
| R8B-STD1 | WowAddonStandards | Rule: a locked window neither moves nor resizes, its grip hidden; AP #135; v2.134.0 |
| R8B-RV | every addon | Re-vendor LibKa0s v1.135.0 + standard refresh; call-site fixes: LH Browser + FarmDetails, BL Browser + SessionWindow, IS window, CL Journal; migrate hand-rolled: CT Hud/LogWindow/RaceWindow (Sizing.lua wrapper), DW Window, MM Window_Frame/Placement, CL Window/Detached/Groups (Chrome.lua wrapper) |

Survey (6 defective windows, 8 hand-compliant) is in the session record; summary in the 8b report.
| R8B-LH3 | LootHistory | Bug: 200 Jagged Arrows bought from a vendor and then mailed to an alt were never recorded. Log: purchase `gated=ammo`, `rec=false`; mail recorded only the postage |

## Record (2026-12-16)
Built on `feat/2026-12-16-owner-feedback-r8b` in LibKa0s (v1.135.0, local tag on ec4c6d03), WowAddonStandards (v2.134.0, local tag, 2d37881) and all 21 addons; every addon independently reviewed (all PASS, no fix commits), gates green on each addon's clients.

- R8B-CL1 (CharacterLedger 9544e4a): the table header row had an empty left text, so the client drew it at zero height and its right text and hung column landed on the next row and the band. Columns now measured; band padding 2 px. The skill bar was never missing (1/255 is a 1 px fill). Smoke SM-R8CL-13..15.
- R8B-LH1/LH2 (LootHistory c3d4acff, f542069e): farm button block = History grid's block; Search takes row 1's spare width. Smoke FARM-70, FARM-71.
- R8B-LH3 (LootHistory f4cb5622): `excludeAmmo` dropped every ammo row (Collector.lua:48, Reconciler.lua:564). Now only ammo leaving the bags as OTHER/CONSUME/UNTRACKED (shot or thrown) is skipped; label "Ignore ammunition used up in combat". Loot pickups of ammo are recorded (lead call). Smoke CAP-40 (amended), CAP-42..44.
- R8B-LK1/LK2, R8B-STD1, R8B-RV1, R8B-GRIP: grips hidden and inert while locked. Behaviour changes: BankLedger Browser + Session, ItemSearch (resized while locked), CharacterLedger Journal, LootHistory History + Farm details (inert grip shown). Migrations: CombatTrail, DropWatcher, MultiMeters, CharacterLedger windows. Smoke rows: see each addon's docs/smoke-tests.md (WIN-66, STATE-13/14, DEGRADED-18, WINDOW-23, SM-GRIP-1..5, STATE-16, SM-CT-GL1..4, HIST-67, FARM-72, RV-135 and others).
- Follow-up noted: LootHistory History footer keeps a 22 px right inset while the grip is hidden (grip built outside W.Footer's opts.resize); cosmetic.
