export const meta = {
  name: 'collection-sweep-m3-m4-library-standard',
  description: 'M3: LibKa0s v1.129.0 (issues, LIB-* items, own findings, release+tag) serially; M4: standard v2.128.0 in parallel',
  phases: [
    { title: 'LibKa0s', detail: 'serial work packages on the run branch' },
    { title: 'LibKa0s review', detail: 'independent review + repair' },
    { title: 'Release', detail: 'release gate, merge, tag v1.129.0, push (pre-authorized)' },
    { title: 'Standard', detail: 'v2.128.0 + review' },
  ],
}
const G = '/mnt/d/Profile/Users/Tushar/Documents/GIT'
const RUN = `${G}/Ka0sAddonsCommonTasks/docs/2026-12-08-COLLECTION_SWEEP`
const BR = 'feat/2026-12-08-collection-sweep'
const LK = `${G}/LibKa0s`
const TRAILER = `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JV4dmLMf5AzabPNLFwCrV4`
const RES = { type: 'object', properties: {
  pkg: { type: 'string' },
  worked: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, outcome: { type: 'string', enum: ['committed','exception'] }, commit: { type: 'string' }, note: { type: 'string' } }, required: ['id','outcome','note'] } },
  minorsBumped: { type: 'string', description: 'files whose minor you bumped, old->new' },
  gate: { type: 'string' }, blocked: { type: 'string' },
  forLater: { type: 'string', description: 'anything the release step or M6 adopters must know (API names, adoption notes)' },
}, required: ['pkg','worked','minorsBumped','gate','blocked','forLater'] }

const LKFENCE = `Repo ${LK}, branch ${BR}. Start EVERY Bash call with \`cd ${LK} && \`. Read CLAUDE.md, docs/releasing.md (steps 1 to 6 bind every change: test first, bump the minor of every file you change, add a tests/majors.lua row for a new module, CHANGELOG entries under an unreleased v1.129.0 block, the docs/api/ doc for every major whose minor moved, and the case list), and ${RUN}/01_SPEC.md §3 and §8.
MINOR RULE: this whole branch is ONE release (v1.129.0). Bump a file's minor at most once on this branch: if \`git diff v1.128.0 -- <file>\` shows its minor already moved, do not bump it again. A testkit change bumps the kit revision once on the branch.
Gate before every commit, in the FOREGROUND: \`~/.claude/dev-copilot/bin/ka0s-bounded luacheck .\` = 0/0 and \`~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua\` green, plus every other client or check its CLAUDE.md names for a commit. Line endings: the eol \`git check-attr eol\` declares (docs/test-cases.md is CRLF per releasing.md step 6).
Commit subject "<ITEM-ID>: <summary>" ("<ID1> + <ID2>: ..." for joint ones). End every commit message with:
${TRAILER}
Never push, merge or tag (only the release step does that). Never reset --hard, checkout . or stash, and never touch another repo except appending exception rows "<ID>\\tLibKa0s\\t<reason>" (LF) to ${RUN}/plan-data/exceptions/LibKa0s.tsv. Leave a clean tree. If the gate goes red for a reason that is not yours, STOP and report blocked.
Item details: ${RUN}/plan-data/work/LibKa0s.json (LKA-* and LIB-*: evidence, fix, ruling, origin_repo) and ${RUN}/inputs/issue-LK-<n>.md for ISS-LK<n>. For a LIB-* item, also read the originating addon finding's bundle (origin_repo's docs/reviews/2026-12-08 and docs/audits/2026-12-08) so the surface fits that consumer. Do NOT edit the addon itself: its adoption is M6.`

