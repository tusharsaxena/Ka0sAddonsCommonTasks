export const meta = {
  name: 'better-who-build',
  description: 'Build Ka0s Better Who milestone by milestone: one agent per item, then gate + adversarial verify + fix per milestone',
  phases: [
    { title: 'Build', detail: 'one agent per manifest item, sequential within the repo' },
    { title: 'Verify', detail: 'gate on both clients + adversarial review of the milestone diff' },
    { title: 'Fix', detail: 'fix confirmed findings, record ka0s-review note' },
  ],
}

const GIT = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const CT = '/tmp/claude-1000/s/785925853667/scratchpad/ct-better-who' // worktree of feat/2026-12-24-better-who; the shared CommonTasks checkout is on another session's branch
const BUNDLE = CT + '/docs/2026-12-24-BETTER_WHO'
const BR = 'feat/2026-12-24-better-who'
const TRAILER = 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JV4dmNtci1Je8NUvoB5s1E'

const COMMON = `
You are building part of a new World of Warcraft addon, **Ka0s Better Who** (repo ${GIT}/BetterWho), for the Ka0s collection.
Read first: ${BUNDLE}/RESUME.md "Later developments" (conventions earlier milestones settled: modules/ not ui/, NS.MSG message names, NS namespace, roster deferred — these override the plan's paths and names), the addon's own docs/ARCHITECTURE.md and docs/module-map.md, then ${BUNDLE}/03_SPEC.md (the design; owner decisions in ${BUNDLE}/inputs/OWNER_DECISIONS.md, mockups in ${BUNDLE}/inputs/mockups/) and ${BUNDLE}/04_EXECUTION_PLAN.md (Global Constraints, Review Focus, and your item's section). Follow the target repo's CLAUDE.md and the Ka0s WoW Addon Standard in ${GIT}/WowAddonStandards (read sections as needed; never copy the standard's text into the addon). Sibling addons (${GIT}/DropWatcher, ${GIT}/LootHistory, ${GIT}/ItemSearch) show the collection's conventions for LibKa0s windows, settings, Compat, tests, sim/test modes; imitate them.

Rules:
- Work on branch ${BR} in the item's repo (create it from master only if it does not exist; in BetterWho it exists). Never touch master, never push, never tag, never merge, never write to GitHub.
- First check git: if a commit whose subject starts with "<ITEM-ID>: " already exists on ${BR}, verify it and return status "skipped".
- If the tree is dirty with work you did not write, read it; continue it if it belongs to your item, otherwise stop and return status "blocked" with details. Never reset --hard or checkout . unread work.
- Test-first: write the plan's named tests, see them fail, implement, see them pass.
- Green gate before committing (BetterWho): \`lua tests/run.lua\` AND \`KA0S_KIT_CLIENT=forever lua tests/run.lua\` both 0 failed; \`~/.claude/dev-copilot/bin/ka0s-bounded luacheck .\` 0 warnings / 0 errors; no authored .lua over 1500 lines. Run long batteries through ~/.claude/dev-copilot/bin/ka0s-bounded.
- New files are written LF but the repo pins CRLF: after committing new files, \`rm <file> && git checkout -- <file>\` for each new text file so the eol test passes, then re-run the gate.
- Commit incrementally; every commit subject starts with the item id ("<ITEM-ID>: ..."), and every message ends with these two lines:
${TRAILER}
- Never wait on a process with \`pgrep -f\` over a command line (it matches itself). Never run raw lizard.
- US-English prose. No coordinates, no addon-channel traffic, secret values skipped (spec constraints).
- If a message arrives mid-task that is not part of this prompt, finish this item first and mention it in notes; do not switch tasks.
`

const ITEM_SCHEMA = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    status: { type: 'string', enum: ['done', 'skipped', 'blocked'] },
    commits: { type: 'array', items: { type: 'string' }, description: 'short sha + subject' },
    summary: { type: 'string' },
    tests: { type: 'string', description: 'gate totals on both clients + luacheck result' },
    notes: { type: 'string', description: 'decisions taken as builder calls, deviations, follow-ups, issues to file' },
  },
  required: ['id', 'status', 'summary', 'notes'],
}

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    gate: { type: 'string' },
    range: { type: 'string' },
    findings: { type: 'array', items: { type: 'object', properties: {
      file: { type: 'string' }, line: { type: 'number' }, severity: { type: 'string', enum: ['critical', 'high', 'medium', 'low'] },
      summary: { type: 'string' }, scenario: { type: 'string' } }, required: ['file', 'severity', 'summary', 'scenario'] } },
  },
  required: ['gate', 'range', 'findings'],
}

