# Resume

1. `KA0S_GIT=/mnt/d/Profile/Users/Tushar/Documents/GIT bash docs/2026-12-30-CHAT_SORTER/plan-data/resume-state.sh` shows what is done.
2. If ChatSorter's tree is dirty, read the diff. Finish the first TODO item, or stash with a message naming it. Never
   `reset --hard` unread work.
3. Relaunch `plan-data/build.workflow.js` with the first unfinished milestone's items. Agents skip an item already committed.
4. At each milestone run the plan's checkpoint, push the feature branches and `refs/notes/ka0s-review`, add a row to
   `checkpoints.tsv`. The lead pushes, not agents.
5. Never merge, tag, bump a version, touch the roster or CurseForge, or close an issue without the owner.
6. After the merge, delete every branch, stash and worktree this run made (ChatSorter, BetterWho, Ka0sAddonsCommonTasks).

This bundle is committed from a worktree, because other sessions use the shared checkout.

**Two things wait for the owner:** the probe results (CS-ADDONS) and the chat logs of both clients (CS-LOGS). Nothing else does.

## Later developments
- **2026-12-30, learning mode (D18):** added after the plan was frozen. `LEARNING_MODE.md` is its spec and holds the item sections for
  CS-LEARN (M3) and CS-SUGGEST (M4), and the changes it makes to CS-NOTIFY, CS-SET and CS-DEMO.
- **CS-BWAPI needs its own worktree:** BetterWho's checkout is on another session's branch (`feat/2026-12-30-retention-90`). Branch from
  `origin/master` and remove the worktree at cleanup.
- **2026-12-30, after M1:** `/cs probe` is in ChatSorter 17ab4b2. Records are in `ChatSorterDB.global.probe`
  (`WTF/Account/<account>/SavedVariables/ChatSorter.lua` in each client).
- **Build copy:** the game loads the main ChatSorter folder, so from M2 on items are committed on `build/2026-12-30-chat-sorter` in
  a worktree (`/tmp/claude-1000/s/409343407571/scratchpad/ChatSorter-build`, beside a `LibKa0s` link the vendor test needs). The lead fast-forwards
  `feat/2026-12-30-chat-sorter` to it at each checkpoint. Delete the worktree, the link and that branch at cleanup.
- **For CS-ADDONS, from reading EllesmereUI's source (not yet measured):** its copy of a removed line may linger until the next chat
  line. It can rewrite the stored line, so match the text as stored. Never hook a chat window that is closed or temporary.
- **2026-12-30, after M2:** ChatSorter 648660b. The owner has not linked the addon or run the probe yet, so CS-ADDONS ships with hiding
  switched off by one constant until the records are in.