const PKGS = [
  { pkg: 'P1-hygiene', ids: ['LKA-7','LKA-8','LKA-9','LKA-10','LKA-11','LKA-12','LKA-13','LKA-1'], note: 'LKA-7: remove the top-level ignore and fix the 212/432 warnings it hid properly (prefer _ names or per-line justified inline ignores only where lint allows). LKA-1: the adoption brief gains an option to collate declines in a run register when the owner directs it, and keeps issues as the default.' },
  { pkg: 'P2-records', ids: ['LKA-14','LKA-15','LKA-16','LKA-6'], note: 'LKA-14 and LKA-15: record them (releasing.md says tags are not backfilled; history is not rewritten). Write the exception rows, or a short doc note where a doc should say it. LKA-16: fix the labels with gh (`gh issue edit -R tusharsaxena/LibKa0s`): closed issues lose open-only state labels per the issue-* convention. This is a GitHub write the owner\'s run authorizes; record what changed in the commit message of a doc commit, or as an exception row if nothing in-tree changes. LKA-6: move CLAUDE.md\'s measurement log into a record doc (e.g. docs/measurements.md, linked from CLAUDE.md), so CLAUDE.md becomes a working brief. Keep every rule; drop nothing normative.' },
  { pkg: 'P3-bands', ids: ['ISS-LK128','LKA-2','LKA-3','LKA-4','LKA-5'], note: 'ISS-LK128: peel IconBrowser.lua and tests/test_media.lua exactly as inputs/issue-LK-128.md designs (new file, LibKa0s.xml order, pairing guard, majors.lua, API doc, `lua tools/gen-api-members.lua` if the manifest needs it). Then LKA-2 to LKA-5 per their rulings: one source of truth for band rulings, every fired trigger either peeled or re-ruled with a dated trigger.' },
  { pkg: 'P4-testkit', ids: ['LIB-DW-18','LIB-ORB-3'], note: 'One kit revision bump for both. Kit self-tests prove each one: __fireHooks fires recorded hooksecurefunc/HookScript installs; M.__fire allocation is independent of unrelated registrations. Keep M.__registrations()\'s public shape.' },
  { pkg: 'P5-core-widgets', ids: ['ISS-LK132','ISS-LK131'], note: 'Follow the design notes exactly. #132 is option 1 (opt-in stopAt), with the kit\'s fake non-owned parent test. #131 is the place-spec width.' },
  { pkg: 'P6-options', ids: ['ISS-LK127','ISS-LK133','LIB-LKST-17','LIB-PCS-25'], note: 'TextRow gapBelow (the library\'s own VerdictSettings note uses it); function tooltips under pcall, accepted by the schema check; a public media-picker member; O.SkinNoticeArm (read PrettyChat\'s and two other addons\' NOTICE_RETRY blocks: grep -rn NOTICE_RETRY ${G}/*/settings ${G}/*/core ${G}/*/modules, read-only, so the surface replaces them exactly).' },
  { pkg: 'P7-iconbrowser', ids: ['LIB-ORB-17','LIB-QCS-15'], note: 'Do this on top of the P3 peel. Per-request fileIdOnly passed through OptionsIconChooser; a pool-safe picker-open seam in place of HookScript on a pooled AceGUI widget, with the default trackPicker fixed the same way.' },
  { pkg: 'P8-majors-a', ids: ['LIB-ABT-6','LIB-PCS-10','LIB-ABT-13','LIB-RNG-3','LIB-CM-17'], note: 'LIB-ABT-6 and LIB-PCS-10 are one change (Slash isPerfHeld): commit "LIB-ABT-6 + LIB-PCS-10: ...". Sim: a panel show/hide notification, plus panel.close pass-through (close == false: no close mark, not on UISpecialFrames). DebugLog: the suppressed-count suffix.' },
  { pkg: 'P9-majors-b', ids: ['LIB-IS-43','LIB-TC-35','LKA-21','LKA-20','LKA-22','LKA-23','LKA-24','LKA-25'], note: 'TooltipBlock LineFont reads each font once, plus a library perf scenario; Skin Escape; ForeverDB combat refusal (not cached; API doc); Recipes empty answer made truly read-only, or the contract corrected; Feed: instance state follows the newest shell, the push-allocation claim measured or corrected, the sticky-glow OnUpdate disarmed when idle, glow corners not double-blended; every secret-number reader asks issecretvalue before comparing.' },
  { pkg: 'P10-export', ids: ['ISS-LK122'], note: 'Build LibKa0s-Export-1.0 exactly as inputs/issue-LK-122.md designs: new module file(s), LibKa0s.xml, tests/majors.lua row, the full test list in the note, docs/api/Export.md, CHANGELOG. LootHistory\'s adoption is M6, not now.' },
  { pkg: 'P11-docs', ids: ['ISS-LK130','LKA-17'], note: 'ISS-LK130: adoption-prompt sections for every major after v1.78.0 through v1.129.0, including what this branch added (read `git log v1.128.0..HEAD` and the CHANGELOG block). LKA-17: the adoption-prompt half is done by ISS-LK130. The CONSUMERS.md census half is M7 (ISS-LK129), so commit LKA-17 together with ISS-LK130 and say so.' },
]

