export const meta = {
  name: 'minimize-rollout-addons',
  description: 'M6: re-vendor LibKa0s v1.133.0 into 21 addons, adopt the minimize mark per the owner rulings, remove title-bar hide settings; review each',
  phases: [{ title: 'Build' }, { title: 'Review' }],
}
const GIT = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const B = `${GIT}/Ka0sAddonsCommonTasks/docs/2026-12-13-ISSUE_BATCH`
const REVENDOR_CMD = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.30.0/commands/wow-revendor-libka0s.md'
const TRAILER = `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JV4dmNNQn34DzuH6sS6Sem`
const ADDONS = [
  { r: 'AbsorbTracker', a: 'AT', min: null },
  { r: 'AuraMaster', a: 'AM', min: null },
  { r: 'BankLedger', a: 'BL', min: 'Bank Ledger window (modules/Browser.lua, marks through B:HeaderMarks: add a minimize option beside lock) and the Current Banking Session window (modules/SessionWindow.lua; its docked test/sim strips hide with the body). Both resizable: the geometry save keeps the expanded height. The Export modal and copy window are carved out.' },
  { r: 'CombatTrail', a: 'CT', min: 'DPS HUD (modules/Hud.lua, Hud_Chrome.lua, header through NS.MakeHeader in core/WidgetsSetup.lua) per D4: it folds to its title band, the docked Combat Sequence drawer hides with the body, and an ATTACHED Race window folds to its band beside it (expanding restores the Hud_Split height split and the Race height match). Race window (modules/RaceWindow.lua, Retail): per D2 its own mark shows only while DETACHED; attached, it follows the HUD. Results window and the detached Combat Sequence window (modules/LogWindow.lua): adopt; the Results chevron is a list/detail toggle whose tips say Fold, so reword its tips so nothing but the minimize mark says fold/minimize. Fight Timeline companion and cast-lane HUDs carved out (D7, no title band).', tb: 'hud.window.titleBar (settings/Hud.lua "Show title bar", defaults/Profile.lua): remove the setting and every code path that hides the bar for the HUD, Race window and Combat Sequence; migrate stored false to the bar shown (drop the key per the repo migration conventions); the dependent "Write Combat Trail in the title bar" row loses its "Needs Show title bar" wording.' },
  { r: 'ConsumableMaster', a: 'CM', min: null },
  { r: 'DropWatcher', a: 'DW', min: 'Main window: migrate its own host minimize onto the stock spec.minimize mark and lib.Fold (btn:SetMinimized), keeping DW-specific work in onFold (closing the Offer panel, the editor and the menu, stopping/starting the ticker, the "n new" count, whatever the current minimize does). Keep the saved minimized state key (no reset for existing profiles). Rolls and Offer panels stay carved out (they close with the fold already). The library minimise/expand art must be in the CLAUDE.md "LibKa0s icons:" declaration.' },
  { r: 'ItemSearch', a: 'IS', min: 'Item Search window (ItemSearchWindow): add spec.minimize beside lock and a Fold with the grip; onFold clears in-progress sizing and stops the search/retry timers repainting a hidden body.' },
  { r: 'KickCD', a: 'KC', min: null },
  { r: 'LibKa0sSkinTester', a: 'ST', min: 'Skin showroom window: adopt the mark and a Fold (fixed size, no resize). The HeaderButtons specimen strip (ST-HB) gains a spec.minimize sample whose click flips btn:SetMinimized so both faces are shown under every skin. Add minimise and expand to the CLAUDE.md "LibKa0s icons:" line so the prune keeps the art.' },
  { r: 'LootHistory', a: 'LH', min: 'History window (Browser, marks through B:MakeTitleMarks, grip in the footer) and the Farm details window: adopt (onFold skips the resize-stop save and table refresh while folded; the Farm panel Details toggle stays tied to IsShown, a fold is not a hide). The Farm panel is UNCHANGED (D5: keeps its fullscreen-enter/exit pair and small view): record it in docs as the standard\'s allowed host-specific compact view. Farm sessions list and toasts carved out.' },
  { r: 'MultiMeters', a: 'MM', min: 'Already adopted (MM-137, 4d19978). Nothing to adopt; keep it working after the re-vendor.', tb: '"Show title bar" (settings/Schema.lua, Schema_Compose.lua TITLE_BAR_NEEDS, Header > Title bar): remove the setting; the title strip always draws; migrate stored false to shown with a schema migration step per the repo conventions; every row that said "Needs Show title bar" loses that wording and its disabled-when-off logic; collapsedHeight\'s no-band fallback may become dead: remove dead code.' },
  { r: 'OutfitterReborn', a: 'OR', min: 'Outfit bar (OutfitterRebornBar, D8): adopt the mark and a Fold; it folds to its "Outfits" band (Bar.HeaderHeight plus the test strip); onFold re-lays via Bar_Layout; the mark hooks HoverIn/HoverOut like the other marks (Bar_Chrome.lua). The outfit WINDOW gets no mark (D2: always docked to the character sheet; its test-mode standalone placement is a preview, leave it without).' },
  { r: 'PanelMaster', a: 'PM', min: null },
  { r: 'PartyFrameEnhanced', a: 'PFE', min: null },
  { r: 'PremadeGroupsFilterExtension', a: 'PGFE', min: 'D1 B: the filter panel KEEPS its own chevron collapse (it mirrors PGF\'s dialog). Nothing to adopt; record in docs that the panel is the standard\'s docked/host-matching case.' },
  { r: 'PrettyChat', a: 'PC', min: null },
  { r: 'QuickComms', a: 'QC', min: 'Comms Pad (D1 B): replace the "-" word collapse extra with HeaderButtons\' stock spec.minimize mark (btn:SetMinimized for face and tips); KEEP the pad\'s own collapse logic (protected root, PL.Compute height by growth edge, its state handling) rather than lib.Fold. The Preview as... selector and the Comms Dial are carved out.' },
  { r: 'RangeMaster', a: 'RM', min: null },
  { r: 'CharacterLedger', a: 'CL', min: 'Family windows (Professions and the other per-family windows): adopt with spec.secure = true (SecureOverlay buttons over rows: refuse in combat, run SecureOverlay:Sync in onFold to disarm hidden rows\' overlays). Journal: adopt (never save the size while folded). C.TitleMarks passes spec.minimize through (and its plainMarks fallback gets an equivalent). Detached block windows and merged windows (D1 B): their collapse chevron / Collapse all becomes the stock minimise/expand mark face (btn:SetMinimized), KEEPING the existing collapse logic and the Blocks collapsed state. Waypoint arrow and toasts carved out.', tb: 'Title band (settings/Layout.lua, On hover / Never): remove the setting; detached windows always show their band and marks; migrate stored values to always shown; remove the hide-on-hover and never paths and the drag-the-whole-window-when-hidden path if it becomes dead.' },
  { r: 'TradeCraft', a: 'TC', min: 'Shopping List (TreeChrome.Build accepts spec.minimize and exposes body/actions/footer as the fold body; the height from rows respects the fold) and Tracker (D8, folds to its band; height from HeightFor so use resize=false and re-lay in onFold, or teach HeightFor). Recipe Tree (D2, D6): the mark shows only while FLOATING (hidden while docked to ProfessionsFrame); the existing details "fold" chevron stays, its tips become "Hide details" / "Show details". Mats bar and flyout carved out. Add minimise and expand to the icons declaration.' },
  { r: 'WhatGroup', a: 'WG', min: null },
]
const RULES = `
Rules: repo ${GIT}/<repo> on branch feat/2026-12-13-issue-batch (git status first; if not on it or dirty, stop and report). Follow the repo's CLAUDE.md: green gate (~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua, plus KA0S_KIT_CLIENT=forever for addons whose roster Clients include Forever; ~/.claude/dev-copilot/bin/ka0s-bounded luacheck . 0/0; 1500-line cap), docs, US English. Commit only: never push, merge, tag, or write GitHub. Keep CRLF where .gitattributes declares it (new or rewritten files: rm <path> && git checkout -- <path> after commit fixes LF; the eol test must pass at the final commit). Never wait on pgrep -f. Never mark a smoke check passed. Commit messages end with:
${TRAILER}`
function buildPrompt(x) {
  let p = `Repo: ${x.r}. Read ${B}/M6_MINIMIZE_ROLLOUT.md first (the owner's rulings D1-D9 and the rule), and the standard's new rule in ${GIT}/WowAddonStandards (branch feat/2026-12-13-issue-batch, standalone-windows, item STD-31).

STEP 1, commit "RV133-${x.a}: re-vendor LibKa0s v1.133.0": re-vendor LibKa0s from the LOCAL tag v1.133.0 of ${GIT}/LibKa0s (git -C ${GIT}/LibKa0s archive v1.133.0), following the procedure in ${REVENDOR_CMD} with NO owner interview (copy libs/LibKa0s and tests/_kit whole, roll the CLAUDE.md provenance line, keep or update the "LibKa0s icons:" declaration and run the tag's tools/prune-icons.lua, README icon credits, the docs/revendor/<date>-v1.133.0/ bundle with date 2026-12-14). The delta from v1.132.0 is LK-139 (the debug console's minimise mark and fold); no adoption interview, just note it. Known consumer test re-pins from LK-139: the console title bar is now Copy|Clear|minimize|settings|close (BankLedger and PanelMaster tests/test_libka0s.lua: Clear -54 to -78, Copy -78 to -102), and DebugLogWindow minor 5 to 6 (LootHistory tests/test_libka0s_releases.lua). Fix any similar pin in this repo the same way.
`
  if (x.min) p += `
STEP 2, commit(s) "MIN-${x.a}: ...": ${x.min}
For every adopting surface: the stock HeaderButtons spec.minimize mark and one lib.Fold (WidgetsHeader, see libs/LibKa0s/WidgetsHeader.lua and MultiMeters' modules/Window_Placement.lua BuildFold as the reference adopter, including its lesson: do NOT fold:Attach the mark if the host repaints its marks on every config pass; turn the face only on a state change); folded state stored in the profile like Lock (a new schema row/default per the repo's conventions; existing profiles start expanded); a fold never changes the saved size or position; secure children -> spec.secure. Characterization tests first (fold/expand, persisted state, saved geometry untouched, grip hidden, combat refusal where secure), then the change. Smoke rows in docs/smoke-tests.md (empty Result), docs (module map, README usage, schema docs).
`
  if (x.tb) p += `
STEP 3, commit "TB-${x.a}: the title bar can no longer be hidden": owner ruling D3 ("I never want the title bar to be hidden"): ${x.tb} Tests (including the migration), smoke rows, docs, locale cleanup.
`
  if (!x.min && !x.tb) p += `
No adoption here: the survey carved this addon's surfaces out (HUDs with no title band, popups, confirms) or it has none. After the re-vendor, if docs list the addon's windows against the standard's window rules, add one line saying which carve-out applies (from M6_MINIMIZE_ROLLOUT.md), in the same commit.
`
  return p + RULES.replace('<repo>', x.r) + `
Return: commits (hash + subject), gate totals per client, smoke rows added, open questions.`
}
const reviewPrompt = (x, built) => `Independent review of the M6 commits (subjects starting RV133-${x.a}, MIN-${x.a}, TB-${x.a}) in ${GIT}/${x.r} on feat/2026-12-13-issue-batch. Builder's report: ${String(built).slice(0, 3000)}
The task was:
${buildPrompt(x)}
Check adversarially: libs/LibKa0s and tests/_kit equal git -C ${GIT}/LibKa0s archive v1.133.0 (minus the declared icon prune); the rulings are met exactly (D1-D9); fold persistence, saved geometry, combat/secure handling, taint, Forever API gaps, migrations, tests failing without the change, smoke rows, docs, US English; re-run the full gate yourself on every client. Fix confirmed defects with commits "${x.a}-M6REV: ...". Record a review note: git notes --ref=ka0s-review add -f -m "<verdict, findings, gate numbers>" HEAD. Return verdict, findings, final gate totals per client, the M6 commits, smoke rows added.`
const res = await pipeline(ADDONS,
  x => agent(buildPrompt(x), { label: `build:${x.a}`, phase: 'Build' }),
  (built, x) => agent(reviewPrompt(x, built), { label: `review:${x.a}`, phase: 'Review' }).then(r => ({ addon: x.r, built, review: r })))
return res
