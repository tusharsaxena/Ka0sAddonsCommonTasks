export const meta = {
  name: 'addon-polish-p2-p3-resume',
  description: 'Resume P2/P3 for the 12 addons that stopped: approve open decisions, finish execute, SR review, then test/sim audit+fix+review',
  phases: [ { title: 'Settings' }, { title: 'TestSim' } ],
}
const G = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const RUN = `${G}/Ka0sAddonsCommonTasks/docs/2026-12-09-ADDON_POLISH`
const BR = 'feat/2026-12-09-addon-polish'
const DATE = '2026-12-09'
const SR_CMD = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.13.1/commands/wow-settings-rework.md'
const TS_CMD = `${G}/dev-copilot/commands/wow-test-sim-mode-data.md`
const TRAILER = `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JV4dmLMf5AzabPNLFwCrV4`
const START = {
  DropWatcher: 'approve', CombatTrail: 'approve', OutfitterReborn: 'approve', AbsorbTracker: 'approve', TradeCraft: 'approve', WhatGroup: 'approve', PremadeGroupsFilterExtension: 'approve',
  AuraMaster: 'finish', RangeMaster: 'finish', CharacterLedger: 'finish',
  ConsumableMaster: 'srreview-fix',
  QuickComms: 'tsfix', PanelMaster: 'tsfix',
}
const REPOS = Object.keys(START)
const OUT = { type: 'object', properties: { repo: { type: 'string' }, commits: { type: 'array', items: { type: 'string' } }, gate: { type: 'string' }, notes: { type: 'string' }, hardStop: { type: 'boolean', description: 'true ONLY if you could not finish because of a real failure (red gate you cannot fix, dirty tree you did not make, missing prerequisite). Waiting for approval is NOT a hard stop in this run: the lead approves.' }, stopReason: { type: 'string' } }, required: ['repo','commits','gate','notes','hardStop','stopReason'] }
const APPROVE = { type: 'object', properties: { decision: { type: 'string', enum: ['approve','approve-amended','no-change'] }, answers: { type: 'array', items: { type: 'string' }, description: 'one line per open decision in the proposal (D1.., Q1..), with your answer' }, amendments: { type: 'array', items: { type: 'string' } }, commit: { type: 'string' } }, required: ['decision','answers','amendments','commit'] }
const REV = { type: 'object', properties: { verdict: { type: 'string', enum: ['pass','fail'] }, problems: { type: 'array', items: { type: 'string' } }, gate: { type: 'string' } }, required: ['verdict','problems','gate'] }
const RULINGS = `Run-lead rulings that bind you:
(a) The lead approves on the owner's behalf. Never stop to wait for owner approval.
(b) This run makes NO GitHub writes. Any side finding that an approval or amendment asks to file as an issue goes, with evidence, as a row in ${RUN}/plan-data/side-findings/<repo>.md (create it, LF, no header) in the form "| <repo> | <id> | <finding> | <file:line> | <severity> |". That counts as done.
(c) A LibKa0s or standard gap goes as a row in ${RUN}/plan-data/gaps/<repo>.md ("| <repo> | library or standard | <gap> | <evidence> | SR or TS |"). Do everything that does not depend on it now. P4 handles the gap.`
const FENCES = (repo) => `Fences: work only in ${G}/${repo} on branch ${BR}, which is already checked out; never create or switch branches. Start EVERY Bash call with \`cd ${G}/${repo} && \`. Never push, merge, tag, reset --hard, checkout . or stash. Never hand-edit libs/ or tests/_kit/. Never edit frozen bundles. Never fill a smoke Result:. No version bump. Gate before EVERY commit, run in the FOREGROUND: ~/.claude/dev-copilot/bin/ka0s-bounded luacheck . = 0/0; ~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua green, plus KA0S_KIT_CLIENT=forever where CLAUDE.md names it; the 1500-line cap; test-cases.md and the badge when the count moves; eol per git check-attr. End every commit with:\n${TRAILER}\n${RULINGS.replaceAll('<repo>', repo)}`

