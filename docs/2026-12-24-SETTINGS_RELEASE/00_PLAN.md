# Settings coverage, settings panel review, release process (LibKa0s #164, #165, #166)

The owner asked on 2026-12-24 to build the three issues filed that day:

- **LibKa0s#164:** a deep analysis of every addon's settings, so most behaviors and most visual elements become
  configurable. It needs a standard and a skill.
- **LibKa0s#165:** an in-game review pass of every settings panel: structure, completeness, definitions,
  layout. It needs a standard and a skill.
- **LibKa0s#166:** a grill-me session on the release process and the pre-release check, then a standard and a
  skill.

The issues are filed in LibKa0s, but nothing in them is library code. The rules land in `WowAddonStandards`
and the skills in `dev-copilot`. The pilot then runs them on LibKa0s and KickCD.

## Owner rulings (2026-12-24, AskUserQuestion)

### #164 and #165

1. **Depth: pilot first.** The standards and the three skills come first. Then LibKa0s plus one addon go
   through the whole loop: coverage report, rulings, built settings, panel review. The other 20 addons are a
   later run, once the pilot proves the skills.
2. **Pilot addon: KickCD** (alongside LibKa0s). **The pilot covers both:** after KickCD's coverage is built,
   its panel is reviewed in game end to end.
3. **How far "most" goes: everything except complex geometry.** Colors, fonts, sizes, opacity, timings,
   thresholds, sounds and what text shows are all configurable. The internal layout of complex windows (list
   column widths, tooltip padding) stays fixed and goes on the fixed-by-design register.
4. **Where a visual lives: the skin for look, rows for size.** Colors, fonts, textures and borders go through
   skin tokens shared by the collection. Sizes, positions and what an addon shows are rows in that addon.
5. **Order: coverage first, then the review,** so the review sees the final set of rows and screenshots are
   taken once.

### #166: the release process

1. **Unit:** each addon ships **on its own, with its own version**. The collection-wide 2.0.0 and 2.1.0 were
   the last joint releases. Each addon's version now moves independently from 2.1.0.
2. **Freshness blocks:** the vendored LibKa0s must be at the newest LibKa0s tag, and the addon's standard
   reference at the current standard version. If either lags, re-vendor first.
3. **Smoke debt:** a smoke row with a blank Result that was added since the addon's last release tag
   **blocks**. Clear it by passing it in game, or by the owner's ruling, recorded either way. Older blank
   rows **warn**.
4. **Open issues:** an open bug with `severity:critical` or `severity:high` **blocks**. Medium and low bugs,
   and enhancements, **warn**.
5. **Both clients:** each TOC's Interface number is current and each client's quirks catalog is current
   (**block**). For an addon that ships both clients, one smoke row per client says it loads cleanly.
6. **SavedVariables:** if the schema changed since the last tag, a test that upgrades a settings table
   shaped like the last release's must exist (**block** when missing).
7. **Perf:** a fresh in-game capture (a `docs/perf-analysis/` bundle) is required only when the release
   changes hot-path code (OnUpdate, combat events, tooltip fill) after the newest capture, judged from the
   diff. Otherwise the offline suite is enough.
8. **Docs and store:** drift **blocks**. That means CHANGELOG and README version history naming the version,
   sync-docs finding nothing, and the CurseForge description and settings matching the repo. Screenshots
   older than visual changes since the last tag **warn**.
9. **Tooling:** `/dev-copilot:wow-pre-release-check` is read-only and reports blockers and warnings.
   `bump-version` runs it as its first gate. Tagging and pushing stay a separate, explicit ask.
10. **Versioning:** the check **proposes** the bump from the commits since the last tag (patch for fixes
    only, minor for features or settings, major for a breaking SavedVariables or slash change). The owner
    confirms.
11. **After the tag:** a journal run (`wow-curseforge-releases`) confirms CurseForge built the file, then the
    issues the release fixed are closed. A broken release gets a patch release X.Y.Z+1 through the same check,
    never a re-tag.

The existing four-suite battery (lint, tests, perf, complexity with no function above CCN 15) still blocks,
as it does in `bump-version` today.

### The lead's calls (stated to the owner, not objected to)

- New settings live in the **profile** by default, not per character.
- Rarely used knobs go in an **Advanced** section or tab.
- **Density soft ceilings:** 12 rows per section, 6 sections per tab. Past that, split the tab or move rows
  to Advanced.
- The standard owns **one glossary** of setting names and their tooltip phrasing.

## Design

### Standard v2.138.0 (`WowAddonStandards`)

