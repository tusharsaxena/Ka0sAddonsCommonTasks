# LibKa0s findings to file (R8-LK1)

1. Skin.Header (SkinPaintExtras headerTitle/anchorTitle): a title is never bounded by the far-side controls; CENTER ignores the reach entirely; no width/truncation option. CL worked around it (R8-CL1, layTitle). Other addons with long titles + many marks are exposed (BL, LH, DW, QC, WG, PGFE, CT, OR, the library's own windows). Fix must keep the fold's mode word after the text.
2. WaypointArrow: three consumers (CL, TC, ItemSearch) each carry TomTom detection, a provider Resolve and a chat line. Promote TomTomLoaded (by folder name), AddTomTomWaypoint, Resolve(choice, tomtom, arrow), optionally a provider row helper and a SetLine formatter. Settle folder-name vs global-only detection.
3. TooltipBlock:Separator allows one separator per block per tooltip; CL's tooltips need several rules. Optionally a role table (heading / group / row / subrow / note / hint) so every addon's tooltips share one hierarchy.
4. WidgetsHeader markerString doc comment says the word takes the anchor's font when it answers one, else m.font; the code does the opposite (m.font wins).
5. No skin call sets a FontString to the title role's face and size without its color (DropWatcher's folded word uses the body face, ~1 px smaller under skins whose title face differs).
