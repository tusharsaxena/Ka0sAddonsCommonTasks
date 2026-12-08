export const meta = {
  name: 'collection-sweep-m5-addon-findings',
  description: 'M5: fix every lib-independent finding and addon issue in the 21 Ka0s addons (chunked executors per repo), then independent review + one repair round',
  phases: [
    { title: 'Execute', detail: 'per repo, loop: next 6 open items -> commits' },
    { title: 'Review', detail: 'independent review per repo, repair once if needed' },
  ],
}
const G = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const RUN = `${G}/Ka0sAddonsCommonTasks/docs/2026-12-08-COLLECTION_SWEEP`
const BR = 'feat/2026-12-08-collection-sweep'
const TRAILER = `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JV4dmLMf5AzabPNLFwCrV4`
const REPOS = ['AbsorbTracker','AuraMaster','BankLedger','CombatTrail','ConsumableMaster','DropWatcher','ItemSearch','KickCD','LibKa0sSkinTester','LootHistory','MultiMeters','OutfitterReborn','PanelMaster','PartyFrameEnhanced','PremadeGroupsFilterExtension','PrettyChat','QuickComms','RangeMaster','CharacterLedger','TradeCraft','WhatGroup']

const EXEC = { type: 'object', properties: {
  repo: { type: 'string' },
  worked: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, outcome: { type: 'string', enum: ['committed','exception'] }, commit: { type: 'string' }, note: { type: 'string' } }, required: ['id','outcome','note'] } },
  remainingOpen: { type: 'integer', description: 'M5 items for this repo still OPEN after your work, per resume-state.sh' },
  gate: { type: 'string', description: 'final luacheck + suite totals per client' },
  blocked: { type: 'string', description: 'empty unless you had to stop; then exactly why' },
}, required: ['repo','worked','remainingOpen','gate','blocked'] }
const REV = { type: 'object', properties: {
  repo: { type: 'string' }, verdict: { type: 'string', enum: ['pass','fail'] },
  problems: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['id','problem','fix'] } },
  gate: { type: 'string' },
}, required: ['repo','verdict','problems','gate'] }

const FENCES = `Fences (01_SPEC.md §8, binding): work only in ${G}/<repo> on branch ${BR}; start EVERY Bash call with \`cd ${G}/<repo> && \`; never push, merge, tag, reset --hard, checkout ., stash, switch branches, or touch any other repo (except writing your exceptions file in the run record); never bump the addon version; never hand-edit libs/ or tests/_kit/ (a defect there is a LIB-* item, not yours); never edit frozen bundles (docs/audits, docs/reviews, docs/automated-tests/<stamp>, docs/revendor/<date>, docs/perf-analysis); never fill a smoke Result:. Gate before EVERY commit, run in the FOREGROUND: \`~/.claude/dev-copilot/bin/ka0s-bounded luacheck .\` = 0 warnings/0 errors, \`~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua\` green, plus \`KA0S_KIT_CLIENT=forever\` (or whatever other client run) the repo's CLAUDE.md requires; 1500-line file cap. When the case count moves, regenerate docs/test-cases.md and the README badge as the repo's CLAUDE.md says. New files get the eol \`git check-attr eol\` declares (verify with \`git ls-files --eol\`).`

const execute = (repo, round) => agent(`You are an executor for milestone M5 of the run in ${RUN} (read 00_PLAN.md and 01_SPEC.md §5 and §8 first). Repo: ${G}/${repo}. Its own CLAUDE.md governs its gate and conventions.

${FENCES.replaceAll('<repo>', repo)}

1. Run \`bash ${RUN}/plan-data/resume-state.sh | grep -E "OPEN M5 .* ${repo}$"\` to get this repo's open M5 items. Take the next UP TO SIX in plan order: read the order from ${RUN}/plan-data/m5-args.json (this repo's chunks, flattened). Everything about an item is in ${RUN}/plan-data/work/${repo}.json: evidence, fix, ruling, verdict. For ISS-* items read the design note in ${RUN}/inputs/ (ISS-CM50 is inputs/issue-CM-50.md; ISS-CM12, ISS-CM13 and ISS-CM15 are inputs/issue-CM-SMALL.md). The audit and review bundles under docs/audits/2026-12-08/ and docs/reviews/2026-12-08/ hold more detail.
2. For each item: re-read the cited code (it may have moved since discovery). Fix it the way the fix and ruling say (a ruling overrides the fix). Where behavior moves, write the test first and see it fail. Update the docs the fix touches in the same commit: docs/*.md, README, CLAUDE.md, ARCHITECTURE Documented deviations rows, smoke rows. Run the gate, then commit with subject "<ID>: <short imperative summary>"; related items fixed together use "<ID1> + <ID2>: ...". End the commit message with:
${TRAILER}
3. If an item is wrong, already fixed, owner-only (the ruling says the owner measures it), or cannot be done headlessly, do any doc or smoke part the ruling asks for. Commit that part under the item's ID if there is one; otherwise append a line "<ID>\\t${repo}\\t<reason>" to ${RUN}/plan-data/exceptions/${repo}.tsv (create it; LF line endings). Never skip silently.
4. If the gate goes red for a reason unrelated to your change, or the tree is dirty with work you did not do, STOP. Report blocked with the output, and do not paper over it.
5. Finish with a clean tree. Re-run the resume-state grep and report remainingOpen.
This is round ${round}.`, { label: `m5:${repo}:r${round}`, phase: 'Execute', schema: EXEC })

