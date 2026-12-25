# 2026-12-25 — Deep sync docs before the next release, README first

**The owner's request (2026-12-25):** "do a deep sync docs on the entire ka0s addon roster, and focussing
on the README. Im prepping to release the addons soon".

**Scope:** the 21 roster addons in `../WowAddonStandards/standards/ADDONS.md` (LibKa0sSkinTester
included; BetterWho is not on the roster by owner ruling). LibKa0s, WowAddonStandards, dev-copilot and
this workspace stay out.

**Branch:** `feat/2026-12-25-sync-docs` in every repo it touches. **Id:** `SD-FIN-10`.

## Per addon: three agents in a pipeline

1. **Sync.** Branch from `master`. Run the installed `/dev-copilot:sync-docs` spec (dev-copilot 2.35.0:
   `commands/sync-docs.md` plus the WoW overlay `profiles/wow/sync-docs.md`) over the whole addon, as its
   `CLAUDE.md` asks. Commit `SD-FIN-10: sync docs with the code (<what changed>)`.
   - A stale generated `docs/test-cases.md` is regenerated with the kit (`lua tests/run.lua --list`), and
     the README Tests badge moves with it in the same commit (held for the owner last time, every time;
     the lead's call: it is mechanical and releasing-§2.B13 blocks on it).
   - Items the spec reserves for the owner (comment-citation corrections, deleting documented features
     or dead exports, scaffolding a new doc, ambiguous drift) are not applied; they are returned.
2. **README deep review.** An adversarial read of `README.md` against the code, as a player about to
   install the release reads it: every claim (feature, default, slash verb, setting path, key binding,
   client availability, dependency) checked against the source; nothing that shipped is missing; nothing
   that does not exist is described. Usage about 1000 words, up to 1250 when cutting loses information
   (owner ruling 2026-12-12). De-AI pass (documentation-§1). The README H1, badge rows, showcase GIF and
   `## Screenshots`, `## Version History` and `## Credits` keep their shape; no version row is added (no
   bump in this run). Commit `SD-FIN-10: README review (<what changed>)`.
3. **Verify.** An independent agent reviews the branch diff against the code and fixes errors in that
   diff only, in a new `SD-FIN-10: verify fixes (...)` commit (no amend).

Each commit passes the addon's green gate (bounded tests per client, `ka0s-bounded luacheck .`, the
1500-line cap) and is re-pinned to CRLF.

## After the run

- Owner-reserved items go to the owner in one batch.
- Push the branches. Merge `--no-ff`, push and delete branches only on the owner's go-ahead. No tags, no
  version bumps.
- The CurseForge descriptions are not synced in this run (owner ruling 2026-12-25: "Dont do this right
  now"); they stay stale copies of the READMEs until the owner asks.
- Record the result in `99_REPORT.md`.
