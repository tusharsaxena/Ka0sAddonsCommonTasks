export const meta = {
  name: 'test-sim-new-features',
  description: 'Per addon: test/sim re-look for the 2026-12-13 batch features, add the data, independent review',
  phases: [
    { title: 'Research', detail: 'Phase 1 + 2a of wow-test-sim-mode-data, bundle 01-03' },
    { title: 'Execute', detail: 'Phase 2b for batch-feature rows, tests first, gate, commit' },
    { title: 'Review', detail: 'independent review, fix, ka0s-review note' },
  ],
}

const GIT = '/mnt/d/Profile/Users/Tushar/Documents/GIT/'
const CMD = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.30.0/commands/wow-test-sim-mode-data.md'
const BR = 'feat/2026-12-14-test-sim'

const ADDONS = [
  { r: 'AbsorbTracker', f: 'Player/Target/Focus heal-absorb bars (red-purple default); attach a bar to another frame (frame picker, anchor points, offsets); per-bar frame layer (strata), border offset, fill direction, text position+offsets, bar maximum modes (max health / custom value / percentage); bars and windows that minimize' },
  { r: 'BankLedger', f: 'ledger and session windows fold to their title bar (minimize mark): the marker/strip must stay visible in the folded layout' },
  { r: 'CharacterLedger', f: 'Forever profession specializations; stat and weapon-skill row tooltips explaining each value; every titled window minimizes; title bar can no longer be hidden' },
  { r: 'CombatTrail', f: 'DPS HUD, Race, Results and Combat Sequence windows minimize; title bar can no longer be hidden; footer names a character with no spec name' },
  { r: 'ConsumableMaster', f: 'Forever spec-aware stat priorities keyed by talent tree (Druid fixed); talent change in combat held until regen' },
  { r: 'DropWatcher', f: 'loot-spec reminder on entering an instance; Card style setting (Detailed / Two / Three / Four lines) with live preview; compact view fits its drops; main window minimizes' },
  { r: 'ItemSearch', f: 'quest relation named in tooltip and window (reward / quest item etc.); per-section heading icon choice (tooltip and window); window minimizes' },
  { r: 'KickCD', f: 'tracks the player\'s own item cooldowns (trinkets etc.) beside spells; a large Text Label font grows upward, never into the icon grid' },
  { r: 'LibKa0sSkinTester', f: 'the showroom window folds to its title bar (minimize mark)' },
  { r: 'LootHistory', f: 'Farm sessions list: Vendor/AH switch, group by zone/day/week, blue star for best overall; Kills tab in farm session Details; Farm Insights own header tab; Holdings tab by who holds how many and where; Fish caught counts every catch; item/appearance toasts show the item icon; History and Details windows minimize' },
  { r: 'MultiMeters', f: 'row animations (slide to new rank, fade in/out, change pulse); Insights window explaining a finished segment; windows minimize; title bar can no longer be hidden' },
  { r: 'OutfitterReborn', f: 'Forever ammo slot in outfits (opt-in per outfit); Forever window key opens a closed sheet; trigger picker regrouped and per-client trigger audit (removed triggers print a chat line); every spell rank matches on Forever; the outfit bar minimizes. NOTE: this branch also carries OR-3b (trigger migration fix, commit 7f327e3) - leave it alone.' },
  { r: 'PanelMaster', f: 'animated mouseover fade; live slider preview in the editor; optional text label inside a panel; attach a panel to a target frame with per-side padding' },
  { r: 'PartyFrameEnhanced', f: 'empowered-cast stage marks on cast bars; cast target shown on cast bar; per-feature range fade with opacity per feature; per-unit style overrides; target frames show target-of-target (auras removed by owner ruling); player row attaches to PlayerFrame on the classic party layout; Cast Bars icon side dimmed when spell icon off' },
  { r: 'PremadeGroupsFilterExtension', f: 'leader blocklist (Block leader menu entry, Blocked Leaders page, /pgfe block|unblock|blocklist, "Blocked by PGFE" tooltip line); presets save PGF Dungeons settings; EllesmereUI checkbox accent' },
  { r: 'PrettyChat', f: 'restyled skill-up and other progression lines; per-category Test button; grayed tab for a disabled category; gate notice only when a master gate is closed' },
  { r: 'QuickComms', f: 'callout wording variants picked at random; callout cooldown with radial sweep; Macro action; built-in Raid marks set (incl. Clear mark) and Pings set on fresh profiles\' first pad and dial; Comms Pad minimizes' },
  { r: 'RangeMaster', f: 'unit-frame providers for ElvUI and Shadowed Unit Frames; spell chip list editor, one list per class' },
  { r: 'TradeCraft', f: 'reagent badges priced in coins, gathered mats show auction value; recipe names keep difficulty color with no hover; Shopping List, Tracker and floating Recipe Tree minimize' },
]

const COMMON = `
Context: the Ka0s WoW addon collection. You work ONLY in ${GIT}<Repo> (named below), on branch ${BR}, which is already checked out there. Never switch branches, never push, never merge, never tag, never bump a version. Never edit libs/ or tests/_kit/. Never mark a smoke check passed; new smoke rows have blank Results. Never wait on pgrep -f (it matches itself). Run every suite through ~/.claude/dev-copilot/bin/ka0s-bounded. Files you write land LF; if the repo's eol test then fails on a file you created or rewrote, after committing run: rm <path> && git checkout -- <path>. In python edits of existing files use io.open(..., newline='') to keep CRLF. Commit subjects start with an item ID (TS-<n>: ...) and end with these trailers:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JV4dmNNQn34DzuH6sS6Sem
`

