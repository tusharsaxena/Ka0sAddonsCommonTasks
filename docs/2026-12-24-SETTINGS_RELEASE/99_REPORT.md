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

## Milestone 2: the pilot (2026-12-24/25)

### Coverage (PIL-COV-LK, PIL-COV-KC) and checkpoint 2

- **The bundles:**
  - LibKa0s `docs/settings-coverage/2026-12-24/` (723da3cb, c5579668);
  - KickCD the same path (95ba9ee, 728ef46).
  - Completeness critics found CC-LK-1..7 and CC-KC-1..6, all folded into the bundles.
- **Owner rulings at checkpoint 2:**
  - **KickCD:** build SC-1..9, SC-26, SC-27 and SC-31; the rest is fixed by design.
  - **LibKa0s:** build SC-1..6 and SC-50. SC-7 is later (filed as LibKa0s#167); the rest is fixed by design.
  - **SC-6 strata:** a new General > Advanced tab.
  - **Perf ceilings:** re-baselined openly.

### Build (PIL-BLD-LK, PIL-BLD-KC)

- **LibKa0s:**
  - The builds: call-out opacity, tag size and fade-out; arrow opacity; toast opacity and sound channel; feed opacity.
  - The 45-row register `docs/fixed-by-design.md`.
  - The v1.142.0 bump (c92eb69c) and its release records.
  - Review fixes PBR-LK-1..6 (f238286e).
  - The head is **093a1038** and is pushed. **No tag.**
- **KickCD:**
  - Re-vendored LibKa0s v1.141.0 (d79bd3c).
  - The 12 settings and the Advanced tab, with visibility per unit and the register.
  - Review fixes PBR-KC-1..6 (8be2b11, 41b0ac5).
- **Lead's gate, 2026-12-25 01:22 (load 3.6):**

  | Repo | Retail | Forever | luacheck | perf |
  |---|---|---|---|---|
  | LibKa0s | 7184 passed / 4 skipped | 7184 passed / 4 skipped | 0/0 in 578 files | 55 checks, 0 over |
  | KickCD | 2160 passed / 1 skipped | 2150 passed / 11 skipped | 0/0 in 192 files | exit 0 |

  The trees are clean.
- **The LibKa0s release bundles from the build:**
  - 20261224-232914, 20261225-002523 and 20261225-003448 all recorded perf `fail`: 2 to 9 checks over, on wall-clock time only.
  - All were in untouched code, and the load average was 12 to 24.
  - The release run is re-taken on a quiet machine before the tag (docs/releasing.md step 7).

### Review identify (PIL-REV-ID)

- KickCD `docs/settings-review/2026-12-25/findings.md` (977cf59), pushed.
- **It contains:**
  - 33 findings needing no picture, PF-1..33. PF-32 is a library finding, now LibKa0s#168 (composed rows emit the default sentence). PF-2 is a move.
  - A capture checklist of 104 shots: Ka0s Default and WoW Default on Retail, Ka0s Default on Forever, 19 states, and the minimum size.
- An interrupted session's staged draft was kept and committed after it was read in full.

### Interruption

- The terminal died at about 01:00 on 2026-12-25.
- The workflow was resumed from its journal (wf_02e25f1e-6ff); 7 of 7 results came from the cache and only the identify commit re-ran.
- The DropWatcher agent was resumed from its transcript.
- Nothing was lost: every commit was in git.

### Checkpoint 3 waits on the owner

- The in-game smoke of the new settings: KickCD SCOV-1..15, blank in its `docs/smoke-tests.md`.
- The 104 captures into KickCD `docs/settings-review/2026-12-25/captures/`, then `review`.
- The go-ahead to tag LibKa0s v1.142.0, after a passing release run.
- **Then:** PIL-REV (review and fix), PIL-PRC (pre-release trial on KickCD), SR-FIN.

## Milestone 3: the pilot closed, the release and the merges (2026-12-25)

### LibKa0s v1.142.0

- Release runs 20261225-012236, 015442, 021555 and 024038 are recorded on the branch (5f8ff1d5, c1637156,
  7a6e59e9, daccdca1). 015442 is red on the eol test only: an ANALYSIS.md left LF, fixed by a fresh
  checkout and recorded as red.
- Every run's perf suite at release strictness (factor 1) had one to three wall-clock checks over by 0.05
  to 8 ms, a different check each time. An A/B of v1.141.0 against the head over IconBrowser (9 pairs)
  gave medians 27.6/21.5 ms against 25.7/21.8 ms: no regression.
- **Owner ruling: "Tag on the evidence".** 5c3c73b7 points the CHANGELOG release-gate line at 024038 and
  records the ruling. Tag **v1.142.0** pushed on 5c3c73b7. SC-7 (tool window scale) is LibKa0s#167;
  composed rows emitting `Default: <value>.` is LibKa0s#168.

### The settings review reads code only

- **Owner ruling (2026-12-25): no screenshots, and no capture step in the skill.** The 104-shot checklist
  is withdrawn.
- **Standard v2.139.0** (f4a9452, bdd90b2): options-ui-§35 reads the panel from code; the bundle is
  `docs/settings-review/<date>/findings.md` alone, with the status lifecycle awaiting rulings, fixing,
  fixed; a 40-character label budget as a SHOULD.
- **dev-copilot 2.34.0** (a0dccfa, c5609ea): `wow-settings-review` steps are `review` and `fix`;
  `identify` is a deprecated alias. wow-bump-interface names 120107.

### KickCD review and fix (PIL-REV)

- Owner smoke: SCOV-1..15 passed, recorded in 19aec4f ("owner reported pass (2026-12-25)").
- 5e7db65 folds the Simulator into Advanced (strip: Master controls | Advanced | Window | Skin);
  2c8abcb greys out dependent rows; 242cf98 glossary words and defaults; 7d9266c removes Items.Count;
  f34c4db adds smoke rows SREV-1..9 with blank Results and closes the bundle; d51f73d review fixes
  (SREV-10).
- Gate: 2178 Retail / 2168 Forever passed, luacheck 0/0, perf 57 checks, 0 over.

### Release checker follow-ups (SR-REL2)

- **Standard v2.139.0** (f3fe789): releasing-§2.B11 leaves out handlers that only run in debug or
  diagnostics mode; B14 is n/a when no TOC carries `## X-Curse-Project-ID:`.
- **dev-copilot 2.34.0** (0a861b7, 9645f21): prerelease.py reads letter-joined smoke ids (`SM-CT-L12`),
  reports `debug_named` and `curseforge.published`, and treats an id the tag's file carries in its text
  as not new. CombatTrail: 424 checks, 22 blocking (was 339 before the text rule).

### Merged (owner go-ahead, 2026-12-25)

| Repo | Merge | Gate on the merge | Notes |
|---|---|---|---|
| WowAddonStandards | 8fbc04e | check-standard all passed | tag **v2.139.0** pushed |
| dev-copilot | b28b8b3 | scripts/test_*.py pass, 14 overlays OK | 2.34.0; owner updates and reloads the plugin |
| LibKa0s | 4035ec6e | 7184 passed on each client, luacheck 0/0 in 578 files | v1.142.0 already tagged on 5c3c73b7 |
| KickCD | d6961f6 | 2178 / 2168 passed, luacheck 0/0 in 193 files | still vendors v1.141.0 |

Branches deleted locally and on origin; `refs/notes/ka0s-review` pushed with each.

### Still owed

- **KickCD:** in-game smoke SREV-1..10; a re-vendor of LibKa0s v1.142.0; the CurseForge sync
  (`/dev-copilot:wow-update-curseforge-project apply KickCD`); PIL-PRC, the pre-release trial.
- **SR-FIN:** close the run once those land.

### KickCD catch-up (owner go-ahead, 2026-12-25)

- **PIL-RV2:** KickCD re-vendored LibKa0s v1.142.0 (8853362; payload only, bundle
  `docs/revendor/2026-12-25-v1.142.0`), merged 956f437 and pushed, branch deleted. Gate on the merge:
  2178 / 2168 passed, luacheck 0/0 in 193 files, perf 57 checks 0 over, seed tests OK.
- **CurseForge:** every KickCD field matched except the description (test badge, the Simulator-into-Advanced
  wording, unit visibility, frame strata). The description was replaced from master 956f437 and read back
  as matching.
- **Pre-release facts re-run on dev-copilot 2.34.0, all 21 addons:** B1 and B2 pass everywhere. B3/B6
  now fail everywhere: each addon carries standard v2.138.0 (three places and both quirks stamps) and the
  current standard is v2.139.0, merged earlier the same day. B8 blocking counts range from 5 (PGFE,
  WhatGroup) to 146 (ItemSearch).

## SR-FIN: run closed (2026-12-25)

- **PIL-PRC, the pre-release trial on KickCD** (`/dev-copilot:wow-pre-release-check KickCD interface=120107`,
  standard v2.139.0): **ready**. B1-B7, B9, B13, B14 pass; B8 pass on the row text (the installed 2.34.0
  helper misread SREV-1's escaped pipe, fixed in 2.34.1); B10 n/a (schema 10 at tag and HEAD); B11 n/a by the
  owner's ruling (no perf captures this round); B12 and B15 owed to the bump. Warnings: W1 67 older open
  checks, W2 one enhancement (#2), W3 screenshots older than the settings work. Proposed version **2.2.0**
  (minor: the new settings, 1d03e7d, d09c85e, 85926ce), for the owner to confirm. Not bumped, not tagged.
- **Upstream releases this run:** standard v2.138.0 and v2.139.0 (tags pushed), dev-copilot 2.33.0, 2.34.0
  and 2.34.1, LibKa0s v1.142.0 (tag pushed).
- **Every run branch deleted**, locally and on origin, in every repo; no stash and no extra worktree left.
  BetterWho's branch belongs to another session and was left alone.
- **Open follow-ups:** LibKa0s #167 (tool window scale), #168 (composed rows' default sentence); the 21
  "owed before the next release" issues from round 1, now mostly cleared by the owner's rulings and worth a
  triage pass; TradeCraft #7, ItemSearch #19, LootHistory #60 (filed on request).
