export const meta = {
  name: 'addon-polish-p4-followup',
  description: 'P4 follow-up: G-48 in standard v2.129.0; re-vendor LibKa0s v1.130.0 and standard v2.129.0 into 20 addons and close each addon consumer items from GAPS.md, reviewed',
  phases: [ { title: 'Standard' }, { title: 'Addons' } ],
}
const G = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const RUN = `${G}/Ka0sAddonsCommonTasks/docs/2026-12-09-ADDON_POLISH`
const GAPS = `${RUN}/GAPS.md`
const BR = 'feat/2026-12-09-addon-polish'
const CMD = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.13.1/commands'
const TRAILER = `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JV4dmLMf5AzabPNLFwCrV4`
const ADDONS = ['AbsorbTracker','AuraMaster','BankLedger','CombatTrail','ConsumableMaster','DropWatcher','ItemSearch','KickCD','LootHistory','MultiMeters','OutfitterReborn','PanelMaster','PartyFrameEnhanced','PremadeGroupsFilterExtension','PrettyChat','QuickComms','RangeMaster','CharacterLedger','TradeCraft','WhatGroup']
const OUT = { type: 'object', properties: { commits: { type: 'array', items: { type: 'string' } }, gate: { type: 'string' }, notes: { type: 'string' }, hardStop: { type: 'boolean', description: 'true ONLY for a real failure you cannot fix (red gate, foreign dirty tree, missing prerequisite)' }, stopReason: { type: 'string' } }, required: ['commits','gate','notes','hardStop','stopReason'] }
const REV = { type: 'object', properties: { verdict: { type: 'string', enum: ['pass','fail'] }, problems: { type: 'array', items: { type: 'string' } }, gate: { type: 'string' } }, required: ['verdict','problems','gate'] }
const STD_FENCE = `Work only in ${G}/WowAddonStandards on branch ${BR} (already checked out; never switch, push, merge or tag). Start every Bash call with \`cd ${G}/WowAddonStandards && \`. Follow that repo's CLAUDE.md editing rules. \`bash scripts/check-standard.sh\` must exit 0 before every commit. End every commit with:\n${TRAILER}`
const FENCES = (repo) => `Fences: work only in ${G}/${repo} on branch ${BR}, already checked out; never create or switch branches. Start EVERY Bash call with \`cd ${G}/${repo} && \`. Never push, merge, tag, reset --hard, checkout . or stash. Never hand-edit libs/ or tests/_kit/ beyond the whole-folder re-vendor copy. Never edit frozen bundles. Never fill a smoke Result:. No addon version bump. This run makes NO GitHub writes: a decline or follow-up the command would file as an issue goes as a row in ${RUN}/plan-data/side-findings/${repo}.md ("| ${repo} | <id> | <finding> | <file:line> | <severity> |"). Gate before EVERY commit, in the FOREGROUND: ~/.claude/dev-copilot/bin/ka0s-bounded luacheck . = 0/0; ~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua green, plus KA0S_KIT_CLIENT=forever where CLAUDE.md names it; the 1500-line cap; test-cases.md and the badge when the count moves; eol per git check-attr. End every commit with:\n${TRAILER}`

const loop = async (tag, phaseName, reviewPrompt, repairPrompt) => {
  let rev = null, repairs = 0
  for (let n = 1; n <= 3; n++) {
    rev = await agent(reviewPrompt(n), { label: `${tag}-review:${n}`, phase: phaseName, schema: REV })
    if (!rev || rev.verdict === 'pass' || n === 3) break
    repairs++
    await agent(repairPrompt(rev), { label: `${tag}-repair:${repairs}`, phase: phaseName, schema: OUT })
  }
  return { rev, repairs }
}

const standard = async () => {
  const r = await agent(`Fix gap G-48 in the Ka0s WoW Addon Standard v2.129.0 (already on ${BR}, unreleased, so this extends the v2.129.0 changelog entry; no new version). G-48 is in the "Late rows" table at the end of ${GAPS}, and the row's full text is in ${RUN}/plan-data/gaps/AbsorbTracker.md. preview-mode's simulator MUST refuse "while test mode is on", yet under the unlock-is-preview Exception the unlocked view IS the test mode, while preview-mode's strip-docking bullet describes a sim strip beside a shown drag handle. Read preview-mode and options-ui-§15 as they stand, decide the coherent rule (for example: under the Exception, an unlocked display is the test mode, so the simulator refuses while unlocked and the docking bullet describes a locked display's handle, or the reverse), write it, ripple it (EXECUTIVE_SUMMARY, NEW_ADDON_CONTEXT, anti-patterns if touched), and add G-48 to the v2.129.0 changelog entry. Commit "STD-129: G-48 simulator refusal under the unlock-is-preview exception". Then, as a second commit "STD-129: library-stack-§7 rows at LibKa0s v1.130.0": the v2.129.0 entry promised that library-stack-§7's Options, Sim and Callout rows take v1.130.0's minors once it is tagged, and it now is (tag v1.130.0, ${G}/LibKa0s on ${BR}). Update those rows (standards/standards/library-stack.md around lines 104, 112, 115) and any other row whose minor v1.130.0 moved (Options 41, OptionsCompose 22, OptionsComposeMaster 2, OptionsHeader 2, OptionsWidgets 48, OptionsFlow 4, Sim 8, SimPanel 13, SimPanelRender 6, Callout 8, WaypointArrow 4, kit 73: verify each against the library's CHANGELOG v1.130.0 versions line and the files), and drop the "Not taken here" deferral sentence from the changelog entry.\n${STD_FENCE}`, { label: 'std-g48', phase: 'Standard', schema: OUT })
  if (!r || r.hardStop) return { stop: r && r.stopReason }
  const l = await loop('std-g48', 'Standard',
    (n) => `Independent reviewer of the G-48 commit in ${G}/WowAddonStandards on ${BR} (the newest STD-129 commit; G-48 is in ${GAPS}'s "Late rows"). Check the rule is coherent with the rest of preview-mode and options-ui-§15, the ripple, refs and LF, and run \`bash scripts/check-standard.sh\`. Do not modify anything. If pass: \`git notes --ref=ka0s-review add -f -m "STD review: pass" HEAD\`.`,
    (rev) => `Repair the G-48 change per this review:\n${JSON.stringify(rev.problems, null, 1)}\nCommit "STD-129: G-48 review fixes".\n${STD_FENCE}`)
  if (!l.rev || l.rev.verdict !== 'pass') return { g48: l.rev && l.rev.verdict, problems: l.rev && l.rev.problems }
  const p = await agent(`In ${G}/WowAddonStandards run \`bash scripts/check-standard.sh\` (must exit 0), then \`git push origin ${BR} refs/notes/ka0s-review\` and report the pushed head. Change nothing else.`, { label: 'std-push', phase: 'Standard', schema: OUT })
  return { g48: 'pass', pushed: p && p.notes }
}

