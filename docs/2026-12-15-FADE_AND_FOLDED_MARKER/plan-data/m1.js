export const meta = {
  name: 'fade-fold-m1',
  description: 'LibKa0s: fade (LibKa0s#98) + the fold\'s mode marker, review, release v1.134.0 (local tag), standard v2.133.0',
  phases: [
    { title: 'Build', detail: 'LK-FOLD + LK-FADE in LibKa0s, tests first' },
    { title: 'Review', detail: 'independent review, fixes, ka0s-review note' },
    { title: 'Release', detail: 'v1.134.0 release record + local tag; standard v2.133.0' },
  ],
}

const GIT = '/mnt/d/Profile/Users/Tushar/Documents/GIT/'
const BR = 'feat/2026-12-15-fade-fold-marker'
const PLAN = GIT + 'Ka0sAddonsCommonTasks/docs/2026-12-15-FADE_AND_FOLDED_MARKER/00_PLAN.md'

const COMMON = `
Context: the Ka0s WoW addon collection under ${GIT}. Read the run plan ${PLAN} first: its calls C1-C8 are decided, do not reopen them. Never push, never merge, never touch master, never push a tag. Never mark a smoke check passed. Never wait on pgrep -f (it matches itself). Run every suite through ~/.claude/dev-copilot/bin/ka0s-bounded (e.g. "ka0s-bounded lua tests/run.lua", "ka0s-bounded luacheck ."). Files you write land LF; if an eol test then fails on a file you created or rewrote, after committing run: rm <path> && git checkout -- <path>. In python edits of existing files use io.open(..., newline='') to keep CRLF. Do not call AskUserQuestion: nobody is there; decide and record. Commit subjects start with an item ID and end with these trailers:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JV4dmNNQn34DzuH6sS6Sem
`

const RESULT = { type: 'object', properties: {
  commits: { type: 'array', items: { type: 'string' } },
  api: { type: 'string', description: 'the public surface a host uses, exact names and signatures, for the rollout brief' },
  gate: { type: 'string' }, head: { type: 'string' },
  notes: { type: 'array', items: { type: 'string' } },
}, required: ['commits', 'api', 'gate', 'head', 'notes'] }

const REVIEW = { type: 'object', properties: {
  verdict: { type: 'string', enum: ['PASS', 'PASS_AFTER_FIX', 'FAIL'] }, findings: { type: 'array', items: { type: 'string' } },
  fixCommits: { type: 'array', items: { type: 'string' } }, api: { type: 'string' }, gate: { type: 'string' }, head: { type: 'string' },
}, required: ['verdict', 'findings', 'fixCommits', 'api', 'gate', 'head'] }

phase('Build')
const build = await agent(`${COMMON}
Repo: ${GIT}LibKa0s (default branch master, clean). Create and check out ${BR} from master. Follow the repo's CLAUDE.md and docs/releasing.md (minor bumps per changed file, tests/majors.lua rows for new files, Kit.VERSION + re-vendor of testkit/ into tests/_kit/ if you touch the kit, docs/api entries, CONSUMERS/adoption-prompt rows where a new public member applies, CHANGELOG Unreleased lines).

Build two things, each test first (a characterization case with a "-- red under:" comment, seen red before the fix):

LK-FOLD (the fold's mode marker; plan call C6). Today hosts hand-build a mode word in a folded window's title bar because the docked TestStrip hides with the body. Read how these hosts do it before designing: ${GIT}BankLedger/modules/SessionWindow.lua (modeBadge) and the ledger window, ${GIT}LootHistory/modules/FarmDetails.lua (modeBadge), ${GIT}CombatTrail/modules/Preview.lua + its locales line 690, ${GIT}MultiMeters/modules/Window_Header.lua near line 451, and grep the other addons for the same pattern (CharacterLedger, OutfitterReborn, ItemSearch, DropWatcher, TradeCraft, LibKa0sSkinTester, QuickComms). Then extend lib.Fold in LibKa0s/WidgetsHeader.lua (HEADER_MINOR bump) with an opt-in marker spec so a host can delete its hand-built badge: while folded and the host's mode answer is live, the fold shows the localized word (defaults TEST MODE / SIM, a host word allowed for a flavor like SAMPLE or PREVIEW) in the title bar after a host-given anchor, in the mode's color (amber test, cyan sim, through the owner's skin where registered, like TestStrip's line), and keeps the host's docked strip hidden; expanded, the word hides and the strip is left to the host's own show logic (or restored, if your design owns the strip's visibility; pick one and document it). A refresh call for mode changes. Words through HEADER_STRINGS / spec.L. Secret-safe like the rest of the fold.

LK-FADE (LibKa0s#98; read it: gh issue view 98 -R tusharsaxena/LibKa0s; plan calls C1-C5). A new secondary file of LibKa0s-Widgets-1.0 (its own *_MINOR, LibKa0s.xml + toc/xml order, tests/majors.lua) giving: a per-owner config getter (enabled, fade-in s, fade-out s; library defaults on/0.2/0.2 when an owner registered none), attaching a fader to a frame (owner, secure flag), show-with-fade, hide-with-fade (the real Hide after the fade-out), a logical-shown query and is-fading query for toggles, reversal from the current alpha on a Show during a fade-out, a resting alpha honored (a display opacity setting), 0 s = instant, secure frames fade in only and hide at once (and a fade-out under way when combat starts completes immediately). Pick the mechanism (an AnimationGroup Alpha or a C_Timer/OnUpdate SetAlpha driver) for correctness in the real client AND for headless testability; the kit has no AnimationGroup mock today, so either add one to testkit/ (bump Kit.VERSION, re-vendor to tests/_kit/) or use a driver the kit's fake clock steps. Provide the kit a way to run fades instantly or step them so consumer suites can assert end states. Then the option rows: a LibKa0s-Options-1.0 helper (in the file whose role fits, e.g. OptionsAppearance.lua, with its minor bump) that hands a host the three schema rows for its General > Window tab (C2 labels and tooltips, sliders 0-1 step 0.05, a host-given base path), like the skin picker's rows. Then route every LIBRARY-BUILT standalone window through the fader (DebugLogWindow, ExportWindow, WidgetsCopyWindow, IconBrowserWindow, PerfPanel, SimPanel, any other window the library builds; list what you covered and what you left out with why: Toast and Callout keep their own animations). docs/api entries for every new member.

Gate: tests 0 failed under both clients (default and KA0S_KIT_CLIENT=forever), luacheck 0/0, file cap 1500 lines. Commit as LK-FOLD: ... and LK-FADE: ... (several commits fine). Do NOT tag and do NOT write the release record: a later stage does that. Return the structured result; "api" must be a precise host-facing brief (exact function names, spec fields, how a host wires a toggle, how a suite runs fades instantly, the Options rows helper call), because 21 addon agents will work from it.`,
  { label: 'build:LibKa0s', phase: 'Build', schema: RESULT })

