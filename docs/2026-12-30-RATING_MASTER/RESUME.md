# Resume

1. `KA0S_GIT=/mnt/d/Profile/Users/Tushar/Documents/GIT bash docs/2026-12-30-RATING_MASTER/plan-data/resume-state.sh` shows what is done.
2. If RatingMaster's tree is dirty, read the diff. Finish the first TODO item, or stash with a message naming it. Never
   `reset --hard` unread work.
3. Relaunch from the first TODO item in manifest order. Agents skip an item already committed.
4. At each milestone run the plan's checkpoint, push the feature branches and `refs/notes/ka0s-review`, add a row to `checkpoints.tsv`.
   The lead pushes, not agents.
5. Never merge, tag, bump a version, touch the roster or CurseForge, or close an issue without the owner.
6. After the merge, delete every branch, stash and worktree this run made (RatingMaster, Ka0sAddonsCommonTasks).

This bundle is committed from a worktree, because other sessions use the shared checkout.

## Later developments
- **2026-12-30, after M1:** the probe is in RatingMaster 25e0b31 and the owner was told. Records live in
  `RatingMasterDB.global.probe` (`main`, `shift`, `combat`), not in a saved variable of their own: the standard forbids that. Read them
  from `WTF/Account/<account>/SavedVariables/RatingMaster.lua` in each client.
- **Build copy.** The game loads the main RatingMaster folder, so from M2 on items are committed on `build/2026-12-30-rating-master`
  in a worktree, and the lead fast-forwards `feat/2026-12-30-rating-master` to it at each checkpoint. Delete the worktree and that
  branch at cleanup. If the worktree is gone, the commits are still in the main repo: add it again.
- **Settled by M1:** no scale, opacity, lock or Reset position. A General visibility dropdown (always, in combat, out of combat, never)
  stands in for *Show in combat*; tooltip code asks `NS.MayShow()`.
- **Lead's call for RM-PREV:** the first-run skin picker must not open the settings by itself at login. Only the picker's eye, the
  launcher and `/rtm test` open the preview.
- **Unconfirmed on Retail:** `GetRangedAttackPowerForStat` and the crit and regen functions. The probe settles it.

- **2026-12-30, Forever probe read:** see `inputs/PROBE_FOREVER.md`. Its six fixes are item RM-PFIX, run after M2 and
  before M3. `/rtm probe shift`, `/rtm probe combat` and the Retail run are still owed by the owner.
- **2026-12-30, M2 checkpoint:** remote `feat/2026-12-30-rating-master` is at f319b1f. The local checkout in GIT/RatingMaster is
  behind on purpose, because the owner may still be probing with it; fast-forward it with `git pull --ff-only` later.
- **Lead's call:** Forever racial traits that raise a stat by a percentage (20598, 20591, 20550) count like talents. RM-PFIX
  adds them. Buffs still do not count.
- **2026-12-30, M3 checkpoint:** remote `feat/2026-12-30-rating-master` is at 81b2931; GIT/RatingMaster is still behind on purpose.
- **Lead's call, item RM-SPHIT:** on Forever plain hit counts toward Spell hit. Evidence: the level 60 hunter's sheet shows 16
  for ratings 6, 7 and 8, from one item with "chance to hit by 1.6%". Runs first in M4.
- **2026-12-30, M4 checkpoint:** 74f7606 is on the remote feature branch and in GIT/RatingMaster, so the owner can try the tooltip and
  settings while M5 is built in the worktree. Plain crit also counts for spells on Forever, from public game data;
  probe check P-PLAIN confirms it in game. Do not fast-forward GIT/RatingMaster again without telling the owner to restart.
- **2026-12-30, owner's first look (Forever hunter):** the block "looks largely fine". Two points:
  - No text on the item's own lines. Cause: EllesmereUI's Simplified Stats colors them first. Fixed in RM-FB-01, made on
    `fix/2026-12-30-colored-lines` (worktree scratchpad/rm-fix) while M5 ran, and pushed to the feature branch. The build branch
    does NOT have it: merge `feat/2026-12-30-rating-master` into it before the next fast-forward, then delete the fix branch.
  - Use effects should count somehow: RatingMaster#1.
- **2026-12-30, M5 checkpoint and feedback round 1:** RM-FB-01 is merged into the build branch (8341fed) and the fix branch is gone.
  RM-FB-02 is being built: "vs. Equipped <name>" heading, no secondary lines in full detail, and item lines that always show
  every result and ignore Shift. The owner is choosing a style for the item lines from `inputs/mockups/ItemLineStyles.html`
  (A to E). GIT/RatingMaster is still at 729016a.
