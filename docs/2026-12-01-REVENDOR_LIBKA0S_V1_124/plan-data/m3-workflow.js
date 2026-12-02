export const meta = {
  name: 'revendor-v1-124-m3',
  description: 'M3: comprehensive non-interactive sync-docs in 20 addons and 3 upstreams, each reviewed and repaired once if needed',
  phases: [{ title: 'Sync' }, { title: 'Review' }, { title: 'Repair' }],
}
const G = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const BR = 'feat/2026-12-01-revendor-libka0s-v1-124'
const BUNDLE = `${G}/Ka0sAddonsCommonTasks/docs/2026-12-01-REVENDOR_LIBKA0S_V1_124`
const PLUG = '/home/tushar/.claude/plugins/cache/dev-copilot/dev-copilot/2.13.0'
const TR = `End every commit message with these two trailer lines:\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JV4dmPHy9nopDq9He2Qrht`
const FENCE = `FENCES: Run every shell command in the FOREGROUND and wait for it: never return while a command is still running. Never write a loop that waits on pgrep -f or ps matching a command line: the loop's own command line matches and it waits forever. Never push, merge, tag, reset --hard, checkout . or touch GitHub. Never bump a version (TOC, CHANGELOG release heading, plugin.json, standard version, library tag). Never edit libs/ or tests/_kit/ in an addon (vendored payload). New files must get the declared eol: git add f; rm f; git checkout -- f. Work only in this repo, on ${BR}: it exists in every addon; in an upstream create it from master if absent. If the tree is dirty when you start, read the diff: it is an interrupted earlier attempt at this item, so continue it rather than discard it. If the item's commit already exists (git log --format=%s master..${BR} | grep "^<ID>: "), verify it and report instead of redoing it. Ask nobody anything: this run is non-interactive. ${TR}`
const RES = { type: 'object', properties: {
  id: { type: 'string' }, status: { type: 'string', enum: ['committed', 'blocked', 'nothing'] },
  commits: { type: 'array', items: { type: 'string' } }, summary: { type: 'string', description: 'what drift was found and fixed, per doc' },
  citationsFixed: { type: 'string', description: 'file:line old -> new, each comment-only, with the proof the target is right' },
  citationsAmbiguous: { type: 'string', description: 'file:line and why the target is not provable; left unedited' },
  deadExports: { type: 'string', description: 'reported only, never removed' },
  deferred: { type: 'string', description: 'drift that needs a version bump, an owner ruling or a code change; left undone' },
  tests: { type: 'string' }, problems: { type: 'string' } },
  required: ['id', 'status', 'summary', 'citationsFixed', 'citationsAmbiguous', 'deadExports', 'deferred', 'tests', 'problems'] }
const REV = { type: 'object', properties: { id: { type: 'string' }, verdict: { type: 'string', enum: ['pass', 'fail'] }, findings: { type: 'string' }, tests: { type: 'string' } }, required: ['id', 'verdict', 'findings', 'tests'] }

const KIND = {
  addon: `This is a Ka0s WoW addon. Its M2 work on ${BR} (git log master..${BR}) adopted LibKa0s v1.124.0 surfaces; ${BUNDLE}/plan-data/items.tsv and declined.tsv list which, and the addon's docs/revendor/2026-12-01-v1.124.0/ bundle records them. The docs must describe the addon as it is now, including every surface it adopted (place spec, TooltipBlock, IconChooser, header badges, Tooltip 2 placement, PixelSize, Feed and so on, whichever apply), the provenance line "Bundles LibKa0s v1.124.0", the kit revision 68 and its test_toc_paths suite, and the current test totals. Regenerate docs/test-cases.md and set the README test badge to the measured totals if the repo keeps them.`,
  LibKa0s: `This is the library itself, at the pushed tag v1.124.0 on master. Sync its own docs (README, CLAUDE.md, ARCHITECTURE, docs/api/, CONSUMERS or adopter lists, testing docs) to the code: the new majors ForeverDB, Verdict, Feed and TooltipBlock, Options 39 IconChooser and its lease members, shownWhen {all=}, the fourth banner act, WidgetsDragPlace and the place spec, WidgetsHeader 3, Core.PixelSize, Tooltip 2, kit revision 68. Where a doc lists which addons consume a surface, update it from the addons' run branches (${G}/<Addon>, branch ${BR}). No CHANGELOG release heading and no tag: v1.124.0 already exists, so a doc change lands after the tag on the branch.`,
  WowAddonStandards: `This is the Ka0s WoW Addon Standard. Sync its README, CLAUDE.md, context pack and any section that names LibKa0s surfaces, majors or versions so it matches LibKa0s v1.124.0 and the addons as they now stand. Do NOT change a rule's meaning: a change that would need a standard version bump under this repo's own CLAUDE.md is reported in deferred and left undone. Factual references (a surface name, a file name, a version the docs quote) may be corrected.`,
  'dev-copilot': `This is the dev-copilot Claude Code plugin. Sync its README, CLAUDE.md, ARCHITECTURE and command/profile docs to the code (commands, agents, profiles, bin scripts, hooks), with special care for anything that names LibKa0s surfaces, the kit revision or the revendor flow, which v1.124.0 changed (kit 68, test_toc_paths). No version bump in plugin.json or the CHANGELOG.`,
}

