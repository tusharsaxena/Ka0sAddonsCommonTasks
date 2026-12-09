export const meta = {
  name: 'addon-polish-p7-report',
  description: 'P7: run report, owner smoke list, side-findings summary for the 2026-12-09 addon polish run',
  phases: [ { title: 'Gather' }, { title: 'Write' }, { title: 'Check' } ],
}
const G = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const RUN = `${G}/Ka0sAddonsCommonTasks/docs/2026-12-09-ADDON_POLISH`
const BR = 'feat/2026-12-09-addon-polish'
const TRAILER = `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JV4dmLMf5AzabPNLFwCrV4`
const ADDONS = ['AbsorbTracker','AuraMaster','BankLedger','CombatTrail','ConsumableMaster','DropWatcher','ItemSearch','KickCD','LootHistory','MultiMeters','OutfitterReborn','PanelMaster','PartyFrameEnhanced','PremadeGroupsFilterExtension','PrettyChat','QuickComms','RangeMaster','CharacterLedger','TradeCraft','WhatGroup']
const GATHER = { type: 'object', properties: {
  repo: { type: 'string' },
  commits: { type: 'number' }, tests: { type: 'string', description: 'final headless counts per client, from the newest docs/automated-tests bundle' },
  settings: { type: 'string', description: 'player-facing summary of the settings rework (what moved where), 2-4 sentences' },
  testsim: { type: 'string', description: 'what the test/sim audit fixed, 2-3 sentences' },
  revendor: { type: 'string', description: 'library features adopted at v1.130.0 and gap items closed, 1-3 sentences' },
  readme: { type: 'string', description: 'what the README refresh changed (Unreleased row / new AuraMaster-shaped page)' },
  smoke: { type: 'array', items: { type: 'string' }, description: 'every smoke row added or amended since base that is owed (Result blank): "<ID>: <one-line what to check in game>"' },
  sideFindings: { type: 'array', items: { type: 'string' }, description: 'rows of plan-data/side-findings/<repo>.md, condensed' },
  ownerChecks: { type: 'array', items: { type: 'string' }, description: 'anything the bundles or commits say needs the owner (in-game confirmation, a decision deferred, a probe)' } },
  required: ['repo','commits','tests','settings','testsim','revendor','readme','smoke','sideFindings','ownerChecks'] }

phase('Gather')
const per = await pipeline(ADDONS, (repo) => agent(`Read-only. Summarize the 2026-12-09 addon-polish run in ${G}/${repo} on ${BR}: commits since $(awk '$1=="${repo}"{print $2}' ${RUN}/plan-data/base.tsv) (SR: settings rework, TS: test/sim, LG: re-vendor + gap items, SD:/RM: docs and README, AT: automated tests), the bundles docs/settings-rework/2026-12-09/, docs/test-sim/2026-12-09/, docs/revendor/ (newest), docs/automated-tests/ (newest), docs/smoke-tests.md (rows added or amended since base whose Result is blank: use git diff base..HEAD -- docs/smoke-tests.md), and ${RUN}/plan-data/side-findings/${repo}.md if it exists. Write for the owner: outcomes, not mechanics.`, { label: `gather:${repo}`, phase: 'Gather', schema: GATHER }))

phase('Write')
const ok = per.filter(Boolean)
const w = await agent(`Write the 2026-12-09 addon-polish run's final record in ${RUN} (LF, US English, plain owner-facing prose). Read 00_PLAN.md, checkpoints.tsv, GAPS.md and STATUS.md there first. Files:
1. 99_REPORT.md: what was asked (00_PLAN's request), what was delivered per milestone (P1 dev-copilot 2.14.0 command; P2 settings rework; P3 test/sim; P4 standard v2.129.0, LibKa0s v1.130.0 released and re-vendored, gap triage numbers; P5 docs and READMEs; P6 automated-test bundles), a per-addon table (commits, tests, one line each for settings / test-sim / revendor / README), what was declined and why (GAPS.md declines), process notes (the blocked-check flaw and its fix, the agent push block: pushes done by the lead), what is NOT merged yet and the finalize order from RESUME.md, and what the owner owes.
2. SMOKE.md: the in-game smoke checks owed, grouped by addon, each "- [ ] <ID>: <what to check>" pointing to that addon's docs/smoke-tests.md.
3. SIDE_FINDINGS.md: every side finding by addon (id, finding, file:line, severity), most severe first within each addon, with a note that none were filed on GitHub per the run's ruling.
4. OWNER_CHECKS.md: decisions and confirmations only the owner can make, including the DECLINES.md review owed from the 2026-12-08 sweep, the merge go-ahead, and per-addon owner checks.
Data (JSON): ${JSON.stringify(ok)}
Then in ${G}/Ka0sAddonsCommonTasks on ${BR} (never switch or push): git add those four files and commit "AP-P7: run report, smoke list, side findings, owner checks" ending with:\n${TRAILER}`, { label: 'write', phase: 'Write' })

phase('Check')
const c = await agent(`Independent check of ${RUN}/99_REPORT.md, SMOKE.md, SIDE_FINDINGS.md and OWNER_CHECKS.md (newest commit in ${G}/Ka0sAddonsCommonTasks). Spot-check ten claims against the repos (a version, a test count, a moved setting, a smoke row id, a side finding's file:line). Report any false claim. Do not modify anything.`, { label: 'check', phase: 'Check', schema: { type: 'object', properties: { verdict: { type: 'string', enum: ['pass','fail'] }, problems: { type: 'array', items: { type: 'string' } } }, required: ['verdict','problems'] } })
return { gathered: ok.length, write: w, check: c }
