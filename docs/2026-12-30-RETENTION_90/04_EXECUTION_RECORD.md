# Execution record, 2026-12-30

The owner's smoke tests passed on 2026-12-30 and the owner asked for the merge. Every branch was merged `--no-ff` into
`master` and pushed. No addon version was bumped and no tag was cut.

| Repo | `master` after the merge | Suite, Retail / WoW Forever (passed, 0 failed) |
|---|---|---|
| WowAddonStandards | b0f4c3a (v2.153.0, untagged) | `check-standard.sh` passes |
| LootHistory | 3f581e92 | 4015 / 3987 |
| CombatTrail | 3f69632 | 2087 / 2077 |
| BetterWho | b5ff32b | Forever only: 1336 |
| DropWatcher | 92b5e7f | 2833 / 2721 |
| BankLedger | 5dbedba | 2047 / 2025 |

`luacheck` is 0 warnings, 0 errors in all five addons.

## Built on the same branches after the plan

| Repo | Work |
|---|---|
| LootHistory | LH-05 the gold launcher's fat arrows; LH-07 exact amounts in the gold hover; LH-08 no zero line without a loss |
| BetterWho | BW-03 to BW-05 the card's scan states and Rescan |
| CombatTrail | CT-02 the cap counts only fights that hold no best; CT-FMT whole live DPS; CT-CHART the damage chart counts the pet on both sides |

The owner's pass is on 33 smoke rows: LootHistory 10, CombatTrail 4, BetterWho 17, DropWatcher 1, BankLedger 1.
