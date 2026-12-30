# Spec: Ka0s Chat Sorter

Folder and repo `ChatSorter`, public. Owner decisions are in [`inputs/OWNER_DECISIONS.md`](inputs/OWNER_DECISIONS.md) and
are cited as D1 to D17. **Our call** marks a choice the owner did not make and can overrule.

## 1. Intent

City chat is mostly the same ads again and again. Chat Sorter takes them out of the chat box and keeps them on a board, so
chat is readable and a summon or an enchanter is still two clicks away.

**It fails, even if it runs, when:**

- it hides something a person said to you, or hides anything with no trace on the board;
- it taints chat, so that whispering, replying or a protected action breaks;
- it slows a busy city channel;
- it is useless before the player writes a rule.

## 2. Scope

**First version:** the board in two sizes, tags, rules with builder, text, regex and tester, chat hiding, addon messages,
notifications, mute list, import and export, both clients.

**Later:** languages other than English in the shipped rules, automatic sharing between players, statistics.

**Never:** reading whispers, answering or whispering by itself, sending anything to other players' addons.

## 3. Approaches considered

| Part | Chosen | Rejected |
|---|---|---|
| Hiding channel messages | `ChatFrameUtil.AddMessageEventFilter`, the client's own filter. The code is identical on both clients | Replacing the chat window, as BisChat does: far more to break |
| Hiding addon messages | A post-hook on each chat frame's `AddMessage` that notes the line, then the frame's own `RemoveMessagesByPredicate` takes it out | Replacing `AddMessage`: forbidden by the standard, and it taints Blizzard's whisper handling |
| Advanced rules | A small regex engine of our own with a step limit | Lua patterns: no "this or that", which D7 asks for |

## 4. From chat to board

One function judges a message. The chat filter and an event listener both call it, and the answer is remembered by the
message's line id, so a message shown in three chat windows is judged and counted once.

1. **Readable?** If any argument is hidden from addons (Retail, in encounters, Mythic+, PvP and instances), stop. The message
   stays in chat, untouched and unrecorded.
2. **Watched?** The channel or chat type must be on (D5). A custom channel is matched by name, not number.
3. **Muted sender?** Hidden and not filed. The mute list shows how many were stopped.
4. **Clean the text.** Lower case; colors, raid icons and link codes removed but link names kept; punctuation to spaces;
   "WTSGreenhammer" split after a known opening word.
5. **Match every enabled rule** (D8) and collect the tags. An index of each rule's plain words skips rules that cannot match.
6. **No tags:** the message stays in chat and is not filed.
7. **File it.** The same sender with at least 80% of the same words is a repeat: the row's count, channels and time are
   updated. Otherwise it is a new row. The price is read from amounts such as `2g`, `50g`, `1.5k`.
8. **Decide what chat shows.** Your own messages, and those of friends, guild and group, are filed but never hidden.
   Otherwise D9: any *Block* hides it, else *Show*, *Show once*, *Hide*, in that order. *Show once* shows a row again only
   after it has been quiet for 30 minutes (**our call**).

**Budget:** under 0.2 ms for a typical message with 200 rules on, measured offline, and under 1 ms at worst.

**Keeping (D10).** Rows last 1 day from when they were last seen (1 hour to 7 days, or this session only), at most 2,000,
oldest first out. They are saved per realm and faction, since those are the people you can reach. Rows not seen for an hour
are dimmed.

## 5. Tags and rules

**A tag** has a name, a color, an icon, a chat setting (*Show*, *Show once*, *Hide*, *Block*) and an optional alert. Tags can be
added, renamed, reordered and removed. The order is the order on the board. *Block* differs from *Hide* in two ways: it wins
over every other tag, and its rows appear on the board only when that tag is selected.

**What is stored where (D11).** Account-wide: tags (name, color, icon, order), rules, lists and the mute list. Per profile: each
tag's chat setting and alert, which chat is watched, each addon's *Hide* or *Show*, notifications, and the window. So a bank
character can show trade ads while the rest hide them. Resetting a profile never touches rules.

