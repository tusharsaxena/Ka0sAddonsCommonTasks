# Execution plan

Items and dependencies: `plan-data/items.tsv`. An item is done when a commit whose subject starts
`<ID>: ` exists on `feat/2026-12-18-npc-search` in its repo (`plan-data/resume-state.sh`).

| Milestone | Items | Checkpoint (all must hold before the next milestone) |
|---|---|---|
| M0 plan | NS-PLAN | bundle committed in CommonTasks |
| M1 library | NS-LK-01, NS-LK-REL | LibKa0s gate green: `lua tests/run.lua` 0 failed, `ka0s-bounded luacheck .` 0/0, complexity 0 over CCN 15, versioning test; local tag v1.136.0; push the LibKa0s feature branch |
| M2 model + tooltip | NS-IS-00, NS-IS-01, NS-IS-02 | Item Search gate green (CLAUDE.md: `KA0S_KIT_CLIENT=forever lua tests/run.lua`, the same with `--jobs auto`, `ka0s-bounded luacheck .` 0/0, no file over 1500 lines); push |
| M3 window | NS-IS-03, NS-IS-04 | gate green; push |
| M4 settings, test mode, docs | NS-IS-05, NS-IS-06, NS-IS-07 | gate green; push |
| M5 review + record | NS-REV, NS-REC | independent review findings fixed or recorded; gate green in both repos; push all three branches; smoke sheet for the owner |

Rules for every builder:
- Follow each repo's CLAUDE.md (standards compliance; never edit vendored `libs/` or `tests/_kit/` except by re-vendoring; characterization or failing test first; no temporary harness in the repo).
- One commit per item (or a few, each subject starting with the item id), ending with the session's attribution trailers.
- Never merge to master, never push a tag, never bump Item Search's version: the owner's go-ahead comes after smoke.
- New files land LF; the addons' eol test wants CRLF checkouts: after committing a new file, `git rm --cached` + `git checkout` it (memory: new-files-crlf-eol-test) if the eol suite complains.
- Smoke rows are written with blank results; only the owner marks them.
