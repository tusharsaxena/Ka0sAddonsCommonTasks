# Spec

## 1. The owner's rulings (2026-12-29)

- Drop Watcher #28: add the line. #27: include it. Re-vendor all addons. Gold tooltip: build all four additions.
- Gold broker text defaults to **This character and session**.
- Everything marked (call) is the lead's decision, open to correction.

## 2. LibKa0s, one release

**LK-175 Verdict debug.** `methods:Debug` asks the host's optional `debugEnabled` function before formatting, as `Schema.lua`
does; false returns with nothing formatted. A host without one behaves as today. `DebugOnce` must not mark its key as said
while logging is off (call), or the line is lost when logging is turned on.

**LK-176 Gathering nodes.** `Recipes.GatherNode(name, id)` takes an optional object id. With one, and with ForeverDB readable,
kind and skill come from its public `GetGatherNode(id)` (`kind` h herb, m ore, f fishing pool; `skill` nil when unknown), read at
run time. What it lacks is filled field by field from the hand-kept list by name (call). Without an id or ForeverDB: as today. A
fishing pool has no skill and answers as a name does today. No ForeverDB row goes into the repo, not in a fixture, comment or doc
(it is GPL-3.0, the library MIT); fixtures are invented, counts are fine. Correct the header comment.

**LK-177 Merged chests.** `MergeNamedObjects` pools the parts that have a sample (call): `looted` and `seen` are summed, `chance` is
the parts' chances weighted by `looted`. A part without a sample counts only when no part has one; then the highest chance
stands, as today. The input is not changed. Read what `seen` and `looted` mean in `DescribeSources` first, and keep the three
figures consistent with `ChanceText`.

**LK-178 Bar values.** A bar section may name a wider value column; the default stays 92 px (`K.VALW`). The scale line and legend
under the bars follow it, and the track always keeps a usable width in a narrow window. Pixel output with no option is unchanged.

**LK-179 Scale tooltip.** `FadeRows{ toolScale = { windows = {...}, masterScale = bool } }` builds the text from named windows only:
debug console, copy, export, simulator, performance, icon, skin picker. "Separate from Master scale." is there only with
`masterScale`. `toolScale = true` keeps working and names no window: "Scales the tool windows this addon opens, such as its debug
console." An unknown window key is ignored. A host's own `TOOL_SCALE_TIP` string still wins. Each word is a string a host can translate.

**LK-27 Class-locked quest items (DropWatcher#27).** An item of the quest item class that does not bind on pickup, whose only
evidence of being a tier token is its class line, is not a tier token. Listed tokens, tokens named by their Use text, items that
bind on pickup and every other item class are judged as today. The item then falls to the kind it would have had, the opt-in
tradeable quest item kind included; the class line still refuses other classes nowhere it did not before.

**LK-REL.** v1.149.0, a local tag, by the library's own `docs/releasing.md`.

## 3. Addons, no library needed

**LH-DEF.** `settings.gold.text` defaults to `charSession`: default, fallback in `GoldBroker`, tooltip sentence, locale, docs, tests, README
if it says so. A stored pick is kept.

**LH-TIP.** The gold broker tooltip (amounts invented):

```
Loot History: Gold
[>] [faction] Traxex Silentshot   316g      the current character, always first
-----------------------------------
[faction] Bursar Dinwiddie        129g      the rest by gold, at most MAX_CHARS lines with the first
[faction] Kilava Stormfang         12g
+N more                                     (as today, when there are more)
-----------------------------------
Warband bank (Retail)              ..g
Mail on its way (when there is any)
Total                             457g

Traxex Silentshot
Today                          ^   31g      green
This week                      v    4g      red; no arrow and no color for zero
...
```

Arrows and separators are textures or atlases that exist on both clients, never font glyphs (the game's fonts lack them). An arrow
replaces the sign. The faction comes from the holder's stored `meta.faction`; unknown or Neutral draws no icon and the names still line up.
The `▸` mark is optional if the separator already sets the character apart (call). Everything else in the tooltip stays.

**LH-62.** `farmSessionsFirstOpen` measures a window never opened in the run, with its frames counted and its ceilings pinned at
measured plus 2%. Moving the check must not shift any other scenario's figure without a reason in the comment.

**DW-28.** The item tooltip shows `Kind: Reagent` for a crafting reagent, as for a tradeable quest item. COLL-10's Result is cleared.

**RM-24.** The skin picker case passes at every shard count, 1 to 8 and auto. Fix the cause (state another suite leaves or sets), not the case's order.

**SM-22.** The three cleanups, exactly as the issue's Proposed behavior and Acceptance criteria say.

## 4. Re-vendor (R2-*)

Each addon takes the tag by the process of `/dev-copilot:wow-revendor-libka0s` (payload whole, provenance line, icon prune, bundle under
`docs/revendor/`), and names in its `FadeRows` call the tool windows it really opens and whether it has a Master scale row. A window counts
only if the addon opens it: check the code, not the vendored files. Addons with their own `TOOL_SCALE_TIP` correct their own sentence.
One smoke row per addon: hover Tool window scale, the text names only windows this addon has.

Adoptions in the same item: Drop Watcher and Search Master pass `debugEnabled` to the verdict host (LK-175). Search Master and TradeCraft
pass the object id to `GatherNode` where they have it (LK-176). Loot History asks for a wider value column on its gold bars (LK-178).
