# Addendum: the LibKa0s re-vendor as its own tracked step (owner request, 2026-12-20)

`04_EXECUTION_PLAN.md` M4 already re-vendors LibKa0s into every addon, as sub-step 1 of each
`PL-R-<Addon>` item. The owner asked for it as a step of its own, so it now has its own manifest rows
and its own commit ids:

- **`PL-RV-<Addon>`**, one per roster addon (all 21 in `../WowAddonStandards/standards/ADDONS.md`):
  - re-vendor LibKa0s **v1.137.0** from the final local tag, after the M2b review fixes (`PL-LK-R2`) and
    the M2b checkpoint;
  - copy both payloads whole (`libs/LibKa0s/`, `tests/_kit/`), move the CLAUDE.md provenance line, keep
    the icons declaration and prune, update the README icon credits, and write the frozen
    `docs/revendor/<date>-v1.137.0/` bundle;
  - refresh the standards reference to **v2.136.0**;
  - fix only what is needed to keep the addon's gate green under the new library. Known contract
    changes under unchanged signatures: `lib.SearchBox` debounces `onChange` by default, and
    `Skin:Repaint` paints only shown frames.
- Commit subjects: `PL-RV-<Addon>: re-vendor LibKa0s v1.137.0` and
  `PL-RV-<Addon>: standards reference v2.136.0`.
- `PL-R-<Addon>` (search boxes, budget scenarios, audit fixes, review) starts only after that addon's
  `PL-RV-<Addon>`.
- `PL-M2B-CP` is the M2b checkpoint row in `checkpoints.tsv`, not a manifest item.
