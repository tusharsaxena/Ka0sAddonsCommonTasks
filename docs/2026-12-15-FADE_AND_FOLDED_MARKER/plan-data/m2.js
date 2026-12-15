export const meta = {
  name: 'fade-fold-m2',
  description: 'Per addon: re-vendor LibKa0s v1.134.0, General > Window fade tab, fader on own windows/displays, the fold\'s mode marker; independent review',
  phases: [
    { title: 'Rollout', detail: 're-vendor, Window tab, fader, fold marker, tests first, gate, commit' },
    { title: 'Review', detail: 'independent review, fix, ka0s-review note' },
  ],
}

const GIT = '/mnt/d/Profile/Users/Tushar/Documents/GIT/'
const BR = 'feat/2026-12-15-fade-fold-marker'
const PLAN = GIT + 'Ka0sAddonsCommonTasks/docs/2026-12-15-FADE_AND_FOLDED_MARKER/00_PLAN.md'
const REVENDOR = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.30.0/commands/wow-revendor-libka0s.md'
const API = 'The library host brief is the file ' + GIT + 'Ka0sAddonsCommonTasks/docs/2026-12-15-FADE_AND_FOLDED_MARKER/plan-data/api-brief.md: read it whole before writing any code; it is binding.'
const STD = 'v2.133.0 (local tag in ' + GIT + 'WowAddonStandards, branch ' + BR + ')'

const ADDONS = [
  'AbsorbTracker', 'AuraMaster', 'BankLedger', 'CharacterLedger', 'CombatTrail', 'ConsumableMaster', 'DropWatcher',
  'ItemSearch', 'KickCD', 'LibKa0sSkinTester', 'LootHistory', 'MultiMeters', 'OutfitterReborn', 'PanelMaster',
  'PartyFrameEnhanced', 'PremadeGroupsFilterExtension', 'PrettyChat', 'QuickComms', 'RangeMaster', 'TradeCraft', 'WhatGroup',
]

const COMMON = `
Context: the Ka0s WoW addon collection under ${GIT}. Read the run plan ${PLAN} first: its calls C1-C8 are decided, do not reopen them. You work ONLY in ${GIT}<Repo> (named below). Never push, never merge, never tag, never bump the addon version. Never edit libs/ or tests/_kit/ except by the re-vendor copy itself. Never mark a smoke check passed; new smoke rows have blank Results. Never wait on pgrep -f (it matches itself). Run every suite through ~/.claude/dev-copilot/bin/ka0s-bounded. Clients for this addon: python3 /home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.30.0/scripts/roster_clients.py <Repo>; run the suite under every client it ships for (KA0S_KIT_CLIENT=forever for Forever). Files you write land LF; if the repo's eol test then fails on a file you created or rewrote, after committing run: rm <path> && git checkout -- <path>. In python edits of existing files use io.open(..., newline='') to keep CRLF. Do not call AskUserQuestion: nobody is there; decide and record in the commit body. Commit subjects start with an item ID (FF-<n>: ...) and end with these trailers:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JV4dmNNQn34DzuH6sS6Sem
`

const ROLL = { type: 'object', properties: {
  commits: { type: 'array', items: { type: 'string' } },
  fadedFrames: { type: 'array', items: { type: 'string' }, description: 'each window/display routed through the fader, file:line' },
  notFaded: { type: 'array', items: { type: 'string' }, description: 'frames deliberately left out, with why' },
  foldMarker: { type: 'string', description: 'which hand-built folded words were replaced, or none' },
  smokeRows: { type: 'array', items: { type: 'string' } },
  gate: { type: 'string' }, head: { type: 'string' }, notes: { type: 'array', items: { type: 'string' } },
}, required: ['commits', 'fadedFrames', 'notFaded', 'foldMarker', 'smokeRows', 'gate', 'head', 'notes'] }

const REVIEW = { type: 'object', properties: {
  verdict: { type: 'string', enum: ['PASS', 'PASS_AFTER_FIX', 'FAIL'] }, findings: { type: 'array', items: { type: 'string' } },
  fixCommits: { type: 'array', items: { type: 'string' } }, gate: { type: 'string' }, head: { type: 'string' },
}, required: ['verdict', 'findings', 'fixCommits', 'gate', 'head'] }