const RESEARCH_SCHEMA = { type: 'object', properties: {
  bundle: { type: 'string' }, baseline: { type: 'string' },
  approved: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, priority: { type: 'string' }, summary: { type: 'string' } }, required: ['id', 'priority', 'summary'] } },
  deferred: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, priority: { type: 'string' }, summary: { type: 'string' } }, required: ['id', 'priority', 'summary'] } },
  upstream: { type: 'array', items: { type: 'string' } },
  sideFindings: { type: 'array', items: { type: 'string' } },
}, required: ['bundle', 'baseline', 'approved', 'deferred', 'upstream', 'sideFindings'] }

const EXEC_SCHEMA = { type: 'object', properties: {
  done: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, commit: { type: 'string' }, what: { type: 'string' } }, required: ['id', 'commit', 'what'] } },
  notDone: { type: 'array', items: { type: 'string' } },
  gate: { type: 'string' }, smokeRows: { type: 'array', items: { type: 'string' } }, head: { type: 'string' },
}, required: ['done', 'notDone', 'gate', 'smokeRows', 'head'] }

const REVIEW_SCHEMA = { type: 'object', properties: {
  verdict: { type: 'string', enum: ['PASS', 'PASS_AFTER_FIX', 'FAIL'] }, findings: { type: 'array', items: { type: 'string' } },
  fixCommits: { type: 'array', items: { type: 'string' } }, gate: { type: 'string' }, head: { type: 'string' },
}, required: ['verdict', 'findings', 'fixCommits', 'gate', 'head'] }

const out = await pipeline(ADDONS,
  a => agent(`${COMMON}
Repo: ${GIT}${a.r}

Run Phase 1 and Phase 2a of the command spec at ${CMD} (read it whole first and follow it) for this addon. Focus area: the features the 2026-12-13 issue batch added (merged 2026-12-14):
${a.f}
Write the bundle docs/test-sim/2026-12-14/ (01_INVENTORY.md, 02_COVERAGE.md, 03_FIX_LIST.md) in the repo. Do NOT edit addon code in this stage. Do not call AskUserQuestion: there is no one to answer.

The owner already decided the open questions in this conversation: "add test mode/sim mode data for all the new features you added - e.g. in AbsorbTracker, add sim mode data for the new heal absorbs". So mark as APPROVED in 03_FIX_LIST.md (an "Owner approval" section naming that instruction): every P1 row, and every P2/P3 row that closes a gap on one of the focus features above (test-mode data, a held state word, a scenario or step, a characterization case, a smoke row, a doc line). Rows about older features are DEFERRED for the owner to choose later. Make the open-decision calls yourself (scenario names, state words) and record them. Then commit the bundle (subject "TS-0: test/sim re-look bundle for the 2026-12-13 batch features"). Return the structured summary.`,
    { label: `research:${a.r}`, phase: 'Research', schema: RESEARCH_SCHEMA }),
  (res, a) => {
    if (!res || !res.approved.length) return { research: res, exec: null, review: null }
    return agent(`${COMMON}
Repo: ${GIT}${a.r}

Run Phase 2b (Execute) of the command spec at ${CMD} (read it whole) from the bundle ${res.bundle} in this repo. The approved rows are the ones its 03_FIX_LIST.md marks approved:
${JSON.stringify(res.approved)}
Write 04_PLAN.md with the ledger. Test first per fix (a red-under characterization case, seen red where additive), feed samples through the live render path, deterministic builders, session-only stores, sample people only from Sim.Sample / Sim.SampleCrowd, locale-table labels, per-client gates with ids valid on that client. Gate after each fix (luacheck 0/0; tests 0 failed on every client the roster gives this addon: python3 /home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.30.0/scripts/roster_clients.py ${a.r}; forever runs use KA0S_KIT_CLIENT=forever). Respect the 1500-line file cap. Add smoke rows (blank Results) to docs/smoke-tests.md, update docs (testing.md, regenerated test-cases.md and badge if counts change, scope/slash docs, ARCHITECTURE Documentation map entry for docs/test-sim/). Commit each fix as "TS-<n>: ..." updating the ledger (mode "commit"). Leave the tree clean. If a row proves wrong or too costly, leave it Not done in the ledger with the reason. Return the structured summary, smokeRows as "ID | client | one-line check".`,
      { label: `execute:${a.r}`, phase: 'Execute', schema: EXEC_SCHEMA }).then(ex => ({ research: res, exec: ex }))
  },
  (st, a) => {
    if (!st || !st.exec) return st
    return agent(`${COMMON}
Repo: ${GIT}${a.r}

You are an independent reviewer. Review the commits on ${BR} that are not on master (git log master..HEAD; for OutfitterReborn also exclude fix/2026-12-14-or-trigger-migration: git log fix/2026-12-14-or-trigger-migration..HEAD). They add test-mode / sim-mode data for these features: ${a.f}. Read the bundle docs/test-sim/2026-12-14/ and the command spec ${CMD} for the rules.
Check: the new data really reaches the live render path (not the bus, not SavedVariables); the marker/strip shows in every layout the new data draws, including folded/minimized windows; builders deterministic; sample names from Sim.Sample/SampleCrowd only; ids valid on each client the data draws on; one-client data gated; each new case would go red without its data; smoke rows blank; docs counts right; no edits under libs/ or tests/_kit/; eol intact; file cap. Re-run the gate yourself on every roster client and luacheck.
Fix real defects you find (commit "TS-REV: ..."), then record your review as a git note on HEAD: git notes --ref=ka0s-review add -m "<verdict + one line per finding>" HEAD (use append if a note exists). Return the structured result.`,
      { label: `review:${a.r}`, phase: 'Review', schema: REVIEW_SCHEMA }).then(rv => ({ ...st, review: rv }))
  })

return ADDONS.map((a, i) => ({ repo: a.r, ...(out[i] || { failed: true }) }))