const syncPrompt = (it) => `You are executing item ${it.id} in ${G}/${it.repo}: a COMPREHENSIVE /dev-copilot:sync-docs for the LibKa0s v1.124.0 re-vendor run planned in ${BUNDLE}/00_PLAN.md (read "Owner rulings", "M3" and "Agent fences").
Follow the command exactly as written in ${PLUG}/commands/sync-docs.md and, for a WoW repo, ${PLUG}/profiles/wow/sync-docs.md (run ${PLUG}/bin/dev-copilot-profile ${G}/${it.repo} to learn the profile). Do every step: count-claim verification, command/script parity, config/env drift, dependency drift, dead-export detection, the comment-citation check, TODO.md, conservative CHANGELOG.
${KIND[it.kind]}
The run is non-interactive, so the owner's rulings stand in for every confirmation the command would ask for:
- Comment citations: fix ONLY the unambiguous ones, where the correct target is provable (the symbol or file exists under exactly one new name or line, and you show the proof). Comment-only: never touch a line that runs, a string or a key. Every other citation is listed in citationsAmbiguous, unedited.
- Dead exports: report only, never remove.
- Layout scaffolding (creating ARCHITECTURE or CLAUDE/AGENTS layouts): do not scaffold; report it in deferred.
- The README carries no command table (collection ruling).
- Frozen dated records (docs/audits/, docs/reviews/, docs/automated-tests/, docs/perf-analysis/, docs/revendor/<other runs>/, dated bundles) are read, never edited.
Then run the repo's own gate per its CLAUDE.md in the FOREGROUND (for an addon: ~/.claude/dev-copilot/bin/ka0s-bounded luacheck . at 0/0, ~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua green plus any client it requires, the 1500-line cap; for the upstreams whatever their CLAUDE.md names). Commit with subject "${it.id}: Sync docs for the v1.124.0 re-vendor". If there is truly no drift, still verify that and return status=nothing with the evidence.
${FENCE}`

const reviewPrompt = (it) => `Independent, skeptical review of item ${it.id} in ${G}/${it.repo}, branch ${BR}: the commits whose subject starts "${it.id}: " (git log master..${BR}). You did not write it. It is a comprehensive sync-docs under ${BUNDLE}/00_PLAN.md (M3 and the citation ruling), following ${PLUG}/commands/sync-docs.md.
Check: (1) Every claim the commit changed or left in README, CLAUDE.md, ARCHITECTURE, DEPENDENCIES, testing and smoke docs is TRUE against the code today: spot-check counts, file names, slash commands, settings, surfaces named, the LibKa0s version and kit revision, the test badge against a fresh run. (2) Coverage: the repo's new feature set from this run (git log master..${BR}, the docs/revendor/2026-12-01-v1.124.0/ bundle in an addon, the v1.124.0 surfaces in an upstream) is actually documented; look for docs it should have touched and did not. (3) Every citation fix is comment-only and its target provable; no runnable line, string or key changed (git diff master..${BR} -- '*.lua' '*.py' '*.sh' '*.js' and check each hunk). (4) No version bump, no vendored payload edit, no frozen record edited, no dead export removed, no command table in the README. (5) eol as declared. (6) Re-run the gate yourself in the FOREGROUND.
If it passes: git notes --ref=ka0s-review add -f -m "${it.id} pass: <one-line evidence + test totals>" <last ${it.id} commit>. If it fails, give precise, actionable findings with file:line. Do not modify anything else. Never push.`

const repairPrompt = (it, findings) => `Item ${it.id} in ${G}/${it.repo} (branch ${BR}) failed independent review. Findings:\n${findings}\nFix every finding properly, following ${BUNDLE}/00_PLAN.md (M3) and ${PLUG}/commands/sync-docs.md. Re-run the full gate and commit with subject "${it.id}: Address review findings". If a finding is wrong, explain why in problems rather than complying.\n${FENCE}`

const out = await pipeline(args.items,
  async (it) => {
    const res = await agent(syncPrompt(it), { label: it.id, phase: 'Sync', schema: RES })
    if (!res || res.status === 'blocked') return { id: it.id, res, review: null }
    if (res.status === 'nothing') return { id: it.id, res, review: null }
    let rev = await agent(reviewPrompt(it), { label: `review:${it.id}`, phase: 'Review', schema: REV })
    let rep = null
    if (rev && rev.verdict === 'fail') {
      rep = await agent(repairPrompt(it, rev.findings), { label: `repair:${it.id}`, phase: 'Repair', schema: RES })
      rev = await agent(reviewPrompt(it), { label: `rereview:${it.id}`, phase: 'Review', schema: REV })
    }
    if (rev && rev.verdict === 'fail') log(`${it.id} still failing review after one repair`)
    return { id: it.id, res, repair: rep, review: rev }
  })
return out
