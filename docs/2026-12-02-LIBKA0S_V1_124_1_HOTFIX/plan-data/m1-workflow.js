export const meta = {
  name: 'hotfix-v1-124-1-revendor',
  description: 'Re-vendor LibKa0s v1.124.1 (secret-safe number readers) into 20 addons, then independently review each',
  phases: [{ title: 'Revendor' }, { title: 'Review' }],
}
const G = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const BR = 'fix/2026-12-02-libka0s-v1-124-1'
const BUNDLE = `${G}/Ka0sAddonsCommonTasks/docs/2026-12-02-LIBKA0S_V1_124_1_HOTFIX`
const SKILL = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.13.0/commands/wow-revendor-libka0s.md'
const TR = 'End the commit message with these two trailer lines:\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JV4dmPHy9nopDq9He2Qrht'
const FENCE = `FENCES: Run every shell command in the FOREGROUND and wait for it; never return while a command is still running. Never write a loop that waits on pgrep -f or ps matching a command line (it matches itself and waits forever). Never push, merge, tag, reset --hard, checkout . or touch GitHub. Never bump the addon's version. Never hand-edit libs/ or tests/_kit/ beyond the whole-payload copy and the declared icon prune. Work only in this repo, in its main checkout. Ask nobody anything.`
const RES = { type: 'object', properties: {
  repo: { type: 'string' }, status: { type: 'string', enum: ['committed', 'blocked'] },
  commit: { type: 'string' }, tests: { type: 'string', description: 'test totals line(s) from the gate, every client run' },
  luacheck: { type: 'string' }, repins: { type: 'string', description: 'test pins or doc lines moved, file:line' },
  problems: { type: 'string' } }, required: ['repo', 'status', 'tests', 'luacheck', 'repins', 'problems'] }
const REV = { type: 'object', properties: {
  repo: { type: 'string' }, verdict: { type: 'string', enum: ['pass', 'fail'] }, findings: { type: 'string' },
  tests: { type: 'string' } }, required: ['repo', 'verdict', 'findings', 'tests'] }

const revendor = (a) => agent(`You are executing item ${a.id} of the hotfix run planned in ${BUNDLE}/00_PLAN.md (read it first). Repo: ${G}/${a.repo}. Its own CLAUDE.md governs its gate.

LibKa0s v1.124.1 (tag pushed) changes only private number readers: WidgetsDragPlace minor 1 -> 2, Feed 3 -> 4, FeedModel 5 -> 6, FeedRow 4 -> 5, FeedRowFit 1 -> 2, FeedInput 2 -> 3, FeedPreview 1 -> 2, Callout 6 -> 7 (Widgets key 31.4.7.18.3.8.8.7.3.2.2, Feed key 4.6.5.2.3.2, Callout key 7.1.1.6). No member, no file added or removed, kit still revision 68, no NEEDS_* floor rises. There is nothing to adopt.

1. cd ${G}/${a.repo}. The tree must be clean on master and level with origin/master. Run \`git checkout -b ${BR}\` (or check it out if it exists; if an ${a.id} commit already exists on it, verify and report instead of redoing).
2. Follow ${SKILL} Steps 0 to 4 and 8 for this one addon, target tag v1.124.1, payload from \`git -C ${G}/LibKa0s archive v1.124.1\`. Write docs/revendor/2026-12-02-v1.124.1/01_DELTA.md before the copy and a short 05_SUMMARY.md (no candidates: the release adds no surface). Copy both payloads whole, roll the CLAUDE.md provenance line to v1.124.1, keep the icons line, and run the tag's prune-icons.lua.
3. Re-pin what moved: any test that pins an exact minor or version key of Widgets/WidgetsDragPlace, Feed (and its secondaries) or Callout; any doc line that states the bundled LibKa0s version as current (README, CLAUDE.md, ARCHITECTURE, DEPENDENCIES, testing docs, smoke docs), but never a frozen dated record (docs/audits/, docs/reviews/, docs/automated-tests/, docs/perf-analysis/, docs/revendor/<other runs>/). Regenerate docs/test-cases.md and the README test badge only if the totals change.
4. Gate in the FOREGROUND: \`~/.claude/dev-copilot/bin/ka0s-bounded luacheck .\` 0 warnings / 0 errors; \`~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua\` green, plus every other client run its CLAUDE.md requires (e.g. KA0S_KIT_CLIENT=forever); the 1500-line cap. A failure unrelated to the re-vendor stops the item: status=blocked with the output.
5. Every new or rewritten file gets its declared eol: for each new file \`git add f; rm f; git checkout -- f\`.
6. ONE commit, subject "${a.id}: Re-vendor LibKa0s v1.124.1". ${TR}
${FENCE}`, { label: `rv:${a.repo}`, phase: 'Revendor', schema: RES })

const review = (r, a) => r && r.status === 'committed' ? agent(`Independent, skeptical review of item ${a.id} in ${G}/${a.repo} on branch ${BR} (the commit whose subject starts "${a.id}: "). You did not write it. The plan is ${BUNDLE}/00_PLAN.md.
Check: (1) libs/LibKa0s and tests/_kit are byte-identical to \`git -C ${G}/LibKa0s archive v1.124.1\` (extract into a fresh temp dir under /tmp/claude-1000 and diff -r --strip-trailing-cr; media/icons and media/sounds legitimately differ by the declared prune, so check those against the CLAUDE.md declarations); (2) the provenance line says v1.124.1 and the icons line is intact; (3) only version pins and current-version doc lines moved, no frozen record was edited, no assertion was weakened (diff the tests); (4) eol as declared (\`git ls-files --eol\`); (5) re-run the gate yourself in the FOREGROUND per its CLAUDE.md, every client it requires.
If it passes: git notes --ref=ka0s-review add -f -m "${a.id} pass: <one-line evidence + test totals>" <the ${a.id} commit>. If it fails, add no note and give precise file:line findings. Do not modify anything else. Never push. Never write a wait loop on pgrep -f or ps over a command line.`, { label: `review:${a.repo}`, phase: 'Review', schema: REV }) : null

const out = await pipeline(args.items, revendor, review)
return args.items.map((a, i) => ({ id: a.id, repo: a.repo, review: out[i] }))