- **options-ui, new parts: settings coverage.** These are #164's draft rules 1 to 7, amended by rulings 3
  and 4:
  - visuals through skin tokens (look) or rows (size and position);
  - behavior knobs as settings;
  - defaults keep today;
  - the **fixed-by-design register** (where it lives in an addon's docs, its columns, its re-open trigger);
  - a complete setting (label, tooltip, schema path and default, range and units, test, smoke row, live
    apply);
  - cost bounded on hot paths;
  - the Advanced section;
  - profile scope by default.
- **options-ui, new parts: panel review.** These are #165's draft rules 1 to 5:
  - grouping by player intent;
  - a complete row definition;
  - the **glossary** (the standard owns it; each addon uses it);
  - density limits (12 and 6);
  - review evidence (a dated `docs/settings-review/<date>/` bundle with a screenshot per tab, each finding
    citing a rule).
  - New anti-pattern entries where a rule names one.
- **New section `releasing`:** the per-addon release process from the #166 rulings above. That covers the
  blockers and warnings list, the version proposal, the order (re-vendor, then check, then bump, then
  record, then tag on the owner's ask), after the tag (journal, issue closes) and the hotfix path. It is
  cross-linked from versioning-git and packaging, and **the pre-release check reads its checklist from this
  section at runtime**.
- **Ripple, per the standards repo's own CLAUDE.md:**
  - the STANDARDS.md index blurbs and current-release entry;
  - the CHANGELOG;
  - the version and date;
  - NEW_ADDON_CONTEXT.md;
  - the AUDIT.md playbook (it audits against the new parts);
  - anti-patterns.

### dev-copilot 2.33.0

- **`/dev-copilot:wow-settings-coverage`:**
  - Shaped like `wow-settings-rework` and `wow-test-sim-mode-data`.
  - **Phase 1** is read-only. It fetches the living standard and runs the inventory, then the map, then
    the gap list. It writes `docs/settings-coverage/<YYYY-MM-DD>/` (coverage matrix, gap list with a proposed
    control per gap, fixed-by-design draft) and stops for rulings.
  - **Phase 2** runs after approval and builds the approved settings: test first, migrations, docs, smoke
    rows with blank Results.
  - It has a LibKa0s mode for the library's own widgets.
  - Commits only with `commit`.
- **`/dev-copilot:wow-settings-review`:**
  - Capture-driven, like `wow-screenshot-showcase`.
  - **identify:** reads the panel code, prints the capture checklist and runs every check that needs no
    picture.
  - **review:** matches the owner's screenshots to the checklist and writes findings per tab to
    `docs/settings-review/<date>/`.
  - **fix:** runs after approval. Wording and definition fixes are applied directly; page and tab moves go to
    `wow-settings-rework`.
  - Commits only with `commit`.
- **`/dev-copilot:wow-pre-release-check`:**
  - Read-only. Runs per addon or `all`. Writes one report per addon (blockers, warnings, proposed version)
    against the `releasing` section fetched at runtime.
  - The mechanical checks are a tested helper script, for repeatable answers:
    - blank smoke rows since the last tag;
    - LibKa0s provenance against the newest tag;
    - the standard reference against the current version;
    - Interface numbers;
    - the version proposal from commits;
    - hot-path files changed since the newest perf bundle.
  - The judgment checks (doc drift, CurseForge match, migration test presence) call the existing commands'
    read-only modes or read the tree.
- **`bump-version`** (WoW overlay) runs the pre-release check first and refuses on any blocker.
- **The release** follows the plugin's CLAUDE.md: version, README, CHANGELOG, and the command-spec tests.

## Items

Git is the state: an item is done when a commit whose subject starts `<ID>: ` exists in its repo. The branch
is `feat/2026-12-24-settings-release` in every repo the run touches.

### Milestone 1: standards and skills (this run's first leg)

| ID | Repo | What |
|---|---|---|
| SR-PLAN | Ka0sAddonsCommonTasks | This plan |
| STD-COV | WowAddonStandards | options-ui: the settings coverage parts and their anti-patterns |
| STD-REV | WowAddonStandards | options-ui: the panel review parts, the glossary, density limits |
| STD-REL | WowAddonStandards | New `releasing` section, cross-links from versioning-git and packaging |
| STD-VER | WowAddonStandards | v2.138.0 ripple: index, CHANGELOG, context pack, AUDIT.md, version and date (no tag) |
| DC-COV | dev-copilot | `wow-settings-coverage` command |
| DC-REV | dev-copilot | `wow-settings-review` command |
| DC-PRC | dev-copilot | `wow-pre-release-check` command and its tested helper script |
| DC-BV | dev-copilot | bump-version's WoW overlay runs the pre-release check first |
| DC-VER | dev-copilot | 2.33.0: plugin.json, README, CHANGELOG, command-spec tests (no tag) |
| SR-REV | WowAddonStandards, dev-copilot | Independent review and its fixes |
| SR-CHK1 | all | The lead's gate, pushes, the record in `99_REPORT.md` |

**Checkpoint 1 (stop).** Both branches are pushed. The owner approves merging the standard (and its
v2.138.0 tag) and dev-copilot 2.33.0, then updates and reloads the plugin. The skills are only ever run from
the installed plugin.

### Milestone 2: the pilot (after checkpoint 1)

| ID | Repo | What |
|---|---|---|
| PIL-COV-LK | LibKa0s | `wow-settings-coverage` phase 1 report |
| PIL-COV-KC | KickCD | `wow-settings-coverage` phase 1 report |

**Checkpoint 2 (stop).** The owner rules both gap lists, with mockups for anything visible.

| ID | Repo | What |
|---|---|---|
| PIL-BLD-LK | LibKa0s | Approved library settings and tokens, then a release prep per `docs/releasing.md` (tag on go-ahead) |
| PIL-BLD-KC | KickCD | Re-vendor, then the approved settings (phase 2) |
| PIL-REV-ID | KickCD | `wow-settings-review identify`: the capture checklist |

**Checkpoint 3 (stop).** The owner smokes the new settings and captures the screenshots.

| ID | Repo | What |
|---|---|---|
| PIL-REV | KickCD | `wow-settings-review review`, findings, approved fixes |
| PIL-PRC | KickCD | A trial run of `wow-pre-release-check` (read-only, the report only) |
| SR-FIN | all | Finalize on the owner's go-ahead, branch cleanup |

## Out of scope

- The other 20 addons' coverage and reviews: a later run, after the pilot.
- Releasing KickCD itself: the trial check only reports.
- Changing the collection's version numbers.
