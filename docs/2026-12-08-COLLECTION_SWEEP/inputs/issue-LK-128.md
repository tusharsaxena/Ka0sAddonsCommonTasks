# LibKa0s#128: peel or re-rule `IconBrowser.lua` and `tests/test_media.lua` past their size triggers

Design note for the 2026-12-08 collection sweep, M1 input. It was written read-only: nothing in any repo
was changed. LibKa0s was read on `feat/2026-12-08-collection-sweep` at `e61a8c7c` (v1.128.0's merge), clean.

## Problem

Two files in the `layout-§1` 1000-1500 band have fired their re-check triggers, and the band census in
LibKa0s `CLAUDE.md` (*Files over the 1500-line cap*) records both as unruled, "the lead's call":

| File | Measured today | Census entry | Trigger | State |
|---|---|---|---|---|
| `LibKa0s/IconBrowser.lua` | **1205** (minor 3) | `CLAUDE.md:296`, *on notice, unruled* | 1100 lines, or the next IconBrowser minor | **both halves fired** (minor 3 landed at v1.123.0, 1006 -> 1199 -> 1205) |
| `tests/test_media.lua` | **1117** (49 cases) | `CLAUDE.md:292`, *accepted* | 1100 lines, or the next face added to `FONTS` | **fired twice**: the face half at v1.105.0 (Bebas Neue, Russo One), the line half at v1.124.x (`R4-LK-01`'s `dash` cases) |

Measured now with `wc -l` (the census command, `git ls-files '*.lua' | grep -v '^tests/_kit/' | xargs wc -l`,
gives the same two figures). Neither is over the 1500 cap, so the kit gate (`tests/_kit/test_layout_cap.lua`)
is green. The band is prose and nothing asserts it; the census rule is that a fired trigger gets a peel
or an explicit new ruling, and the acceptance criterion of #128 is exactly that.

## Decision

**Peel both.** Reasons, file by file:

**`tests/test_media.lua`: peel on its named seam.** It is a suite, so a peel is no release, and the
census has said so since 2026-11-02. The seam the entry names (the font inventory and license
section, from about line 552) is still the right one and is self-contained. The trigger has fired
twice with no action; a third re-ruling of a free peel is the "remark nobody acts on" the census exists
to prevent. The peel takes the suite out of the band (about 760 lines left).

**`LibKa0s/IconBrowser.lua`: peel, on a different seam than the one the entry names, and re-rule what is left.**

- A payload peel is a new shipped file and so a release. That cost is normally why the entry waits.
  This run already ships **v1.129.0** (pre-authorized in `00_PLAN.md`), so the peel rides that release
  at no extra release cost. Waiting means paying for a release later just for this.
- The named seam, the build half (`buildToolbar` through `buildHint`, `IconBrowser.lua:583-723`, about
  140 lines), is a bad cut. Those builders read about ten of the browser's file locals: `place`,
  `tip`, `text`, `color`, `facade`, `paintText`, `WORDS`, `drawToolbar`, `drawSearch`, the layout
  constants. Moving them needs a `lib.__browserKit` handing all of them across, which is the riskiest
  kind of peel. It would also leave the file at about 1065, still in the band.
- A better seam exists that the entry did not name, because it arrived after the entry was written
  (minor 3, LibKa0s#123): **the stored pick and the lease**, `IconBrowser.lua:1025-1205` minus two
  small pieces New and Choose need. It shares **no** file local with the browser. It reads only
  `lib.New`, `lib.ValidFileId`, `lib.IsGlyph`, `lib.ValidColor`, `lib.Tint` (all public, all at call
  time) and the global `SettingsPanel`. It is also a coherent public unit: the part of the major a host
  uses without opening the browser (`IB.Resolve` in a settings row, `IB.Lease` as the host seam).
- After the peel the file is about 1045 lines, still in the band but under the 1100 trigger. It gets a
  new ruling (below) that names the build half as the next seam.

## Current code (file:line)

LibKa0s, at `e61a8c7c`:

- `LibKa0s/IconBrowser.lua` (1205 lines, CRLF, `BROWSER_MINOR = 3` at `:77`, guard `:79-82`,
  `lib.MODULES.IconBrowser` at `:85`):
  - `:72-76`: minor 3's header note, ending "See THE LEASE at the end of this file."
  - `:583-723`: the build half (`buildToolbar`, `paintGlyph`, `glyph`, `buildSearch`, `paintHint`,
    `edge`, `buildHint`), the census's named seam.
  - `:815-838`: `lib:New`. `:832` calls `lib.__fileIdTabSpec(spec)`.
  - `:937-957`: `Browser:Choose`. `:946` calls `lib.ValidFileId(self.selected)`.
  - `:1025-1030`: the *a stored pick (minor 3)* section comment.
  - `:1032-1034`: `lib.FALLBACK_ICON = 134400`.
  - `:1036-1041`: `lib.ValidFileId(v)`.
  - `:1043-1047`: `local function usable(v)`.
  - `:1049-1052`: `WHITE`, `tintOf` (the shared tint tables).
  - `:1054-1076`: `lib.Resolve(stored, default, hex)`.
  - `:1078-1088`: `lib.__fileIdTabSpec(spec)` (internal, New's).
  - `:1090-1107`: *THE LEASE (minor 3)* section comment.
  - `:1109-1205`: `Lease` metatable, `lib.Lease`, `hookSettings`, `Lease:Browser`, `:Built`, `:Open`,
    `:Cancel`, `:IsOpen`, `:Revalidate`, `:ProfileChanged`, `:StandDown`, `:StandUp`, `:IsStoodDown`.
- `LibKa0s/IconBrowserSources.lua` (563): the shell, `NewLibrary("LibKa0s-IconBrowser-1.0", 1)` at `:70-71`.
- `LibKa0s/IconBrowserWindow.lua` (399): the paired secondary; its guard at `:69-85` is the pattern to copy.
- `LibKa0s/LibKa0s.xml:101-103`: `IconBrowserSources.lua`, `IconBrowserWindow.lua`, `IconBrowser.lua`.
- `tests/majors.lua:250-258`: the IconBrowser row (`files`, `paired`).
- `tests/fixture_icon_browser.lua:78`: the bench's default file list, hand-typed.
- `tests/test_icon_browser_lease.lua:34-43`: pins `IB.MODULES.IconBrowser == 3`.
- `LibKa0s/OptionsIconChooser.lua:108`, `:191`, `:205`, `:370`: the chooser feature-detects `ib.Resolve`,
  `ib.Lease`, `ib.ValidFileId`, so it needs no change.
- `tests/test_media.lua` (1117 lines, CRLF, 49 cases):
  - `:14-15`: `ICON_DIR`, `FONT_DIR`. `:17-27`: the `FONT_COUNT, RU_COUNT = 35, 27` block.
  - `:29-42`: `listing(dir)`.
  - `:44-232`: the catalog against the directory. `:234-341`: the paths.
  - `:343-550`: LibSharedMedia. `:380-404`: `localeLSM(clientBit, store, masks)`.
  - `:552-858`: **the font block**: `SKIN_FACES` `:556`, `INSTANCED` `:583`, `NON_OFL` `:593`, `APACHE`
    through `RULED` `:621-640`, `nameTableHas` `:641`, `readFile` `:691`, `CALLOUT_FACES` `:755`,
    `tableTags` `:761`, and 11 cases from `:645` to `:846`.
  - `:860-1050`: the Solid border, the Glass art and the bars. `:1052-1117`: the dash.
- `tests/run.lua:107`: the suite list (`"test_media"` then `"test_icon_browser_sources"`).
- `docs/test-cases.md:1824` (`### test_media.lua (49)`), `:1955-1957`, `:6897`, `:6901`.

## Design

### A. `tests/test_media.lua` -> three files (no release)

A pure move: no case body changes, every case keeps its name.

1. **New `tests/fixture_media_files.lua`** (about 70 lines). It holds what both suites read, so the face
   counts stay one number in one place, as `test_media.lua:17-18` promises:
   - `ICON_DIR`, `FONT_DIR`, `FONT_COUNT`, `RU_COUNT` (the block at `:14-27`, with its comment);
   - `listing(dir)` (`:29-42`);
   - `localeLSM(clientBit, store, masks)` (`:380-404`).

   It returns `{ ICON_DIR =, FONT_DIR =, FONT_COUNT =, RU_COUNT =, listing =, localeLSM = }`.
   `tests/fixture_media.lua` is taken (the media-picker bench), hence the name.
2. **New `tests/test_media_fonts.lua`** (about 325 lines, 11 cases): the font block `:552-858`, moved
   whole with `readFile`, which only it reads. Its header comes from the section comment. It
   opens with `local F = dofile("tests/fixture_media_files.lua")`.
3. **`tests/test_media.lua`** keeps the rest (about 760 lines, 38 cases): the catalog, the paths,
   LibSharedMedia, the Glass art and the dash. Its helpers come from the fixture. The `:552` section
   heading becomes *the Solid border and the Glass art (minor 6)* over what is left (`:860` on).
4. `tests/run.lua:107`: add `"test_media_fonts"` after `"test_media"`.

The total case count is unchanged (49 = 38 + 11). Both files and the fixture are CRLF, like every
`.lua` file in this repo (`.gitattributes`, `line-endings-§2`).

### B. `LibKa0s/IconBrowser.lua` -> new `LibKa0s/IconBrowserLease.lua` (release v1.129.0)

A pure move of the stored-pick and lease code. No logic is edited and no public member is added,
removed or changed.

**What moves** to `LibKa0s/IconBrowserLease.lua`, in this order:

| From | What |
|---|---|
| `:1025-1030` | the *a stored pick* section comment |
| `:1032-1034` | `lib.FALLBACK_ICON` |
| `:1043-1047` | `usable` (local) |
| `:1049-1052` | `WHITE`, `tintOf` (locals) |
| `:1054-1076` | `lib.Resolve` |
| `:1090-1205` | *THE LEASE*: `Lease`, `lib.Lease`, `hookSettings`, and every `Lease:` method |

**What stays** in `IconBrowser.lua`, because the browser itself calls it:

- `lib.ValidFileId` (`:1036-1041`): `Browser:Choose` calls it at `:946`. If it moved, a browser loaded
  without the new file (the hand-typed test loaders below) would raise in Choose instead of refusing.
  It moves to sit beside `__fileIdTabSpec`, under one *a FileDataID-only browser (minor 3)* comment.
- `lib.__fileIdTabSpec` (`:1078-1088`): `lib:New` calls it at `:832`.

So the browser does not depend on the lease file. The lease file depends on the browser only at call
time: `lib.ValidFileId` from `usable`, and `lib.New` from `Lease:Browser`, which already answers nil
when `New` is missing (`:1144`).

**The new file's head**, copied from the `IconBrowserWindow.lua:65-85` pattern:

```lua
local lib = LibStub and LibStub("LibKa0s-IconBrowser-1.0", true)
if not lib then return end   -- the shell refused (no Core or Media): nothing to attach to

-- Minor 1 (LK-128 of Ka0sAddonsCommonTasks docs/2026-12-08-COLLECTION_SWEEP, LibKa0s#128): the stored
-- pick (IB.FALLBACK_ICON, IB.Resolve) and the lease (IB.Lease), peeled unchanged out of IconBrowser.lua
-- minor 3 on layout-§1's size band.
local LEASE_MINOR = 1
-- Paired on the SHELL's minor as well as this file's own, as IconBrowserWindow.lua is.
if lib.__leaseMinor and lib.__leaseMinor >= LEASE_MINOR
  and lib.__leaseShellMinor == lib.MINOR then return end
lib.__leaseMinor      = LEASE_MINOR
lib.__leaseShellMinor = lib.MINOR

lib.MODULES = lib.MODULES or {}
lib.MODULES.IconBrowserLease = LEASE_MINOR
```

Above that sits a header comment: what the file holds, why it is apart (a host reads it without
opening the browser), and *Depends on* LibStub, the shell, and at call time `IconBrowser.lua`'s `New`
and `ValidFileId` and the shell's `IsGlyph`, `ValidColor` and `Tint`.

**Minors and the version key.** Repo convention bumps the file a peel shrinks (Callout 5 -> 6,
OptionsCompose 20 -> 21 at the v1.109.0 peels, `CLAUDE.md:304-305`).

- `IconBrowser.lua`: `BROWSER_MINOR` 3 -> **4**. A minor 4 header note says what left and where.
  `:76`'s "See THE LEASE at the end of this file" becomes "See IconBrowserLease.lua".
- `IconBrowserLease.lua`: minor **1**.
- The IconBrowser key goes from **1.3.3** to **1.3.4.1**: `<Sources>.<Window>.<Browser>.<Lease>`, in XML order.
- `MODULES` becomes `{ IconBrowserSources = 1, IconBrowserWindow = 3, IconBrowser = 4, IconBrowserLease = 1 }`.

**Load order.** In `LibKa0s/LibKa0s.xml`, add `<Script file="IconBrowserLease.lua"/>` right after
`:103` (`IconBrowser.lua`). Nothing in the new file is read at load, so the order is conventional,
not load-bearing: a secondary loads after the file it serves, as `CalloutRoute.lua` does.

**TOC.** No change. LibKa0s has no TOC of its own, and every consumer TOC loads
`libs\LibKa0s\LibKa0s.xml`, never single files (for example the QuickComms TOC).

**`tests/majors.lua:250-258`.** Add `"IconBrowserLease"` to `files`, after `"IconBrowser"`, and a
fourth `paired` entry: `{ file = "IconBrowserLease", minorField = "__leaseMinor", probeField = "__leaseShellMinor" }`.
`tests/test_versioning.lua` and `tools/gen-api-members.lua` both read this file, so the pairing check and
the members manifest pick up the new file with no other edit.

**Behavior on both clients.** Unchanged. The moved code has no client branch. `FALLBACK_ICON` 134400
(INV_Misc_QuestionMark) is the same FileDataID on Retail and Forever, as `:1032` says. `SettingsPanel`
exists on both clients. `hookSettings` already falls back to doing nothing when the frame is missing
(`:1135`).

**Mixed copies (LibStub).**
- An older copy (v1.123.0 to v1.128.0, `IconBrowser.lua` 3, Lease inside it) loads first, then this
  one: `IconBrowser.lua` 4 replaces `New` and the browser and leaves `lib.Lease` alone. Then
  `IconBrowserLease.lua` 1 defines it again with identical code.
- This copy loads first, then the older one: the older `IconBrowser.lua` 3 returns at its guard
  (4 >= 3, same shell minor), so this copy's split stays whole.
- A copy older than v1.123.0 has no Lease at all. The chooser already handles that
  (`OptionsIconChooser.lua:191`).
- No lease object is ever created at load, so nothing is stranded under an old metatable.

**Secret values and taint.** Nothing changes. `Resolve` reads only saved-variable values the host
hands it and the glyph catalog. It never calls the client's macro icon readers (the
*Resolve never asks the client for its icon lists* case pins that), and it never touches combat data
or secret values. The lease's one Blizzard contact, `SettingsPanel:HookScript("OnHide", ...)`, moves
unchanged. It is a post-hook and writes no Blizzard frame or table state, so it is safe under
`events-frames-taint-§10`. Combat refusal stays in `Browser:Choose` (`spec.inCombat`, else
`InCombatLockdown`), which does not move.

### C. The census rulings (`CLAUDE.md`)

- `tests/test_media.lua` (`:292`): rewrite it as a *left the band* entry, like `tests/test_skin_defs.lua`
  (`:295`). Record "1117 -> about 760 when the font inventory and license section peeled to
  `tests/test_media_fonts.lua` (about 325), its helpers to `tests/fixture_media_files.lua`", then keep
  the old entry text as it stood. The new suite and the fixture are out of the band.
- `LibKa0s/IconBrowser.lua` (`:296`): **accepted** (ruled at LK-128), about 1045 at minor 4. Record the
  move to `LibKa0s/IconBrowserLease.lua` (about 200 lines, minor 1), and why it did not take the named
  seam: the build half shares about ten file locals, the lease section shares none. **Seam left:** the
  build half (`buildToolbar` through `buildHint`), to a secondary paired on the shell, handed its locals
  as `lib.__browserKit`. **Re-check trigger: 1150 lines, or the next IconBrowser minor that adds a
  function.**
- Add a *The v1.129.0 peels* paragraph after `:302`'s v1.109.0 one, in the same shape.
- Re-measure the census heading's running count at the close, as every release does.

## Files to change

**LibKa0s** (the branch `feat/2026-12-08-collection-sweep`):

| File | Change |
|---|---|
| `LibKa0s/IconBrowser.lua:72-85` | minor 4 note, `BROWSER_MINOR = 4`, `:76` pointer to the new file |
| `LibKa0s/IconBrowser.lua:1025-1205` | remove the moved ranges. `ValidFileId` (`:1036-1041`) and `__fileIdTabSpec` (`:1078-1088`) stay together |
| `LibKa0s/IconBrowserLease.lua` | **new**, CRLF, about 200 lines |
| `LibKa0s/LibKa0s.xml:103` | add a line after it: `<Script file="IconBrowserLease.lua"/>` |
| `tests/majors.lua:252-257` | the fourth file and its `paired` entry |
| `tests/fixture_icon_browser.lua:78` | the default list gains `"IconBrowserLease"` |
| `tests/test_icon_browser_lease.lua:1-5`, `:34-43` | header names both files. The minor case rewritten (Tests) |
| `tests/test_icon_browser.lua` | one new case (Tests) |
| `tests/test_media.lua` | the font block and the shared helpers out. One `dofile` of the fixture in |
| `tests/test_media_fonts.lua` | **new**, CRLF |
| `tests/fixture_media_files.lua` | **new**, CRLF |
| `tests/run.lua:107` | `"test_media_fonts"` after `"test_media"` |
| `docs/test-cases.md:1824`, `:1955-1957`, `:6897`, `:6901` | `test_media.lua (38)`, a new `test_media_fonts.lua (11)` section and row, and the lease suite's renamed and new cases |
| `docs/api/IconBrowser/version-1.3.4.1-docs.md` | **new**: copy 1.3.3, then *Files and minors*, *Confirm in-game*, a *What changed at this version* section (a pure move, no member moves, nothing a consumer owes), *Supersedes* 1.3.3 |
| `docs/api/IconBrowser/version-1.3.3-docs.md` | Status Superseded, *Superseded by* 1.3.4.1 |
| `docs/api/IconBrowser/members-1.3.4.1.json` | generated by `tools/gen-api-members.lua` (the same members, a fourth `modules` row) |
| `docs/api/README.md:86`, `:602` | the key shape `<IconBrowserSources>.<IconBrowserWindow>.<IconBrowser>.<IconBrowserLease>`, and a new current row |
| `README.md:146-147`, `:221`, `:500-502` | the load-order sentence, the files cell and current-doc link, and the layout tree (`IconBrowserLease.lua -- IB.Lease, IB.Resolve, IB.FALLBACK_ICON, LEASE_MINOR of its own`). `:502` drops `IB.Lease, IB.Resolve` |
| `CHANGELOG.md` | the v1.129.0 version block: IconBrowser key **1.3.4.1** |
| `CLAUDE.md:292`, `:296`, after `:302` | the census rulings (C above) |
| `docs/automated-tests/RESULTS.md` | regenerated at the release run; its band watch list follows |

**Adopting addons.** No addon source changes. The public surface is the same, and every TOC loads the
XML. But five addon test harnesses hand-type the library's file list or pin the minor. They go red at
the v1.129.0 re-vendor unless fixed in the same commit (M5):

| Addon | File:line | Change | What goes red otherwise |
|---|---|---|---|
| Loot History | `tests/test_libka0s.lua:214-219` | add `"libs/LibKa0s/IconBrowserLease.lua",` after `:219`, with a "New in v1.129.0" comment | `:577-587` (the list and the XML disagree on the count) |
| Loot History | `tests/test_libka0s_releases.lua:842` | `assertEqual(...IconBrowser, 3)` -> `assertTrue(... >= 3) -- 4 since v1.129.0, pinned there`, plus the v1.129.0 pin case the re-vendor writes anyway (`IconBrowser 4`, `IconBrowserLease 1`) | `:842` |
| Ka0s LibKa0s Skin Tester | `tests/loader.lua:121-123` | add the line after `:123` | `tests/test_harness.lua:51-61` (the list must match the XML in order) |
| Premade Groups Filter Extension | `tests/loader.lua:111-113` | add the line after `:113` | its list-vs-XML check, if any. Otherwise `IB.Lease` and `IB.Resolve` are silently missing in its suites |
| What Group | `tests/loader.lua:199-201` | add the line after `:201` | the same |
| Outfitter Reborn | `tests/run.lua:37` | add `"IconBrowserLease.lua"` to the required-files list. OR calls `IB.Lease` (`modules/IconBrowserSetup.lua:7`, `:37`) | nothing goes red, but without it a lease file dropped from the XML would go unnoticed |

Every other addon derives its list from `LibKa0s.xml` (`Loader.xmlFiles`) and needs nothing.

## Tests

LibKa0s: each new or rewritten case below fails on the tree before the peel. The moved suite cases
are unchanged, and they must stay green across the move.

- `tests/test_icon_browser_lease.lua`, **rewritten** from `:34`:
  *icon browser lease: IconBrowser.lua is at minor 4 and IconBrowserLease.lua at minor 1, with ValidFileId,
  Resolve and Lease*. It asserts `MODULES.IconBrowser == 4`, `MODULES.IconBrowserLease == 1`, the three
  functions and `FALLBACK_ICON == 134400`. Red before the peel (minor 3, no `IconBrowserLease`).
- `tests/test_icon_browser_lease.lua`, **new**:
  *icon browser lease: the stored pick and the lease live in IconBrowserLease.lua, read at call time*.
  Uses `env({ files = { "IconBrowserSources", "IconBrowserWindow", "IconBrowser", "IconBrowserLease" } })`,
  then checks that `debug.getinfo(IB.Resolve, "S").source` and `IB.Lease`'s source both name
  `IconBrowserLease.lua`. Red before the peel (both are in `IconBrowser.lua`).
- `tests/test_icon_browser.lua`, **new**:
  *icon browser: IconBrowser.lua alone builds and refuses a non-FileDataID, with no lease file*. Uses
  `env({ files = { "IconBrowserSources", "IconBrowserWindow", "IconBrowser" } })`. `IB.Lease` and
  `IB.Resolve` are nil, and `IB.ValidFileId` is a function. A `fileIdOnly` browser opened and given a
  path answers `Choose() == false, "notFileId"` and does not raise. Red before the peel (`IB.Lease` is
  defined). It pins the dependency direction: the browser never needs the lease file.
- `tests/test_versioning.lua` (existing, no edit): the paired-guard and block-versus-`MODULES` cases now
  iterate `IconBrowserLease` through `tests/majors.lua`. They go red if the XML line, the majors row or
  the CHANGELOG block is missing.
- `tests/test_media_fonts.lua`: the 11 moved cases with unchanged names, from *media: FONTS carries
  every skin face beside JetBrains Mono* to *media: a ruRU client keeps every Cyrillic face and is
  refused the western-only ones*.
- `tests/test_media.lua`: 38 cases left, unchanged.
- The whole gate stays green: luacheck, the headless harness under `KA0S_KIT_CLIENT=retail` and
  `=forever`, perf, and complexity at zero above CCN 15. The new file's functions keep their current
  CCN, so no new complexity row appears.
- Line endings: `tr -dc '\r' < <file> | wc -c` must equal the file's line count, for each of the
  four new files.

Addons: the existing gates listed under *Files to change* are what these changes satisfy. No new case
is needed in an addon.

## Adopters and adoption steps

There is nothing to adopt. No member is added or retired, and `docs/api/IconBrowser/version-1.3.4.1-docs.md`
says a consumer owes nothing. The re-vendor still has to do some steps (M5, `wow-revendor-libka0s`):

1. Copy `libs/LibKa0s/` whole. `IconBrowserLease.lua` arrives with the XML line that loads it.
2. In the same commit, update the five harness edits in the table above (Loot History twice, LibKa0s
   Skin Tester, PGFE, What Group, Outfitter Reborn). The re-vendor's delta report shows them as
   "a new file in an existing major", not as a candidate.
3. No `DECLINES.md` row: nothing is offered for adoption, so nothing can be declined.

## Risks

- **Hand-typed load lists** are the main risk, and they are the reason for the third test above.
  A missed list fails loudly in Loot History and the Skin Tester. In PGFE and What Group it fails only
  if a suite touches `IB.Lease` or `IB.Resolve`. Keeping `ValidFileId` in `IconBrowser.lua` means a
  missed list never breaks the browser itself.
- **CRLF.** `.gitattributes` pins CRLF in this repo, and `test_media.lua` is CRLF today. If an editor
  writes the new files LF, the line-ending gate fails. Check with `tr -dc '\r'`.
- **A pure move that is not pure.** Gating on the moved suites staying green catches logic drift. Also
  run a diff check: the removed lines, minus their CR, equal the moved lines.
- **The new seam is a departure from the census entry.** It is recorded in the ruling with its reason,
  so a later audit does not re-file the build half as an ignored seam.
- **`IconBrowser.lua` stays in the band** (about 1045). That is allowed: an *accepted* entry with a
  trigger is one of the census's terminal states, and it is now well under the trigger.
- **The members manifest and CONSUMERS.md.** The members are the same. Only `versionKey` and `modules`
  change in the JSON. The census (#129) counts members, so nothing there moves except the key it stamps.
- **Line references elsewhere.** No doc cites `IconBrowser.lua:<line>` for the moved code. One comment
  does: `IconBrowser.lua:76` names *THE LEASE*. `OptionsIconChooser.lua:28`'s *THE LEASE* is its own
  section and stays.

## Dependencies on other items in this run

- **M3, the LibKa0s v1.129.0 release.** Required for B. The payload peel lands before the release's
  version block, API docs and release automated-test bundle, so v1.129.0 ships IconBrowser key 1.3.4.1.
  A doesn't need the release, but should land in the same branch so the release's census re-measure
  covers both.
- **M5, the re-vendor of all 21 addons.** It carries the five harness edits. Loot History's `:842` pin
  is part of the release-pin work the re-vendor does anyway.
- **LibKa0s#129 (consumer census).** If the census is re-run after this peel, it stamps key 1.3.4.1.
  The member rows are unchanged either way. Order doesn't matter for correctness, but running it after
  the peel avoids a second restamp.
- **LibKa0s#122 (`LibKa0s-Export-1.0`).** It adds its own row to `tests/majors.lua` and its own XML
  lines. That's a textual neighbor only, so watch for merge conflicts in those two files.
- No other item in this run (#126, #127, #129-#133, the addon issues) edits `IconBrowser.lua` or
  `test_media.lua`. Check the M2 item list for a late one.

## Effort

**M** overall.

- A (the suite peel): **S**. A mechanical move, one fixture, one runner line, the catalog doc.
- B (the payload peel): **M**. The move is small, but a new shipped file brings release paperwork: the
  key doc, the members manifest, the README, the CHANGELOG block and the census. It also brings the
  five addon harness edits at the re-vendor.
