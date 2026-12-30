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
