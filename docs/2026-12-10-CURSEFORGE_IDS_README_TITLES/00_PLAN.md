# CurseForge ids and README titles (2026-12-10)

Branch `feat/2026-12-10-curseforge-readme-titles` in every repo touched. Git is the only state: an item is
done when a commit whose subject starts `<ID>: ` exists in the repo that owns it.

## The owner's request

- The owner created CurseForge projects for the five new addons: Character Ledger 1864857, Combat Trail 1864863,
  Item Search 1864875, Range Master 1864883 and TradeCraft 1864888. Put the ids in the TOCs and wherever else
  they are needed.
- Combat Trail's logo was redrawn. Generate the TGAs.
- The owner edited some READMEs by hand. In those five, they moved the supported-clients sentence from the start
  of the description to its end.
- Every README title becomes `<Addon Name> (<Flavors>)`, for example `Combat Trail (Retail and Forever)`. There
  is no `Ka0s ` in it, and Retail comes first. Make the matching changes upstream (the standard and the plugin).
- Run an adversarial pass over every addon README against the standard, with AuraMaster, Drop Watcher and Quick
  Comms as the references and the new addons first. Run /humanize on every README before committing.

## Decisions taken without asking

- **The clients sentence closes the description, in every README.** The owner's edits to the five new READMEs
  read as the new rule, so the standard codifies it (documentation-§1). Leaving the five as they are would put
  them out of compliance, so all twenty-one roster READMEs move it. The wording stays fixed.
  Character Ledger's "This addon is WoW Forever only." goes back to the fixed "WoW Forever only." TradeCraft's
  reason sentence joins its "WoW Forever only." paragraph.
- **Published means the CurseForge project exists.** The TOC id and the README published-version badge go in
  together when the project is created, before the first upload (toc-file-§1, documentation-§1 badge #2).
- **Flavor words:** `Retail · Forever` becomes `(Retail and Forever)`. `Retail` and `Retail (port pending)` become
  `(Retail)`, and `Forever` becomes `(Forever)`.
- **Combat Trail's logo tool:** `tools/make_logo.py` used to *draw* a placeholder logo over the `.png`. Running it
  now would destroy the owner's new art, so it becomes a resizer (layout-§4's recipe). It writes the missing
  300x300 `combattrail.logo.tga` and the 128 file. `C.LOGO` was never defined, so the settings landing page drew
  no logo; it is now defined. `.pkgmeta` also ignores the `.jpg`.
- **dev-copilot** is edited in a worktree, because another session has its checkout on
  `feat/2026-12-10-screenshot-showcase`. Its version goes to 2.14.1, which may need renumbering at merge.

## Items

| ID | Repo | What |
|---|---|---|
| CRT-01 | WowAddonStandards | v2.130.0: H1 rule, the clients sentence's place, CurseForge id timing, AUDIT/NEW_ADDON/context pack |
| CRT-02 | dev-copilot | 2.14.1: wow-new-addon, the audit agent, the sync-docs overlay |
| CRT-03 | CharacterLedger, CombatTrail, ItemSearch, RangeMaster, TradeCraft | TOC `X-Curse-Project-ID`, README badge #2, the tests and DEPENDENCIES lines that said unpublished |
| CRT-04 | CombatTrail | logo TGAs from the new art, `C.LOGO`, the resizer tool, `.pkgmeta` |
| CRT-05 | all 21 roster addons | README H1 `# <Name> (<Clients>)`, clients sentence moved to close the description, tests that pinned either |
| CRT-06 | all 21 roster addons | adversarial README pass + /humanize (parallel agents, one brief) |
| CRT-07 | Ka0sAddonsCommonTasks | this bundle and the report |

CRT-03, CRT-05 and CRT-06 land as one README commit per addon where they touch the same file.

## Gate

Each addon's own `CLAUDE.md` gate: the suite (under both kit profiles for a dual-client addon, `forever` alone for a
Forever-only one) and `ka0s-bounded luacheck .`, plus `docs/test-cases.md` regenerated where a test name
moved. Standard: `scripts/check-standard.sh`. Plugin: `scripts/test_*.py`.

## Publishing

Commit on the branch and push the feature branches. Merging, tags and version bumps wait for the owner's go-ahead.
