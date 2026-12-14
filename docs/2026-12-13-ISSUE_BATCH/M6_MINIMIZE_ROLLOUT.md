# M6 addendum: the minimize/expand rollout (WowAddonStandards#31, LibKa0s#139)

Added 2026-12-14 on the owner's ask, after M4, on the same branch (`feat/2026-12-13-issue-batch`) in every repo
it touches. The owner authorized pushing the feature branches when it is done. Merging stays with M5 and the
owner's go-ahead.

## Inputs

- The read-only survey of every roster addon's windows and HUDs (workflow `wf_daad70ce-814`, 2026-12-14): about
  60 surfaces, each with how its header is built, secure children, resizability and a recommendation.
- The owner's decisions on the mockup canvas (https://claude.ai/artifact/7QusK78eE8ys5n5iCtTaXM), 2026-12-14:

| # | Question | Ruling |
|---|---|---|
| D1 | Windows that already fold to their header | B: QuickComms Comms Pad and CharacterLedger detached blocks and merged windows take the stock minimise/expand mark (their own fold logic stays). PremadeGroupsFilterExtension keeps its chevron, which mirrors PGF's dialog. |
| D2 | Windows docked to a host frame | A: the mark shows only while the window floats. The OutfitterReborn outfit window is always docked, so it gets none. TradeCraft Recipe Tree and the CombatTrail Race window show it only when floating or detached. |
| D3 | Windows whose title bar can be hidden | "I never want the title bar to be hidden." Every setting that hides a window's title bar is removed and stored values migrate to shown: CombatTrail `hud.window.titleBar`, MultiMeters Show title bar, CharacterLedger Title band (On hover / Never). |
| D4 | CombatTrail DPS HUD | A: it folds; the Combat Sequence drawer hides with the body and an attached Race window folds to its band beside it. |
| D5 | LootHistory Farm panel | A: no change. It keeps its fullscreen-enter/exit pair and its small view, recorded as a host-specific compact view, not a fold. |
| D6 | TradeCraft Recipe Tree's details fold | A: both marks stay; the details chevron's tips become Hide details / Show details. |
| D7 | Companions, popups and small control windows | A: carved out (CombatTrail Fight Timeline, QuickComms Preview as..., WhatGroup popup, AuraMaster preset picker, every Export and Copy window, every confirm). |
| D8 | HUDs with a permanent title band | A: they get the mark (OutfitterReborn outfit bar, TradeCraft Tracker). |
| D9 | Library-built windows | A: the LibKa0s debug console gets the mark; the sim step panel does not. |

## The rule (standalone-windows)

Every standalone window with a title bar carries the library's stock minimise/expand mark (HeaderButtons
`spec.minimize`), laid by one `Fold` per window. The folded state is stored in the profile, like Lock, and a fold
never changes the saved size or position. A window with secure children passes `secure`, so the fold is refused
in combat with one line. A window's title bar is never player-hideable (D3). A docked window shows the mark only
while it floats (D2). HUDs with a permanent title band carry it (D8); HUDs without one are carved out, with
companions, popups, dialogs, confirms, copy and export boxes, one-row control windows and inline attachments to
Blizzard frames (D7). A window that already compacts to a view of its own other than its header keeps it (D5).

## Items

| ID | Repo | What |
|---|---|---|
| LK-139 | LibKa0s | The debug console takes the stock mark and a Fold (D9); a minor bump and a local tag, never pushed without the go-ahead. |
| STD-31 | WowAddonStandards | The rule above in `standalone-windows`, with the carve-outs, the title-bar rule and the docked rule. |
| RV133-<addon> | every roster addon | Re-vendor the new LibKa0s tag. |
| MIN-<addon> | the addons below | Adopt the mark per the rulings, with a characterization test and smoke rows. |
| TB-<addon> | CombatTrail, MultiMeters, CharacterLedger | Remove the title-bar hide setting, with a migration to shown (D3). |

Adopting surfaces: BankLedger window and Banking Session window; CombatTrail DPS HUD (D4), Race window when
detached (D2), Results, detached Combat Sequence; DropWatcher main window (its own minimize moves onto the stock
mark and Fold); ItemSearch window; LootHistory History and Farm details (Farm panel unchanged, D5); CharacterLedger
family windows (secure), Journal, detached blocks and merged windows (D1); TradeCraft Shopping List, Tracker (D8)
and Recipe Tree when floating (D2, D6); OutfitterReborn outfit bar (D8); QuickComms Comms Pad (D1);
LibKa0sSkinTester showroom and a specimen of the mark. MultiMeters already carries it (MM-137).

## Execution record

Progress is in git: commit subjects start with the IDs above. Results are appended here as they land.

- 2026-12-14: LK-139 (v1.133.0, local tag) and STD-31 (v2.132.0) reviewed PASS. The 21-addon rollout
  (`wf_2da764e3-27f`) passed every review; every addon gate green on its clients; vendor parity exact; branches and
  notes pushed. The re-vendors found that hosts must declare `minimise` and `expand` for the console's mark;
  LibKa0s `docs/releasing.md` now says so (`dae90103`). 104 smoke checks are in `06_SMOKE_TESTS.md`.
