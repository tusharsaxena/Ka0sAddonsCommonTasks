# Release of every roster addon (2026-12-26)

Owner request: `/dev-copilot:bump-version` for all Ka0s addons in the roster, then sync the CurseForge
descriptions after the bump "so the newest README is applied", and "change the plugin to reflect this new
order to avoid the B14 failure".

## Rulings

- **Live Retail interface 120107** (owner-confirmed): B5's Retail evidence.
- **B14 after the bump**: standard v2.142.0 and dev-copilot 2.37.0 (branch `feat/2026-12-26-b14-after-bump`):
  check, bump, merge and push, CurseForge apply, re-run the check, tag only on the owner's ask.
- **B11 waived for this release** in KickCD, LootHistory, SearchMaster, MultiMeters, OutfitterReborn,
  CharacterLedger, TradeCraft, ConsumableMaster and PanelMaster (no fresh in-game capture).
- **B8, SearchMaster**: the 12 rows the rename changed (INSTALL-1..3, SLASH-1..2, WINDOW-1/2/4/6, IS-26,
  IS-28, IS-41) ruled passed, covered by the rename smoke SMR-1..10 (passed 2026-12-25).
- **B16 slash parity**: `config` named in the configuration line beside the bare slash; `profile` and
  `preset` named; `probe` (a support verb) left to help with the settings CLI, perf and version.
- **B16 README fixes outside Usage, all approved**: How it works titled for the domain (PartyFrameEnhanced,
  PrettyChat, WhatGroup), AbsorbTracker's API names out of How it works, PanelMaster's How it works made a
  player narrative, SearchMaster's Game-icons authors, and the angle-bracket placeholders in the released
  rows (KickCD 2.1.0, PanelMaster 2.0.0), placeholder characters only.
- **Versions**: the pre-release check's proposals (patch 2.1.1, minor 2.2.0, SearchMaster major 3.0.0
  for the rename's fresh saved data); the owner said go ahead.

## Steps

1. Upstream merge (owner's go-ahead), then restamp every quirks catalog to v2.142.0 (B3, B6).
2. Fix B13 (SearchMaster smoke `/is`, MultiMeters `.luacheckrc`, PanelMaster `deleteall` wording), the B16
   findings, and the SearchMaster smoke rows, on branch `feat/2026-12-26-release` in each addon.
3. Re-run the check (verdict ready, B4/B12/B14/B15 owed), Step 1b per addon (owner), bump with the
   four-suite battery, commit bump + bundle + record.
4. Merge and push each addon to master (no tag), CurseForge apply for the 20 published addons, re-run the
   check with `commit`. Tags only on the owner's ask.

## Later rulings

- **Step 1b (preview and simulation re-look): "Current for all"** (owner, 2026-12-26), then withdrawn:
  "actually hold on - regenerate test/sim mode data for all addons in the roster". Bumps held;
  `/dev-copilot:wow-test-sim-mode-data` runs for every roster addon (Phase 1 bundles
  `docs/test-sim/2026-12-26/`, Phase 2 on the owner's approval), and Step 1b is then *Refreshed*.
- **Owner, 2026-12-26:** "after the test/sim mode data pass (use your best judgement for this, dont wait for
  my approval) continue with the bump version pass where you left off. Do everything; go ahead and
  merge/push everything, create the GH tags - but do NOT push the tags". So: Phase 2 runs on the lead's
  judgement of each fix list; then bump, merge and push every addon, CurseForge apply, re-run the check;
  create each `<X.Y.Z>-release` tag locally and never push it.
- **B11, QuickComms** (owner, 2026-12-26): "Waive B11 for QuickComms too". Its combat-edge fix (TS3-1)
  changed the enter-combat path; the in-game capture stays owed.
- **Every addon 2.2.0** (owner, 2026-12-26, after the bumps were pushed and synced): "for all of the addons, make
  them a minor version increase - so they should all be on 2.2.0 now ... run this again". No `X.Y.Z-release` tag
  had been created (none locally, none on GitHub), so there was nothing to delete; the `2.1.0-release` tags stay.
  The 13 addons at 2.1.1 and SearchMaster at 3.0.0 are re-bumped to 2.2.0 (same Version History row, retitled; a
  fresh `--release 2.2.0` battery); then push, CurseForge sync again, the check with `commit`, local tags.
