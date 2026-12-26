# CurseForge sync after the bumps (2026-12-26)

`/dev-copilot:wow-update-curseforge-project apply` for the 20 published roster addons (LibKa0sSkinTester is never
published), run by the lead in the owner's logged-in browser after every bump was merged and pushed to master.

- **Description:** `ka0s-showcase describe` at the pushed master, put into the Markdown editor, a real keystroke,
  Save. Every save was a PUT `/_api/projects/<id>/save` answering 200, and its body carried the new Version History
  row. The author editor's reload shows a stale local draft (as recorded on 2026-12-25), so each page was checked on
  the **public** project page with a cache-busting query: every one shows `<version>	2026-12-26` at the top of
  Version History.
- **Name, slug, summary:** read from `/_api/projects/<id>` and equal to `cf-desired` (README H1, the `ka0s-<name>`
  slug, TOC `## Notes`) in all 20.
- **Other managed settings** (categories, flags, license, source, socials, relations): no repo source changed
  since the 2026-12-24/25 sync (`git log --since='2026-12-24 12:00'` over `docs/curseforge.json`, the TOC
  `## Notes`/`## X-License`/`## Title` lines and the README H1: nothing, apart from SearchMaster's rename, whose
  page was synced on 2026-12-25 evening and whose name, slug and summary match today).

| Addon | Project | Version on the public page | Save |
|---|---|---|---|
| AbsorbTracker | 1450165 | 2.1.1 | 200 |
| AuraMaster | 1698345 | 2.1.1 | 200 |
| BankLedger | 1629058 | 2.1.1 | 200 |
| CombatTrail | 1864863 | 2.2.0 | 200 |
| ConsumableMaster | 1522944 | 2.1.1 | 200 |
| DropWatcher | 1748054 | 2.2.0 | 200 |
| KickCD | 1530802 | 2.2.0 | 200 |
| LootHistory | 1607560 | 2.2.0 | 200 |
| MultiMeters | 1690082 | 2.1.1 | 200 |
| OutfitterReborn | 1698220 | 2.1.1 | 200 |
| PanelMaster | 1642836 | 2.1.1 | 200 |
| PartyFrameEnhanced | 1698335 | 2.1.1 | 200 |
| PremadeGroupsFilterExtension | 1736636 | 2.1.1 | 200 |
| PrettyChat | 919766 | 2.1.1 | 200 |
| QuickComms | 1765410 | 2.1.1 | 200 |
| RangeMaster | 1864883 | 2.1.1 | 200 |
| SearchMaster | 1864875 | 3.0.0 | 200 |
| CharacterLedger | 1864857 | 2.2.0 | 200 |
| TradeCraft | 1864888 | 2.2.0 | 200 |
| WhatGroup | 1489907 | 2.1.1 | 200 |

## Second pass, after every addon was re-versioned to 2.2.0

After the owner's 2.2.0 ruling, the 14 re-versioned addons (AbsorbTracker, AuraMaster, BankLedger, ConsumableMaster,
MultiMeters, OutfitterReborn, PanelMaster, PartyFrameEnhanced, PremadeGroupsFilterExtension, PrettyChat, QuickComms,
RangeMaster, SearchMaster, WhatGroup) were pushed and their descriptions synced again the same way. Every save was a
200 PUT carrying `<td>2.2.0</td>`, and every public page shows `2.2.0	2026-12-26` at the top of Version History.
Name, slug and summary still equal `cf-desired` in all 14. The other six were already at 2.2.0, and their README has
not changed since the first pass (only `docs/pre-release-checklist/` did). Every published addon's page now names
2.2.0.
