export const meta = {
  name: 'pre-release-test-sim-and-docs',
  description: 'Per addon: test/sim re-look for the release, add the data, review, then a full sync-docs and its verify',
  phases: [
    { title: 'Research', detail: 'Phase 1 of wow-test-sim-mode-data, bundle 01-03' },
    { title: 'Execute', detail: 'Phase 2 for approved rows, tests first, gate, commit' },
    { title: 'Review', detail: 'independent review of the data commits, fix, ka0s-review note' },
    { title: 'Sync docs', detail: 'sync-docs with the WoW overlay, content only, SD-FIN-08' },
    { title: 'Verify docs', detail: 'second agent checks the sync diff against the code' },
  ],
}

const GIT = '/mnt/d/Profile/Users/Tushar/Documents/GIT/'
const PLUG = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.31.2/'
const CMD = PLUG + 'commands/wow-test-sim-mode-data.md'
const SYNC = PLUG + 'commands/sync-docs.md'
const SYNCWOW = PLUG + 'profiles/wow/sync-docs.md'
const CLIENTS = 'python3 ' + PLUG + 'scripts/roster_clients.py'
const BR = 'feat/2026-12-16-pre-release'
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

Run Phase 1 of the command spec at ${CMD} (read it whole first and follow it; also the WoW profile files it names) for this addon. The owner asked: "update test/sim mode data (we'll be releasing changes soon) for all addons that support it". The release carries everything on master since the tag 2.0.0-release: read git log 2.0.0-release..HEAD (and the diffs of the feature commits) to list the player-visible features and changes that release adds. Read the earlier docs/test-sim/ bundles (notably 2026-12-14) so you only propose what is still missing. The whole-addon inventory and standards check still apply.
If the addon has no test mode and no simulator at all, say supports=false, write nothing, commit nothing.
Otherwise write the bundle docs/test-sim/2026-12-16/ (01_INVENTORY.md, 02_COVERAGE.md, 03_FIX_LIST.md). Do NOT edit addon code in this stage.
The owner's request is the approval: in 03_FIX_LIST.md add an "Owner approval" section quoting it, and mark APPROVED every P1 row and every P2/P3 row that closes a gap on a feature changed since 2.0.0-release (test-mode data, a held state word, a scenario or step, a characterization case, a smoke row, a doc line). Rows only about older, unchanged features are DEFERRED for the owner. Make the open-decision calls yourself and record them. A gap that is really a LibKa0s (library) defect goes in upstream, not a local patch. Commit the bundle (subject "TS2-0: test/sim re-look before the release"). Return the structured summary (baseline = gate totals per client).`,
    { label: `research:${r}`, phase: 'Research', schema: RESEARCH_SCHEMA }),
  (res, r) => {
    if (!res || !res.supports || !res.approved.length) return { research: res, exec: null }
    return agent(`${COMMON}
Repo: ${GIT}${r}

Run Phase 2 (Execute) of the command spec at ${CMD} (read it whole) from the bundle ${res.bundle} in this repo. The approved rows:
${JSON.stringify(res.approved)}
Write 04_PLAN.md with the ledger. Test first per fix (a characterization case seen red without its data, where additive), feed samples through the live render path, deterministic builders, session-only stores, sample people only from Sim.Sample / Sim.SampleCrowd, locale-table labels, per-client gates with ids valid on that client. Every suite must stand alone under lua tests/run.lua --jobs auto (shards run contiguous slices; never rely on state an earlier suite left). Gate after each fix: luacheck 0/0 and tests 0 failed on every roster client. Respect the 1500-line file cap. Add smoke rows (blank Results) to docs/smoke-tests.md; update docs (testing.md, regenerate docs/test-cases.md with lua tests/run.lua --list > docs/test-cases.md and the README test badge if counts change, scope/slash docs, the ARCHITECTURE documentation map entry for docs/test-sim/). Commit each fix as "TS2-<n>: ..." updating the ledger. Leave the tree clean. A row that proves wrong or too costly stays Not done in the ledger with the reason. Return the structured summary, smokeRows as "ID | client | one-line check".`,
      { label: `execute:${r}`, phase: 'Execute', schema: EXEC_SCHEMA }).then(ex => ({ research: res, exec: ex }))
  },
  (st, r) => {
    if (!st || !st.exec) return st
    return agent(`${COMMON}
Repo: ${GIT}${r}

You are an independent reviewer. Review the TS2-* commits on ${BR} (git log master..HEAD). They add test-mode / sim-mode data before a release. Read the bundle docs/test-sim/2026-12-16/ and the command spec ${CMD} for the rules.
Check: the new data really reaches the live render path (not the bus, not SavedVariables); the test/sim marker or strip shows in every layout the new data draws, including folded/minimized windows; builders deterministic; sample names from Sim.Sample/SampleCrowd only; ids valid on each client the data draws on; one-client data gated; each new case would go red without its data; every suite stands alone under --jobs auto; smoke rows blank; docs counts right (test-cases.md regenerated, badge); no edits under libs/ or tests/_kit/; eol intact; file cap. Re-run the gate yourself on every roster client, plus lua tests/run.lua --jobs auto on each, and luacheck.
Fix real defects you find (commit "TS2-REV: ..."), then record your review as a git note on HEAD: git notes --ref=ka0s-review add -m "<verdict + one line per finding>" HEAD (append if a note exists). Return the structured result.`,
      { label: `review:${r}`, phase: 'Review', schema: REVIEW_SCHEMA }).then(rv => ({ ...st, review: rv }))
  },
  (st, r) => agent(`${COMMON}
Repo: ${GIT}${r}

Run a DETAILED documentation sync: follow the installed sync-docs spec at ${SYNC} together with its WoW overlay ${SYNCWOW} (read both whole first) for this addon, as its own CLAUDE.md asks. The owner asked for "a detailed sync docs" before a release. Cover every doc the spec names (README.md, CLAUDE.md, docs/ARCHITECTURE.md and the other docs/ files the overlay lists, DEPENDENCIES.md, CHANGELOG.md conservatively - never add or rename a version heading), with count-claim verification, command/slash parity, settings/schema drift, dead-export detection and the comment-citation check. Check the whole changeset since 2.0.0-release (git log 2.0.0-release..HEAD) is reflected.
Content sync only: do not create, move or restructure documents. Items the spec reserves for the owner are NOT applied: comment-citation corrections in code comments, deleting a documented feature the code lacks, scaffolding a new doc, ambiguous drift. List them in ownerReserved with file:line. Do a de-AI pass on every README edit (plain, human prose; no rule-of-three padding, no em-dash runs, no promotional words). README Usage stays about 1000 words, at most 1250. The README must not carry a command table.
Leave frozen bundles alone (docs/audits/, docs/reviews/, docs/automated-tests/, docs/perf-analysis/, docs/test-sim/<dates>/, docs/revendor/).
Run the green gate (every roster client, luacheck, the 1500-line cap via the suite). If docs/test-cases.md or the README badge drifted, regenerate them. Commit once: "SD-FIN-08: sync docs with the code (<short what>)". If there is no drift, commit nothing and say so with evidence. Return the structured result.`,
    { label: `sync:${r}`, phase: 'Sync docs', schema: SYNC_SCHEMA }).then(sd => ({ ...(st || {}), sync: sd })),
  (st, r) => {
    if (!st || !st.sync || !st.sync.commit || /none|no drift/i.test(st.sync.commit)) return st
    return agent(`${COMMON}
Repo: ${GIT}${r}

You are an independent verifier of a documentation sync. Read the SD-FIN-08 commit on ${BR} (git log --grep SD-FIN-08 master..HEAD; git show). For every changed claim, check it against the code as it stands: names, slash commands, settings keys and defaults, counts, file paths, behaviour. Fix only errors in that diff (wrong claims it introduced, or claims it changed to something still wrong) with a commit "SD-FIN-08-FIX: ...". Also flag (do not fix) remaining drift it missed. Check README prose reads human (no AI tells) and Usage is at most 1250 words. Re-run the gate on every roster client and luacheck. Return the structured result.`,
      { label: `verify:${r}`, phase: 'Verify docs', schema: REVIEW_SCHEMA }).then(v => ({ ...st, verify: v }))
  })

return ADDONS.map((r, i) => ({ repo: r, ...(out[i] || { failed: true }) }))