- **Owner's pick for the item lines, 2026-12-30: style B** ("White figures, quiet words"): `+10 Stamina · +150 health`, figures in the
  light value color, words and dots muted, no brackets. Item RM-FB-03, after RM-FB-02.
- **Changed by the owner minutes later:** "B with the text formatting of D", with a picture of D's Intellect line. So RM-FB-03 builds what
  the picture shows: `+10 Intellect › +150 mana, +10 ranged attack power, ...`, on the same line, an arrow, commas, figures and
  words all in the muted gray, no brackets.
  Drawn in `inputs/mockups/ItemLineChosen.html`: hover, Shift, a trinket, and a sentence line (arrow after the full stop).
- **Owner, same day:** the upgrade badge is larger than Search Master's. RM-FB-03 also brings it to that size. Search Master
  (`core/Constants.lua` BADGE): text 10, height 14, side padding 5, corners 4, ink 0.15, the fill hung from the text's own ends.
  Ours today: text 11, height 17, padding 8, and a width guessed at 6.6 a letter.
- **RM-FB-02 and RM-FB-03 are built and pushed (586a179)**, and GIT/RatingMaster is at that commit. The owner needs only a /reload.
  Next: the owner's look in the game, then RM-CHK (`06_SMOKE_TESTS.md`, `99_REPORT.md`).
- **Issues filed on the owner's word, 2026-12-30:** RatingMaster#2 (a second copy of a worn item), LibKa0s#181 (WoW Forever's stats in the
  weights scorer), LibKa0s#182 (the first-run skin picker out of the login frame). RatingMaster#1 (Use effects) was there. The separator's
  144 bytes turned out to be the test kit's stand-in, so no issue. Open question to the owner: keep weights and lists set before the
  first talent point (offered, not answered).
- **First Retail probe read, 2026-12-30** (account folder CAMRY1; main, shift, combat; a level 10 demon hunter without a real
  specialization). Conversions and combat behavior are as assumed. RM-FB-04 fixes a grayed main attribute that GetItemStats counts; the
  owner confirmed that graying goes by specialization (Devourer uses Intellect, Havoc Agility). Still owed: a Retail run on a geared
  character (enchants, gems, comparison), and Forever's `shift` and `combat` (not in the saved file at 15:33).
- **Owner, 2026-12-30:** the item lines look good but are "too spammy and long". Six shorter options drawn in
  `inputs/mockups/ItemLineShorter.html`; the lead suggests 3 (stats set to Always, short names, the rest on Shift). Awaiting the pick (RM-FB-05).
- **Owner, 2026-12-30: option 3** (built, RM-FB-05): item lines say the stats set to Always in short names, and Shift adds the rest.
- **Probes are closed.** Forever `shift` and `combat` (level 60 hunter) and a full Retail run (level 90 hunter, account folder
  ADD1KTED2KA0S) were read on 2026-12-30. Health, mastery and haste agree with the sheet. RM-FB-06 counts Retail's gems and joined
  enchants, which were skipped. Owner: "no more probes"; anything still unknown comes from wago.tools, ForeverDB or other
  public sources. This includes P-PLAIN.
- Next: the independent review of everything after 3688c93, `06_SMOKE_TESTS.md`, `99_REPORT.md`, a fresh test record, owner smoke.
- **RM-FB-07** (owner said yes, 2026-12-30): on WoW Forever a list and weights from before the first talent point serve each tree without its own. Built on `fix/2026-12-30-carry-over` (worktree `scratchpad/rm-w`, delete at cleanup), in `feat`.
- **2026-12-30, wrap-up done:** both reviews are in and fixed, the test record is `20261230-162829`, checklist and report are written. The
  build and fix worktrees and branches are deleted: from here, work on `feat` in GIT/RatingMaster. Left: the owner's smoke, the merge
  go-ahead, cleanup.
- **2026-12-30, RM-FB-08, 09 and 10** (owner's requests): use effects count (option A of `inputs/mockups/UseEffects.html`, the owner's pick), a
  second copy of a worn item is compared, and the arrow is off the item lines. Reviewed, fixed, in `feat` at f70d7f8. The data is made by
  `plan-data/use_effects_gen.py` from wago.tools CSVs and tried in ten languages by `use_effects_languages.py`; four rows it still makes
  were taken out by hand (23720, 50708, 1291101, 253258), one shortened (468164) and one marked `more` (397399).
- **2026-12-30, merged** on the owner's "looks good, go ahead and merge": RatingMaster `master` is at fa1ed47. The feature branches and this
  bundle's worktree are deleted. Left: roster row, version, tag, CurseForge and issues #1 and #2, all on the owner's word.
