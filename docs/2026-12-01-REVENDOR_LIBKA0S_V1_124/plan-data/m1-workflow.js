export const meta = {
  name: 'revendor-v1-124-m1',
  description: 'M1: re-vendor LibKa0s v1.124.0 into 20 addons on the run branch, then independently review each',
  phases: [{ title: 'Revendor' }, { title: 'Review' }],
}
const G = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const BR = 'feat/2026-12-01-revendor-libka0s-v1-124'
const BUNDLE = `${G}/Ka0sAddonsCommonTasks/docs/2026-12-01-REVENDOR_LIBKA0S_V1_124`
const SKILL = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.13.0/commands/wow-revendor-libka0s.md'
const RES = { type: 'object', properties: {
  repo: { type: 'string' }, status: { type: 'string', enum: ['committed', 'exception', 'blocked'] },
  commit: { type: 'string' }, tests: { type: 'string', description: 'test totals line(s) from the gate' },
  luacheck: { type: 'string' }, blockersFixed: { type: 'array', items: { type: 'string' } },
  problems: { type: 'string' } }, required: ['repo', 'status', 'tests', 'luacheck', 'problems'] }
const REV = { type: 'object', properties: {
  repo: { type: 'string' }, verdict: { type: 'string', enum: ['pass', 'fail'] }, findings: { type: 'string' },
  tests: { type: 'string' } }, required: ['repo', 'verdict', 'findings', 'tests'] }

const revendor = (a) => agent(`You are executing item ${a.id} of the run planned in ${BUNDLE}/00_PLAN.md (read it first, especially "Known blockers", "M1" and "Agent fences"). Repo: ${G}/${a.repo}. Its own CLAUDE.md governs its gate.

1. cd ${G}/${a.repo}. Confirm the tree is clean and on master. Then run \`git checkout -b ${BR}\` (or check it out if it already exists; if an ${a.id} commit already exists on it, verify and report it instead of redoing).
2. Follow ${SKILL} Steps 0 to 4 for this one addon, with target tag v1.124.0 and the payload from \`git -C ${G}/LibKa0s archive v1.124.0\`. Write docs/revendor/2026-12-01-v1.124.0/01_DELTA.md before the copy, plus the Step 3h span bundle if one is owed. Skip Steps 5 to 7: candidates and adoptions are milestone M2, and this run decided them upfront. Write a short 05_SUMMARY.md that says M2 adds 02 to 04.
3. Fix this addon's blockers in the SAME commit. Discovery listed them in ${BUNDLE}/inputs/discovery.json (entry "addon": "${a.repo}", the blockers array); verify each one yourself. Always owed: the test_toc_paths kit suite entry in tests/run.lua, and the five O.IconChooser* names wherever surface parity or a degraded Helpers stub enumerates Options instance members. Also owed where they apply: any test file list or majors table gains the new span files in LibKa0s.xml order, exact-minor pins re-pin, and TOC comment paths must resolve.
4. Gate, in the FOREGROUND, waiting for completion: \`~/.claude/dev-copilot/bin/ka0s-bounded luacheck .\` must report 0 warnings and 0 errors; \`~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua\` must be green (also any other client run its CLAUDE.md requires, e.g. KA0S_KIT_CLIENT=forever); and the 1500-line file cap. If a failure is unrelated to the re-vendor, STOP and report status=blocked with the output. Do not paper over it.
5. Line endings: every new or rewritten file must have the eol that \`git check-attr eol\` declares. For each new file run \`git add f; rm f; git checkout -- f\`.
6. Commit everything (payload, provenance, blockers, bundle) as ONE commit with subject "${a.id}: Re-vendor LibKa0s v1.124.0". End the message with these two trailer lines:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JV4dmPHy9nopDq9He2Qrht
${a.repo === 'LootHistory' ? 'LootHistory already vendors v1.124.0. Prove that libs/LibKa0s and tests/_kit are byte-identical to the tag and that test_toc_paths is declared, and run the gate. If nothing is owed, make NO commit and return status=exception with the proof command in problems. If something is owed, commit it as above.' : ''}
Never push, merge or touch GitHub. Never reset --hard. Do not touch any other repo.`, { label: `rv:${a.repo}`, phase: 'Revendor', schema: RES })

const review = (r, a) => r && r.status !== 'blocked' ? agent(`Independent review of item ${a.id} in ${G}/${a.repo} on branch ${BR}. You did not write this change. Be skeptical.
Check: (1) libs/LibKa0s and tests/_kit are byte-identical to \`git -C ${G}/LibKa0s archive v1.124.0\` (extract into a temp dir under /tmp/claude-1000 and run diff -r; remember that the icon prune legitimately removes media/icons files per the declaration, so check media against the declaration); (2) the CLAUDE.md provenance line says v1.124.0 and the icons line is intact; (3) test_toc_paths is declared; (4) blocker fixes are minimal and correct, with no unrelated edits; (5) re-run the gate yourself in the FOREGROUND (ka0s-bounded luacheck . and ka0s-bounded lua tests/run.lua, plus any other client its CLAUDE.md requires); (6) docs/revendor/2026-12-01-v1.124.0/01_DELTA.md is accurate; (7) eol of new files matches the declared one (\`git ls-files --eol\`).
${r.status === 'exception' ? 'No commit was made (exception claim). Verify the claim instead and do not add a note.' : 'If it passes, add a git note: git notes --ref=ka0s-review add -m "<verdict + one-line evidence: test totals, luacheck>" <the ' + a.id + ' commit>. If it fails, add no note and describe exactly what is wrong.'}
Do not modify code. Never push.`, { label: `review:${a.repo}`, phase: 'Review', schema: REV }) : null

const out = await pipeline(args.items, revendor, review)
return args.items.map((a, i) => ({ id: a.id, repo: a.repo, review: out[i] }))
