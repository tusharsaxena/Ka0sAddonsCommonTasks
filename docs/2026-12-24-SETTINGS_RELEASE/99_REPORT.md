# Execution record: settings coverage, panel review, release process

## Milestone 1: standards and skills

Built by the workflows `wf_ebd25480-7e1` (build, then review, then fix) and `wf_13b72e75-7ff` (cross-repo
reconcile). The lead fixed the last five consistency findings by hand.

### Commits

**WowAddonStandards** (`feat/2026-12-24-settings-release`, head `96a9df6`)

| Item | Commit | What |
|---|---|---|
| STD-COV | be2f183 | options-ui §25–§30, settings coverage; anti-patterns #141–#144 |
| STD-REV | 5af4605 | options-ui §31–§35, panel review, the 31-concept glossary, density limits; anti-patterns #145–#147 |
| STD-REL | abb8338 | New `releasing` section (releasing-§1–§7, B1–B15 blockers, W1–W4 warnings) |
| STD-VER | 24bc8ce | v2.138.0 ripple: index, CHANGELOG, NEW_ADDON_CONTEXT, AUDIT.md, EXECUTIVE_SUMMARY, counts |
| SR-REV | 1bcaece | Review fixes SRR-S1–S8 (8 of 8 confirmed) |
| SR-REV | 96a9df6 | SRR-D8: the coverage and review bundles stay open until their last step closes |

**dev-copilot** (`feat/2026-12-24-settings-release`, head `330b9ec`)

| Item | Commit | What |
|---|---|---|
| DC-COV | 5e43fab | `wow-settings-coverage` |
| DC-REV | 60e8cb7 | `wow-settings-review` |
| DC-PRC | c166dbc | `wow-pre-release-check`, `scripts/prerelease.py` and its tests |
| DC-BV | c3dc715 | bump-version's WoW overlay: Step 0b runs the pre-release check and refuses on a blocker |
| DC-VER | 3cc6741 | 2.33.0 (history in CLAUDE.md; the repo has no CHANGELOG.md) |
| SR-REV | a00a98c | Review fixes SRR-D1–D7 and D9–D11 (D8 belonged to the standard) |
| SR-REV | 0f6bf54 | Aligned with releasing.md as reviewed: Result states, B5 `not evaluated` and the `interface=` argument, B7 shapes |
| SR-REV | 330b9ec | Lead: 5 consistency findings (addon tag form and the bump-and-record commit in the bump report, Advanced before Window, the fade-slider units exception, the coverage bundle freezes) |

### Review

- **Findings:** 8 on the standard and 11 on dev-copilot, all confirmed. Then 5 more from the cross-repo
  consistency check, all applied.
- **SRR-S2: the release order.** It follows automated-tests-§6 and practice (option a). The bump and its
  record are one commit, and the tag goes on that commit or on the `--no-ff` merge. LibKa0s keeps its own
  version-commit-then-record-commit order (releasing-§7).

### Builder calls the plan did not settle (for the owner to check)

- **Where the fixed-by-design register lives:**
  - in an addon, a `## Fixed by design` section at the end of `docs/settings-panel.md`;
  - in LibKa0s, a living `docs/fixed-by-design.md`.
- **Register columns:** Element, Where, Fixed value, Why, Re-open when, Ruled.
- **Tooltip tails:** a tooltip states `Default: <value>.` before the fixed tails, and the tail order is
  Needs, then Multiplied, then `Applies after a /reload.`. Composed rows get the default sentence from a
  future LibKa0s release.
  - **This leaves a LibKa0s follow-up:** the composers must emit `Default: …`.
- **Glossary wording:** taken from the words most used across the roster's locales. The library's own
  composed words are kept.
- **When anti-pattern #141 binds:** from an addon's first coverage bundle. A new addon follows
  §26 and §28–§30 from its first commit. "Born covered" was removed.
- **General-page tab order:** Master controls, then the addon's other tabs, then Advanced, then Window, then
  Skin, then Keybindings.
- **Smoke Result states (releasing-§2):** cleared (pass, passed, owner reported pass, ruled passed), failed,
  retired, and blank. Blank covers everything else, including owed, pending and not run.
  - **What this flags today:**
    - KickCD CAST-17/18, FOCUS-7, LAYER-7, PANEL-8/9 and SLASH-15, and AuraMaster SKIN-55/56, are retired
      only in their id line and need a `Result: retired` line.
    - AuraMaster SKIN-57/58's Forever part ("owner reported \"works as expected\"") reads blank.
- **B5, Interface numbers:** when the Live Retail number cannot be determined, the row reports
  `not evaluated`, which blocks. The owner passes `interface=<retail>`.

### Trial of the helper on real addons (read-only)

| Addon | Checks since 2.1.0-release | Blocking (B8) | Older open (W1) |
|---|---|---|---|
| KickCD | 21 | 20 | 67 |
| RangeMaster | 12 | 12 | 46 |
| AuraMaster | 21 | 21 | 110 |
| ItemSearch | 173 | 146 | 34 |

KickCD also lags LibKa0s (1.140.1 against 1.141.0). The proposed version is 2.1.1.

### SR-CHK1: the lead's gate (2026-12-24)

- **WowAddonStandards:** `bash scripts/check-standard.sh` passed every check:
  - 3117 citations, 33 sections, anti-patterns #1–#147;
  - the v2.138.0 stamps;
  - LibKa0s counts of 32 majors and 130 files;
  - no CR bytes.
- **dev-copilot:** all 18 `scripts/test_*.py` pass, 421 cases. `check_overlays.py` reports OK, 14
  overlays.
  - `test_showcase_render.py` failed once in a full sweep and passed when re-run alone. It is flaky, and
    the builder saw the same. It is unrelated to this run.
- **Pushed:** both branches are on origin. Origin's master had not moved in either repo.

**Checkpoint 1 is waiting on the owner:**
- the go-ahead to merge WowAddonStandards (and push tag v2.138.0) and dev-copilot 2.33.0;
- then the plugin update and reload.

### Checkpoint 1: merged (owner go-ahead 2026-12-24, "merge and push both")

- **WowAddonStandards:**
  - merged `--no-ff` at **d95e280**;
  - annotated tag **v2.138.0** on 96a9df6 (the branch head, which carries the final v2.138.0 text);
  - master and the tag pushed.
- **dev-copilot 2.33.0:** merged `--no-ff` at **dd7a1eb** and pushed. No tag, as with earlier plugin
  versions.
- **The gates, re-run on the merge results:**
  - check-standard passed every check;
  - dev-copilot passed 421 tests, and check_overlays reports OK.
- **Branches:** the run branch is deleted locally and on origin in both repos. The CommonTasks branch stays
  open for the pilot.
- **Next:** the owner updates and reloads the plugin. Then PIL-COV-LK and PIL-COV-KC run from the installed
  plugin.
