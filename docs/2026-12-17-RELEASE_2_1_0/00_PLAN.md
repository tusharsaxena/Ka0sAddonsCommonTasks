# Release 2.1.0 — all roster addons (2026-12-17)

Owner request (2026-12-17), for all 21 roster addons (`../WowAddonStandards/standards/ADDONS.md`):

1. Run the automated tests.
2. Bump every addon to 2.1.0.
3. Merge and push to `master`.
4. Sync CurseForge.
5. Create the tag `2.1.0-release`.
6. Push the tags, all at the same time.

## Owner answers (2026-12-17)

- **Preview and simulation re-look:** Refreshed in all 21 (the TS2 pass of the 2026-12-16 pre-release run, merged 2026-12-17).
- **Interface:** 120107 (Retail) and 16001 (Forever) are still Live; no Interface bump.
- **CurseForge sync:** `/dev-copilot:wow-update-curseforge-project all`, check then apply, before the tags.
- **OutfitterReborn rename reminder:** check the source and issues links in OR's CurseForge sync.

## Steps

| ID | Step | Where | Done when |
|---|---|---|---|
| REL-GATE | `ka0s-bounded tests/_kit/run-automated-tests.sh --release 2.1.0` (Retail profile, or Forever for a Forever-only addon), plus `KA0S_KIT_CLIENT=forever lua tests/run.lua` for a `retail+forever` addon; all six gates from the manifest | each addon, branch `feat/2026-12-17-release-2.1.0` | every addon green |
| REL-BUMP | TOC `## Version:` and any version constant to 2.1.0; new README `## Version History` row dated 2026-12-17 with bulleted highlights since `2.0.0-release`; de-AI pass; release bundle `ANALYSIS.md`; RESULTS.md watch list | each addon | commit `REL-BUMP: Release 2.1.0` |
| REL-MERGE | merge `--no-ff` into `master`, push, delete the branch | each addon + this repo | `origin/master` carries the bump |
| REL-CF | CurseForge project settings + description sync | CurseForge | check shows no diff |
| REL-TAG | annotated `2.1.0-release` ("Release 2.1.0") on the merge commit | each addon, local | 21 local tags |
| REL-PUSH | push every tag in parallel, in one go | each addon | `git ls-remote --tags origin 2.1.0-release` in all 21 |

Tags trigger the CurseForge packager, so REL-PUSH is the publishing step.
