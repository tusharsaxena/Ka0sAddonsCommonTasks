export const meta = {
  name: 'addon-polish-p1-p3',
  description: 'P1: author /dev-copilot:wow-test-sim-mode-data; P2: settings rework per addon (propose, lead approval, execute, review); P3: test/sim mode audit+fix per addon with the new command (review)',
  phases: [
    { title: 'Skill', detail: 'author + review the new plugin command' },
    { title: 'Settings', detail: 'per addon: propose, approve, execute, review' },
    { title: 'TestSim', detail: 'per addon: audit, fix, review' },
  ],
}
const G = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const RUN = `${G}/Ka0sAddonsCommonTasks/docs/2026-12-09-ADDON_POLISH`
const BR = 'feat/2026-12-09-addon-polish'
const DATE = '2026-12-09'
const SR_CMD = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.13.1/commands/wow-settings-rework.md'
const TS_CMD = `${G}/dev-copilot/commands/wow-test-sim-mode-data.md`
const TRAILER = `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JV4dmLMf5AzabPNLFwCrV4`
const REPOS = ['LootHistory','AuraMaster','QuickComms','DropWatcher','MultiMeters','CombatTrail','ConsumableMaster','KickCD','BankLedger','OutfitterReborn','AbsorbTracker','CharacterLedger','PrettyChat','TradeCraft','ItemSearch','PanelMaster','PartyFrameEnhanced','RangeMaster','WhatGroup','PremadeGroupsFilterExtension']
const isBlocked = (b) => !!b && !/^\s*(none|n\/a|no|-)?\.?\s*$/i.test(b)
const OUT = { type: 'object', properties: { repo: { type: 'string' }, outcome: { type: 'string' }, commits: { type: 'array', items: { type: 'string' } }, gate: { type: 'string' }, gaps: { type: 'integer', description: 'library/standard gap rows written' }, notes: { type: 'string' }, blocked: { type: 'string' } }, required: ['repo','outcome','commits','gate','gaps','notes','blocked'] }
const APPROVE = { type: 'object', properties: { decision: { type: 'string', enum: ['approve','approve-amended','no-change'] }, amendments: { type: 'array', items: { type: 'string' } }, why: { type: 'string' }, commit: { type: 'string' } }, required: ['decision','amendments','why','commit'] }
const REV = { type: 'object', properties: { verdict: { type: 'string', enum: ['pass','fail'] }, problems: { type: 'array', items: { type: 'string' } }, gate: { type: 'string' } }, required: ['verdict','problems','gate'] }

const FENCES = (repo) => `Fences (${RUN}/00_PLAN.md "Fences"): work only in ${G}/${repo} on branch ${BR}, which already exists and is checked out. Never create another branch, even where a command says to; stay on ${BR}. Start EVERY Bash call with \`cd ${G}/${repo} && \`. Never push, merge, tag, reset --hard, checkout ., stash, switch branches, or touch another repo, except for writing the run-record file named in your brief. Never hand-edit libs/ or tests/_kit/. Never edit a frozen bundle (docs/audits, docs/reviews, docs/automated-tests/<stamp>, docs/revendor, docs/perf-analysis, or an earlier docs/settings-rework/<date>). Never fill a smoke Result:. No version bump or tag. No GitHub writes. Gate before EVERY commit, run in the FOREGROUND: ~/.claude/dev-copilot/bin/ka0s-bounded luacheck . = 0/0; ~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua green, plus every client run CLAUDE.md requires (KA0S_KIT_CLIENT=forever); the 1500-line cap; regenerate docs/test-cases.md and the README badge when the case count moves; new files take the eol git check-attr declares. End every commit message with:\n${TRAILER}`
const GAPNOTE = (repo) => `If you hit something LibKa0s v1.129.0 cannot express, or something the standard is silent on or gets wrong, do NOT work around it by hand-editing libs/. Append a row to ${RUN}/plan-data/gaps/${repo}.md (create it, LF, no header): "| ${repo} | library or standard | <the gap> | <file:line evidence, library docs/api citation or standard section> | <SR or TS> |". The owner pre-authorized a LibKa0s v1.130.0 release and a standard v2.129.0 in P4 to act on these. Do what can be done without the gap now.`

