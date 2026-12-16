export const meta = {
  name: 'jobs-auto-fix',
  description: 'Per addon: make every suite stand alone under --jobs N, then an independent shard-matrix verify',
  phases: [
    { title: 'Fix', detail: 'find each shard-only failure, make the suites self-sufficient, commit JOBS-<n>' },
    { title: 'Verify', detail: 'independent matrix: both clients, many job counts, single-suite shards' },
  ],
}

const GIT = '/mnt/d/Profile/Users/Tushar/Documents/GIT/'
const PLUG = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.31.2/'
const CLIENTS = 'python3 ' + PLUG + 'scripts/roster_clients.py'
const BR = 'feat/2026-12-16-pre-release'
const ITEMS = args  // [{ r: repo, fails: 'survey lines' }]

const COMMON = `
Context: the Ka0s WoW addon collection. You work ONLY in ${GIT}<Repo> (named below), on branch ${BR}, already checked out. Never switch branches, push, merge, tag or bump a version. NEVER edit libs/ or tests/_kit/ (vendored; the kit's framework.lua is read-only). Never wait on pgrep -f. Run every suite through ~/.claude/dev-copilot/bin/ka0s-bounded. Roster clients: ${CLIENTS} <Repo> (retail, forever or retail+forever); forever runs use KA0S_KIT_CLIENT=forever. Files you create land LF; if the repo's eol test then fails on one, after committing run: rm <path> && git checkout -- <path>. In python edits of existing files use io.open(..., newline='') to keep CRLF. Scratch files go in /tmp/claude-1000/s/609367482047/scratchpad/jobs-<Repo>/, never in the repo, and never leave temporary edits in the repo. Never git add -A; name files. Never --amend, --no-verify, --force. Do not call AskUserQuestion. Several other agents run suites on this machine at the same time: prefer --jobs 4 and single --shard runs while investigating, and keep full --jobs auto runs for the final check. Commit subjects start with an item ID and end with:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JV4dmKzoTJZvPNX9CsYMc9
`

const HOW = `
How --jobs works (tests/_kit/framework.lua; read it): --jobs N fans the suites out to N child runs, each with --shard I/N. Every shard loads ALL suite files (load-time publications exist everywhere) but runs only its own contiguous slice of SUITES. auto picks N from the machine, so slice boundaries move between machines: every suite must stand on its own. It may not lean on state an earlier suite left behind, and must not leave state that breaks a later one. The only hook is afterSuite; there is no before-suite hook.
A faithful single-suite isolation check: lua tests/run.lua --shard I/N with N = the number of entries in SUITES in tests/run.lua.
Worked example already done in this collection: ${GIT}LootHistory commits dc21083a..badba3c8 on this branch (git -C ${GIT}LootHistory show badba3c8). Root causes found there: the addon was never stood up (the headless boot runs OnInitialize but never OnEnable) -> a T.upFirst wrapper (tests/standup_support.lua) that runs addon:OnEnable once before a suite's first case; a library cache primed from a mock palette by whichever suite ran first -> prime it deterministically in run.lua; a setting moved by an earlier suite (source order, skin choice) -> the suite sets what it needs and restores it; a fake (LibDataBroker) only registered by one suite -> the suite that needs it registers inert fakes if absent; a combat lock taken and never released -> release it; a recorder relying on a leftover -> repaint under the recorder. Also docs/testing.md gained a "Suite order and --jobs" section and the --jobs auto lines in the green gate.
Rules for the fix: never weaken, skip or delete an assertion or a case to make it pass; never reorder SUITES as the fix; never change addon (non-test) code unless the failure exposes a real addon bug (then say so in the commit and the result). Fix the dependency at its source: the suite that needs state sets it up; the suite that leaves state behind restores it.`

const FIX_SCHEMA = { type: 'object', properties: {
  rootCauses: { type: 'array', items: { type: 'string' } },
  commits: { type: 'array', items: { type: 'string' } },
  addonCodeChanged: { type: 'array', items: { type: 'string' } },
  matrix: { type: 'string' }, serial: { type: 'string' }, luacheck: { type: 'string' },
  remaining: { type: 'array', items: { type: 'string' } }, head: { type: 'string' },
}, required: ['rootCauses', 'commits', 'addonCodeChanged', 'matrix', 'serial', 'luacheck', 'remaining', 'head'] }

const VERIFY_SCHEMA = { type: 'object', properties: {
  verdict: { type: 'string', enum: ['PASS', 'PASS_AFTER_FIX', 'FAIL'] }, findings: { type: 'array', items: { type: 'string' } },
  fixCommits: { type: 'array', items: { type: 'string' } }, matrix: { type: 'string' }, head: { type: 'string' },
}, required: ['verdict', 'findings', 'fixCommits', 'matrix', 'head'] }

const out = await pipeline(ITEMS,
  it => agent(`${COMMON}
Repo: ${GIT}${it.r}
${HOW}

What is known so far (serial runs are green on every client): ${it.fails}
Whether a case fails depends on where the shard boundaries fall, and --jobs auto picks a different N under load, so a green auto run proves nothing on its own. Start by running the single-suite shard sweep (--shard I/N for every I) on every roster client plus --jobs 2,3,4,5,7 and auto, to find the failures yourself. If all of it is already green, add only the docs note below and say so.

Task: find the root cause of every shard-only failure on every roster client (bisect by --shard runs: which earlier suite does it need, or which leftover breaks it), fix each at its source, and make the whole suite shard-safe: after your fixes every single-suite shard (--shard I/N for every I) passes on every roster client, and --jobs 2,3,4,5,7,auto pass on every roster client. Then add to docs/testing.md a short "Suite order and --jobs" note (how sharding works, self-sufficiency, any helper you added, the --shard I/N isolation check) and the --jobs auto line(s) to the green gate block, in this repo's own style (match its existing headings; a suite that pins testing.md structure or doc lists must stay green). If you add a suite case or helper that changes counts, regenerate docs/test-cases.md (lua tests/run.lua --list > docs/test-cases.md) and the README tests badge. Serial runs must stay green on every client, luacheck 0/0. Commit as "JOBS-<n>: ..." (one commit per root cause or a few, plus the docs). Return the structured result (matrix = one line per client and job count, plus the single-suite shard sweep result).`,
    { label: `fix:${it.r}`, phase: 'Fix', schema: FIX_SCHEMA }),
  (fx, it) => fx && agent(`${COMMON}
Repo: ${GIT}${it.r}
${HOW}

You are an independent verifier. Review the JOBS-* commits on ${BR} (git log --grep '^JOBS-' master..HEAD; git show each). Check: no assertion or case weakened, skipped or deleted; SUITES not reordered as a fix; no libs/ or tests/_kit/ edits; addon code changed only for a real bug; restores are real (a suite that changes shared state puts it back, including on failure where practical); docs/testing.md note accurate; test-cases.md and badge counts right; eol intact.
Then run the matrix yourself on every roster client: serial, --jobs 2, 3, 4, 5, 6, 7, 8, 10, 13, 16, auto, and the full single-suite shard sweep (--shard I/N for every I), plus luacheck. Fix any remaining shard-only failure at its source (commit "JOBS-REV: ...") and re-run what it touches. Record your review as a git note: git notes --ref=ka0s-review append -m "JOBS verify: <verdict + one line per finding>" HEAD. Return the structured result.`,
    { label: `verify:${it.r}`, phase: 'Verify', schema: VERIFY_SCHEMA }).then(v => ({ fix: fx, verify: v })))

return ITEMS.map((it, i) => ({ repo: it.r, ...(out[i] || { failed: true }) }))
