export const meta = {
  name: 'collection-sweep-m1-discovery',
  description: 'Audit + review all 21 Ka0s addons and LibKa0s, verify/collate findings per repo, analyze the in-scope issues',
  phases: [
    { title: 'Audit+Review', detail: 'wow-standards-audit and review per repo, in parallel' },
    { title: 'Collate', detail: 'independent verify + normalize per repo' },
    { title: 'Issues', detail: 'one design analysis per in-scope issue' },
  ],
}

const G = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const RUN = `${G}/Ka0sAddonsCommonTasks/docs/2026-12-08-COLLECTION_SWEEP`
const DATE = '2026-12-08'
const REPOS = ['AbsorbTracker','AuraMaster','BankLedger','CombatTrail','ConsumableMaster','DropWatcher','ItemSearch','KickCD','LibKa0sSkinTester','LootHistory','MultiMeters','OutfitterReborn','PanelMaster','PartyFrameEnhanced','PremadeGroupsFilterExtension','PrettyChat','QuickComms','RangeMaster','CharacterLedger','TradeCraft','WhatGroup','LibKa0s']

const WHERE = (repo) => `The repository for this run is ${G}/${repo} — treat it as "the repository in cwd". Your shell starts elsewhere and cd does not persist between Bash calls outside the working directory, so start EVERY Bash command with \`cd ${G}/${repo} && \` and use absolute paths for Read/Write/Glob/Grep. It is on branch feat/2026-12-08-collection-sweep with a clean tree. Do NOT commit, do NOT switch branches, do NOT modify any other repository. The standards repo is the local sibling ${G}/WowAddonStandards (read it there, or fetch per your playbook).`

const FINDING = {
  type: 'object',
  properties: {
    id: { type: 'string', description: 'stable id: <REPOABBR>-<n>' },
    origin: { type: 'string', description: 'e.g. audit:AT-D03, review:F12, or both' },
    severity: { type: 'string', enum: ['critical','high','medium','low'] },
    kind: { type: 'string', enum: ['must','should','bug','perf','test','doc','nit'] },
    route: { type: 'string', enum: ['addon','libka0s','standard','owner-decision','in-game-only'], description: 'where the fix lands; libka0s = needs a library change; standard = the standard itself is wrong/stale/ambiguous; owner-decision = a product choice only the owner can make; in-game-only = needs a live client to verify or fix' },
    title: { type: 'string' },
    evidence: { type: 'string', description: 'file:line citations, re-verified' },
    fix: { type: 'string', description: 'concrete fix: what to change, where, and the test that proves it' },
    effort: { type: 'string', enum: ['S','M','L'] },
    verdict: { type: 'string', enum: ['confirmed','corrected'] },
  },
  required: ['id','origin','severity','kind','route','title','evidence','fix','effort','verdict'],
}
const COLLATED = {
  type: 'object',
  properties: {
    repo: { type: 'string' },
    auditDir: { type: 'string' },
    reviewDir: { type: 'string' },
    gate: { type: 'string', description: 'lint + suites as measured by the review today (counts per client)' },
    findings: { type: 'array', items: FINDING },
    refuted: { type: 'array', items: { type: 'object', properties: { origin: { type: 'string' }, reason: { type: 'string' } }, required: ['origin','reason'] } },
    notes: { type: 'string' },
  },
  required: ['repo','auditDir','reviewDir','gate','findings','refuted','notes'],
}

