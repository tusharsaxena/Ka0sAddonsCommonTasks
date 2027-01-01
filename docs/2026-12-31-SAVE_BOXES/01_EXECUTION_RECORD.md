# Save boxes: what was built, and what changed on the way

`00_SPEC.md` is the plan as approved and is not edited. This file says where the result differs.

## The owner's rulings of 2026-12-31, after seeing it in game

1. **No save box on settings pages.** In the owner's words it "doesnt look great as it is, doesnt match the vibe. Can
   ignore this "save" text box for settings pages altogether, and keep it only for addon windows". It also drew a
   skinned look on settings pages that were left out of the skin. The spec's *The settings pages* part, and every
   settings row in its addon list, are void.
2. **The save box stays in an addon's own windows.** Today that is Better Who (the note, the tag line, the party summary)
   and the Skin Tester's samples.

## The missing bottom line

At some UI scales the box's bottom edge stood a hair off a whole pixel, and its one-pixel line was not drawn. Two tests
by the owner in game settled it: moving the edge to another parent changed nothing, and a box 0.2 units taller had its
line. The box is now whole pixels and a quarter tall. The owner checked the finished box on a Better Who card: "looks
good", and Escape works.

## Where it stands

| What | Where | State |
|---|---|---|
| LibKa0s v1.152.0 | `feat/2026-12-31-save-boxes` | built; two release runs missed on time alone (`20261231-133943`, `20261231-142424`); the owner approved the merge once a run passes |
| Standard v2.154.0 | `feat/2026-12-31-save-boxes` | options-ui-§36 rewritten, not merged |
| 22 addons | `feat/2026-12-30-pre-release` | re-vendored, settings boxes plain again, not merged |

v1.151.0 and v1.151.1 were never published. v1.152.0 replaces both.

## The commits that put the settings boxes back

| Repo | Commit |
|---|---|
| AbsorbTracker | `845ef6f` |
| AuraMaster | `bc0b1b1` |
| BankLedger | `ddf9cef` |
| BetterWho | `9ca236f` |
| CharacterLedger | `ceed221` |
| CombatTrail | `b2ae096` |
| ConsumableMaster | `bc0a206` |
| DropWatcher | `6f70954` |
| KickCD | `ecdad44` |
| LibKa0sSkinTester | `cf7347b` |
| LootHistory | `de0c03d9` |
| MultiMeters | `0ef1221` |
| OutfitterReborn | `d4d5ad5` |
| PanelMaster | `2d99d24` |
| PartyFrameEnhanced | `5fedbcc` |
| PremadeGroupsFilterExtension | `405d214` |
| PrettyChat | `aedc352` |
| QuickComms | `02f78e17` |
| RangeMaster | `b87cbcd` |
| SearchMaster | `4972b31` |
| TradeCraft | `5d526f2` |
| WhatGroup | `9705b81` |

ChatSorter still vendors v1.151.1 on its own branch and was told about v1.152.0.

## Shipped, 2027-01-02

LibKa0s v1.152.0 and the standard v2.154.0 are on master with their tags. The 22 addons above went out as 2.3.0: merged,
pushed and tagged `2.3.0-release` on 2027-01-02. ChatSorter is not part of that release and still needs v1.152.0.
