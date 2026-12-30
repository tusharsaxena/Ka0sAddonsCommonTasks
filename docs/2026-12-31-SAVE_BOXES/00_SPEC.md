# Save boxes: typed text is saved on Enter or Save, and the box shows whether it is

**Asked for:** the owner, 2026-12-31, first for Better Who's party summary, then for the standard, a LibKa0s
element and every addon where it fits. **Look approved:** `inputs/mockup.html` ("This looks good").

## The rule

A one-line text box whose text is **stored** (a note, a tag, a name, a message, a settings value):

1. Stores its text only on **Enter** or a click on the **Save** button inside its right end. Leaving the box,
   closing the window or a page refresh never stores it.
2. Always shows its state:

| State | Edge | Button |
|---|---|---|
| Empty, nothing stored | normal (focus color while it has the keys) | `Save`, muted, does nothing |
| Not saved: the text differs from what is stored | orange, with or without the keys | `Save`, lit |
| Just saved | green for 2 seconds | check mark and `Saved` |
| Saved: the text is what is stored | normal | check mark and `Saved`, stays |

   The word changes with the color, so color is never the only sign.
3. Keeps unsaved text. It is still there, still orange, after a click elsewhere, a page refresh or the window
   closing and opening, until it is saved, taken back with Escape, or the session ends (logout, `/reload`).
   It belongs to what it was typed for (that person, that container) and never lands on another.
4. Escape puts the stored text back and lets go of the keys.
5. A save the addon refuses leaves the text there, still not saved.
6. Emptying a box that had text is a change like any other: orange, then saved as empty (where empty is allowed).

**An add box** (a new tag, a new category) has nothing stored to compare with: orange and lit while it holds text,
empty again once added. Its button may say `Add` where the page already used that word.

## Out of scope, by kind

| Kind | Why |
|---|---|
| Search and filter boxes | Nothing is stored; they act as you type |
| Copy and export boxes | Not input |
| A dialog or form with its own Save, Add, Send or Rename button | That button is the save |
| A slider's number box | Part of the slider |
| A box inside a draft editor whose own Save commits everything | That button is the save |

## The LibKa0s element (v1.151.0)

