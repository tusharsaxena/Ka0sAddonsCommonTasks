# Owner decisions (2026-12-21)

The owner's request and the answers to the up-front questions. The mockups the owner answered against are on the canvas https://claude.ai/artifact/6tGgYCu2GxBQ96u6LUyQtB (boards T1-T3, W1-W3, G1).

## Request (verbatim scope)

- Build every open LibKa0s issue from #140 on (#140 included), except #144 and #145. That is #140, #141, #142, #143, #153, #154, #155, #156, #157, #158, #159, #160, #161 and #162.
- The Item Search tooltip and window iterations, questions answered first.
- Global: every in-game icon cropped 0.08 by default, as a standard, with a LibKa0s interface that applies it.
- A checkpointed and resumable plan, run with ultracode. The owner is asked every question up front and then left to work alone.

## Answers to the owner's questions (given in chat, recorded here)

- **"its drop"**: the creature drops an item that is one of the quest's objectives. "kill" means the creature itself is an objective; "gives" and "ends" mean it starts or ends the quest. Only the first relation shows.
- **"Still need"**: drops past the top-N rows that the verdict engine calls `newCollect`: an unknown recipe for a profession you have, or a pet, mount or toy you lack. Chance is ignored, and world-drop collectibles show even with world drops off (ruling IS13-7). At most 12 are scanned.
- **Worth per kill**: round(Σ chance × vendor sell) over **all** static drops, hidden world drops included, plus ForeverDB's average coin. It is vendor price only.
- **"Per kill" column**: chance × vendor sell for that one drop.
- **Verdict box**: never removed. It is hidden unless you hold the item, and always hidden in NPC mode.
- **Item column cut off**: at 980 px with Auctionator loaded it is 79 px wide. Four 80 px columns plus a 130 px bar take the rest, and Item shares what is left with Quest.

## Rulings

| # | Topic | Ruling |
|---|---|---|
| R1 | Tooltip quest marks | Game convention, reusing the window's `NC.MARK`/`ISC.QuestStatus`. In log = `?`. Ready = green `?` with "turn in". Not picked up = `!`. Too low = grey `!` "from level N". Completed = green check (hidden by default with Hide completed). |
| R2 | Quest right side | Short verb plus progress: `loot`, `kill`, `starts`, `ends`. In log: "loot 3/10" (several objectives from this mob: "kill 4/8 · loot 3/10"; a full objective is green). Not in log: "loot · level 45". Too low: "kill · from level 56". |
| R3 | Drop counter | Option A: the count is on the quest row only, read from the quest log. No Questie-style block and no duplication of Questie. |
| R4 | Top drop icons | The item's own icon, cropped 0.08. The verdict is shown by the icon edge colour (V1): green Keep, yellow Hold, amber Vendor, blue Auction, red Toss. "Still need" uses item icons too, which drops the check-mark collision. |
| R5 | Worth per kill | Each drop counts at max(vendor, auction) when Auctionator is loaded. World drops are still counted while hidden. The same rule applies to the window's per-kill value. |
| R6 | Search tabs | Items, NPCs and Quests tabs under the search box, with counts, replacing the fold-away groups. Only the open tab searches. Enter opens the first row of the open tab. |
| R7 | Verdict box | Shows for every item shown, held or not ("You have 0"). In NPC mode it follows the clicked drop row, or the top drop until a row is clicked. Hidden in quest mode. |
| R8 | NPC Drops money | Vendor, Auction and Per kill fold into one **Value** column: per kill at max(vendor, auction). Its hover shows vendor, auction and the sum. |
| R9 | Window and grammar | Default 1180×680, minimum 900×520. Every tab follows board W3: the name with its icon first, then kind, level, zone, the number, **For you**, and the pin last on every tab whose rows have a place. Shared widths: Level 64, Chance 120, money 84, For you 110, pin 28. |
| R10 | Icon crop | 0.08 a side for all game icon art, through LibKa0s. This replaces the earlier 0.07 ruling (SMOKE_ROUND5 call 9). The rule goes into the standard. |
| R11 | Player zoom settings | Defaults below 0.08 rise to 0.08. Game icon art is floored at 0.08 at draw time, even when a stored value is lower. Values above 0.08 (0.10) stay. |
| R12 | #159 #160 #161 #162 | All four are built in full. |
| R13 | #153 | An opt-in `LibKa0sForever.xml`, listed only by the consumers' TOCs. The re-vendor prunes the Forever files elsewhere. This touches the library, the kit, the standard and dev-copilot. |
| R14 | #141 | One shared list: auto, tomtom, arrow, chat. One chat line format. Saved settings migrate. CharacterLedger keeps its native map pin. |
| R15 | #140 | A centred title stays centred while it fits. Otherwise it slides left and ends in an ellipsis (CharacterLedger's approach, moved into the library). |
| R16 | #142 | Several rules per tooltip plus the role table. **All four** tooltip addons adopt it: CharacterLedger, ItemSearch, LootHistory and TradeCraft. |
| R17 | Adoption | Every consumer adopts #160, #161 and #162. #160 keeps bodies across rail, section, profile, skin and unit switches in all addons. #161 moves every ReorderList site. #162 is adopted by DropWatcher and CharacterLedger. |
| R18 | Rollout | Every roster addon re-vendors. Hand-written crop sites move to the library call, and uncropped icon art is fixed. One feature branch per repo, pushed at milestones, merged only on the owner's go-ahead. |