phase('Review')
const review = await agent(`${COMMON}
Repo: ${GIT}LibKa0s, branch ${BR} (checked out). You are an independent reviewer of the commits master..HEAD, which add LK-FOLD (a mode marker in a folded window's title bar, extending lib.Fold) and LK-FADE (LibKa0s#98: gh issue view 98 -R tusharsaxena/LibKa0s). The builder's own brief of the API: ${JSON.stringify(build && build.api)}
Check against the issue, the plan's calls, docs/releasing.md and the repo CLAUDE.md: correctness in the real WoW client (alpha semantics, Show during fade-out reverses from current alpha, resting alpha, the real Hide called after fade-out and never on a frame shown again, a frame hidden by its parent mid-fade, re-entrancy, frames released to a pool mid-fade, combat and secure frames, secret values), taint (no hooks on Blizzard frames), the fold marker's every state (fold/expand/mode on/off while folded, skin switch, no Widgets skin owner), minors bumped for every changed file, majors.lua, kit version and tests/_kit parity with testkit/, docs/api accuracy, tests that would go red without the code, file cap, luacheck. Re-run the gate on both clients. Fix real defects (commit "LK-REV: ..."), then add your review as a git note: git notes --ref=ka0s-review add -m "<verdict + one line per finding>" HEAD. Return the structured result, with "api" the corrected host-facing brief (the builder's, amended by any change you made).`,
  { label: 'review:LibKa0s', phase: 'Review', schema: REVIEW })

const api = (review && review.api) || (build && build.api)

phase('Release')
const [release, standard] = await parallel([
  () => agent(`${COMMON}
Repo: ${GIT}LibKa0s, branch ${BR} (checked out, reviewed). Cut release v1.134.0 on this branch exactly as docs/releasing.md orders it (the CHANGELOG heading dated 2026-12-15, the release record: the automated-test battery bundle, its ANALYSIS, the RESULTS row, release-notes lines, whatever the doc lists; see the v1.133.0 commit 07813e50 for the shape: git show --stat 07813e50). Commit "LK-REL: v1.134.0 ...". Then create the LOCAL annotated tag v1.134.0 on that commit (git tag -a v1.134.0 -m "v1.134.0"). Never push it. Return the structured result (api: repeat the brief below unchanged unless the release changed it).
Brief: ${JSON.stringify(api)}`,
    { label: 'release:LibKa0s', phase: 'Release', schema: RESULT }),
  () => agent(`${COMMON}
Repo: ${GIT}WowAddonStandards (default branch master, clean). Create and check out ${BR}. Follow its CLAUDE.md and its own release procedure (version header in standards/STANDARDS.md, CHANGELOG, index blurbs, context pack NEW_ADDON_CONTEXT.md, playbooks, anti-patterns range, whatever it requires). Fetch first: git fetch origin --tags; if v2.133.0 already exists anywhere, take the next free number. Write the rules for this run, citing LibKa0s v1.134.0 as the binding tag ("from the addon's re-vendor of v1.134.0"):
- options-ui: every addon's General page has a Window tab carrying the three fade rows from the library's rows helper (names and defaults per plan calls C1-C2), stored profile-scoped at additive paths.
- standalone-windows (and wherever HUD displays are governed): every standalone window and every HUD display fades in on show and out on hide through the library's fader; frames toggled per update tick (an aura icon, a row) are not displays; secure frames fade in only (C4); toggles read the logical state (C5); never a hand-rolled fade on a window or display.
- preview-mode's *A minimized window keeps a marker* bullet: the marker is the fold's own mode word (LibKa0s v1.134.0), a hand-built title-bar word is a re-vendor item until then and a finding after.
Library API brief to cite (names only, never copy library docs): ${JSON.stringify(api)}
Commit "STD-FADE: v2.133.0 ..." (or the number you took), then create the LOCAL annotated tag. Never push. Return the structured result; put the version you used in notes[0].`,
    { label: 'standard', phase: 'Release', schema: RESULT }),
])

return { build, review, release, standard, api }
