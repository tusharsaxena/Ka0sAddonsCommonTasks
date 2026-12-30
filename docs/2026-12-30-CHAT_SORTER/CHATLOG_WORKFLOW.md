# Chat log workflow (D23, item CS-LOGFLOW)

A workflow the owner can run again whenever there is more chat log: it reads the log of one client, finds ads the shipped rules miss or tag wrongly, and proposes changes to
the default rules. It lives in the ChatSorter repo, because it serves one addon. `CS-LOGS` (Retail) is its first run.

## Parts
1. **`tools/chatlog/extract`**, a script. The only thing that ever opens `WoWChatLog.txt`. It keeps the lines of public channels, drops every other line unseen (whisper, Battle.net,
   guild, officer, party, raid, instance, community, say, yell, system) and prints only how many it kept and dropped. An unknown line form is dropped. Each sender becomes a number, and
   player names inside the text that match a sender become the same number. It writes to a folder outside every repo, given by the caller, and refuses one inside a git work tree.
2. **`tools/chatlog/measure`**, a script. Runs the addon's own cleaning and judging (`modules/`, `defaults/`) over an extract, on the client asked for. It groups repeats, splits
   wordings into a working part and a held-out part by sender and wording, and prints shares: tagged, per tag, untagged. It writes the frequent untagged wordings to the same outside folder.
3. **`tools/chatlog/leakcheck`**, a script. Compares the added lines of a git range, and the notes of those commits, with the extract: any run of 4 or more words that stands in the log, or any
   sender's name, fails. Generic runs come from a short reviewed allow list. The check runs before every push of a rules change. It prints file and line, never the log's text.
4. **`.claude/workflows/chatlog-rules.js`**, the workflow. Arguments: client, log path, outside folder, repo, branch. Steps: extract and measure; propose rules from the working part; try them;
   two independent judges label a sample of the held-out part without seeing the rules' answer; fix; leak check; the gate; commit on a feature branch. It never pushes, merges or
   bumps, and it deletes the extract at the end, also after a failure.
5. **`docs/chatlog-rules.md`**, how to run it, what it reads, what it never reads, and a table with a row per run: date, client, lines kept, shares before and after, rules added or changed.

## Rules
- A rule or a word enters the defaults only with a made-up message it must match and one it must not. Players in tests are made up.
- Aim: under 2% wrongly tagged on the held-out part. A change that raises it is dropped.
- Player-made words the owner edited are never touched: a changed default reaches existing profiles by the way the addon already updates defaults; if there is none, say so.
- A second run on the same log proposes nothing new, or says why.
- `tools/` and `.claude/` are left out of the released package.
- Tests use a made-up log fixture with every line form, whispers included, and prove that none but public lines come out.