const lkPkg = (p) => agent(`Milestone M3, LibKa0s v1.129.0, package ${p.pkg}: items ${p.ids.join(', ')}.
${LKFENCE}
Package notes: ${p.note}
First check \`git log --format=%s $(awk '$1=="LibKa0s"{print $2}' ${RUN}/plan-data/base.tsv)..HEAD\`. If an item already has its commit, verify it and move on (this may be a resumed run). Work each item test-first, then gate and commit. An item that is wrong, already done, or impossible gets an exception row with the reason. Report what later steps (the release, M6 adopters) must know in forLater: exact API names, option keys, and adoption snippets.`, { label: `m3:${p.pkg}`, phase: 'LibKa0s', schema: RES })

const LKREV = { type: 'object', properties: { verdict: { type: 'string', enum: ['pass','fail'] }, problems: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['id','problem','fix'] } }, gate: { type: 'string' } }, required: ['verdict','problems','gate'] }

const lkReview = (round) => agent(`Independent reviewer for LibKa0s's v1.129.0 branch (${LK}, ${BR}), round ${round}. You wrote none of it; be skeptical. Start every Bash call with \`cd ${LK} && \`.
Review every commit in \`git log v1.128.0..HEAD\` against its item (${RUN}/plan-data/work/LibKa0s.json, ${RUN}/inputs/issue-LK-*.md, ${RUN}/01_SPEC.md §3). For each change check:
- correctness, secret-value and taint safety, and behavior on both clients;
- that the API is additive (no existing host breaks);
- that tests are real (they fail without the change);
- the minor rule: each changed file's minor moved exactly once against v1.128.0, and the kit revision once if testkit/ changed;
- a tests/majors.lua row for any new module, and LibKa0s.xml order;
- CHANGELOG, docs/api/ and the case list in step;
- no file over the 1500 cap.
Also run \`bash ${RUN}/plan-data/resume-state.sh | grep "OPEN M3"\`. Everything except LK-REL-129 must be done or excepted, and each exception in ${RUN}/plan-data/exceptions/LibKa0s.tsv must be justified. Re-run the gate in the FOREGROUND (ka0s-bounded luacheck . = 0/0, ka0s-bounded lua tests/run.lua, plus every client its CLAUDE.md names). Verdict pass only if all of it holds. Do not modify code. Never push.`, { label: `m3-review:r${round}`, phase: 'LibKa0s review', schema: LKREV })

const lkRepair = (rev) => agent(`Repair executor, LibKa0s v1.129.0 branch. An independent reviewer failed it with these problems:
${JSON.stringify(rev.problems, null, 1)}
${LKFENCE}
Fix each problem. Follow-up commits are prefixed "<ID>: fix ..." with the original item ID.`, { label: 'm3-repair', phase: 'LibKa0s review', schema: RES })

const REL = { type: 'object', properties: { tagged: { type: 'boolean' }, tagSha: { type: 'string' }, masterSha: { type: 'string' }, bundle: { type: 'string' }, gate: { type: 'string' }, notes: { type: 'string' }, blocked: { type: 'string' } }, required: ['tagged','gate','notes','blocked'] }
const release = () => agent(`Item LK-REL-129: release LibKa0s v1.129.0. The owner PRE-AUTHORIZED this run to merge LibKa0s's run branch to master, tag v1.129.0 and push once the full release gate passes. That authorization covers LibKa0s only.
Repo ${LK}, branch ${BR}. Start every Bash call with \`cd ${LK} && \`. Follow docs/releasing.md steps 4 to 7 to the letter for v1.129.0:
- finish the CHANGELOG version block (dated heading, each file's new minor), the API docs and the case list;
- move every version-bearing line to 1.129.0 and prove the tree;
- run the release automated-test bundle (all four suites, complexity warnings == 0, perf), write its ANALYSIS.md and the release-notes line, and commit them as the second commit;
- check every one of the tag's hard preconditions off the manifest.
Step 8 (re-vendor every consumer) is milestone M6 of this run. Do NOT do it here, and note that in the release record where step 8 asks.
If any gate fails, fix it if the fix is clearly within this release's own changes (commit prefix "LK-REL-129: ..."). Otherwise STOP with blocked set and nothing merged or tagged.
When everything passes:
1. \`git fetch origin\`, and confirm origin/master has not moved past this branch's base (if it has, STOP: blocked).
2. \`git switch master && git merge --no-ff ${BR} -m "Merge ${BR}: v1.129.0 ..."\` (a concise summary, ending with the two trailer lines below).
3. \`git tag -a v1.129.0 -m "v1.129.0"\` on the merge commit, or as releasing.md specifies.
4. \`git push origin master && git push origin v1.129.0\`.
5. \`git switch ${BR} && git merge --ff-only master\`, so the run branch carries the merge for M7, then \`git push origin ${BR}\`.
Trailer lines:
${TRAILER}
Report tagSha, masterSha and the bundle path.`, { label: 'm3-release', phase: 'Release', schema: REL })

