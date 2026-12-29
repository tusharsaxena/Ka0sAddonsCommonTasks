# Clean up a repeating debug line, an unused function and an unused creature read

### Description

Three small cleanups found by the 2.3.0 pre-release check. The owner ruled on 2026-12-28 to leave them out of 2.3.0. None of them changes what a player sees. Line numbers are from that date.

1. **A repeating debug line.** `NPC.Objectives` (`modules/NPCSearch.lua`, about line 342) writes `quest N objectives: …` again after every quest log event while a quest creature's tooltip is held, even when nothing changed. The check counted 100 lines for 100 events. It is written only while debug logging is on.
2. **An unused function.** `IST.ProfessionTone` (`modules/ItemSearchTip.lua:580`) is called only by `tests/test_item_search_sources.lua` and `tests/test_item_search_tip.lua`. The tooltip and the window read `C.PROFESSION_TONE` directly, and the function's comment wrongly says they use it.
3. **An unused read.** Each creature's facts read ForeverDB's services (vendor, trainer and so on) into `out.services` (`modules/NPCSearchModel.lua:348`), and nothing uses the field. The comment at line 1000 says the vendor line does; it uses the vendor's stock alone.

### Motivation

A quieter debug log for bug reports, and no code or comments that describe something the addon does not do.

### Proposed behavior

1. Write the objectives line once per quest, and again only when the count or the read that answered changes.
2. Remove `IST.ProfessionTone`, and have its tests read `C.PROFESSION_TONE`.
3. Remove the services read, and correct the text that names services: `modules/NPCSearchModel.lua` lines 10 and 1000, and `docs/module-map.md:44`.

### Acceptance criteria

- [ ] A test shows that unchanged quest log events add no further objectives line, and that a changed count does.
- [ ] `IST.ProfessionTone` is gone, and the profession colors are still tested.
- [ ] The services read is gone, and the comments and `docs/module-map.md` match the code.
- [ ] Nothing on screen changes.

