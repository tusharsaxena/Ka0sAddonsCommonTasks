# README badge rows: two lines, one interface badge per client (2026-12-11)

Owner ruling, 2026-12-11, from Aura Master's README. The badge row becomes two lines. The combined
`![WoW](…WoW-Midnight_12.1.7_and_Forever_1.60.1-purple)` badge splits into one badge per client the
roster's Clients column names, Retail first:

```markdown
![Interface](https://img.shields.io/badge/Midnight-12.1.7-purple)
![Interface](https://img.shields.io/badge/Forever-1.60.1-brown)
![CurseForge Version](https://img.shields.io/curseforge/v/1698345)
<br>
![License](https://img.shields.io/badge/License-MIT-orange)
![Standard](https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow)
![Tests](https://img.shields.io/badge/Tests-2664%2F2664_passing-green)
```

A Retail-only addon carries the Midnight badge alone and a Forever-only addon the Forever badge alone.
The `<br>` line follows the published-version badge, or the last interface badge when there is no
CurseForge project (LibKa0sSkinTester).

Branch `feat/2026-12-11-readme-badge-rows` in every repo touched.

| Id | Repo | Change |
|---|---|---|
| BR-01 | WowAddonStandards | v2.131.0: documentation-§1 #2 table, example, two-line rule; toc-file, versioning-git, AUDIT.md, NEW_ADDON.md, context pack |
| BR-02 | dev-copilot | 2.18.0: `wow-new-addon` scaffolds the row, `wow-bump-interface` updates each client's badge, showcase `set_hero` treats a `<br>`-split block as one |
| BR-03 | the 21 roster addons | README badge row rewritten from each TOC's `## Interface:`; tests that pinned the old badge (BankLedger, CombatTrail, DropWatcher, KickCD, LootHistory) follow |

No version bumps, no tags. The CurseForge descriptions follow the README only after a description
sync (`/dev-copilot:wow-update-curseforge-project apply`).