// ---------------- P1: the skill ----------------
const skillTrack = (async () => {
  phase('Skill')
  const author = await agent(`Author a new dev-copilot plugin command: /dev-copilot:wow-test-sim-mode-data. Repo: ${G}/dev-copilot, on branch ${BR} (already checked out). Start every Bash call with \`cd ${G}/dev-copilot && \`.

The owner's ask: "Relook into all test mode and sim mode data and scenario coverage, and create a skill for this." Owner rulings: a two-phase command shaped like wow-settings-rework.
- **Phase 1 (default, read-only on addon code).** Inventory the addon's test mode (preview) and sim mode data and scenarios: sample data sets, sim steps, scripted scenarios, and the preview-mode surfaces. Map them against every player-visible feature, state and edge case the addon renders: empty, full and overflow states, every display mode and option that changes rendering, both clients where dual-client, secret/restricted values on Retail, combat states, and the rest. Check them against the standard's preview-mode rules and its neighbors. Write gaps and a fix list to docs/test-sim/<YYYY-MM-DD>/ (numbered files like settings-rework's bundle). Stop.
- **Phase 2 (\`execute\`, after the owner approves, or the run lead on the owner's behalf).** Fill the gaps: data and scenarios, a characterization test first, smoke rows with blank Results, and docs. The gate stays green. Commits happen only with \`commit\`.

Ground it in what exists. Read:
- ${G}/dev-copilot/CLAUDE.md and README.md, for the plugin's conventions for adding a command: the counts and lists that name every command, the profile and overlay mechanism, and the version rules;
- commands/wow-settings-rework.md, as the structural template;
- commands/bump-version.md and profiles/wow, for WoW Step 1b, the "preview and simulation re-look" at release. The new command is the deep version of that re-look, so cross-reference it and do not duplicate it;
- the standard in ${G}/WowAddonStandards: standards/standards/preview-mode.md and whatever it cites (testing, options-ui, the Sim rules), fetched at runtime like the other wow-* commands do. Cite it; never copy rules into the command (the playbooks are thin orchestrators);
- LibKa0s's Sim major docs, ${G}/LibKa0s/docs/api/Sim*/ (newest), since most addons drive sim mode through LibKa0s-Sim-1.0;
- two real addons' test and sim code, to make the inventory steps concrete: ${G}/LootHistory and ${G}/CombatTrail (look for test mode, Sim and preview code under core/ and modules/).

Deliverables, each as a commit with subject prefix "TSM: ":
1. commands/wow-test-sim-mode-data.md: frontmatter like its siblings (description, argument-hint "[focus area] [execute] [commit]", allowed-tools), a WoW-repo check, Step 0 that fetches the standard, Phase 1 Research (the inventory method, the coverage matrix of feature/state against data/scenario, the Retail/Forever split, secret values, combat), Phase 2a Propose (the bundle files and the fix list with priorities), Phase 2b Execute after approval (test first, gate, smoke rows, docs, a ledger), and Pitfalls. Make it concrete enough that an agent following it in any Ka0s addon produces the same shape of bundle.
2. Every place the plugin lists or counts its commands or WoW commands: README, CLAUDE.md, and anything else that enumerates them (grep for wow-settings-rework to find them all).
3. The version goes to 2.14.0 in .claude-plugin/plugin.json and wherever the plugin states its current version, with a 2.14.0 entry written in the plugin's own changelog style (find where it keeps history; CLAUDE.md's "Current version" paragraph has one).
4. Run whatever checks the repo has (scripts/, a test runner, its own CLAUDE.md gate), and keep its line-ending policy (git check-attr).
End each commit with:
${TRAILER}
Never push, merge or tag.`, { label: 'p1:author-skill', phase: 'Skill', schema: OUT })
  let rev = null
  for (let n = 1; n <= 3; n++) {
    rev = await agent(`Independent reviewer of a new dev-copilot command, ${G}/dev-copilot on ${BR}. Commits: \`git log --oneline master..HEAD\` (subject prefix TSM:). Read commands/wow-test-sim-mode-data.md as the agent that will follow it in 20 Ka0s addons tomorrow. Be skeptical, and check:
(1) It is followable: concrete steps, a bundle shape, and an approval stop between the phases.
(2) It cites the standard (preview-mode and its neighbors) and copies no rules.
(3) It is consistent with wow-settings-rework's conventions and with bump-version's WoW Step 1b re-look: it cross-references them and contradicts neither.
(4) Every enumeration of commands in the repo is updated: grep for wow-settings-rework and for the counts ("eleven", "twelve").
(5) The version is 2.14.0 everywhere the plugin states it, and the changelog entry exists.
(6) The repo's own checks pass, and the line endings are right.
Do not modify anything. If pass: \`git notes --ref=ka0s-review add -f -m "TSM review: pass" HEAD\`.`, { label: `p1:review-${n}`, phase: 'Skill', schema: REV })
    if (!rev || rev.verdict === 'pass' || n === 3) break
    await agent(`Repair the new dev-copilot command per this independent review. ${G}/dev-copilot on ${BR}; start every Bash call with \`cd ${G}/dev-copilot && \`. Problems:\n${JSON.stringify(rev.problems, null, 1)}\nFix each one. Commit subjects start "TSM: fix ...", and each message ends with:\n${TRAILER}\nNever push, merge or tag.`, { label: `p1:repair-${n}`, phase: 'Skill', schema: OUT })
  }
  return { author, review: rev }
})()

