# README Usage sub-sections: execution record

Run branch `feat/2026-12-25-readme-usage-sections`, 2026-12-25 to 2026-12-26. Plan: `00_PLAN.md`;
later rulings: `OWNER_RULINGS.md` (the dedicated skill replaced plan ruling 4; the pre-release blocker
B16; the pilot verdict and the slash rule).

## Upstream (RU-01, RU-02)

- **Standard v2.141.0**, merged 6d34d33, tag `v2.141.0` pushed: documentation-§1 item 5 (`###` feature
  sub-sections, about 1250 / at most 1500 words in all, about 250 / at most 300 each, no lead, configuration
  line last and required), anti-pattern #148, AUDIT.md's README walk, releasing-§2.B16 (the README passes
  `/dev-copilot:wow-readme check`), B13 narrowed to doc drift outside the README.
- **dev-copilot 2.36.0**, merged 131b1c8: new `commands/wow-readme.md`, the one home for every README rule;
  the sync-docs WoW overlay runs it; `wow-pre-release-check` runs it as B16; the one-part README editors
  point at it. Three review rounds; the last clean after lead fixes (dcac419, 4825d53).

## Pilot (RU-03)

SearchMaster 7230f20, merged 7c68c50. Owner: "yes. loosk great, go ahead".

## Roster (RU-04)

All 21 roster addons merged and pushed on master, branches deleted, no tags, no version bumps. One builder
per two addons ran the installed skill (`apply ... commit`), an independent reviewer per pair checked every
addon; 14 came back clean, six had small findings the lead fixed (one-sentence configuration line, the help
verb's long form, MultiMeters' "More" heading renamed "Extra", unnamed player-facing verbs named:
`/wg disable`, `/at update`, `/st profile`, `/pgfe profile`). Every gate green after the fixes.

| Addon | Sub-sections | Largest | Usage total | master |
|---|---|---|---|---|
| AbsorbTracker | 7 | 215 | 1216 | ab0a78b |
| AuraMaster | 7 | 232 | 1310 | 21f8fdc |
| BankLedger | 7 | 270 | 1159 | 828dff0 |
| CombatTrail | 8 | 218 | 1280 | a5e66b5 |
| ConsumableMaster | 6 | 238 | 1164 | 1097c90 |
| DropWatcher | 8 | 218 | 1291 | ecfc8df |
| KickCD | 7 | 292 | 871 | c218da8 |
| LibKa0sSkinTester | 6 | 162 | 752 | abf9d84 |
| LootHistory | 7 | 268 | 1284 | bd61c1ae |
| MultiMeters | 6 | 283 | 1172 | d0f01a0 |
| OutfitterReborn | 8 | 238 | 1367 | 84f1071 |
| PanelMaster | 5 | 269 | 957 | 6ef31f2 |
| PartyFrameEnhanced | 5 | 249 | 825 | d97921e |
| PremadeGroupsFilterExtension | 5 | 262 | 893 | 869e0c0 |
| PrettyChat | 5 | 257 | 727 | ee33b8e |
| QuickComms | 5 | 209 | 877 | 1c1a81d |
| RangeMaster | 6 | 247 | 1149 | 74e16b5 |
| SearchMaster | 8 | 232 | 1265 | 7c68c50 |
| CharacterLedger | 6 | 245 | 974 | 33eb29a |
| TradeCraft | 7 | 283 | 1276 | b7820a0 |
| WhatGroup | 5 | 233 | 850 | fd1c847 |

## Left for the owner (outside Usage, so not touched)

- CharacterLedger `/cl probe` and CombatTrail `/ct dummy capture` are not named in the README (read as
  support or research tools).
- CombatTrail's Getting started still names its settings CLI, perf, probe and version verbs (kept by the
  keep-every-fact rule; about 60 words if they go).
- WhatGroup's `## How it works` is not titled for the domain (item 6).
- AbsorbTracker's How it works names the API functions `UnitGetTotalAbsorbs` / `UnitGetTotalHealAbsorbs`.
- KickCD: a Version History row carries `item:<id>`, which CurseForge strips (rows are bump-version's);
  its How it works carries a `### Key settings` block with a table.
- CurseForge descriptions were not re-synced (standing ruling: not now).