const STDRES = { type: 'object', properties: { commit: { type: 'string' }, version: { type: 'string' }, checkStandard: { type: 'string' }, worked: { type: 'array', items: { type: 'string' } }, notes: { type: 'string' }, blocked: { type: 'string' } }, required: ['version','checkStandard','worked','notes','blocked'] }

const standard = async () => {
  const s = await agent(`Item STD-128: standard v2.128.0 in ${G}/WowAddonStandards on branch ${BR} (already checked out). Start every Bash call with \`cd ${G}/WowAddonStandards && \`. Its CLAUDE.md governs: version bump and date; the new changelog entry in STANDARDS.md, with the previous v2.127.0 entry moved verbatim to the top of standards/CHANGELOG.md; filename-§N citations; US English; LF; doc-set counts named with their members; the ripple to EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md and the playbooks where they restate the text; \`bash scripts/check-standard.sh\` exits 0.
Make exactly the changes in ${RUN}/01_SPEC.md §4. The findings, with evidence and suggested wording, are in ${RUN}/plan-data/work/WowAddonStandards.json. Owner rulings: DW-17 is that an opt-in automatic send is NOT a player's act, and the send waits for a click. Write the minimal precise normative text; do not widen scope. One commit, subject "STD-128: v2.128.0: <summary>" (individual commits per theme are fine, each prefixed "STD-128: "). End the message with:
${TRAILER}
Never push, merge or tag, and never touch another repo. Leave a clean tree.`, { label: 'm4:standard', phase: 'Standard', schema: STDRES })
  const r = await agent(`Independent reviewer for WowAddonStandards v2.128.0 (${G}/WowAddonStandards, ${BR}); start Bash calls with \`cd ${G}/WowAddonStandards && \`. Review \`git diff master..HEAD\` against ${RUN}/01_SPEC.md §4 and ${RUN}/plan-data/work/WowAddonStandards.json. Check:
- each change says exactly what the spec rules, with no scope creep;
- the version and date are bumped everywhere CLAUDE.md requires;
- the changelog moved correctly;
- the ripple is complete (grep EXECUTIVE_SUMMARY.md, NEW_ADDON_CONTEXT.md and the playbooks for the old text);
- US English;
- \`bash scripts/check-standard.sh\` exits 0 (run it).
If problems exist, FIX them yourself in a follow-up commit "STD-128: review fixes ..." (with the trailer lines ${JSON.stringify(TRAILER)}), re-run check-standard.sh, then report. Never push.`, { label: 'm4:review', phase: 'Standard', schema: STDRES })
  return { s, r }
}

const isBlocked = (b) => !!b && !/^\s*(none|n\/a|no|-)?\.?\s*$/i.test(b)

const library = async () => {
  const pk = []
  for (const p of PKGS) {
    const r = await lkPkg(p)
    pk.push(r)
    if (!r || isBlocked(r.blocked)) { log(`LibKa0s ${p.pkg} blocked: ${r ? r.blocked : 'agent died'}`); return { pk, stopped: p.pkg } }
  }
  let rev = await lkReview(1)
  let round = 1
  while (rev && rev.verdict === 'fail' && round < 3) {
    await lkRepair(rev)
    round++
    rev = await lkReview(round)
  }
  if (!rev || rev.verdict !== 'pass') return { pk, review: rev, stopped: 'review' }
  const rel = await release()
  return { pk, review: rev, release: rel }
}

const [lib, std] = await Promise.all([library(), standard()])
return {
  library: { stopped: lib.stopped || '', pkgs: lib.pk.map(p => p && ({ pkg: p.pkg, worked: p.worked.map(w => `${w.id}:${w.outcome}`), blocked: p.blocked, forLater: p.forLater })), review: lib.review && { verdict: lib.review.verdict, problems: lib.review.problems }, release: lib.release },
  standard: std,
}
