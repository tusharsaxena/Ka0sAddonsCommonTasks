# Addendum: Filter and Mute on a chat right-click

Asked for by the owner on 2026-12-30 (**D22**, words in `inputs/OWNER_DECISIONS.md`). Milestone **R3**. **Our call** marks what the owner can overrule.

## CS-CONTEXT

Right-clicking a player's name in chat opens the game's menu. Chat Sorter adds its part at the end, after what others added when it can:

```
-------------
Chat Sorter      (title)
Filter
Mute
```

**Filter** opens the window on the Rules tab with a new, unsaved rule, made from that very message:

- The conditions hold its telling words: the side if it has one, and up to three words or a phrase that say what the ad is about. Reuse what learning uses to pick words
  (its common words, opening words, prices and names are left out). No player name ever becomes a condition. The rule as opened always matches the message.
- The tag is the existing one learning would guess, else none, and the page says one is needed. The rule has a short name made of its words.
- *Paste a message to try this rule* holds the exact message, links and all, and answers at once.
- When a rule already files the message, the page says which. **Our call:** it still opens the new rule.
- Nothing is saved or hidden before Save. An unsaved draft that is already open is kept, not overwritten.

**Mute** opens the Muted tab with that player's name filled in the box, realm included where the client gives one, ready to mute for this session or for good.
**Our call:** as with Filter ("same thing"), nothing counts until the player presses the button there. A muted player shows *Unmute* instead, which works at once.

**Where it shows**

- On a player's name in chat only, for a line whose message can be read. The message comes from the line's id as the menu passes it: from the client
  (`C_ChatInfo.GetChatLineText`, read both clients' source) or from what the listener was handed. If it is not to be had, or is hidden from addons, Filter is left out.
- **Whispers and Battle.net whispers are never read:** no Filter there, and the text is never asked for. Mute shows. Nothing on your own name.
- Not on menus opened elsewhere (unit frames, friends list, who list).
- Use the client's own way to add to a menu (`Menu.ModifyMenu`; see how BetterWho adds its entry), so nothing is tainted: Whisper, Invite, Report and Copy Character
  Name must go on working. Everything reaches the client through Compat, stands down with the addon, and is refused during combat only if the window itself is.
- A switch on the Chat settings page, on by default: *Show Filter and Mute in the chat menu*.

**Tests:** `context_menu_order`, `context_filter_opens_draft`, `context_rule_matches_its_message` (at least 25 made-up messages, both clients), `context_no_names`,
`context_whisper_never_read` (the text function is not called), `context_mute_prefills`, `context_unmute`, `context_only_in_chat`, `context_keeps_open_draft`,
`context_hidden_line`, `context_off`. Smoke rows, results blank, that also check the game's own entries still work. README and docs updated.
