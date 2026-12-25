# 2026-12-25 — README Usage sub-sections

**The owner's request (2026-12-25):** "i want to change the structure of the README. We have word count
rules for the Usage section - but its very long and difficult to read. Define a set of rules upstream
(standards, plugin, etc) which gives a guideline to create sub sections within the Usage section and
restructure the content to match these sections. The sections themselves dont need to be the same for
every addon, but it should make sense for that addon. After making the upstream changes, run it once for
SearchMaster as a pilot, and let me see how it is. Then we can run it for every addon in the roster."

## Owner rulings (2026-12-25)

1. **Word budget:** the whole `## Usage` section about **1250 words, up to 1500**; each sub-section about
   **250 words, up to 300**. (Replaces the 2026-12-12 ruling of ~1000, up to 1250, which lived only in
   run notes, never upstream.)
2. **Formatting:** prose by default; a **short bullet list** is allowed where its items are genuinely
   parallel (a window's tabs, setup steps). Still no slash-command or settings-page tables.
3. **Headings:** **feature names**: short noun phrases in the addon's own terms (`### The Search Master
   window`, `### Creatures`), not task phrases.
4. **Tooling:** **inside sync-docs only**; no new command. The WoW overlay's README step restructures a
   Usage section that breaks the rules; the pre-release check's B13 inherits it.

## Lead's calls (the rest of the rule)

- `## Usage` is split into `###` sub-sections, chosen per addon to fit what it does; no fixed list.
  Typically 3–7. A Usage under about 300 words may stay one block.
- The first sub-section is the first-run path (installing, the first thing a player sees); a name like
  `### Getting started` fits most addons. Then features in the order a new player meets them.
- No catch-all headings (`Overview`, `Other`, `Misc`, `More`, `Advanced`, `Tips`), no numbering, no
  emoji, no in-README table of contents.
- The `/<slash> skin` sentence sits in the sub-section about the addon's look (or test mode / looks).
- The one-line configuration pointer stays the last line of `## Usage`, after the last sub-section's
  content (no heading of its own).
- A restructure moves and tightens existing content; it loses no player-facing fact and adds none the
  code does not back. Other README sections are untouched.

## Items

| Id | Repo | What |
|---|---|---|
| RU-01 | WowAddonStandards | documentation-§1 item 5: the sub-section rule and the budgets; v2.141.0 |
| RU-02 | dev-copilot | sync-docs WoW overlay README step applies and checks the rule; version bump |
| RU-03 | SearchMaster | pilot: sync-docs README restructure, owner looks at it |
| RU-04 | all roster addons | the same, after the owner's verdict on the pilot |

Branch `feat/2026-12-25-readme-usage-sections` in each repo. Upstream merges and the plugin update need
the owner's go-ahead (the pilot runs on the installed plugin).
