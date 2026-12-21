# ItemSearch#14: First creature tooltip after /reload: a ~250 ms long frame; name it and cut the cold hover further

## What

After a `/reload`, the first creature tooltip still gives a small hitch: one long frame around 250 ms. The owner calls it "small, almost negligible", and it doesn't happen again in the session. This issue is to find it and cut it further if needed.

## Evidence (owner's `/is debug on` log, WoW Forever 1.60.1, 2026-12-19, ItemSearch d690cba)

```
14:58:04 | [TIMING] index step 342: 10.1 ms (over the 5 ms budget)
14:58:04 | [TIMING] index build: 346 steps, 1751 ms of steps in all, largest step 10.1 ms
14:58:24 | [TIMING] creature hover 7451: 18.4 ms (facts(cold) 12.1, lines 5.7, paint 0.6) heap +2.4 MB drops=616
14:58:24 | [TIMING] long frame: 251 ms (last Item Search work: creature hover 7451 (18 ms), 269 ms before the frame ended, heap +0.1 MB)
14:58:25 | [TIMING] creature hover 7458: 29.4 ms (facts(cold) 16.4, lines 12.2, paint 0.8, badge 2x 2.0, collect(Judge) 7x 4.1) heap +3.5 MB drops=649
14:58:27 | [TIMING] creature hover 7443: 20.1 ms (facts(cold) 13.7, lines 5.8, paint 0.6) heap +2.6 MB drops=581
```

What it shows:
- **Item Search's own work is small.** The first cold hover is 18.4 ms: 12.1 for the facts, 5.7 for the lines, 0.6 for the paint. Later cold hovers take 20–29 ms and cause no long frame.
- **The long frame isn't Item Search's measured work.** The 251 ms frame ended 269 ms after Item Search's last work, and the heap moved only +0.1 MB, so it wasn't the collector. The candidates are the client's first layout of the tooltip block (fonts, textures, the badge glyph atlas), the first `GetItemInfo` burst for the drop lines' items, or another addon's tooltip hook. Questie is installed on this client.
- **A cold hover allocates 2.4–3.5 MB**, and every warm hover 0.5–1.2 MB (`lines` rebuilt).
- One index step went over its 5 ms budget (10.1 ms), at 14:58:04.
- At login: `item facts: gave up on item 7146 / 277507 / 6893 after 5 loads`.

## To do

1. **Name the long frame.** Add a [TIMING] mark around the first tooltip block's `Show` and layout, and around the first `GetItemInfo`/`RequestLoadItemDataByID` burst. Take a capture with only Item Search and its dependencies loaded, then with Questie on, to tell our part from others'.
2. **If it's ours, pre-warm it.** Do the first-use setup (the block's font strings and textures, the glyph atlas, the drop lines' item info) out of combat at an idle moment after the indexes are built. Never during the hover.
3. **Cut a cold hover's facts and garbage.** Facts take 12–16 ms and allocate 2.4–3.5 MB on a 500–650-drop creature. The lines rebuild costs 0.5–1.2 MB per warm hover, so cache the lines per creature and look generation.
4. **Keep each index step inside its budget.** The step at 10.1 ms ran over the 5 ms budget.
5. **Explain or quiet the three "gave up after 5 loads" items at login.**

## Done when

- A first tooltip after `/reload` shows no frame over about 50 ms that is attributable to Item Search.
- A cold hover is under 10 ms on 7451, 7458 and 7443.
- There's a perf scenario for the first cold hover, and a smoke row.

Related: ItemSearch#10 (NPC Search), ItemSearch#13 (drop list cut, which shrinks the facts), LibKa0s#150 (large DB loads).


## Comments

New data point (owner's log, 2026-12-19 18:56, after round 6: world drops hidden, lazy tabs):

```
18:56:05 creature hover 11190: 2.2 ms (facts(cold) 0.6 ...) drops=1
18:56:11 creature hover 7455: 12.8 ms (facts(cold) 10.2, lines 2.1, paint 0.5, badge 1x 1.1) heap +1.5 MB drops=482
18:56:11 long frame: 179 ms (last Item Search work: creature hover 7455 (13 ms), 195 ms before the frame ended, heap +0.2 MB)
```

- The long frame went from 251 ms to 179 ms. The owner describes it as a micro stutter that happens once per session.
- Item Search's own work on that hover is 12.8 ms, and it ended about 16 ms **before** the long frame began (195 ms before its end, in a 179 ms frame). The stall is in the next frame, after Item Search returned.
- Candidates outside Item Search's timed work: the client drawing the first tooltip of the session (fonts, textures), a GC step after the cold facts (+1.5 MB), or another addon's tooltip hook running on the same hover (Pawn, Questie, ForeverDB).

Next step: an A/B in game. After a /reload, hover a creature first with Item Search disabled, then with it enabled. If the frame stays at ~180 ms with Item Search off, this is not ours and can close as will-not-do.