- **BetterWho worktree:** `/tmp/claude-1000/s/409343407571/scratchpad/BetterWho-api`, branch `feat/2026-12-30-chat-sorter`, from `origin/master`.
- **For CS-EDIT (lead's call):** the regex view keeps the *but none of* row, since our regex has no look-ahead. *Turn into regex* writes
  every order for up to three *any of* rows, and past that says why it cannot.
- **Before release:** `isMark` in `modules/Clean.lua` measured complexity 17 (limit 15). CS-GATE fixes it.
- **2026-12-30, after M3:** ChatSorter b8e9897, pushed. **The local `feat` branch in the main folder stays at M2 (648660b) until M4 is
  done**, because from M3 on ads leave chat and there is no board to read them on. Fast-forward it at the M4 checkpoint.
- **Hiding addon lines** is `NS.Constants.HIDE_ADDON_LINES`, off until the probe records say it is safe (recipe in `docs/common-tasks.md`).
- **BetterWho is Forever-only**, so the Better Who button can only appear there. API in BetterWho 83f62f5.
- **For CS-GATE:** `Store.Query` measures complexity 17, besides `isMark`.
- **2026-12-30, after M4:** ChatSorter 3a086db, pushed. The owner has linked the addon in both clients. **The main folder is still at M2
  (648660b)**: a client was running and the probe was not saved yet when M4 landed. Fast-forward it once the owner says the probe is done
  and the game is closed (M4 adds files, and a running client does not see new files on `/reload`).
- **2026-12-30, Forever probe records read (build 1.60.1.71619, records 15:13 to 15:25).** Lead's reading; the `Result:` lines in
  `docs/forever-probes.md` stay the owner's.
  - P-REMOVE: 5 of 5 lines left the game's chat in each of three runs, though every line was stored `changed`.
  - P-COPY: EllesmereUI's copy kept 4 lines for at least two seconds in the first run, and none in the other two. It was 0 after the next
    chat line in all three. The owner answered `yes` (still visible) in the first run and did not answer in the others.
  - P-TWICE: `older left`. P-STACK: `ChatSorter` for all 15, the timer lines (through another addon's AceTimer) included.
  - P-CHAT: 479 lines in ten minutes. Every chat-event row had `handler = true`; addons named were ChatSorter, Posty_Forever and
    Auctionator, never EllesmereUI's chat or Pretty Chat. 17 lines named nobody and stay in chat.
  - P-SECRET: none hidden, outside an instance only. P-TAINT: nothing blocked, but the watch heard no whisper or guild line.
  - P-CHANNEL: zone channel ids General 1, Trade 2, LocalDefense 22, LookingForGroup 26, Services 42.
  - P-SLASH: the records cannot say whether `/cs` or `/chatsorter` was typed.
- **Logo:** the owner replaced the PNG and JPG in the main folder. The lead made both TGAs from the PNG there (layout-§4 recipe). All four
  are uncommitted; commit them on the build branch once M5's agents are done. `docs/smoke-tests.md` calls the logo a shield: check it.
- **Owner's answers, 2026-12-30:** the probe's test lines *eventually disappeared* (asked about both clients), and `/cs` opened Chat Sorter
  (asked without naming a client).
- **D19, every chat window (owner, 2026-12-30).** Player chat already does this: the client's filter runs for each window, and the event
  is read whichever window shows it. **Gap to close after M5, commit subject `CS-WINDOWS: `:** `AddonLines` hooks only the windows open at
  login. Also hook one that is opened or reopened later (`FCF_OpenNewWindow` and its kin, read the source for each path), once per frame.
  Whisper pop-outs and the combat log stay unhooked (`docs/ARCHITECTURE.md` says why). Tests: a window opened after login is heard and
  cleaned, one reopened is not hooked twice, and a channel shown only in a second window is judged, hidden and filed. Add a smoke row.
- **2026-12-30, Retail probe records read (build 12.1.7.71586, records 15:21 to 15:32).** Same answers as Forever: 5 of 5 lines left the
  game's chat in both runs (stored `as written` here), all 10 attributed to ChatSorter, `older left`, no chat event line named an addon,
  nothing hidden from addons, nothing blocked. EllesmereUI's copy lasted over two seconds in one run and was 0 after the next line in both.
  Channel ids match (General 1, Trade 2, LocalDefense 22, Services 42); LookingForGroup was not joined. A quiet run: 58 lines, one open
  chat window. **Not covered on either client:** whispers, guild chat, instances. CombatStatus was not loaded on Retail.
- **Lead's decision:** turn `HIDE_ADDON_LINES` on, both clients, together with `CS-WINDOWS` after M5. Smoke must then check whispers and
  replies, guild chat, a dungeon, and `/cs` with CombatStatus on Retail.
- **2026-12-30, second round (R2):** `SECOND_ROUND.md` holds D19 to D21 as items CS-SIDE, CS-BOARD2, CS-RULES2, CS-WINDOWS. Run it after M5, before CS-LOGS.
- **2026-12-30, after M5:** ChatSorter 884af5c, pushed, the owner's new logo included. The main folder is at M4 (3a086db) with the same four logo files
  uncommitted: before the next fast-forward, check they are identical to the branch's and check them out first.
- **2026-12-30, after R2:** ChatSorter 8bfd8fb, pushed. The main folder is still at M4: a client was running. Its four logo files are identical to the
  branch's, so `git checkout -- media/logos` and then the fast-forward is safe once the game is closed. A full client restart is needed.
- **CS-LOGS is split:** `CS-LOGS-FOREVER` builds the Forever and shared rules from the Forever log (724 KB) now. `CS-LOGS` does Retail once its log is
  large enough. The Retail log stood at 22 KB, unchanged since 16:00.
- **2026-12-30, after CS-LOGS-FOREVER:** ChatSorter 105af79, pushed. Shared and Forever rules are real; Retail's own are placeholders until its log is
  large enough (`CS-LOGS`), and its Goods rule still hides plain talk that says *selling* or *buying*. The lead searched the unpushed commits and note for
  the near-real lines the review found: none left. Main folder still at M4, a client was running.
- **M7 waits** for the owner's feedback on R2 and for `CS-LOGS`, so that the docs are written once. README Usage is over the 1250-word guideline.
- **2026-12-30, merged (D22):** ChatSorter `master` 2caa96c, pushed, the same tree the owner tried (105af79). Finalize ran without its doc sync: CS-DOCS does the whole sync
  in M7. The run branches stay until the end of the run and are cleaned up then.
- **BetterWho is not merged.** Its own `origin/master` (b5ff32b) fails one test, `testsim_scan` ("expected Scan incomplete, got Scanning…"), with or without our commit:
  1335/1 without, 1339/1 with. The merge is resolved but uncommitted in `BetterWho-api`. Merge once master is green. The Better Who button is unsmoked.
- **R3:** `CONTEXT_MENU.md`, item CS-CONTEXT. CS-PERF runs after it. CS-LOGS (Retail) still waits for its log; CS-DOCS and later wait for both.
- **2026-12-30, BetterWho merged (D22):** `testsim_scan` failed whole and passed split (`--jobs`): test_history empties the shared timer queue and the card's
  bar kept a dead timer. Test-only fix, b068d98. Gate on the merged tree: 1340/0/1 whole and split, luacheck 0/0. `master` pushed. HOOKS-9 is the owner's to run.
- **Retail placeholders, seen in the owner's window (for CS-LOGS):** sales of raid or Mythic+ runs land in Goods and not Boosts; plain talk about Mythic+ is
  taken as an ad; symbols the font lacks show as empty boxes in the Message column; one seller's reworded ad makes a row per wording.
- **Retail log:** still 24,441 bytes, written 18:13, before the present client session began. The owner leaves logging on.
- **2026-12-30, after R3:** ChatSorter b19cef3 (CS-CONTEXT, CS-PERF) is pushed on the feature branch, not merged. The main folder is still on `master` 2caa96c: two Retail
  clients were running at the switch. New files, so a full restart. The owner tries MENU-1..6, then gives the merge go-ahead. Retail log 73,171 bytes at 19:01.
- **2026-12-30, R4 in two worktrees:** CS-LOGFLOW in `ChatSorter-build`, CS-FLOAT in `ChatSorter-float` (branch `build/2026-12-30-chat-sorter-float`, from b19cef3). The lead merges the second into the first; expect README's badge, `tests/run.lua` and `docs/test-cases.md` to need a hand.
- **2026-12-30, CS-LOGFLOW built (4a4d7f6, 085c8a5), not pushed yet:** Retail 616/0/1, luacheck 0/0; the lead's Forever rerun was waiting for a slot on a busy machine.
- **Correction to CS-LOGS-FOREVER:** its "3,260 public lines" were 1,543 from the game's own channels, 1,715 from one busy numbered channel that is not one of the game's own (131 players), and 2
  from a third. A log cannot tell a public custom channel from a private community, so that filter may have let a private one through. No text from it is in the repo, by the reviews made then. The new
  scripts drop such a channel unless its name is passed in. The owner is asked which channel it is.
- **2026-12-30, R4 merged on the feature branch:** 54c8289 holds the chat log workflow and the floating buttons. Not on `master`: the owner tries MENU-1..6 and FLOAT-1..12 first. The main folder is
  switched to the feature branch once no client runs. `learn_busy_longest` sits on its 0.2 ms limit in tests/perf.lua: look at it in CS-GATE.
- **2026-12-30, R5 on the feature branch (4e0f484), not merged:** Retail rules from 616 lines (604 tagged; all of the log was read, so there is no unseen figure), the player channels listed in settings, side chips. The busy
  Forever channel was `LookingForGroup 6`, a numbered copy of the game's own, so the correction above is settled: public, nothing to rebuild. Main folder still at 54c8289 while a client runs.
- **2026-12-30, R3 to R5 merged:** ChatSorter `master` 31c9dfa, pushed, on the owner's "works, go ahead and merge". Their client had not loaded the side chips or the list of player channels
  yet, so BOARD-10 and PANEL-6 are not covered by that.
- **2026-12-31, M7 on the feature branch (4542f24), not merged:** the review found that Retail's shipped rules hid plain talk (F-001). That is on `master` until this is merged. Mythic+ and Raids
  now start on "show once" on Retail, and a run that is sold is Boosts alone. The review's F-012 is open: the results in the two probe files are the owner's to write.
  New smoke checks: BOARD-11, LISTEN-6. Next: the owner's go-ahead, merge, then the cleanup of the branches and worktrees named above and `scratchpad/LibKa0s`.
- **2026-12-31, M7 merged:** ChatSorter `master` d73687a, pushed, on the owner's "smoke tests pass, go ahead and merge". They did not say which checks or which client, so no Result line was filled in.
  The run is closed: its branches and worktrees are deleted. Open, for the owner: the roster, a tag, a release, issue #3.
