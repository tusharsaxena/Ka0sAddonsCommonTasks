# Report: LibKa0s v1.131.0 re-vendor and adoption pass (2026-12-10)

All six addons now vendor LibKa0s v1.131.0 on `feat/2026-12-10-v1131-revendor`. Each got an
implementer and an independent reviewer; the lead re-ran every gate and compared both payloads with the
tag (`libs/LibKa0s` = tag `LibKa0s/` minus pruned media, `tests/_kit` = tag `testkit/`, CR ignored).

| Item | Repo | From | Commits | Adopted | Tests (lead rerun) | luacheck |
|---|---|---|---|---|---|---|
| RV-BL | BankLedger | v1.130.1 | b58d8d4 | none | 1922 / 0 failed | 0/0 |
| RV-PM | PanelMaster | v1.130.1 | 6dc07d7 | none | 1241 / 0 failed | 0/0 |
| RV-PC | PrettyChat | v1.130.1 | 607c5b3, b703fac | none | 736 / 0 failed | 0/0 |
| RV-WG | WhatGroup | v1.130.1 | 10dd8da | none | 1183 / 0 failed | 0/0 |
| RV-PGFE | PremadeGroupsFilterExtension | v1.130.0 | e11d920 | none | 639 / 0 failed | 0/0 |
| RV-SKT | LibKa0sSkinTester | v1.129.0 | bc9c6d2, 9787beb, 8444f15 | `O.RefuseInCombat` on the reset-all confirmation (options-ui-§2 MUST; added after review) | 995 / 0 failed | 0/0 |

Declines are recorded in each repo's `docs/revendor/2026-12-10-v1.131.0/` bundle; all were MAY items
or surfaces the addon does not consume, so no issues were filed. The skin-picker close-settles-default
change is inert in hosts whose `SkinChoice` always returns a skin (BankLedger, PanelMaster) and live in
the others; either way the client default ends up worn.

Open: owner smoke (`06_SMOKE_TESTS.md`) and the merge go-ahead (RV-FIN-02).

## Finalize (RV-FIN-02, 2026-12-10)

Owner: "smoke tests pass, go ahead and merge". All 7 smoke rows recorded as passed. Merged `--no-ff`
in the six addons and this repo, pushed, run branches deleted locally and on origin. No tags, no bumps.
