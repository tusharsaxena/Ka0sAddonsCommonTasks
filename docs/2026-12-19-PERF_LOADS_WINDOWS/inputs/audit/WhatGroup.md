# PL-AUD-WhatGroup: perf audit (read-only)

Repo: `../WhatGroup` at `12d97ec` (master, clean). TOC `## Interface: 120107` (Retail only). Nothing in the repo was changed. Scratch harness: `/tmp/claude-1000/s/762094523420/scratchpad/audit-WhatGroup/h.lua`.

## Summary

- **Nothing in WhatGroup is over budget, measured or estimated.**
- **One window of its own: the group-info popup** (`WhatGroupFrame`, `modules/Frame.lua:848`). It is a fixed small window: a title bar, six label/value rows, one secure teleport button with a cooldown swipe, and a Close button. It has no tabs, no list, no filter, no history and no rows to virtualise. It is built once, lazily, on the first show (`buildFrame`, one-shot guard at `:849`). Measured offline, the first open costs **1.36 ms** and a re-show **0.01 ms**.
- The other windows a player can open belong to LibKa0s, and WhatGroup only feeds them a spec:
  - the debug console and diagnostics (`core/DebugLogSetup.lua:162`);
  - the first-run skin picker and `/wg skin` (`core/SkinSetup.lua:205-260`, scheduled two seconds after OnEnable);
  - the settings pages (General, Profiles), which the LibKa0s Options schema renders (`settings/Panel.lua:364`, `:399`; `settings/Profiles.lua:51`, `:95`).
- **No large loads.** WhatGroup has no LoadOnDemand dependency and does not use ForeverDB or QuestieDB. Its biggest data file is 12 KB, and its SavedVariables are a small AceDB profile.
- **No search box** anywhere, and no clear control. **#148 does not apply.**

## Windows and transitions

| Surface | Trigger | What it builds / loads / scans | Pooled / virtualised | Repeated per open? |
|---|---|---|---|---|
| **Popup, first open** | The join notify (`core/WhatGroup.lua:1019`, an AceTimer after the capture), the chat link, `/wg show`, the key binding (`modules/FrameBinding.lua:36`), the launcher `toggleWindow` (`core/LauncherSetup.lua:200-201`) | `preparePopup` (`modules/Frame.lua:1037`) calls `buildFrame` (`:848`, built once). That creates the BackdropTemplate frame, restores the saved position (`NS.Windows.Restore`, `:866`) and attaches the fader (`:870-872`). It also runs `FrameLayout.Build` (`modules/FrameLayout.lua:184`): the title bar (`:194`), the content (`:237`), the top anchor (`:266`), the secure teleport button (`:289`), the cooldown swipe (`:323`) and the Close button (`:341`). It builds the ESC proxy (`modules/Frame.lua:835`) and defines the `ConfigureTeleportButton` closure. Then it applies size, scale and alpha (`:1040-1042`) and runs `PopulateFields` (`:973`): six `Look.Value` writes and one teleport resolve. | n/a (fixed regions, no list) | No: the build is one-shot |
| **Popup, re-show / toggle** | as above | `preparePopup` without the build: size, scale, alpha, `PopulateFields`. `OnShow` (`:908-913`) re-runs `ConfigureTeleportButton`. The teleport resolve (`resolveTeleportState`, `:767`) does one hash lookup in `TeleportSpells` keyed by mapID (`core/WhatGroup.lua:772-782`), plus `IsSpellKnown` on 1 or 2 candidates (`:759-770`), cooldown, name and texture. | n/a | Yes, but O(1) |
| Popup: cooldown ticker | Shown popup with the teleport on cooldown | A 1 s `ScheduleRepeatingTimer` (`modules/Frame.lua:713`) re-renders one FontString. It is stopped in `OnHide` (`:896`) and is never stacked (`:579-584`). | n/a | Per second while shown |
| Popup: combat soft hide / gate | `PLAYER_REGEN_DISABLED/ENABLED` (`core/WhatGroup.lua:419-420`, `OnCombatStateChanged` `:1089`) | `applyVisibility` (`modules/Frame.lua:514`): it sets alpha and mouse on about 5 controls. Nothing is rebuilt. | n/a | Per combat edge |
| Popup: test mode / one-shot preview | General > Test mode, `/wg test`, `/wg test notify` | `startTestMode` (`modules/Frame.lua:1082`) runs the same `preparePopup` with the placeholder `previewInfo`. `endPreview` (`:1026`) refills the fields. | n/a | Same cost as a re-show |
| Debug console, diagnostics | `/wg debug`, `/wg diagnostics` (`settings/Slash.lua:96`) | Library window. WhatGroup's sections (`modules/Diagnostics.lua`) walk a handful of events and keys (`:93`, `:113`, `:127-130`). | Library | Library-owned |
| Skin picker | First run after login (two-second AceTimer), `/wg skin`, the launcher (`core/LauncherSetup.lua:154`) | Library `OptionsSkinPicker`. WhatGroup passes `NS.SkinPickerSpec()`. | Library | Library-owned |
| Settings: General, Profiles | Blizzard Settings | Schema-rendered pages built by the library at `PLAYER_LOGIN`. Profiles is AceConfigDialog over AceDBOptions. | Library | Out of scope (library-rendered settings) |

