# 2026-12-18 · NPC Search (ItemSearch#10)

The owner asked to build ItemSearch#10 with everything in v1, after approving a UX mockup
(canvas https://claude.ai/artifact/SdeXqCBDRn7kUgSyhELR5v, page "v3 · NPC Search (#10)"). The rename
moved to ItemSearch#11; shared ForeverDB interfaces are LibKa0s#144, and this run builds the creature
members #144 names.

Repos: **LibKa0s** (ForeverDB creature lookups, v1.136.0, local tag) and **ItemSearch** (creature
tooltip block, the window as an item/creature/quest browser, settings, test mode, docs), plus this
bundle. Branch `feat/2026-12-18-npc-search` in all three, built in the live folders the game loads.

Read in order:
- `inputs/OWNER_DECISIONS.md`: the owner's words and the calls accepted with the mockup
- `inputs/RECON.md`: ForeverDB tables and the code facts the design rests on
- `inputs/ISSUE_10.md`, `inputs/LIBKA0S_144.md`: the issues as filed
- `03_SPEC.md`: the design
- `04_EXECUTION_PLAN.md`: milestones and checkpoints
- `RESUME.md`: how to pick up after a crash
- `plan-data/`: `items.tsv` (manifest), `resume-state.sh` (progress from git), `exceptions.tsv`, `checkpoints.tsv`