const out = await pipeline(ADDONS,
  r => agent(`${COMMON}
Repo: ${GIT}${r} (on master, clean). Create and check out ${BR} from master.

FF-1 re-vendor: bring LibKa0s v1.134.0 in (a LOCAL tag in ${GIT}LibKa0s, not on GitHub: copy from that tag with git -C ${GIT}LibKa0s archive/show, never its working tree), following the copy, provenance-line, icons and delta-report steps of ${REVENDOR} (skip its interview: this run's adoption is decided below; skip the docs/revendor bundle only if the spec makes it optional, else write it). The standard's version for this run is ${STD}: refresh the addon's three-place standards reference to it as /dev-copilot:wow-revendor-standards would (TOC X-Standard, README badge, CLAUDE.md compliance line).

FF-2 fade (LibKa0s#98, plan calls C1-C5, C8). The library's host brief:
${API}
- Add the Window tab to the addon's General settings page with the library's three rows (labels/defaults per C1-C2), defaults in defaults/, profile-scoped additive paths, no schema step. If the General page is not tabbed yet, make it tabbed per options-ui's tabbed pages rule, keeping its existing rows on their own tab. Register the owner's config getter so library-built windows (debug console, copy/export windows, sim panel) follow the setting.
- Route every standalone window and every HUD display the addon builds through the fader: show fades in, hide fades out, toggles read the logical state. Displays shown/hidden per update tick (aura icons, rows, bars within a display) are not displays: leave them. Secure frames fade in only. Respect resting alpha settings. Re-apply on setting change where needed.
- Tests first: a characterization case per routed window/display family with "-- red under:", using the kit's instant/step fade mode; assert end states (shown at resting alpha, hidden after fade-out, reversal).

FF-3 the folded marker (C6): if the addon hand-builds a mode word in a folded/minimized window's title bar (e.g. a modeBadge), replace it with the fold's marker spec from the brief and delete the hand-built code, keeping every word (TEST MODE, SIM, SAMPLE, PREVIEW...) and every state the existing cases pin; adjust those cases to the library's surface. If it has none, say so and skip.

Then: smoke rows (blank Results) in docs/smoke-tests.md in its own format and ID scheme for the Window tab, each faded window/display (fade in, fade out, reversal by double toggle, 0 s = instant, setting off), the folded marker if changed; docs (module-map, schema/settings docs, testing.md, regenerated docs/test-cases.md and the README Tests badge equal to the pass count, README usage lines where the settings are listed, CLAUDE.md where relevant). Gate: luacheck 0/0, tests 0 failed on every client, 1500-line cap, lib/kit byte-identical to the v1.134.0 tag. Commit per item (FF-1, FF-2, FF-3; more commits fine). Leave the tree clean. Return the structured result; smokeRows as "ID | client | one-line check".`,
    { label: `rollout:${r}`, phase: 'Rollout', schema: ROLL }),
  (res, r) => {
    if (!res) return null
    return agent(`${COMMON}
Repo: ${GIT}${r}, branch ${BR} (checked out). You are an independent reviewer of master..HEAD, which re-vendors LibKa0s v1.134.0, adds the General > Window fade tab, routes the addon's windows and HUD displays through the library fader, and may replace a hand-built folded title-bar mode word with the fold's marker. Library brief: ${API}
The builder reported: faded ${JSON.stringify(res.fadedFrames)}; left out ${JSON.stringify(res.notFaded)}; marker ${JSON.stringify(res.foldMarker)}.
Check: every standalone window and HUD display the addon builds is routed (grep for its own frames' Show/Hide/SetShown/Toggle sites: a missed window is a finding; a per-tick element faded is a finding); toggles read the logical state; a display's opacity setting stays its resting alpha; secure frames fade in only and never delay a protected Show/Hide in combat; the Window tab is on General with the right labels, defaults and paths, and resets with the page; library windows follow the owner's setting; the folded marker shows in every mode state and no hand-built word remains; the strip never shows over a folded window; tests would go red without the code; smoke rows blank; docs counts and badge right; libs/ and tests/_kit/ byte-identical to ${GIT}LibKa0s tag v1.134.0; eol; file cap. Re-run the gate yourself on every client and luacheck. Fix real defects (commit "FF-REV: ..."), then: git notes --ref=ka0s-review add -m "<verdict + one line per finding>" HEAD (append if one exists). Return the structured result.`,
      { label: `review:${r}`, phase: 'Review', schema: REVIEW }).then(rv => ({ rollout: res, review: rv }))
  })

return ADDONS.map((r, i) => ({ repo: r, ...(out[i] || { failed: true }) }))