## Large loads

| Load | Size | When | In combat? | Cost |
|---|---|---|---|---|
| LoadOnDemand dependencies | none | n/a | n/a | n/a. The TOC `OptionalDeps` are Ace3, LSM, LDB, LibDBIcon and EllesmereUI only. `grep LoadAddOn\|ForeverDB` over `core modules settings` finds nothing. |
| ForeverDB / Full / Locales / QuestieDB | not used | n/a | n/a | n/a (a Retail-only addon) |
| `defaults/TeleportSpells.lua` | 12 KB (mapID to spell id) | file load | n/a | negligible; a hash lookup per show |
| `defaults/Profile.lua`, `locales/enUS.lua` | 5 KB, 12 KB | file load | n/a | negligible |
| `WhatGroupDB` | AceDB, one profile of scalars and the popup position | `PLAYER_LOGIN` (`core/Database.lua`, migrations) | Login only | Measured: OnInitialize plus OnEnable takes 0.50 ms offline, the whole addon's login path |
| Capture on join | one `C_LFGList` read per application (`core/WhatGroup.lua:740-756`); `GROUP_ROSTER_UPDATE` (`:1104`) compares two booleans per tick | Event-driven | Yes, and trivial | O(1) |

## Search boxes

- No `lib.SearchBox`, no `SearchBoxTemplate`, no hand-rolled search EditBox. (`EditBox` appears only as a skin token name, at `core/SkinSetup.lua:454`.)
- There is no own clear button or keybind. **Nothing to change for #148.**

## Perf coverage

`tests/perf.lua` exists (397 lines) and exits 0. It is outside the green gate by design (`tests/perf.lua:6-9`). The run on 2026-12-19, bounded:

```
scenario                iters     ms/iter  api/iter  bytes/iter
cooldownTick             2000     0.00168       2.0       240.4
formatDurationLong       2000     0.00051       0.0        34.5
formatDurationShort      2000     0.00043       0.0         0.8
combatGateSteady         2000     0.00023       0.0         0.0
combatGateFlipping       2000     0.00908       7.5       912.4
showFrameRepeat           500     0.01235      19.0      1648.2
applyScale                500     0.00031       1.0         0.0
applyAlpha                500     0.00038       1.0         0.0
```

- **Covered:**
  - the popup re-show (`showFrameRepeat`);
  - the combat gate, steady and flipping;
  - scale and alpha;
  - the cooldown ticker and its duration formatting.
- **Not covered:** the popup's **first open**. `tests/perf.lua:78` deliberately builds the popup before every scenario ("so no scenario measures the one-off build"). Test-mode start is not covered either, but it takes the same `preparePopup` path.
- **Scratch harness numbers** (offline mock, orientation only, same machine):

| Measure | Result |
|---|---|
| Popup first open (`ShowFrame`, build included) | **1.362 ms**, about 597 KB allocated (mostly mock frame objects) |
| Toggle hide/show | 0.0136 ms per op |
| `ShowFrame` repeat | 0.0104 ms |
| `OnInitialize` + `OnEnable` | 0.502 ms |
| File load with all libraries (mock) | 105.7 ms. This is mostly the vendored Ace3 and LibKa0s stack under the mock, not WhatGroup code. In game it happens at addon load, in the loading screen. |

## Over budget (ranked)

**None.** Every surface is far inside the budgets.

| # | Row | Budget | Measured / estimated | Verdict |
|---|---|---|---|---|
| 1 | Popup first open | ≤ 50 ms | 1.36 ms offline (**measured**). In client, roughly 2-5 ms for about 10 frames, one secure button and a backdrop (**estimated**). | Under |
| 2 | Popup re-show / toggle | ≤ 16 ms | 0.01 ms (**measured**) | Under |
| 3 | Combat gate flip | ≤ 16 ms | 0.009 ms (**measured**) | Under |
| 4 | Cooldown tick (1 s) | ≤ 16 ms | 0.0017 ms (**measured**) | Under |
| 5 | Library windows (debug console, skin picker) | per LibKa0s | Not WhatGroup's code | Covered by the LibKa0s audit |

## Fix list

1. **No perf fix needed.**
2. **Coverage only, for the M4 rollout:** add a first-open scenario to `tests/perf.lua` using the kit's new frame-budget helper (PL-LK-KIT). Load a fresh instance, call `ShowFrame` once and assert the first-open budget, keeping a ceiling on API calls and frames created. Then put `showFrameRepeat` through the transition-budget helper. Today `tests/perf.lua:78` pre-builds the popup, so the one-off build is never measured.
3. Optional: once PL-LK-149 lands, wire the library `OpenTimer` around `preparePopup` (`modules/Frame.lua:1037`), so `/wg debug` prints the popup's real first-open ms in a [TIMING] line.
4. No ForeverDB scheduler adoption (PL-LK-150) and no SearchBox clear-icon adoption (PL-LK-148) apply.
