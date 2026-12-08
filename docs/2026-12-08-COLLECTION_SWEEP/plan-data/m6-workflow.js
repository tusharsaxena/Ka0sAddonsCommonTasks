export const meta = {
  name: 'collection-sweep-m6-revendor-adopt',
  description: 'M6: re-vendor LibKa0s v1.129.0 into the 21 Ka0s addons, mandated adoptions, lead-decided candidates (declines to a register), library-dependent items; independent review + up to two repairs',
  phases: [
    { title: 'Execute', detail: 'per repo: re-vendor, adoptions, LIB-* addon sides, deferred items' },
    { title: 'Review', detail: 'independent review per repo; repair up to twice' },
  ],
}
const G = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const RUN = `${G}/Ka0sAddonsCommonTasks/docs/2026-12-08-COLLECTION_SWEEP`
const BR = 'feat/2026-12-08-collection-sweep'
const CMD = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.13.1/commands/wow-revendor-libka0s.md'
const TRAILER = `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JV4dmLMf5AzabPNLFwCrV4`
const REPOS = ['LootHistory','ItemSearch','TradeCraft','AuraMaster','PremadeGroupsFilterExtension','AbsorbTracker','OutfitterReborn','PrettyChat','RangeMaster','ConsumableMaster','DropWatcher','LibKa0sSkinTester','QuickComms','CharacterLedger','BankLedger','CombatTrail','KickCD','MultiMeters','PanelMaster','PartyFrameEnhanced','WhatGroup']
const A = args || { m6: {}, defer: {} }

const EXEC = { type: 'object', properties: {
  repo: { type: 'string' },
  worked: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, outcome: { type: 'string', enum: ['committed','exception','declined'] }, commit: { type: 'string' }, note: { type: 'string' } }, required: ['id','outcome','note'] } },
  adopted: { type: 'array', items: { type: 'string' }, description: 'library surfaces adopted, one line each with commit' },
  declined: { type: 'integer', description: 'rows written to the declines file' },
  remaining: { type: 'array', items: { type: 'string' }, description: 'work in your brief NOT yet done (empty when finished)' },
  gate: { type: 'string', description: 'final luacheck + suite totals per client' },
  blocked: { type: 'string', description: 'empty unless you had to stop; then exactly why' },
}, required: ['repo','worked','adopted','declined','remaining','gate','blocked'] }
const REV = { type: 'object', properties: {
  repo: { type: 'string' }, verdict: { type: 'string', enum: ['pass','fail'] },
  problems: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['id','problem','fix'] } },
  gate: { type: 'string' },
}, required: ['repo','verdict','problems','gate'] }
const isBlocked = (b) => !!b && !/^\s*(none|n\/a|no|-)?\.?\s*$/i.test(b)

const FENCES = `Fences (01_SPEC.md §8, binding): work only in ${G}/<repo> on branch ${BR}. Start EVERY Bash call with \`cd ${G}/<repo> && \`. Never push, merge, tag, reset --hard, checkout ., stash, switch branches, or commit in any other repo. The two run-record files named below are the only writes allowed outside the repo, and you never commit them. Never bump the addon version. libs/LibKa0s/ and tests/_kit/ change ONLY through the re-vendor copy and the declaration-driven icon prune, never by hand. Never edit frozen bundles (docs/audits, docs/reviews, docs/automated-tests/<stamp>, an existing docs/revendor/<date>, docs/perf-analysis); the new docs/revendor/2026-12-08-v1.129.0/ is yours to write. Never fill a smoke Result:. Never create, comment on or close a GitHub issue. Gate before EVERY commit, run in the FOREGROUND: \`~/.claude/dev-copilot/bin/ka0s-bounded luacheck .\` = 0 warnings/0 errors, \`~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua\` green, plus \`KA0S_KIT_CLIENT=forever\` (or whatever other client run) the repo's CLAUDE.md requires; 1500-line file cap. When the case count moves, regenerate docs/test-cases.md and the README badge as the repo's CLAUDE.md says. New files get the eol \`git check-attr eol\` declares (verify with \`git ls-files --eol\`).`

const brief = (repo) => {
  const items = (A.m6[repo] || []).join(', ')
  const defer = (A.defer[repo] || []).join(', ') || 'none'
  return `M6 items in the plan for this repo: ${items}. Exceptions M5 deferred to this re-vendor (carry their IDs in the commit that settles them): ${defer}.`
}