`LibKa0s-Widgets-1.0`, new file `WidgetsSaveBox.lua` (paired on the shell's minor, as `WidgetsSearchBox.lua` is).

```lua
local box = W.SaveBox(parent, width, {
    owner = "BetterWho",      -- the skin owner; without one, the library's own flat look
    panel = false,            -- as SearchBox: true on the owner's settings page
    hint = "Add a note", maxLetters = 200,
    add = false,              -- an add box: nothing stored, emptied by a save
    word = nil, savedWord = nil,   -- replace "Save" / "Saved" (the host's locale)
    tail = nil,               -- a frame the host puts between the text and the button (a tone button)
    onSave = function(text, box) end,   -- text is trimmed; return false to refuse
    onState = function(state, box) end, -- "empty" | "unsaved" | "justSaved" | "saved", on a change only
    onEscape = function(box) end,       -- after the text is put back
    drafts = nil,             -- a host table that keeps unsaved text by key, shared by several boxes
})
W.SaveBoxBind(box, key, stored) -- what the box is for and what is stored. Another key puts the old draft in
                                -- `drafts` and brings back the new key's; the same key only moves the stored
                                -- text, and an unsaved draft stays. Safe on every paint.
W.SaveBoxState(box)             -- one of the four words
W.SaveBoxSubmit(box)            -- what Enter and the button do; true when it was stored
W.SaveBoxRevert(box)            -- what Escape does, keeping the keys
```

- `box` is the EditBox (as SearchBox's is), with `box.save`, `box.hint`. Hosts extend with HookScript only.
- The text inset clears the button (and the tail). SetTextInsets re-fires OnTextChanged: see *THE CLIENT'S
  RE-FIRE* in `WidgetsSearchBox.lua`; set insets only when they move, and never let a re-fire change state.
- Colors come from the owner's existing skin tokens and follow a skin switch; no new token unless none fits. The
  check mark is Media art every host already declares (`VendorSync.LIBRARY_MARKS`), never a font glyph. If none
  of those is a check mark, say so and use the nearest route that needs nothing new from hosts.
- A secret or unreadable text is never compared or stored.

**The settings pages.** `OptionsWidgets.lua`'s `makeEditBox` (every `dialogControl = "EditBox"` row) gets the same
four states on AceGUI's own EditBox: its `Okay` button becomes the Save button, always shown, and its edge takes
the state's color. Its refresher must stop wiping unsaved text. Unsaved text survives a page redraw, keyed by the row's
path and, for a row of an instance (a container, a callout), by the instance; where the instance cannot be told, it is
dropped rather than shown on another. A profile change, copy or reset drops drafts. AceGUI is shared with other
addons and pooled: everything set on a widget is taken off at release, and AceGUI itself is never edited.
`O.SaveBox(widget, opts)` gives the same to an EditBox a host makes by hand (`opts.add`, `opts.word`,
`opts.stored()`). The library's own hand-made boxes that store text use it too.

One state machine serves both files. It lives in one place.

## The standard (v2.154.0)

- standalone-windows: a section beside *Search boxes clear with the library's mark*, holding the rule, the
  exemptions and the library calls; binding from the addon's re-vendor of `LibKa0s v1.151.0`.
- options-ui: the settings rows get it from the library; hand-made boxes call `O.SaveBox`.
- one new anti-pattern, the library-stack row, the context pack, index, changelog, all as the repo's own rules ask.

## Where each addon stands

Rows made by the library's row maker get it with the re-vendor and need no code: this covers the text rows of
AbsorbTracker, AuraMaster, BetterWho, CharacterLedger, KickCD, LootHistory, MultiMeters, PanelMaster, QuickComms,
RangeMaster and others. What needs code, from the survey of 2026-12-31 (each to be re-read before it is changed):

| Addon | Box | Change |
|---|---|---|
| BetterWho | note: party summary, card, full card (`CV.AddNoteBox`) | SaveBox, drafts by person; no save on leaving or closing |
| BetterWho | `+ tag` line: party summary, card (`Card.BuildTagLine`) | SaveBox `add`, tone button as `tail`; no add on close; a new tag flashes green 2 s |
| BetterWho | party summary footer | `N not saved yet` while anything listed is unsaved |
| BetterWho | `settings/Pages.lua` box | `O.SaveBox` |
| LootHistory | toast template boxes (`settings/PanelToastElement.lua`), which store on leaving | Enter or Save only |
| TradeCraft | new category name (`settings/PageMatsBarItems.lua`) | add box, `Add` inside; the separate button goes |
| AuraMaster | `GeneralUserCategories.lua` (2), `Text.lua` | `O.SaveBox` where it stores |
| PanelMaster | `PanelEditor.lua`, `PanelEditorAttach.lua`, `PanelEditorLabel.lua`, `PanelEditorTabs.lua` (2) | `O.SaveBox` where it stores |
| PrettyChat | the new-format box (`settings/Panel.lua`) | `O.SaveBox`; the original and preview boxes are not input |
| MultiMeters | `settings/Windows.lua` | `O.SaveBox` where it stores |
| QuickComms | `Groups_When.lua` | `O.SaveBox` where it stores; the callout editor is a draft with its own Save |
| PremadeGroupsFilterExtension | `settings/Blocklist.lua`, `settings/Panel.lua` | `O.SaveBox` where it stores |
| ChatSorter | tag name (`modules/TagPane.lua`), `settings/Pages.lua` | same change, done with its own session's branch |

Left alone: CombatTrail's fight note, LootHistory's rename, PremadeGroupsFilterExtension's Save as (popups with their
own button); OutfitterReborn's and RangeMaster's dialogs; DropWatcher's whisper box; PremadeGroupsFilterExtension's
key-level and age boxes (filters); CombatTrail's custom race length (a pick, not stored text); RatingMaster's Pawn
import (an import with its own report). WhatGroup and PartyFrameEnhanced have no text box of their own.

## Order

1. LibKa0s and the standard, each on `feat/2026-12-31-save-boxes` in a worktree.
2. The addons, once the pre-release run's first pass has let go of them, on their `feat/2026-12-30-pre-release`
   branch, so its second pass tests and documents this too. Better Who first.
3. The owner's in-game check, then the merge on the owner's word. Tags are pushed then, not before.
