# IR follow-ups (2026-12-22)

This run follows the Item Search redesign and the LibKa0s #140+ run (`../2026-12-21-IS_REDESIGN_LK140/`, merged 2026-12-22). It covers:
- the seven owner calls that run left open;
- four new Item Search notes;
- a LibKa0s band bug the owner hit in game.

The rulings are in `inputs/OWNER_DECISIONS.md`, and the read-only recon is in `inputs/recon/`. The mockups are boards F1-F3 of the canvas at https://claude.ai/artifact/6tGgYCu2GxBQ96u6LUyQtB.

- **Branch:** `feat/2026-12-22-ir-followups`, in every repo the run touches.
- **Library:** LibKa0s v1.139.0, tagged locally only. It carries:
  - the band fix;
  - the pooled-list extensions (mixed heights, headings and sections, the host's own widgets, a stepped first build);
  - kept-body hooks for host-owned objects;
  - the export window's chat, whisper and memory (#163).
- **Addons:**
  - **All 21** re-vendor v1.139.0.
  - **Item Search:** search as you type, the 60/40 pane with the verdict for items only, the tooltip icon gap, and worth matching the verdict.
  - **ConsumableMaster, QuickComms and CharacterLedger:** their lists move to the pooled list, and QuickComms' pages are kept.
  - **MultiMeters:** moves onto the library export window.
  - **OutfitterReborn:** the side tab is drawn whole.
  - **DropWatcher:** a band regression test.
- **Not in scope:** any standard change, version bumps, tags pushed, merges. Merging, pushing the tag and closing LibKa0s#163, #160, #161 and #162 wait for the owner's go-ahead.

Files in this bundle:
- `03_SPEC.md`: what each item builds.
- `04_EXECUTION_PLAN.md`: milestones, builder rules and checkpoints.
- `RESUME.md`: how to pick the run up.
- `plan-data/`: the manifest, `resume-state.sh`, the checkpoint, exception and run logs, and the workflow script.