phase('Audit+Review')
const repoResults = pipeline(REPOS,
  async (repo) => {
    const [audit, review] = await parallel([
      () => agent(`${WHERE(repo)}

Run the full Ka0s WoW Addon Standard compliance audit of this repository exactly as your playbook (AUDIT.md) specifies, against the CURRENT standard (v2.127.0). Bundle date: ${DATE}: write docs/audits/${DATE}/ (if that directory already exists, use ${DATE}-2). Be exhaustive: every MUST/SHOULD with file:line evidence. Return the chat summary (deviation counts by severity and the bundle path).`, { label: `audit:${repo}`, phase: 'Audit+Review', agentType: 'dev-copilot:wow-standards-audit' }),
      () => agent(`${WHERE(repo)}

Review scope: all (the whole repository, not just a diff). Re-run its lint and every suite from scratch first (both clients where its CLAUDE.md names both). Write the bundle to docs/reviews/${DATE}/ (if that directory already exists, use ${DATE}-2). Be exhaustive and principal-level: correctness, taint/secret values, events, frames, performance, error handling, tests, docs drift, naming. Return the chat summary (finding counts by severity, gate numbers and the bundle path).`, { label: `review:${repo}`, phase: 'Audit+Review', agentType: 'dev-copilot:review' }),
    ])
    return { repo, audit, review }
  },
  async (r) => {
    if (!r) return null
    const repo = r.repo
    const out = await agent(`${WHERE(repo)}

You are the independent collator and skeptic for this repo's discovery. Two agents just wrote:
- a standards audit bundle under docs/audits/${DATE}*/ (02_DEVIATIONS.md, 03_EVIDENCE.md, 05_EXECUTION_PLAN.md)
- a code review bundle under docs/reviews/${DATE}*/ (01_FINDINGS.md, 02_PROPOSED_CHANGES.md, 04_EXECUTION_PLAN.md)
Their summaries:
AUDIT: ${String(r.audit).slice(0, 3000)}
REVIEW: ${String(r.review).slice(0, 3000)}

Do this:
1. Read both bundles in full. Make one deduplicated list of every deviation and finding (an audit deviation and a review finding about the same defect become ONE entry, origin "both").
2. VERIFY EACH ONE yourself: open the cited file:line in the code and confirm the defect is real and the citation is right. Correct wrong citations (verdict "corrected"). Anything that does not hold up goes in "refuted" with the reason; be skeptical: plausible-but-wrong findings must not survive. Do not drop real ones to make the list short; nits stay, as kind "nit".
3. For each surviving entry, give a concrete fix (what to change, where, and the test that proves it) and a route:
   - addon: fixable in this repo.
   - libka0s: needs a change in LibKa0s (say which major/member).
   - standard: the standard text is wrong, stale or ambiguous (cite the section as filename-§N).
   - owner-decision: a genuine product choice only the owner can make.
   - in-game-only: can only be fixed or verified on a live client.
   Code under libs/ and tests/_kit/ is vendored LibKa0s: a defect there routes to libka0s, never addon.
4. Write the result as JSON to ${RUN}/inputs/findings-${repo}.json (pretty-printed, LF line endings), and return the same object.`, { label: `collate:${repo}`, phase: 'Collate', schema: COLLATED })
    return out
  },
)

