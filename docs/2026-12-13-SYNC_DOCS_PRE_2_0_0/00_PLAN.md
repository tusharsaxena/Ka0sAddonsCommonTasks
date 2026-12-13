# 2026-12-13 — Sync docs before the 2.0.0 release

**The owner's request (2026-12-13):** "do a sync docs for all ka0s addons - this will be the last one before
the 2.0.0 release".

**Scope:** the 21 roster addons in `../WowAddonStandards/standards/ADDONS.md` (LibKa0sSkinTester
included). LibKa0s, WowAddonStandards, dev-copilot and this workspace are not addons and stay out. DpsRace
is retired.

**Branch:** `feat/2026-12-13-sync-docs`, the same name in every repo it touches.

**Id:** `SD-FIN-07` (SD-FIN-06 was the 2026-11-27 pass). One commit per addon, subject
`SD-FIN-07: sync docs with the code (<what changed>)`. An addon with no drift gets no commit and is listed in
the report with its evidence.

## Per addon (one workflow agent, then an independent verifier)

1. Branch from `master`, which is clean in every addon at the start.
2. Run the installed `/dev-copilot:sync-docs` spec (dev-copilot 2.30.0, `commands/sync-docs.md` plus the
   WoW overlay `profiles/wow/sync-docs.md`), as the addon's own `CLAUDE.md` asks.
3. **Items the spec reserves for the owner are not applied.** That covers comment-citation corrections,
   deleting a documented feature the code lacks, scaffolding a new doc, and any ambiguous drift. They are
   collected and put to the owner in one batch after the run.
4. Do a de-AI pass on every README edit (documentation-§1, anti-pattern #77). Keep the Usage length rule
   (about 1000 words, up to 1250).
5. Run the addon's green gate: bounded tests, `ka0s-bounded luacheck .` and the 1500-line cap. Then commit
   and re-pin CRLF.
6. A second agent reviews the diff against the code. It fixes errors in that diff only, and amends the
   commit.

## After the run

- Put the owner-reserved items to the owner in one batch.
- Merge `--no-ff` into `master`, push and delete the branch in every addon, but **only on the owner's
  go-ahead** (the release gate). No tags, no version bumps (all addons are already at 2.0.0).
- Record the result in `99_REPORT.md`.