const loop = async (repo, tag, phaseName, reviewPrompt, repairPrompt) => {
  let rev = null, repairs = 0
  for (let n = 1; n <= 3; n++) {
    rev = await agent(reviewPrompt(n), { label: `${tag}-review:${repo}:${n}`, phase: phaseName, schema: REV })
    if (!rev || rev.verdict === 'pass' || n === 3) break
    repairs++
    await agent(repairPrompt(rev), { label: `${tag}-repair:${repo}:${repairs}`, phase: phaseName, schema: OUT })
  }
  return { rev, repairs }
}
const srReview = (repo) => (n) => `Independent reviewer, settings rework, ${G}/${repo} on ${BR}. You did not write this. Commits: the SR: ones in \`git log --format='%h %s' $(awk '$1=="${repo}"{print $2}' ${RUN}/plan-data/base.tsv)..HEAD\`. Read docs/settings-rework/${DATE}/ (the proposal and APPROVAL.md). Check:
(1) The executed layout matches the approval, its answers and its amendments. If the decision was no-change, nothing moved. An item deferred to a recorded gap row (${RUN}/plan-data/gaps/${repo}.md), or a side finding recorded in ${RUN}/plan-data/side-findings/${repo}.md, counts as handled.
(2) No schema path moved.
(3) Every moved row is reachable, with real tests.
(4) Docs and smoke rows are in step.
(5) It complies with options-ui.
(6) Re-run the gate in the foreground.
Do not modify anything. If pass: \`git notes --ref=ka0s-review add -f -m "SR review: pass" HEAD\`.`
const srRepair = (repo) => (rev) => `Repair the settings rework in ${G}/${repo} per this independent review:\n${JSON.stringify(rev.problems, null, 1)}\nReviewer's gate: ${rev.gate}\nCommit subjects start "SR: fix ...".\n${FENCES(repo)}`

const tsTrack = async (repo, skipAudit) => {
  if (!skipAudit) {
    const a = await agent(`Run /dev-copilot:wow-test-sim-mode-data Phase 1 and Phase 2a (audit and propose) in ${G}/${repo}, following ${TS_CMD} exactly. It is unreleased: read it from that path. Today is ${DATE}. Commit the bundle as "TS: test and sim mode audit ${DATE}". Stopping after the proposal is expected; it is not a hard stop.\n${FENCES(repo)}`, { label: `ts-audit:${repo}`, phase: 'TestSim', schema: OUT })
    if (!a || a.hardStop) return { tsStop: a && a.stopReason }
  }
  const f = await agent(`Run /dev-copilot:wow-test-sim-mode-data Phase 2b (execute) in ${G}/${repo}, following ${TS_CMD}. The audit bundle is docs/test-sim/${DATE}/. The run lead approves its fix list on the owner's behalf: record that approval in the bundle as the command describes, and answer any open decision it lists with your best judgment, recorded there. Drop an item only if it is wrong or not worth its cost, and record why. Implement the rest: data and scenarios, characterization tests first, smoke rows (Result blank) and docs. Commit subjects start "TS: ".\n${FENCES(repo)}`, { label: `ts-fix:${repo}`, phase: 'TestSim', schema: OUT })
  if (!f || f.hardStop) return { tsStop: f && f.stopReason }
  const l = await loop(repo, 'ts', 'TestSim',
    (n) => `Independent reviewer, test and sim mode work, ${G}/${repo} on ${BR}. The command is ${TS_CMD}; the bundle is docs/test-sim/${DATE}/; the commits are the TS: ones since $(awk '$1=="${repo}"{print $2}' ${RUN}/plan-data/base.tsv). Check:
(1) The audit is truthful: spot-check its coverage matrix against the real features.
(2) Every fix item is implemented, or dropped with a sound reason; a recorded gap row counts as handled.
(3) The new data and scenarios render what they claim, and their tests are real.
(4) Preview and sim never write SavedVariables or leak into live state (preview-mode).
(5) Smoke rows and docs are in step.
(6) Re-run the gate in the foreground.
Do not modify anything. If pass: \`git notes --ref=ka0s-review add -f -m "TS review: pass" HEAD\`.`,
    (rev) => `Repair the test and sim mode work in ${G}/${repo} per this independent review:\n${JSON.stringify(rev.problems, null, 1)}\nReviewer's gate: ${rev.gate}\nCommit subjects start "TS: fix ...".\n${FENCES(repo)}`)
  return { ts: l.rev, tsRepairs: l.repairs }
}

