# Report: Ka0s Chat Sorter

**State, 2026-12-31:** `master` of ChatSorter holds everything the owner asked for (31c9dfa). The last round, fixes from a review and an audit, is on
`feat/2026-12-30-chat-sorter` (4542f24) and waits for a go-ahead. Version 0.1.0, not tagged, not in the roster, not on CurseForge.

## What it does

- Finds ads, group calls and spam in public chat and other addons' lines, takes them out of every chat window, and files them by tag in its own window.
- Rules in plain words or patterns, with a builder; tags that hide, show once, show or block; different shipped rules for Retail and WoW Forever.
- Offer and Wanted on each ad, mute, a right-click menu in chat, learning mode that suggests rules, notices on the minimap button, three floating buttons.
- `/cs` and `/chatsorter`. Whispers are never read.

## Evidence

- Both clients 667 passed, 0 failed, 1 skipped of 668. Lint 0/0 in 134 files, 36 of 36 budgets, no function above CCN 15.
- The shipped rules tag 604 of 616 lines of a Retail chat log. All of that log was read to write them, so there is no figure for unseen chat.
- Reviews and audit: `docs/reviews/2026-12-31`, `docs/audits/2026-12-31` in ChatSorter. The answers to the last review were read by the lead only.
- The owner tried rounds 1 to 4 in the game. Not tried: the side chips, the list of player channels, the last round.

## Known gaps

- Retail is quiet, so its rules rest on 31 players. Run the workflow `chatlog-rules` again on a longer log.
- Two long ads that differ only in the raid they name may share a row. Bold mathematical letters may show as empty boxes.
- Whispers, guild chat and instances with other addons' lines hidden: ADDON-1 to 8.
