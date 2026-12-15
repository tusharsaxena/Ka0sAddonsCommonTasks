# Implementer brief, owner feedback round 8

Applies to every implementer of this round. The repo's own CLAUDE.md governs too: read it first.

- Work in the main repo folder (the game loads it). Create branch `feat/2026-12-15-owner-feedback-r8` from an up-to-date `master` (`git fetch`, `master` must equal `origin/master`). Never commit on master.
- One commit per item, subject `<ID>: <what changed>`, message ending with the trailers:
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01JV4dmNNQn34DzuH6sS6Sem
- Never push, merge, tag or bump a version. Never edit `libs/` or `tests/_kit/` (a defect there is a LibKa0s finding: report it).
- Test first: a characterization/regression case that fails before the fix, where the change is testable headless.
- Gate before each commit, through the bounded runner:
  `~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua` (and again with `KA0S_KIT_CLIENT=forever` for a Retail+Forever addon; a Forever-only addon runs under forever only, per its CLAUDE.md),
  `~/.claude/dev-copilot/bin/ka0s-bounded luacheck .` = 0 warnings / 0 errors, every file under 1500 lines.
- Keep each file's line endings (`git check-attr eol <path>`); a sed/script edit on a CRLF file must keep CRLF. A NEW file lands LF: after committing it, `rm` it and `git checkout -- <file>` so the checkout matches the eol attribute, then rerun the eol test.
- New player-visible strings go through the locale table (`locales/enUS.lua`) in its own order.
- Add a smoke row per in-game check to `docs/smoke-tests.md` in its own format and ID scheme, Results blank. Update the docs the change touches (README usage if a setting/feature is player-visible, docs/scope.md, docs/schema.md, generated test-cases/badge if counts change, per the repo's CLAUDE.md).
- Return: per item, the commit hash, what changed (files), the gate numbers per client, the smoke rows added, and anything left undone or found along the way.