const results = await pipeline(REPOS, async (repo) => {
  const s = START[repo]
  const out = { repo, start: s }
  if (s === 'tsfix') { Object.assign(out, await tsTrack(repo, true)); return out }
  if (s === 'approve') {
    const a = await agent(`You are the run lead's delegate, approving a settings-rework proposal on the owner's behalf (owner ruling). Repo ${G}/${repo}; the proposal is in docs/settings-rework/${DATE}/. Read it, the addon's settings code, and the standard's options-ui (${G}/WowAddonStandards/standards/standards/options-ui.md and its neighbors). Answer EVERY open decision the proposal lists (D1.., Q1.. and the side findings): make each call with a reason, as a demanding owner would. Do not punt back to the owner. Then decide "approve", "approve-amended" (concrete amendments) or "no-change" (nothing should move; a fine answer when the layout is already good). Never ask for a GitHub issue: a side finding worth keeping goes to ${RUN}/plan-data/side-findings/${repo}.md per ruling (b). Write APPROVAL.md in the bundle (follow its eol) with the decision, every answer, the amendments and the reasons, and commit "SR: lead approval (<decision>)". Start Bash calls with \`cd ${G}/${repo} && \`. End the commit with:\n${TRAILER}\nNever push.`, { label: `sr-approve:${repo}`, phase: 'Settings', schema: APPROVE })
    if (!a) return out
    out.approval = a.decision
    if (a.decision !== 'no-change') {
      const e = await agent(`Run /dev-copilot:wow-settings-rework Phase 2b (execute) in ${G}/${repo}, following ${SR_CMD}. docs/settings-rework/${DATE}/APPROVAL.md approves the proposal (decision ${a.decision}), with answers ${JSON.stringify(a.answers)} and amendments ${JSON.stringify(a.amendments)}. Apply all of them. Keep every schema path. Update tests, docs and smoke rows behind the gate, and keep the 03_PLAN ledger. Do not create a branch. Commit subjects start "SR: ".\n${FENCES(repo)}`, { label: `sr-execute:${repo}`, phase: 'Settings', schema: OUT })
      if (!e || e.hardStop) { out.stop = e && e.stopReason; return out }
    }
  } else if (s === 'finish') {
    const e = await agent(`Finish /dev-copilot:wow-settings-rework Phase 2b in ${G}/${repo} (following ${SR_CMD}). The approved proposal and APPROVAL.md are in docs/settings-rework/${DATE}/. An earlier executor stopped before finishing; its SR: commits are in git log since $(awk '$1=="${repo}"{print $2}' ${RUN}/plan-data/base.tsv). Compare the 03_PLAN ledger and the approval with what is committed, and do what is left. An amendment that asked for a GitHub issue is satisfied by a side-findings row, per ruling (b). An item that needs a LibKa0s change is satisfied by a gap row, per ruling (c); check whether one exists before adding one. Commit subjects start "SR: ".\n${FENCES(repo)}`, { label: `sr-finish:${repo}`, phase: 'Settings', schema: OUT })
    if (!e || e.hardStop) { out.stop = e && e.stopReason; return out }
  } else if (s === 'srreview-fix') {
    await agent(`Repair the settings rework in ${G}/${repo} per the last independent review: "docs/smoke-tests.md PANEL-33 still quotes the old Master scale / Master opacity tooltip endings ('Multiplies the Macro Bar page's Bar scale.' / '...Bar opacity and Faded opacity.'). Commit 5214987 (D-7) changed them to 'Multiplies Bar scale (Macro Bar > Layout).' and 'Multiplies Bar opacity and Faded opacity (Macro Bar > General).', and tests/test_settings_layout.lua:72-74 pins the new text. Add an amendment note to PANEL-33 giving today's wording and pointing to BAR-50, the way BAR-36 has one, and name PANEL-33 in the 'Owed from the settings rework' paragraph." Then re-check every other smoke row the rework touched for the same drift. Commit "SR: fix ...".\n${FENCES(repo)}`, { label: `sr-repair:${repo}`, phase: 'Settings', schema: OUT })
  }
  const l = await loop(repo, 'sr', 'Settings', srReview(repo), srRepair(repo))
  out.sr = l.rev && l.rev.verdict; out.srRepairs = l.repairs
  if (!l.rev || l.rev.verdict !== 'pass') { out.srProblems = l.rev && l.rev.problems; return out }
  Object.assign(out, await tsTrack(repo, false))
  return out
})
return results.map((r, i) => r ? { repo: r.repo, start: r.start, approval: r.approval || '', sr: r.sr || '', srRepairs: r.srRepairs || 0, ts: r.ts ? r.ts.verdict : '', tsRepairs: r.tsRepairs || 0, stop: r.stop || r.tsStop || '', problems: (r.srProblems || (r.ts && r.ts.verdict === 'fail' ? r.ts.problems : []) || []).slice(0, 5) } : { repo: REPOS[i], dead: true })