const addon = async (repo) => {
  const v = await agent(`Re-vendor LibKa0s v1.130.0 into ${G}/${repo}, following ${CMD}/wow-revendor-libka0s.md exactly (its frozen docs/revendor/ bundle, provenance line, icon declaration and prune, delta report). Run-lead rulings for its adoption interview (no owner is present; you decide as a demanding owner would): ADOPT every candidate that ${GAPS} names for ${repo} in a consumer list (search the file for "${repo}"), plus any other candidate whose value clearly beats its cost; decline the rest with a reason in the bundle (and a side-findings row only if it is worth tracking). Contract changes under unchanged signatures are adoption blockers you must resolve now (re-pin minors, KIT_VERSION 73, the Skin facade, etc.). One commit per adopted candidate, after the re-vendor commit. Commit subjects start "LG: ".\n${FENCES(repo)}`, { label: `revendor:${repo}`, phase: 'Addons', schema: OUT })
  if (!v || v.hardStop) return { repo, stop: v && v.stopReason }
  const c = await agent(`Close ${repo}'s remaining consumer items from the 2026-12-09 gap triage in ${G}/${repo}. Read every cluster in ${GAPS} whose consumer list or member rows name ${repo} (search for "${repo}"), including the "Late rows" table. For each: do what its consumer note says now that standard v2.129.0 and LibKa0s v1.130.0 exist (close a deferred item, rewrite a doc row that copied stale library text, delete a deviation row the new rule makes moot, cite the new section in a proposal or fix list, implement an addon-side fix such as G-27 for MultiMeters or G-40's flat per-feed ReorderList for CharacterLedger's deferred SF-2), or record why nothing is owed. Items the re-vendor already adopted count as done. Then run ${CMD}/wow-revendor-standards.md for this repo alone, so its three-place standards reference reads v2.129.0. Standard v2.129.0 is not on master yet: wherever that command sets RAW, use RAW=https://raw.githubusercontent.com/tusharsaxena/WowAddonStandards/${BR} (the pushed run branch) instead of master, and confirm the fetched STANDARDS.md says v2.129.0. Record the per-item outcome in docs/test-sim/2026-12-09/ or docs/settings-rework/2026-12-09/ only where those bundles are not frozen yet; otherwise in the revendor bundle's notes. Commit subjects start "LG: ".\n${FENCES(repo)}`, { label: `consume:${repo}`, phase: 'Addons', schema: OUT })
  if (!c || c.hardStop) return { repo, stop: c && c.stopReason }
  const l = await loop(`lg:${repo}`, 'Addons',
    (n) => `Independent reviewer, P4 follow-up in ${G}/${repo} on ${BR}: the LG: commits since $(awk '$1=="${repo}"{print $2}' ${RUN}/plan-data/base.tsv). You did not write them. Check: (1) libs/LibKa0s/ and tests/_kit/ are byte-for-byte the v1.130.0 tag's payloads (\`diff -r --strip-trailing-cr\` against \`git -C ${G}/LibKa0s archive v1.130.0\` extracted to a temp dir, or the tag checkout's folders), and the provenance line names v1.130.0; (2) every adopted candidate works and is tested, every decline has a reason; (3) every GAPS.md consumer item naming ${repo} is closed or explained; (4) the standards reference reads v2.129.0 in all three places; (5) docs and smoke rows are in step; (6) re-run the gate in the foreground. Do not modify anything. If pass: \`git notes --ref=ka0s-review add -f -m "LG review: pass" HEAD\`.`,
    (rev) => `Repair the P4 follow-up in ${G}/${repo} per this independent review:\n${JSON.stringify(rev.problems, null, 1)}\nReviewer's gate: ${rev.gate}\nCommit subjects start "LG: fix ...".\n${FENCES(repo)}`)
  return { repo, lg: l.rev && l.rev.verdict, repairs: l.repairs, problems: l.rev && l.rev.verdict !== 'pass' ? l.rev.problems : [] }
}

const s = await standard()
if (!s || s.g48 !== 'pass') return { standard: s, addons: [] }
const addons = await pipeline(ADDONS, addon)
return { standard: s, addons }
