# Owner rulings after the plan

- **2026-12-25, replacing ruling 4 ("inside sync-docs only"):** "have this README formatter (these
  changes and all similar README related instructions) reside in a specific skill for ka0s addon
  READMEs - sync docs can then refer to this skill".
  - New dev-copilot skill `commands/wow-readme.md` (`/dev-copilot:wow-readme`): the one home for how a
    Ka0s addon README is shaped and checked: the Usage sub-sections and budgets, and every README rule
    the sync-docs WoW overlay carried (H1 and badges, no library inventory, no numbered lists, Reporting
    a bug's fixed text, Credits last, slash parity on the README side, the de-AI pass, link checks).
    It cites the standard (documentation-§1) and never copies it.
  - The sync-docs WoW overlay's README step runs that skill's procedure instead of carrying the rules;
    the pre-release check's B13 inherits it through sync-docs.
  - Commands that edit one README part keep doing so (bump-version's Version History row, the
    showcase's GIF line and Screenshots section, revendor's Credits, new-addon's scaffold), and point
    at the skill for the shape.
  - The skill runs on its own too (`check` or `apply`, the cwd addon, named addons or `all`), which is
    how the SearchMaster pilot and the roster pass run.
- **2026-12-25:** "Include this new README skill as part of /dev-copilot:wow-pre-release-check".
  - Lead's call: a blocker of its own, so a README failure is named rather than folded into doc drift.
    The standard's releasing-§2 gains **B16 — the README passes `/dev-copilot:wow-readme check`**
    (evaluated at `check`; fix: `/dev-copilot:wow-readme apply`); B13 keeps doc drift outside the
    README. `wow-pre-release-check` runs the skill's check per addon (read-only) and reports each
    finding under B16; its record (`docs/pre-release-checklist/<date>/`) carries them in 02_OWED.
- **2026-12-26, the pilot:** "yes. loosk great, go ahead" (SearchMaster merged 7c68c50; roll out to every
  roster addon). On unnamed slash verbs: "yes do it", on the lead's proposal: the README names the
  player-facing window and addon verbs (show, hide, disable and their kin); the settings CLI (list, get,
  set, reset, resetall), perf and version stay with `/<slash> help` and are not README parity findings.
