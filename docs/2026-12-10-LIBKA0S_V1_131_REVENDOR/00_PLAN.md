# LibKa0s v1.131.0 re-vendor and adoption pass (2026-12-10)

Owner, 2026-12-10, after the perf findings run merged: "Also do a LibKa0s revendor and adoption pass
where needed". Owner run guidelines apply (decide yourself, checkpointed, branch
`feat/2026-12-10-v1131-revendor`, push at milestones, merge on go-ahead, clean up after).

## Scope

The fifteen perf-harness addons took v1.131.0 in the perf findings run. Six roster addons did not:

| Repo | Vendored | Adoption owed by the changelog |
|---|---|---|
| BankLedger | v1.130.1 | none named (v1.131.0 asks nothing in code) |
| PanelMaster | v1.130.1 | none named |
| PrettyChat | v1.130.1 | none named |
| WhatGroup | v1.130.1 | none named |
| PremadeGroupsFilterExtension | v1.130.0 | v1.130.1 kit 74 only |
| LibKa0sSkinTester | v1.129.0 | v1.130.0 LG-01..LG-13 (LG-09 flow report: open every settings page) |

## Lead decisions

- One item per repo, `RV-<ABBR>`: `/dev-copilot:wow-revendor-libka0s` procedure (both payloads whole,
  provenance line, icon declaration + prune, `docs/revendor/2026-12-10-v1.131.0/` bundle, or a span
  bundle where a tag went unrecorded), then adoption.
- Adopt where the changelog names the repo as an adopter or the change is a MUST; otherwise record the
  decline in the revendor bundle. No GitHub issue for a decline that the changelog itself marks MAY.
- Gate per repo: the repo's own `CLAUDE.md` (tests 0 failed, `ka0s-bounded luacheck .` 0/0, line cap),
  CRLF restored per `.gitattributes`.
- Independent review of each item, recorded as a `refs/notes/ka0s-review` note.
- No version bumps, no tags. The first-run preset/skin ruling needs no host work here: the
  PF-PR-SWEEP of the perf run covered all 21 roster addons, and the skin half arrives with the payload.

## Milestones

- M1: RV-BL, RV-PM, RV-PC, RV-WG, RV-PGFE, RV-SKT committed, gates green, reviewed. Push branches.
- M2: owner smoke (`06_SMOKE_TESTS.md`) and go-ahead, then merge `--no-ff`, push, delete branches.