const execute = (repo, round, prev) => agent(`You are the M6 executor for ${G}/${repo}, run ${RUN}. First read: 00_PLAN.md, 01_SPEC.md §3 (the LibKa0s v1.129.0 design), §6 (M6) and §8 (fences). Then read plan-data/m3-handoff.md IN FULL. It holds the library executors' notes for adopters: re-pins, hand-typed file lists to extend (Export.lua, ExportWindow.lua, IconBrowserLease.lua, ...), KIT_VERSION 71 -> 72, and per-addon snippets. The repo's own CLAUDE.md governs its gate and conventions.

${FENCES.replaceAll('<repo>', repo)}

${brief(repo)}

THE WORK, in order. Skip whatever an earlier round already committed: check \`git log --oneline $(awk '$1=="${repo}"{print $2}' ${RUN}/plan-data/base.tsv)..HEAD\`.
A. RE-VENDOR (item RV-${repo}). Follow the plugin command ${CMD}, Steps 0 to 4, exactly: payload from LibKa0s tag v1.129.0 (\`git -C ${G}/LibKa0s archive v1.129.0\` or the command's own method; never the working tree), delta base from this addon's CLAUDE.md provenance line, 01_DELTA.md with every 3a-3j section, provenance line rolled, the \`LibKa0s icons:\` declaration kept or written, prune with the tag's tools/prune-icons.lua, README credits in step, and a span bundle if the command's 3h says one is owed. The bundle is docs/revendor/2026-12-08-v1.129.0/. Re-pin suites that pin moved minors or kit 71, in the same commit. Gate, then commit "RV-${repo}: re-vendor LibKa0s v1.129.0 ..." (add " + <ID>" for each deferred exception this settles).
B. MANDATED ADOPTIONS (01_SPEC.md §6) that apply to this repo, each as its own commit with a characterization test first:
  - every LIB-* finding's addon side. The item ID is the original finding ID (e.g. ABT-6); evidence and fix are in ${RUN}/plan-data/work/${repo}.json. Retire the host workaround the finding names, and any deviation row it justified;
  - SkinNoticeArm (LIB-PCS-25 / O.SkinNoticeArm) if this repo carries a hand-rolled NOTICE_RETRY block (\`grep -rn NOTICE_RETRY --exclude-dir=libs --exclude-dir=tests .\`): commit as "RV-${repo}: adopt O.SkinNoticeArm ...";
  - the #127 gapBelow/gapAbove sites named for this repo in ${RUN}/inputs/issue-LK-127.md;
  - the repo-specific mandates: LootHistory gets Export on all five tabs (inputs/issue-LK-122.md, m3-handoff P10 snippet), and keeps the CSV goldens green; AuraMaster gets place width (issue-LK-131.md); TradeCraft gets the docked Footer with stopAt, with its deviation row retired (issue-LK-132.md), plus the function tooltip (issue-LK-133.md); PremadeGroupsFilterExtension gets stopAt (issue-LK-132.md); ItemSearch gets the function tooltip (issue-LK-133.md) and Recipes-1.0 in place of its own recipe table, gather nodes and generator (IS-46 + ISS-IS8, inputs/issue-IS-8.md); CharacterLedger gets CL-9 (drop the impossible minor guards and the hand-stubbed suite case).
  Add or adjust smoke rows (Result: left blank) for any player-visible change, and update docs in the same commit.
C. OTHER CANDIDATES (command Steps 5 to 7). Where the command says to interview the owner, the run lead's standing rules apply instead. Adopt a candidate when it is a clear win: it retires host code or a deviation, carries no behavior regression, and is testable headlessly. Adopt with a characterization test first and a green gate, one commit each, subject "RV-${repo}: adopt <surface> ...". Every candidate NOT adopted, and every mandated item you find genuinely inapplicable, is a decline. For each decline, append a markdown table row to ${RUN}/plan-data/declines/${repo}.md in the format of ${RUN}/DECLINES.md's table: | Addon | Library surface (major, member) | Why declined | Evidence (file:line) | Run item |. Create the file with no header, LF. NEVER file a GitHub issue. Record the candidates and the decisions in the bundle's plan file as the command describes, written in the same commit as the work or a final "RV-${repo}: revendor bundle decisions" commit.
D. If something cannot be done headlessly, or a mandate is impossible here, append "<ID>\\t${repo}\\t<reason>" to ${RUN}/plan-data/exceptions/${repo}.tsv (LF). Never skip silently.
E. If the gate goes red for a reason unrelated to your change, or the tree is dirty with work you did not do, STOP and report blocked with the output.
Finish with a clean tree. Report "remaining" honestly: anything in A to C not yet done. You may stop when your context is getting long, and a fresh round continues from git.
This is round ${round}.${prev ? ` The previous round reported remaining: ${JSON.stringify(prev)}` : ''}`, { label: `m6:${repo}:r${round}`, phase: 'Execute', schema: EXEC })

