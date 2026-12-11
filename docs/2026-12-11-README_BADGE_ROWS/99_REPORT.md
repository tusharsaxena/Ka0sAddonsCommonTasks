# Report: README badge rows (2026-12-11)

All three items done on `feat/2026-12-11-readme-badge-rows`, merged `--no-ff` into `master` and pushed.
No version bumps, no tags.

- **BR-01** WowAddonStandards `9d0e6a4`: standard v2.131.0, `scripts/check-standard.sh` all checks passed.
- **BR-02** dev-copilot `415c4f3`: 2.18.0 (on top of 2.17.1, the showcase description save without
  asking), every `scripts/test_*.py` OK, `check_overlays.py` OK: 14 overlays. New test:
  `test_a_br_line_inside_the_badge_block_keeps_it_one_block`.
- **BR-03** all 21 roster addons: badge row rewritten from each TOC's `## Interface:` (120107 → 12.1.7,
  16001 → 1.60.1) and checked against the roster's Clients column. Aura Master already carried the
  owner's edit, identical to the scripted row. Five tests that pinned the retired badge now check the
  per-client badges (BankLedger, CombatTrail, DropWatcher, KickCD, LootHistory; CombatTrail also checks
  the `<br>` line). No case was added or removed, so every `[tests]` badge stays correct.

Gate per addon (Retail suite, Forever suite where the roster names Forever, luacheck): 21 of 21 green,
0 failed, 0 warnings / 0 errors.

CurseForge descriptions follow the README only after a description sync. Aura Master's was synced the
same day; the other 20 still show the retired badge until `/dev-copilot:wow-update-curseforge-project
apply` runs for them.
