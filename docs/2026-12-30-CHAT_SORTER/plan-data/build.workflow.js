export const meta = {
  name: 'chat-sorter-build',
  description: 'Build one milestone of Ka0s Chat Sorter: one agent per item, then an adversarial check and fixes',
  phases: [
    { title: 'Build', detail: 'one agent per item, in order within a repo' },
    { title: 'Verify', detail: 'gate on both clients and adversarial review of the milestone' },
    { title: 'Fix', detail: 'fix confirmed findings, record the review note' },
  ],
}
const GIT = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const { ms, steps, bundle, repoDir = GIT + '/ChatSorter', branch = 'feat/2026-12-30-chat-sorter', extra = {}, notes = '' } = args
const TRAILER = 'Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JV4dmLWhY4nW6FaJA3aND7'
const COMMON = `
You are building part of a new World of Warcraft addon, Ka0s Chat Sorter (${repoDir}), for the Ka0s collection.
Read first: ${bundle}/RESUME.md "Later developments", ${bundle}/03_SPEC.md, ${bundle}/inputs/OWNER_DECISIONS.md, and in ${bundle}/04_EXECUTION_PLAN.md the Global constraints, Review focus, Files, Shared shapes and your item's section. Follow the target repo's CLAUDE.md and the standard in ${GIT}/WowAddonStandards (read sections as needed, never copy its text). Imitate sibling addons for LibKa0s use, settings, Compat, tests and test/sim mode: ${GIT}/BetterWho, ${GIT}/DropWatcher, ${GIT}/RatingMaster (newest scaffold). Blizzard's chat source for both clients is in /tmp/claude-1000/s/409343407571/scratchpad/ui/ (live__* and forever__*), if still there.
${notes}
Rules:
- Work on branch ${branch} in ChatSorter. Never touch master, push, tag, merge, stash, or write to GitHub. Never edit another repo unless your item names it. Never write into the game folders.
- If a commit whose subject starts "<ITEM-ID>: " already exists on the branch, check it and return "skipped".
- If the tree is dirty with work you did not write: continue it if it belongs to your item, else return "blocked" with details. Never discard unread work.
- Tests first: write the plan's named tests, see them fail, implement, see them pass.
- Before each commit run the gate, its three parts at the same time in one command: lua tests/run.lua; KA0S_KIT_CLIENT=forever lua tests/run.lua; ~/.claude/dev-copilot/bin/ka0s-bounded luacheck . (0 failed, 0/0, no authored .lua over 1500 lines). While working, run only the test files you are changing; the full gate is for commits.
- Privacy: never open a WoWChatLog.txt unless your item is CS-LOGS. No real player, guild or message in code, tests, docs or your report. Never read whispers.
- New files are written LF but the repo pins CRLF: after committing new text files, rm and git checkout -- each, then rerun the gate.
- Every commit subject starts "<ITEM-ID>: " and every message ends with these two lines:
${TRAILER}
- Never wait with pgrep -f. Never run raw lizard. US English, plain prose.
- If an unrelated message arrives mid-task, finish this item and mention it in notes.`
const ITEM = { type: 'object', properties: { id: { type: 'string' }, status: { type: 'string', enum: ['done', 'skipped', 'blocked'] }, commits: { type: 'array', items: { type: 'string' } }, summary: { type: 'string' }, tests: { type: 'string', description: 'gate totals on both clients and luacheck' }, notes: { type: 'string', description: 'builder calls, deviations, follow-ups, anything the owner must know' } }, required: ['id', 'status', 'summary', 'tests', 'notes'] }
const REVIEW = { type: 'object', properties: { gate: { type: 'string' }, range: { type: 'string' }, findings: { type: 'array', items: { type: 'object', properties: { file: { type: 'string' }, line: { type: 'number' }, severity: { type: 'string', enum: ['critical', 'high', 'medium', 'low'] }, summary: { type: 'string' }, scenario: { type: 'string' } }, required: ['file', 'severity', 'summary', 'scenario'] } } }, required: ['gate', 'range', 'findings'] }
const results = []
for (const step of steps) {
  const r = await parallel(step.map(id => () => agent(`${COMMON}\n\nYour item: ${id} (milestone ${ms}). Its section in the plan is the contract. Where it leaves a choice, decide, record it in the repo's docs, and say so in notes.\n${extra[id] || ''}`, { label: id, phase: 'Build', schema: ITEM })))
  r.forEach((x, i) => results.push(x || { id: step[i], status: 'blocked', summary: 'agent returned nothing', tests: '', notes: '' }))
  const stuck = results.filter(x => x.status === 'blocked')
  if (stuck.length) { log('Blocked: ' + stuck.map(b => b.id).join(', ')); return { ms, results, stopped: true } }
}
const ids = steps.flat()
const verify = await agent(`${COMMON}\n\nYou are the adversarial reviewer of milestone ${ms} (items ${ids.join(', ')}). Edit nothing.\n1. Run the full gate and report totals.\n2. Review every commit whose subject starts with one of those ids (in the repo each item belongs to) against the spec and the plan's sections.\n3. Look for: a message hidden without a trace, whispers read, real chat stored, taint, hidden (secret) values touched, cost per message, tests that do not test what their name claims, wrong defaults, client differences outside Compat, breaches of the standard. Report only real defects, each with a concrete way it goes wrong.`, { label: 'verify ' + ms, phase: 'Verify', schema: REVIEW })
if (!verify) return { ms, results, verify: null }
const fix = await agent(`${COMMON}\n\nThe review of milestone ${ms} found: ${JSON.stringify(verify.findings)}\nFor each finding, read the code and confirm or refute it with a reason. Fix the real ones test-first and commit as "CS-VFY-${ms}: <what>". A low finding may become a follow-up in notes. Then record the review on the HEAD of ${branch} in ChatSorter: git notes --ref=ka0s-review add -f -m "<findings, fixes with shas, refutations, gate totals>" HEAD. Return id "CS-VFY-${ms}".`, { label: 'fix ' + ms, phase: 'Fix', schema: ITEM })
return { ms, results, verify, fix }
