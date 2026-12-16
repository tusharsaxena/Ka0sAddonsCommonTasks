# R8B grip rollout brief (LibKa0s v1.135.0, standard v2.134.0)

Owner ruling 2026-12-16: hide the resize grip when the window is locked, in every addon and window; it is now a standard rule (standalone-windows "Locking", frame-layering-§1/§2, options-ui-§15, anti-pattern #135).

## Library API (Core minor 22)
- `Core.MakeResizable(frame, { isLocked = function(frame) return <locked> end, ... })`, also inside `W.Footer`'s `opts.resize`.
  While `isLocked` is truthy the grip is hidden and every mouse-down is refused (before `canResize`). Visibility reads `isLocked` only.
  Read at build, on the sized frame's OnShow, and on sync.
- Sync on EVERY lock change route (lock mark, Lock frame row, slash lock/unlock, launcher Locked, profile switch, Reset all): `grip:Sync()` or `Core.SyncResizeGrips(owner)` (owner = the opts.owner the grips were built with; nil = all).
  Feature-detect while an older Core may win LibStub: `if grip.Sync then grip:Sync() end`, `if Core.SyncResizeGrips then ... end`.
- `W.Fold` with no `gripShown`: a locked grip stays hidden on expand. Delete a host `gripShown` that only mirrored the lock.
- `W.Footer`: the right inset follows the grip's visibility; delete host `foot:SetGrip(...)` calls that only mirrored the lock.
- The plain Lock frame tooltip now reads "Stop the frame being dragged or resized." Suites that pin Core 21, Widgets 32, WidgetsHeader 6, OptionsComposeMaster 3 or the old sentence re-pin. A host stub of the Core table (CoreSetup fallback) must add `SyncResizeGrips`.

## Per-window work (from the survey; verify each in code)
| Addon | Window | Today | Change |
|---|---|---|---|
| LootHistory | History browser `modules/Browser.lua:1020`; Farm Session details `modules/FarmDetails.lua:923` | grip shown, inert (canResize) | pass isLocked, sync from the lock reactions; align `core/CoreSetup.lua:85` fallback |
| BankLedger | Browser `modules/Browser.lua:1150`; Session `modules/SessionWindow.lua:751` | grip shown AND still resizes when locked | pass isLocked; sync from `Util.ApplyMasterFrame`/lock mark; align `core/CoreSetup.lua:146` |
| ItemSearch | `modules/ItemSearchWindow.lua:646` (lock apply :687) | still resizes when locked | pass isLocked; sync in the lock apply |
| CharacterLedger | Journal `modules/Journal.lua:1266` | shown, inert | pass isLocked; sync from its lock reaction (:1159) |
| CharacterLedger | Window `modules/Window.lua:519`, Detached `:386`, Groups `:716` | correct by hand | migrate: wrapper `modules/Chrome.lua:881-883` must pass isLocked through; delete hand-rolled SetShown/gripShown |
| CombatTrail | Hud `modules/Hud.lua:586` via `modules/Sizing.lua:103`, LogWindow `:336`, RaceWindow `:369` | correct by hand | migrate: Sizing wrapper passes isLocked; delete hand plumbing. Results/Timeline have no lock: unchanged |
| DropWatcher | `modules/Window.lua:442` | correct by hand | migrate |
| MultiMeters | `modules/Window_Frame.lua:423`, `Window_Placement.lua:169` | correct by hand | migrate |
| all others | no grip of their own | re-vendor only |

Behaviour after: lock -> grip gone and the corner does not resize; unlock -> grip back; fold+expand while locked -> stays hidden; lock while closed then open -> hidden.
Smoke: one row per lockable resizable window with those four checks, Results blank, on every client the addon ships for.