phase('Issues')
const ISSUE_DESIGN = `Write a design note in Markdown, LF line endings, with these sections: Problem; Current code (file:line); Design (exact API/data shapes, defaults, behavior on both clients, secret-value and taint safety); Files to change (library and each adopting addon, file:line); Tests (each case named); Adopters and adoption steps; Risks; Dependencies on other items in this run; Effort (S/M/L). Return a 10-line summary.`
const ISSUES = [
  { key: 'LK-122', repo: 'LibKa0s', n: 122, extra: 'Owner ruling: design it fully, build LibKa0s-Export-1.0 in v1.129.0, and adopt it in LootHistory on all five History-window tabs (History, Insights, Timeline, Holdings, Farm incl. Details tabs and sessions list). Study LootHistory\'s current CSV export and every tab\'s data source, plus any other addon that hand-rolls an export or copy window, and LibKa0s\'s existing copy window / Widgets surfaces it should reuse. Follow the library\'s conventions (docs/releasing.md, tests/majors.lua, docs/api/).' },
  { key: 'LK-127', repo: 'LibKa0s', n: 127, extra: 'Design the library-side fix (TextRow gap or helper) AND sweep every one of the 21 Ka0s addons\' settings pages for a note/label line flush on a host-drawn widget, or a copied number used as a spacer instead of the library scalar. List every site with file:line.' },
  { key: 'LK-128', repo: 'LibKa0s', n: 128, extra: 'Measure both files now. Decide peel vs re-rule for each with reasons, using CLAUDE.md\'s band census rules; if peel, give the exact split (which functions move to which new file, load order, LibKa0s.xml/TOC/majors.lua impact).' },
  { key: 'LK-129', repo: 'LibKa0s', n: 129, extra: 'Find the census tool and FU-LK-CONSUMERS procedure. Note it must run AFTER every addon is re-vendored to v1.129.0 and adopted; describe the exact steps and inputs.' },
  { key: 'LK-130', repo: 'LibKa0s', n: 130, extra: 'Decide the shape (per release vs per major), list every major and notable member shipped after v1.78.0 through v1.128.0 (from CHANGELOG.md and docs/api/), and include what v1.129.0 will add (Export major, Place width, pixel stopAt, function tooltips, TextRow gap).' },
  { key: 'LK-131', repo: 'LibKa0s', n: 131, extra: 'Read WidgetsDragPlace and AuraMaster/docs/revendor/2026-12-01-v1.124.0/03_DECISIONS.md:47-59 and AuraMaster\'s workaround.' },
  { key: 'LK-132', repo: 'LibKa0s', n: 132, extra: 'Owner ruling: option 1 (stopAt, opt-in). Include TradeCraft\'s adoption: its docked Mats tree footer moves to Widgets.Footer with the stop, its Documented-deviations row is retired, and its test "panel never writes to ProfessionsFrame" stays green.' },
  { key: 'LK-133', repo: 'LibKa0s', n: 133, extra: 'Include TradeCraft\'s adoption on the list.elsewhere row (settings/Pages.lua) and any other addon row that would benefit.' },
  { key: 'CT-13', repo: 'CombatTrail', n: 13, extra: 'Also check whether wago.tools DB2 data is reachable from this environment (try fetching e.g. https://wago.tools/db2/SpellName?build=... and the Forever (wowf) build); explain the research plan per client, the seed file shape, the docs/validate-seeds.md contract, the record-schema change and migration.' },
  { key: 'IS-8', repo: 'ItemSearch', n: 8, extra: 'Compare ItemSearch core/RecipeReagentsForever.lua and core/GatherNodes.lua with LibKa0s Recipes-1.0 (LibKa0s repo) field by field; list every consumer call site to repoint.' },
  { key: 'CM-50', repo: 'ConsumableMaster', n: 50, extra: 'Run lua tests/perf.lua now, find where recompute and dormant allocate, and propose the fix that brings both under ceiling without raising the ceiling (raising is only acceptable with a measured justification).' },
  { key: 'CM-SMALL', repo: 'ConsumableMaster', n: '15, #13 and #12', extra: 'Cover all three issues (15: /cm gc verb; 13: _viewedSpecAuto checkbox; 12: craftingQualityAtlas memo) in one note, one design section each, following the standard\'s slash-command and options-ui sections.' },
]
const issueResults = parallel(ISSUES.map(i => () => agent(`Analyze GitHub issue ${i.repo}#${i.n} (read it with \`gh issue view <n> -R tusharsaxena/${i.repo}\`; for "15, #13 and #12" read each). Repos are local siblings under ${G}/ (start each Bash command with \`cd <abs path> &&\`). Read-only: do NOT modify any repository except writing your note. ${i.extra}

${ISSUE_DESIGN} Write the note to ${RUN}/inputs/issue-${i.key}.md.`, { label: `issue:${i.key}`, phase: 'Issues' })))

const [repos, issues] = await Promise.all([repoResults, issueResults])
return {
  repos: repos.map((r, i) => r ? { repo: r.repo, gate: r.gate, n: r.findings.length, refuted: r.refuted.length, byRoute: r.findings.reduce((a, f) => (a[f.route] = (a[f.route] || 0) + 1, a), {}), bySev: r.findings.reduce((a, f) => (a[f.severity] = (a[f.severity] || 0) + 1, a), {}) } : { repo: REPOS[i], failed: true }),
  issues: issues.map((s, i) => ({ key: ISSUES[i].key, summary: s })),
}