**A rule** has a name, an on switch, a condition, one or more tags, and optionally the channels it applies to. All matching
rules count, so rule order has no effect (this replaces the "first match" idea from issue #3).

The condition has three views:

- **Builder:** rows of *any of*, *and any of*, *but none of*, filled with words, phrases and ready-made lists.
- **Text:** the same thing typed: `{selling} / cheap + {summon} -lf`, with `/` for or, `+` for and, `-` for not, and quotes
  around a phrase. Builder and text convert both ways without loss.
- **Regex:** a separate condition. Supports literals, `.`, classes, `\b \d \w \s`, groups, `|`, `? * + {m,n}`, `^ $`, and
  ignores case. No look-around or back-references. It runs on the cleaned text. A builder rule can be turned into regex, not
  back.

**Step limit.** One regex may take 5,000 steps on one message. Past that it counts as no match. Three times in a session
switches the rule off until the next login and raises a warning.

**Ready-made lists** such as `{summon}`, `{selling}`, `{dungeon}`, `{class}`, `{profession}`, `{city}` hold short names and
common misspellings. Players can edit them and add their own.

**Tester.** Paste a message, or press *Test* on a board row. It lists each matching rule, the words that made it match, the
tags, and what chat would do with it.

**Shipped content** is data in `defaults/`, one file for shared content and one per client (D3). A player's changes are stored
as differences, so an update can improve a shipped rule without touching one the player edited. Each can be put back to
default. Import and export use one text string holding tags, rules and lists, and the chat settings if you tick them; importing shows what will change first.

Starting tags: Selling, Buying, Crafting, Enchanting, Groups, Recruiting, Boosts, Junk, Addons on both; Summons, Portals, Food &
water, Lockboxes on Forever; Mythic+, Raids & delves, Crafting orders on Retail. Every tag starts as *Hide* except Groups (*Show
once*) and Junk (*Block*) (D4, D6).

## 6. Other addons' messages

These never pass through the chat filter, so they need their own path (D6).

- **Never a player's or the game's line.** The hook sees every line, so it first rules out real chat: a line that carries a
  chat event name, or whose call stack passes through Blizzard's chat event handler, is left alone and not read further. That
  covers whispers, guild and system messages even when another chat addon handles them.
- **Whose line is it?** Of what remains, the first folder on the call stack under `Interface/AddOns` that is not Blizzard's or a
  shared library's. No such folder means the line stays.
- **Taking it out.** Lines are noted in the hook and removed together on the next frame. Only the newest line with that exact
  text goes, so an identical older line survives. A hidden (secret) line is never compared or removed. The hook only touches
  our own data.
- **Kept in chat even so (our call):** lines printed within 2 seconds of a slash command you typed, from any addon, because
  you asked for that answer. Also Chat Sorter's own lines, and `/run` or `/dump` output.
- **Per addon:** the Tags tab lists each addon that has spoken, with *Hide* or *Show*. An addon's rows are grouped by addon in
  the player column and have no whisper or invite buttons.
- **EllesmereUI's chat** draws its own copy of each line, so taking a line out of the game's window may leave it visible there.
  This is the first in-game check (§11). If it cannot be solved cleanly, addon lines are still filed, they stay visible in that
  chat, and the setting says so.

## 7. The window

One LibKa0s window, *Chat Sorter*, with the tabs **Board**, **Rules**, **Tags** and **Muted**, as in the mockups.

- **Full:** tags with counts on the left; the table (player, message, tags, price, repeats, age), sortable; on the right the
  full message with working links, where it was seen, and the buttons Whisper, Invite, Better Who, Change tags, Mute. Search
  covers player and message. Filters: tags (several at once, any of them), last seen, channel.
- **Compact:** Board only: search, tag chips, two lines per ad. Right-click a row for the same actions.
- The title-bar button switches size, and each size keeps its own position and dimensions (D13).
- **Change tags** applies to that row and later repeats of it. It never edits a rule.
- **Better Who** appears only when that addon is loaded. It has no way for another addon to open a card yet, so this adds one
  small public function there, on a branch of its own.
- Whisper opens the chat box with the name filled in. Nothing is sent without the player.

New rows do not move the list while the mouse is over it; a "3 new" line appears instead.

## 8. The button and its notifications (D14)

| Color | Kind | Raised by | Default |
|---|---|---|---|
| Red | Warnings | an addon line that looks like an error; a rule switched off by the step limit | on |
| Gold | Things you want | a tag or rule with its alert on | on |
| Blue | Addon messages | an addon line taken out of chat | on |

Colors can be changed, each kind can be switched off, and a tag or rule alert can use its own color.

- Up to three count dots sit on the rim of the minimap button. Clicking a dot opens the **notification list**; so do
  `/cs alerts` and the button's right-click menu. The button's own clicks do not change. Clickable dots depart from the
  launcher rule that only the library handles clicks there; with the owner's approval of this spec that is a recorded
  exception for this addon.
- The list groups lines by kind. Clicking one opens it on the board. Seeing a kind clears its dot.
- A gold alert can also show a toast and play a sound. The same row alerts once every 30 minutes. In combat and instances
  toasts wait until you are out.
- A broker display shows the total as text and the counts in its tooltip.
- Notifications last for the session.

## 9. Settings and commands

Pages: General (enable, first-run choice, retention), Chat (what is watched, who is never hidden), Notifications, Window, and
the collection's usual skin, profile and debug pages. Rules and tags are edited in the window; settings link to it.

Commands beyond the standard set: `toggle`, `alerts`, `pause` (stop hiding until told otherwise, still filing), `mute <name>`,
`try <message>` (the tester). `/cs test` is test mode, as in every
other addon.

**`/cs` (D2).** The client does not settle clashes by name or load order: entries waiting to be registered are read in no
fixed order, and the last one read wins. So at login Chat Sorter has the client register what is waiting
(`ChatFrameUtil.ImportAllListsToHash`), then registers `/cs` again, which makes it the last. CombatStatus keeps
`/combatstatus`. This departs from slash-commands' rule against taking a known slash, by the owner's decision, and is
recorded in the addon's docs.

**First run (D4).** A message says what is being hidden and where it goes, with *Open board* and *Keep ads in chat*.

## 10. Fit with the collection

Born compliant through `/dev-copilot:wow-new-addon`, leaving out its roster step (D15). LibKa0s supplies the window, lists, skins,
settings, launcher, toast, debug console, test mode and sim mode. Test mode fills the board with made-up ads; sim mode plays a
busy channel through the real path. The notification dots start in this addon and move to LibKa0s if a second one wants them.
Version 0.1.0; no tag or release without the owner's go-ahead.

Turned off with `/cs disable`: the filter comes out, hooks return at once, nothing is filed, and chat is exactly as without it.

## 11. To check in the game

Shipped as `/cs probe` in the first milestone, before anything depends on the answers.

| Check | If it fails |
|---|---|
| Addon lines can be removed, with and without EllesmereUI's chat | §6's fallback |
| With EllesmereUI's chat and Pretty Chat loaded, no whisper, guild or system line is ever taken for an addon's | §6's hiding stays off |
| The call stack names the right addon | lines with no clear owner stay in chat |
| No blocked action or chat error after an hour with the filter and hook on, including whispers and replies | hook off by default |
| `/cs` opens Chat Sorter with CombatStatus loaded | `/chatsorter` only, and tell the owner |
| Channel names and sender names as each client reports them | adjust the reader |

## 12. Order of work

1. Repo, scaffold and `/cs probe`.
2. Engine: text cleaning, builder rules, regex, tags, tests with made-up messages.
3. Chat: listening, filing, hiding, retention, addon messages.
4. Window: Board in both sizes, then Rules, Tags, Muted.
5. Notifications, settings, first run, test and sim mode.
6. Real defaults for both clients from the owner's logs (D16). The logs are read on this machine; only word lists reach the repo.
7. Docs, audit, smoke list, and the owner's go-ahead to merge.

Steps 1 to 5 do not wait for the logs.