const review = (repo, round) => agent(`Independent reviewer, milestone M6 (LibKa0s v1.129.0 re-vendor and adoptions), repo ${G}/${repo}, branch ${BR}. You did not write these changes; be skeptical. Start every Bash call with \`cd ${G}/${repo} && \`. Context: ${RUN}/01_SPEC.md §6 and §8, ${RUN}/plan-data/m3-handoff.md, the plugin command ${CMD}. ${brief(repo)}
1. List this run's M6 commits: \`git log --format='%h %s' $(awk '$1=="${repo}"{print $2}' ${RUN}/plan-data/base.tsv)..HEAD\`. Only the commits from RV-${repo} onward, plus those naming an M6 item, are M6. Check the following.
   - The payload is byte-identical to tag v1.129.0: \`diff -r <(git -C ${G}/LibKa0s archive v1.129.0 ...)\` or equivalent, minus only the icons pruned per the declaration. The same holds for tests/_kit/ against the tag's kit.
   - The provenance line names v1.129.0, and the declaration and README credits are in step.
   - docs/revendor/2026-12-08-v1.129.0/ is complete per the command, with every 3a-3j section.
   - Every mandated adoption in §6 that applies here is done or properly declined, and every LIB-* addon side retires the host workaround.
   - Each adoption has a real characterization test that would fail without the change, and its docs and smoke rows are in step.
   - No version bump, no hand edits under libs/ or tests/_kit/, and no frozen bundle touched.
2. Read ${RUN}/plan-data/declines/${repo}.md and ${RUN}/plan-data/exceptions/${repo}.tsv, if present. Is each decline reasoned, with evidence? Is any MANDATED item declined without real cause? That is a problem.
3. Run \`bash ${RUN}/plan-data/resume-state.sh | grep -E "OPEN M6 .* ${repo}$"\`. Any open item is a problem.
4. Re-run the gate yourself, in the FOREGROUND: ka0s-bounded luacheck . (0/0), ka0s-bounded lua tests/run.lua, and every client run CLAUDE.md requires. Check eol on changed files, and that the case list and badge match.
5. Verdict pass only if all of the above hold. If pass: \`git notes --ref=ka0s-review add -f -m "M6 review r${round}: pass; <gate totals>" HEAD\`. Do not modify code. Never push.`, { label: `m6-review:${repo}:r${round}`, phase: 'Review', schema: REV })

const repair = (repo, rev, n) => agent(`You are the M6 repair executor (round ${n}), repo ${G}/${repo}, run ${RUN}. An independent reviewer failed this repo's M6 work:
${JSON.stringify(rev.problems, null, 1)}
Reviewer's gate: ${rev.gate}

${FENCES.replaceAll('<repo>', repo)}

Context: 01_SPEC.md §6, plan-data/m3-handoff.md, ${CMD}. ${brief(repo)} Fix each problem. Follow-up commits use the original item's ID: "<ID>: fix ..." (RV-${repo} for re-vendor/adoption work). A decline a reviewer rejects becomes an adoption, and you delete its row from ${RUN}/plan-data/declines/${repo}.md. Gate before each commit, and leave a clean tree. End commit messages with:
${TRAILER}`, { label: `m6-repair:${repo}:${n}`, phase: 'Review', schema: EXEC })

const results = await pipeline(REPOS,
  async (repo) => {
    const rounds = []
    let prev = null
    for (let round = 1; round <= 5; round++) {
      const r = await execute(repo, round, prev)
      if (!r) { rounds.push({ round, dead: true }); break }
      rounds.push({ round, worked: r.worked.length, remaining: r.remaining.length, adopted: r.adopted, declined: r.declined, gate: r.gate })
      if (isBlocked(r.blocked)) return { repo, rounds, blocked: r.blocked }
      if (r.remaining.length === 0) break
      prev = r.remaining
    }
    return { repo, rounds }
  },
  async (ex, repo) => {
    if (!ex || ex.blocked) return ex
    let rev = await review(repo, 1)
    let n = 0
    while (rev && rev.verdict === 'fail' && n < 2) {
      n++
      await repair(repo, rev, n)
      rev = await review(repo, n + 1)
    }
    return { ...ex, repairs: n, review: rev }
  },
)
return results.map((r, i) => r ? { repo: r.repo, rounds: r.rounds, blocked: r.blocked || '', verdict: r.review ? r.review.verdict : 'none', repairs: r.repairs || 0, problems: r.review ? r.review.problems.map(p => p.id + ': ' + p.problem).slice(0, 8) : [], gate: r.review ? r.review.gate : '' } : { repo: REPOS[i], dead: true })