// ---------------- P2 + P3 per addon ----------------
const reviewLoop = async (repo, tag, reviewPrompt, repairPrompt, phaseName) => {
  let rev = null, repairs = 0
  for (let n = 1; n <= 3; n++) {
    rev = await agent(reviewPrompt(n), { label: `${tag}-review:${repo}:${n}`, phase: phaseName, schema: REV })
    if (!rev || rev.verdict === 'pass' || n === 3) break
    repairs++
    await agent(repairPrompt(rev), { label: `${tag}-repair:${repo}:${repairs}`, phase: phaseName, schema: OUT })
  }
  return { rev, repairs }
}

const results = await pipeline(REPOS,
  // P2a: propose
  async (repo) => {
    const p = await agent(`Run /dev-copilot:wow-settings-rework Phase 1 and Phase 2a (research and propose) in ${G}/${repo}, by following the command file ${SR_CMD} exactly. Today is ${DATE}, so the bundle is docs/settings-rework/${DATE}/. Commit the bundle with subject "SR: settings-rework proposal ${DATE}" (the command commits only with \`commit\`; you are passed \`commit\`). Do NOT run Phase 2b. If an earlier settings-rework bundle exists, read it and build on it; do not redo it. ${GAPNOTE(repo)}
${FENCES(repo)}`, { label: `sr-propose:${repo}`, phase: 'Settings', schema: OUT })
    return { repo, propose: p }
  },
  // P2b: lead approval
  async (st, repo) => {
    if (!st.propose || isBlocked(st.propose.blocked)) return st
    const a = await agent(`You are the run lead's delegate, approving or amending a settings-rework proposal on the owner's behalf (owner ruling, ${RUN}/00_PLAN.md). Repo ${G}/${repo}; the proposal is in docs/settings-rework/${DATE}/. Read it, and read the addon's actual settings code and the standard's options-ui section (${G}/WowAddonStandards/standards/standards/options-ui.md and its neighbors). Judge it as a demanding owner would:
- Does it make settings easier to find?
- Does it keep every schema path?
- Does it break the standard or muscle memory for no gain?
- Is it churn for its own sake?
Decide one of: "approve"; "approve-amended" (list concrete amendments); or "no-change" (the current layout is already good, and nothing should move). A "no-change" is a fine answer: do not approve change for change's sake. Write your decision, the reasons and any amendments into docs/settings-rework/${DATE}/APPROVAL.md (follow the bundle's eol), and commit "SR: lead approval (${'<'}decision${'>'})". Do not change the proposal files. Start Bash calls with \`cd ${G}/${repo} && \`. End the commit with:\n${TRAILER}\nNever push.`, { label: `sr-approve:${repo}`, phase: 'Settings', schema: APPROVE })
    return { ...st, approval: a }
  },
  // P2c: execute + review
  async (st, repo) => {
    if (!st.approval) return st
    let ex = null
    if (st.approval.decision !== 'no-change') {
      ex = await agent(`Run /dev-copilot:wow-settings-rework Phase 2b (execute) in ${G}/${repo}, following ${SR_CMD}. The proposal in docs/settings-rework/${DATE}/ is approved as APPROVAL.md says (decision: ${st.approval.decision}; amendments: ${JSON.stringify(st.approval.amendments)}). Apply the approved layout with every amendment. Keep every schema path. Update the tests, docs and smoke rows behind the gate, and keep the 03_PLAN ledger. Do not create the branch the command mentions, because you are already on ${BR}. Commit subjects start "SR: ". ${GAPNOTE(repo)}
${FENCES(repo)}`, { label: `sr-execute:${repo}`, phase: 'Settings', schema: OUT })
      if (ex && isBlocked(ex.blocked)) return { ...st, execute: ex }
    }
    const loop = await reviewLoop(repo, 'sr',
      (n) => `Independent reviewer, settings rework, ${G}/${repo} on ${BR}. You did not write this. Commits: \`git log --format='%h %s' $(awk '$1=="${repo}"{print $2}' ${RUN}/plan-data/base.tsv)..HEAD\`, the SR: ones. Read docs/settings-rework/${DATE}/ (the proposal and APPROVAL.md). Check:
(1) The executed layout matches the approval and its amendments. If the decision was no-change, nothing moved.
(2) No schema path moved; SavedVariables compatibility holds.
(3) Every moved row is reachable, with its tests updated and real.
(4) Docs (settings-panel.md, module-map.md, README settings sections) and smoke rows are in step.
(5) It stays standard-compliant per options-ui.
(6) Re-run the gate in the foreground.
Do not modify anything. If pass: \`git notes --ref=ka0s-review add -f -m "SR review: pass" HEAD\`.`,
      (rev) => `Repair the settings rework in ${G}/${repo} per this independent review:\n${JSON.stringify(rev.problems, null, 1)}\nReviewer's gate: ${rev.gate}\nCommit subjects start "SR: fix ...".\n${FENCES(repo)}`,
      'Settings')
    return { ...st, execute: ex, srReview: loop.rev, srRepairs: loop.repairs }
  },
  // P3: test/sim mode, after the skill passes review
  async (st, repo) => {
    if (!st.srReview || st.srReview.verdict !== 'pass') return st
    const sk = await skillTrack
    if (!sk.review || sk.review.verdict !== 'pass') return { ...st, tsSkipped: 'skill review did not pass' }
    const audit = await agent(`Run the new command /dev-copilot:wow-test-sim-mode-data, Phase 1 and Phase 2a (audit and propose), in ${G}/${repo}, by following ${TS_CMD} exactly. It is unreleased: read it from that path. Today is ${DATE}. Commit the bundle with subject "TS: test and sim mode audit ${DATE}" (pass \`commit\`). Do not execute yet. ${GAPNOTE(repo)}
${FENCES(repo)}`, { label: `ts-audit:${repo}`, phase: 'TestSim', schema: OUT })
    if (!audit || isBlocked(audit.blocked)) return { ...st, tsAudit: audit }
    const fix = await agent(`Run /dev-copilot:wow-test-sim-mode-data Phase 2b (execute) in ${G}/${repo}, following ${TS_CMD}. The owner ruled that this run executes the audit's fix list, with the run lead approving on the owner's behalf. Before you start, record that approval in the bundle the way the command describes. Use judgment: drop an item only if it is wrong or not worth its cost, and record why in the bundle. Implement the rest: data and scenarios, characterization tests first, smoke rows (Result blank) and docs. Commit subjects start "TS: ". ${GAPNOTE(repo)}
${FENCES(repo)}`, { label: `ts-fix:${repo}`, phase: 'TestSim', schema: OUT })
    if (fix && isBlocked(fix.blocked)) return { ...st, tsAudit: audit, tsFix: fix }
    const loop = await reviewLoop(repo, 'ts',
      (n) => `Independent reviewer, test and sim mode work, ${G}/${repo} on ${BR}. The command is ${TS_CMD}; the bundle is docs/test-sim/${DATE}/. Commits are the TS: ones since $(awk '$1=="${repo}"{print $2}' ${RUN}/plan-data/base.tsv). Check:
(1) The audit is truthful: spot-check its coverage matrix against the addon's real features and data.
(2) Every fix-list item is implemented, or dropped with a sound reason.
(3) The new data and scenarios render what they claim, and their tests are real (they would fail without the change).
(4) Test mode and sim mode never write SavedVariables or leak into live state, per the standard's preview-mode rules.
(5) Smoke rows and docs are in step.
(6) Re-run the gate in the foreground.
Do not modify anything. If pass: \`git notes --ref=ka0s-review add -f -m "TS review: pass" HEAD\`.`,
      (rev) => `Repair the test and sim mode work in ${G}/${repo} per this independent review:\n${JSON.stringify(rev.problems, null, 1)}\nReviewer's gate: ${rev.gate}\nCommit subjects start "TS: fix ...".\n${FENCES(repo)}`,
      'TestSim')
    return { ...st, tsAudit: audit, tsFix: fix, tsReview: loop.rev, tsRepairs: loop.repairs }
  },
)
const sk = await skillTrack
return {
  skill: { verdict: sk.review && sk.review.verdict, problems: sk.review && sk.review.problems, author: sk.author && sk.author.notes },
  repos: results.map((r, i) => r ? {
    repo: r.repo,
    approval: r.approval && r.approval.decision,
    sr: r.srReview ? r.srReview.verdict : 'none', srRepairs: r.srRepairs || 0,
    ts: r.tsReview ? r.tsReview.verdict : (r.tsSkipped || 'none'), tsRepairs: r.tsRepairs || 0,
    blocked: [r.propose, r.execute, r.tsAudit, r.tsFix].filter(Boolean).map(x => x.blocked).filter(isBlocked).join(' | '),
    problems: [...((r.srReview && r.srReview.verdict === 'fail') ? r.srReview.problems : []), ...((r.tsReview && r.tsReview.verdict === 'fail') ? r.tsReview.problems : [])].slice(0, 6),
  } : { repo: REPOS[i], dead: true }),
}