## Calls made by the lead (the owner can overrule)

- **#140.** `S.TitleBar opts.place` gets the same bounding. The fold's mode word anchors right after the title **text**: the title is sized to its text width. CharacterLedger drops its R8-CL1 workaround at adoption.
- **#141.** TomTom is detected by folder name. The library ships the provider settings-row helper. The shared chat line is `"Waypoint set: %s (%s, %.1f, %.1f), shown by %s."`.
- **#142.**
  - The roles and tones come from CharacterLedger's tooltip: heading, group, row, subrow, rate, note, hint-key, hint-action.
  - The heading band becomes an optional library feature.
  - The standard gains a SHOULD: a tooltip built on TooltipBlock uses the roles.
- **#143.**
  - Item 1 is already fixed in v1.135.0, so it is recorded in exceptions.tsv.
  - Item 2 gives the title role's face and size without a colour, through a role argument on the existing font primitive. The builder picks the exact shape against today's signature.
  - Item 3 adds `CreateMaskTexture` and `AddMaskTexture` to the mock, with a kit revision.
- **#153.** A `LibKa0s forever:` declaration line in each addon's CLAUDE.md (`yes`/`no`, no line means no). `vendor_sync` enforces it. dev-copilot `wow-revendor-libka0s` prunes the Forever files and keeps the TOC line for `yes`.
- **#154.** Steps only when the host opted in (`stepReports`). While a report is still being written, chat reads "Diagnostics: N lines written, M to come". The rollout removes the performance.md deviations this satisfies.
- **#155.**
  - After a failed Full load, `FullStatus()` answers `"failed"`.
  - `WithdrawLoad(host)` takes the host's key. When no waiter and no idle wish remain, the armed load is cancelled.
  - Withdrawing does not clear the host's `ScheduleLoad` wish.
- **#156.** Item names join the stepped index. A search typed before the index is ready shows an "Indexing…" note and re-runs when it is ready. Item Search's tabs search only the open group.
- **#157.**
  - `ItemSources(id, {kinds = {...}})` reads part of an item's sources.
  - `ItemSourceCounts(id)` gives counts cheaply, for the tab labels.
  - Item Search builds a tab's rows when the tab is first opened.
- **#158.** The index build is stepped. The generator emits chunked builders only if `rows()` measures over 5 ms offline. The builder records the figure.
- **#159.**
  - BankLedger's `CSVJob` is promoted as a library stepped export job, with a "Preparing…" state and cancel.
  - LootHistory, BankLedger and MultiMeters move onto `ExportWindow`. ConsumableMaster and PanelMaster call `Serialize` directly, so they adopt the stepped serializer only where they pass the row budget.
  - The one-frame `SetText` of a multi-MB string is accepted and documented.
- **#160.** Kept bodies survive rail, section, profile, skin and unit switches, each refreshed by its own refresher. A first visit draws the rows above the fold first and steps the rest. If the player scrolls first, rows up to the scroll position are drawn first.
- **#161.** A new pooled, data-driven reorder list beside `ReorderList` (create/bind rows, as VirtualList does), plus a documented `IsDragging()` that replaces reads of `.dragging`. Every consumer migrates. A site where the migration cannot keep behaviour stays on `ReorderList`, with the reason recorded.
- **#162.** DropWatcher's `WindowSpan` "band over the host's own scroll frame" is promoted as `W.VirtualBand`, with row kinds, heights per kind and post-paint measurement. `VirtualList` keeps its fixed pitch. DropWatcher and CharacterLedger adopt the band.
- **Icon API.**
  - `lib.ICON_CROP = 0.08`, `lib.IsIconArt(v)`, `lib.CropIcon(tex[, z[, coords]])` and `lib.SetIcon(tex, icon[, z])`.
  - `S.IconBorder` defaults to 0.08.
  - `lib.IconText` gives exactly 0.08: `0:0:100:100:8:92:8:92`.
  - Every private library crop constant reads `ICON_CROP`.
  - Standard: skinning-§11 plus anti-pattern #140.
- **Versions.** LibKa0s v1.138.0 and standard v2.137.0 get local tags only. The tags are pushed at finalize on the owner's go-ahead. No addon version bumps, and no addon tags (see never-auto-tag).