const review = (repo, round) => agent(`Independent reviewer, milestone M5, repo ${G}/${repo}, branch ${BR}. You did not write these changes; be skeptical. Start every Bash call with \`cd ${G}/${repo} && \`.
1. List this run's M5 commits: \`git log --format='%h %s' $(awk '$1=="${repo}"{print $2}' ${RUN}/plan-data/base.tsv)..HEAD\`. Ignore CS-00 and CS-D-*. For each commit, read its diff against the finding it names in ${RUN}/plan-data/work/${repo}.json (or the ISS-* design in ${RUN}/inputs/). Check: does it fix the defect the way the ruling or fix requires? Is it minimal, with no unrelated edits? Is the test real (would it fail without the fix)? Are the docs in step? No version bump? Are libs/, tests/_kit/ and frozen bundles untouched?
2. Check ${RUN}/plan-data/exceptions/${repo}.tsv (if present): is each exception justified?
3. Run \`bash ${RUN}/plan-data/resume-state.sh | grep -E "OPEN M5 .* ${repo}$"\`. Any item still open is a problem.
4. Re-run the gate yourself, in the FOREGROUND: ka0s-bounded luacheck . (must be 0/0), and ka0s-bounded lua tests/run.lua plus every client run CLAUDE.md requires. Check eol with \`git ls-files --eol\` on changed files, and that the case list and badge match \`lua tests/run.lua --list\` where the repo keeps one.
5. Verdict pass only if all of the above hold. If pass, add a note: \`git notes --ref=ka0s-review add -f -m "M5 review r${round}: pass; <gate totals>" HEAD\`. Do not modify code. Never push.`, { label: `m5-review:${repo}:r${round}`, phase: 'Review', schema: REV })

const repair = (repo, rev) => agent(`You are the repair executor, milestone M5, repo ${G}/${repo}. An independent reviewer failed this repo's M5 work with these problems:
${JSON.stringify(rev.problems, null, 1)}
Reviewer's gate: ${rev.gate}

${FENCES.replaceAll('<repo>', repo)}

Fix each problem. Follow-up commits use the original item's ID as their subject prefix: "<ID>: fix ..." (or "<ID>-R1: ..."). An open item the reviewer flagged gets worked as in the executor brief (${RUN}/plan-data/work/${repo}.json, ${RUN}/01_SPEC.md §5). Gate before each commit, and leave a clean tree. End commit messages with:
${TRAILER}`, { label: `m5-repair:${repo}`, phase: 'Review', schema: EXEC })

const results = await pipeline(REPOS,
  async (repo) => {
    const log_ = []
    for (let round = 1; round <= 10; round++) {
      const r = await execute(repo, round)
      if (!r) { log_.push({ round, dead: true }); break }
      log_.push({ round, worked: r.worked.length, remaining: r.remainingOpen, blocked: r.blocked })
      if (r.blocked) return { repo, rounds: log_, blocked: r.blocked }
      if (r.remainingOpen <= 0 || r.worked.length === 0) break
    }
    return { repo, rounds: log_ }
  },
  async (ex, repo) => {
    if (!ex || ex.blocked) return ex
    let rev = await review(repo, 1)
    if (rev && rev.verdict === 'fail') {
      const rep = await repair(repo, rev)
      rev = await review(repo, 2)
      return { ...ex, repaired: true, repair: rep && rep.worked.length, review: rev }
    }
    return { ...ex, review: rev }
  },
)
return results.map((r, i) => r ? { repo: r.repo, rounds: r.rounds.length, blocked: r.blocked || '', verdict: r.review ? r.review.verdict : 'none', repaired: !!r.repaired, problems: r.review ? r.review.problems.map(p => p.id + ': ' + p.problem).slice(0, 8) : [], gate: r.review ? r.review.gate : '' } : { repo: REPOS[i], dead: true })