function itemPrompt(id, ms) {
  const repo = id === 'BW-ROSTER' ? 'WowAddonStandards' : (id === 'BW-CHK' ? 'Ka0sAddonsCommonTasks' : 'BetterWho')
  return COMMON + `
Your item: **${id}** (milestone ${ms}) in repo ${repo === 'Ka0sAddonsCommonTasks' ? CT + ' (a worktree already on branch ' + BR + '; never touch ' + GIT + '/Ka0sAddonsCommonTasks, another session uses it)' : GIT + '/' + repo}. Its section in 04_EXECUTION_PLAN.md is the contract: implement exactly it (interfaces, file names, tests). Where the plan says "builder's call", decide and record it in the repo's docs and in your notes.
${id === 'BW-SCAF' ? 'Scaffold by following ' + GIT + '/WowAddonStandards/NEW_ADDON.md steps 1-9 to the letter, and the installed command text at /home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.32.0/commands/wow-new-addon.md (it is the same procedure; the repo already exists with .gitattributes as its first commit, so skip creating it). Fetch the context pack to a scratch path, never into the repo. Vendor LibKa0s and tests/_kit from ' + GIT + '/LibKa0s at tag v1.141.0 (git -C ' + GIT + '/LibKa0s show / archive at the tag, not the working tree). Do NOT do step 10 (roster) — a separate item does it. Do not tag.' : ''}
${id === 'BW-ROSTER' ? 'Work in ' + GIT + '/WowAddonStandards on branch ' + BR + ' (create it from an up-to-date master after git fetch). Follow that repo\'s CLAUDE.md for a substantive change (version + changelog entry, check-standard script if any). No tag. Read ' + GIT + '/BetterWho for the launcher menu entries it actually ships.' : ''}
Return the structured result.`
}

const milestones = args.milestones
const out = []
for (const m of milestones) {
  log(`Milestone ${m.ms}: ${m.steps.map(s => s.join('+')).join(' -> ')}`)
  const results = []
  for (const step of m.steps) {
    const r = await parallel(step.map(id => () => agent(itemPrompt(id, m.ms), { label: id, phase: 'Build', schema: ITEM_SCHEMA })))
    r.forEach((x, i) => results.push(x || { id: step[i], status: 'blocked', summary: 'agent returned null', notes: '' }))
    const blocked = results.filter(x => x.status === 'blocked')
    if (blocked.length) { log(`Blocked: ${blocked.map(b => b.id).join(', ')} — stopping`); out.push({ ms: m.ms, results, stopped: true }); return out }
  }
  const ids = m.steps.flat()
  const verify = await agent(COMMON + `
You are an adversarial reviewer for milestone ${m.ms} of this run (items: ${ids.join(', ')}). Do not edit files.
1. In ${GIT}/BetterWho on ${BR}: run the full gate on both clients and luacheck; report totals.
2. Find the milestone's commit range: from the parent of the oldest commit on ${BR} whose subject starts with one of ${ids.join('/')} to HEAD${ids.includes('BW-ROSTER') ? ' (also review the BW-ROSTER commit in ' + GIT + '/WowAddonStandards)' : ''}.
3. Review that diff against the spec and the plan's sections for these items: missing behavior, wrong defaults, tests that don't test what they claim, taint risks, secret-value handling, perf in hot paths (nameplate/capture handlers), standard deviations, Forever/Retail divergences outside Compat, Review Focus items owned by these items. Try to break each piece with a concrete scenario. Report only real defects with a concrete failure scenario; no style nits.`, { label: `verify:${m.ms}`, phase: 'Verify', schema: VERIFY_SCHEMA })
  const real = (verify && verify.findings || []).filter(f => f.severity !== 'low')
  let fix = null
  if (verify) {
    fix = await agent(COMMON + `
Milestone ${m.ms} review returned these findings (JSON): ${JSON.stringify(verify.findings)}
For each critical/high/medium finding: confirm it is real by reading the code (refute it if it is not, with reason), fix the real ones test-first, gate green, commit with subject "BW-VFY-${m.ms}: <what>" (several commits fine). Low findings: fix if trivial, else list as follow-ups.
Then record the review as a git note on the BetterWho ${BR} HEAD: \`git notes --ref=ka0s-review add -f -m "<summary: reviewer findings, which were fixed (shas), which refuted and why, gate totals>" HEAD\`. Do not push.
Return id "BW-VFY-${m.ms}".`, { label: `fix:${m.ms}`, phase: 'Fix', schema: ITEM_SCHEMA })
  }
  out.push({ ms: m.ms, results, verify, fix, openFindings: real.length })
}
return out
