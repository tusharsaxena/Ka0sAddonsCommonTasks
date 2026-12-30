# Owner decisions: Ka0s Chat Sorter (2026-12-30)

Source: CommonTasks issue #3 and the brainstorm of 2026-12-30.

| Id | Decision |
|---|---|
| D1 | Name **Ka0s Chat Sorter**, repo and folder `ChatSorter`, public. |
| D2 | Slash `/cs` and `/chatsorter`. CombatStatus also uses `/cs`; Chat Sorter should win it, and `/chatsorter` is the backup. |
| D3 | Retail and WoW Forever from one codebase, each with its own shipped defaults. |
| D4 | Hide services, trade, recruitment and junk from chat out of the box. Groups show once. A first-run message explains it. |
| D5 | Watched by default: Trade, Services, LookingForGroup, General, custom channels, say, yell. Available but off: guild, party, raid, system. Whispers never. |
| D6 | Other addons' chat output is in version 1, in its own category, and **hidden from chat by default**. |
| D7 | Rules: a builder, a simple text form, and regex. A tester explains each match. |
| D8 | **Tags, not groups.** A message can match several rules and carry several tags. |
| D9 | When tags disagree about chat, *Block* always wins; otherwise the most visible setting wins. |
| D10 | Ads are kept 1 day by default, adjustable. |
| D11 | Rules are account-wide. Window position and chat settings are per profile. |
| D12 | Muting an advertiser is for this session or always, on an editable list, never the game's ignore list. |
| D13 | Layout: the full window (tags, table, detail) with a button that shrinks it to a narrow compact window. |
| D14 | A small notification center on the button, with a different color for each kind of alert. |
| D15 | Not in the roster (`ADDONS.md`) until the owner says so. |
| D16 | Real default rules are built last, from the owner's chat logs. Until then the build uses placeholder rules. No log, name or real message enters a repo. |
| D18 | **Learning mode** (added later on 2026-12-30): find repeated patterns no rule covers and suggest a rule. See [`../LEARNING_MODE.md`](../LEARNING_MODE.md). |
| D17 | Standing run rules: checkpointed plan, feature branch, push at milestones, merge only on go-ahead, clean up afterwards. |

**D19 (2026-12-30).** "chat messages should be acted upon (parsed, hidden, etc) on all chat windows, not just the main one."

**D20 (2026-12-30), feedback after trying M4.**
1. "compact mode is not useful, remove it" (this ends the *full window shrinking to compact* decision).
2. Board tags: "this should be a single select not multi select. Have an "All" tag on top which shows all".
3. The Rules tab: "this interface is very confusing and noisy - simplify it".
4. "differentiate between WTS and WTB; LFG LFM; etc etc - e.g. buyer side and seller side".
5. The "×" column becomes "#", and its rows lose the ×.
6. "Basic tests u asked for pass" (M4: board, sizes, rules, tags, muted, a whisper; no per-client detail given).

**D21 (2026-12-30).** The second-round mockups are approved ("Yes"): the offer and wanted split, the single Goods tag, the Rules tab as drawn.

**D22 (2026-12-30).** "smoke tests pass; go ahead and merge and proceed with next steps". And a feature: "right click on a chat > Filter - it should open the Rules > New Rule
interface with some pre propulated conditions from that chat and "paste a message to try this rule" should already have that exat message added - Same thing for Right click >
Mute", with a menu of: other items, a separator, a Chat Sorter header, Filter, Mute.

**D23 (2026-12-30).** Two more things: "Floaty button type thing which opens chat sorter board, with visual indications of whats coming in (new ux design for this)", and
"Reusable workflow that reads through chatlog and identifies new default filters to be added (can be rerun perdiodically)".

**D24 (2026-12-30).** Floating button: "Build all 3 - default ring and ticker are on". A better picture than the logo is wanted, picked by the owner from a gallery of 24. "while iwant all 3
built, have settings so user can enable/disable/coifgure all 3": each design has its own on/off and its own settings.

**D25 (2026-12-30).** The picture is **Funnel** (game-icons.net, Delapouite): "make sure to color it approriatley per skin colors. And choose the right size".

**D26 (2026-12-30).** Retail rules from the small log: "Just go with 144, retail has very few players now so it's ok".

**D27 (2026-12-30).** Channels: "I don't have any private channels on forever". The busy channel in the Forever log was `LookingForGroup 6`, a numbered copy of the game's own. "Yes include this and any other private
channels in the filter channel list by default. If a user wants to opt out of a specific channel, they can do so via settings".

**D28 (2026-12-30).** "Add offer and wanted as tags in this view as well - inside the row with history data. Have reserved distinct colors for offer and wanted - maybe dark background with light text color".
