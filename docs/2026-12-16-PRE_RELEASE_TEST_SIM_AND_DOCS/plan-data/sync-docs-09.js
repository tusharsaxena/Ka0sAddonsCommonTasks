export const meta = {
  name: 'sync-docs-after-jobs',
  description: 'Per addon changed since SD-FIN-08: a full sync-docs (SD-FIN-09), then an independent verify',
  phases: [
    { title: 'Sync docs', detail: 'sync-docs with the WoW overlay, content only, SD-FIN-09' },
    { title: 'Verify docs', detail: 'second agent checks the sync diff against the code' },
  ],
}

const GIT = '/mnt/d/Profile/Users/Tushar/Documents/GIT/'
const PLUG = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.31.2/'
const CMD = PLUG + 'commands/wow-test-sim-mode-data.md'
const SYNC = PLUG + 'commands/sync-docs.md'
const SYNCWOW = PLUG + 'profiles/wow/sync-docs.md'
const CLIENTS = 'python3 ' + PLUG + 'scripts/roster_clients.py'
const BR = 'feat/2026-12-17-sync-docs'
const ADDONS = args

const COMMON = `
Context: the Ka0s WoW addon collection. You work ONLY in ${GIT}<Repo> (named below), on branch ${BR}, which is already checked out there. Never switch branches, never push, never merge, never tag, never bump a version, never edit CHANGELOG version headings. Never edit libs/ or tests/_kit/. Never mark a smoke check passed; new smoke rows have blank Results. Never wait on pgrep -f (it matches itself). Run every suite through ~/.claude/dev-copilot/bin/ka0s-bounded (e.g. ka0s-bounded lua tests/run.lua; ka0s-bounded luacheck .). The roster clients for this addon: ${CLIENTS} <Repo> (retail, forever or retail+forever); run the suite on each (forever: KA0S_KIT_CLIENT=forever). Files you write land LF; if the repo's eol test then fails on a file you created or rewrote, after committing run: rm <path> && git checkout -- <path>. In python edits of existing files use io.open(..., newline='') to keep CRLF. Use your own scratch dir under /tmp/claude-1000/s/609367482047/scratchpad/<Repo>/ for temporary files, never the repo. Never git add -A; name files. Never --amend, --no-verify, --force. Do not call AskUserQuestion: no one will answer. Commit subjects start with an item ID and end with these trailers:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JV4dmKzoTJZvPNX9CsYMc9
`

const ROW = { type: 'object', properties: { id: { type: 'string' }, priority: { type: 'string' }, summary: { type: 'string' } }, required: ['id', 'priority', 'summary'] }
const RESEARCH_SCHEMA = { type: 'object', properties: {
  supports: { type: 'boolean' }, bundle: { type: 'string' }, baseline: { type: 'string' },
  approved: { type: 'array', items: ROW }, deferred: { type: 'array', items: ROW },
  upstream: { type: 'array', items: { type: 'string' } }, sideFindings: { type: 'array', items: { type: 'string' } },
}, required: ['supports', 'bundle', 'baseline', 'approved', 'deferred', 'upstream', 'sideFindings'] }

const EXEC_SCHEMA = { type: 'object', properties: {
  done: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, commit: { type: 'string' }, what: { type: 'string' } }, required: ['id', 'commit', 'what'] } },
  notDone: { type: 'array', items: { type: 'string' } },
  gate: { type: 'string' }, smokeRows: { type: 'array', items: { type: 'string' } }, head: { type: 'string' },
}, required: ['done', 'notDone', 'gate', 'smokeRows', 'head'] }

const REVIEW_SCHEMA = { type: 'object', properties: {
  verdict: { type: 'string', enum: ['PASS', 'PASS_AFTER_FIX', 'FAIL'] }, findings: { type: 'array', items: { type: 'string' } },
  fixCommits: { type: 'array', items: { type: 'string' } }, gate: { type: 'string' }, head: { type: 'string' },
}, required: ['verdict', 'findings', 'fixCommits', 'gate', 'head'] }

const SYNC_SCHEMA = { type: 'object', properties: {
  commit: { type: 'string' }, filesChanged: { type: 'array', items: { type: 'string' } },
  fixed: { type: 'array', items: { type: 'string' } },
  ownerReserved: { type: 'array', items: { type: 'string' } }, deadExports: { type: 'array', items: { type: 'string' } },
  gate: { type: 'string' }, head: { type: 'string' },
}, required: ['commit', 'filesChanged', 'fixed', 'ownerReserved', 'deadExports', 'gate', 'head'] }


const out = await pipeline(ADDONS,
  r => agent(`${COMMON}
Repo: ${GIT}${r}

Run a full documentation sync: follow the installed sync-docs spec at ${SYNC} together with its WoW overlay ${SYNCWOW} (read both whole first) for this addon, as its own CLAUDE.md asks. The last sync was the SD-FIN-08 commit (find it: git log --grep '^SD-FIN-08' -1 master); since then master gained the commits in git log --no-merges <that>..master (the --jobs work, JOBS-*, and for OutfitterReborn also OR-CF: a sheet slot click opens its flyout). Make sure those are reflected everywhere they belong (CLAUDE.md green gate and the --jobs lines, ARCHITECTURE/module map, testing.md, README Usage/badge, counts), and run the whole spec: count-claim verification, command/slash parity, settings drift, dead exports, the comment-citation check. CHANGELOG conservatively: never add or rename a version heading.
Content sync only: do not create, move or restructure documents. Items the spec reserves for the owner are NOT applied (comment-citation corrections in code comments, deleting a documented feature the code lacks, scaffolding a new doc, ambiguous drift): list them in ownerReserved with file:line. De-AI pass on every README edit; README Usage about 1000 words, at most 1250; no command table in the README. Leave frozen bundles alone (docs/audits/, docs/reviews/, docs/automated-tests/, docs/perf-analysis/, docs/test-sim/<date>/, docs/revendor/). Owner smoke Results are never edited.
Run the green gate (every roster client, luacheck; regenerate docs/test-cases.md and the README badge only if they drifted). Commit once: "SD-FIN-09: sync docs with the code (<short what>)". If there is no drift, commit nothing and say so with evidence. Return the structured result.`,
    { label: `sync:${r}`, phase: 'Sync docs', schema: SYNC_SCHEMA }).then(sd => ({ sync: sd })),
  (st, r) => {
    if (!st || !st.sync || !st.sync.commit || /none|no drift|no commit/i.test(st.sync.commit)) return st
    return agent(`${COMMON}
Repo: ${GIT}${r}

You are an independent verifier of a documentation sync. Read the SD-FIN-09 commit on ${BR} (git log --grep '^SD-FIN-09' master..HEAD; git show). For every changed claim, check it against the code as it stands: names, slash commands, settings keys and defaults, counts, file paths, behaviour. Fix only errors in that diff with a commit "SD-FIN-09-FIX: ...". Flag (do not fix) remaining drift it missed. README prose must read human; Usage at most 1250 words. Re-run the gate on every roster client and luacheck. Return the structured result.`,
      { label: `verify:${r}`, phase: 'Verify docs', schema: REVIEW_SCHEMA }).then(v => ({ ...st, verify: v }))
  })

return ADDONS.map((r, i) => ({ repo: r, ...(out[i] || { failed: true }) }))
