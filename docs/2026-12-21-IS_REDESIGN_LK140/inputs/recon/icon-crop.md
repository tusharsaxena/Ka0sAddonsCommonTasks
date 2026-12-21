ICON ZOOM 0.08: RECONNAISSANCE REPORT (read-only; LibKa0s at v1.137.0 / c0824ae7, standard v2.136.0)

HEADLINE
- The library already has an icon rule and most of an API, but they set the crop at 0.07 and not 0.08. `docs/api/README.md:855-880` ("Icon art: the rule") says Blizzard icon art is cropped "at least 0.07 a side", is edged through `S.IconBorder`, uses `W.IconText` for |T markup (5..59 of 64, which is 0.078), and exempts atlas, Ka0s catalog marks and round art.
- The rule lives only in the LibKa0s API docs. WowAddonStandards has no rule on icon cropping or texcoords (grep of standards/standards/*.md for texcoord, IconText, IconBorder, 5:59 or crop finds nothing on icon art).
- Crop values in use across the collection today are a mix of 0.0625, 0.07, 0.078, 0.08, 0.10 and 0 (the last two are user-configurable defaults).

1. LIBKA0S: SetTexCoord SITES AND EXISTING HELPERS
Existing API:
- `S.IconBorder(frame|texture, opts)` (facade primitive), LibKa0s/SkinPaintControls.lua:868-888. It draws a 1 px `icon.outline` edge (`opts.hud` uses `icon.border`) and zooms the icon through `zoomIcon`, lines 853-866.
  - `local ICON_ZOOM = 0.07` (:853).
  - `opts.zoom` takes a number or `false`.
  - The zoom only tightens (`math.max(z, current)`, :865), so a host's 0.08 survives.
  - It saves the original coords for unpaint (SkinPaint.lua:820-821).
  - It finds the texture as the texture passed in, else `opts.icon`, else `frame.icon`, else `frame.Icon`.
- `S.SquareIcon(frame, opts)`, SkinPaintControls.lua:784-795. `opts.crop` hardcodes `SetTexCoord(0.08, 0.92, 0.08, 0.92)` (:793). This is the only 0.08 in the library.
- `lib.IconText(icon, size, width)` (Widgets minor 22), Widgets.lua:878-893. It returns `|T%s:%d:%d:0:0:64:64:5:59:5:59|t`, which is 0.078. The doc comment says it is not for atlas glyphs or catalog marks.
- `S.MarkText(path, size, token)`, SkinPaintExtras.lua:431-442. This is tinted |T markup for catalog marks, drawn whole (`0:64:0:64` plus RGB).
- Icon-kind classifiers:
  - `lib.IsGlyph(v)`, IconBrowserSources.lua:167. It identifies a Media catalog glyph by its path.
  - `W.NativeEdge(v)`, IconBrowserWindow.lua:195-199. True for anything that is not a glyph and not a raid marker (`UI%-RaidTargetingIcon_`).
  - `W.Icon(owner, holder, parent, tex, icon)`, IconBrowserWindow.lua:229-234. Crops plus edges native art and draws glyphs whole. This is the closest existing "smart" helper, but it is private to the window module (`local W = {}`, :97).

Per-module crop constants (all 0.07):
- FeedRow.lua:108 `ICON_CROP = 0.07`, applied at :859-860 (`iconZoom` setting, which overrides).
- FeedModel.lua:152 `M.ICON_ZOOM, M.ICON_ZOOM_MAX = 0.07, 0.3`; `iconZoom` clamped at :255.
- IconBrowserWindow.lua:191-192 `W.NATIVE_CROP = 0.07`, `W.CROP`.
- OptionsIconChooser.lua:91 `CROP = {0.07,0.93,0.07,0.93}`, used in `preview:SetImage(texture, CROP...)` at :294.
- OptionsIdList.lua:866 `ID_ICON_CROP = {0.07,...}`, used in `lbl:SetImage(icon, unpack(ID_ICON_CROP))` at :963.
- OptionsIdSuggest.lua:59 `ICON_CROP = 0.07`, applied at :470.
- WidgetsAutocomplete.lua:88 `ICON_CROP = 0.07`, applied at :258.

SetTexCoord sites that are not icon art (leave alone):
- OptionsTabs.lua:418-430: panel seam halves.
- WaypointArrow.lua:707, 745-746: arrow sprite-sheet frames.
- WidgetsHeader.lua:270-277: title-bar mark ink-box crop from `spec.texCoord`.
- SkinPaint.lua:821: restore of saved coords.

Tests that pin today's values and would move:
- tests/test_icon_rule.lua (the 0.07 inset and the 5:59 markup).
- tests/test_skin_icon_border.lua:369, 386, 410 (0.08, 0.02 and loose-crop cases).
- docs/test-cases.md:6093-6098.

2. |T TEXTURE ESCAPES
- Crop is written as texture pixel bounds: `|Tpath:h:w:ox:oy:texW:texH:left:right:top:bottom[:r:g:b]|t`.
  - On a 64 grid, 0.08 is 5.12 px, so `5:59` gives 0.078 (the closest whole-pixel value).
  - The grid size is a free parameter, so an exact 0.08 is `:0:0:100:100:8:92:8:92|t` (or 25:25 with 2:23).
- Library markup:
  - Widgets.lua:892 (IconText, 5:59).
  - SkinPaintExtras.lua:438/440 (MarkText, whole).
  - OptionsAppearance.lua:181-183 (ReadyCheck marks and a WHITE8X8 swatch, uncropped and correctly so).
  - WidgetsDropdown.lua:780 (check glyph).
- DebugLog.lua:225 and Export.lua:85 strip `|T.-|t`.
- WidgetsHeader.lua:826 `markerString` is the fold marker's text, not an icon helper.

3. STANDARD: WHERE THE RULE WOULD GO
- No existing rule. The closest are launcher-§4 and toc-file-§1 (`## IconTexture` must be the addon's own logo) and anti-pattern #82.
- Best home is a new skinning-§11 in standards/standards/skinning.md. Its sections today are §1-§10 (headings at lines 9, 32, 44, 59, 95, 105, 120, 137, 141, 166), and §9 "Every surface follows the skin" already carries IconBorder-style chrome rules. standalone-windows is an alternative but too narrow, because the rule also covers HUD, tooltips and options.
- Anti-patterns are one continuous numbered list (STANDARDS.md:85 says "#1–#139"). The next free number is #140, following the pattern of #137-#139 ("from v2.13x.0, at the addon's re-vendor of LibKa0s vX").
- The release would be a minor bump (v2.137.0) with an entry in the changelog at STANDARDS.md:~106.

4. PER-ADDON SWEEP (excluding libs/, tests/, tests/_kit/ and docs/)
Every addon also has a SkinSetup.lua degradation stub of the `|T%s:%d:%d|t` MarkText fallback; those stubs are catalog marks and are excluded below. Columns: SetTexCoord count / |T count.

- AbsorbTracker (0 / 1): stub only.
- AuraMaster (2 / 3): Style.lua:266 and Style_Icons.lua:92 take a user zoom. Profile.lua:289, 307, 338 default `iconZoom`/`zoom` to 0.08.
- BankLedger (0 / 7): Util.lua:222 is a 256 sprite-sheet sub-rect (art, exempt). SkinSetup.lua:810-812 is a MarkText stub.
- CombatTrail (6 / 3):
  - Style.lua:744 `ICON_CROP = 0.08`, applied at :751.
  - Hud_Chart.lua:67/502 crop 0.08.
  - LaneRender.lua:387 lane zoom; Profile.lua:93 default 0.08.
  - Results_Table.lua:130 class-atlas sub-rect trimmed by ICON_CROP (round/atlas class art).
  - Style.lua:922/928 grid art (exempt).
  - |T markup at 5:59: RaceWindow_Best.lua:85, Results_Usage.lua:271. Style.lua:482 is a tinted glyph.
- ConsumableMaster (9 / 7):
  - SkinSetup.lua:332 `ICON_CROP = 0.07`, applied at :342.
  - MacroBarButton.lua:550-556 `iconZoom` as a percentage; Profile.lua:319 default 8.
  - KCMIconButton.lua:78-86 and KCMScoreButton.lua:61-69 are AceGUI SetImage passthroughs.
  - StatPriority.lua:236 is 5:59.
  - Category.lua:90-92 are ReadyCheck/Favorites marks (exempt).
- DropWatcher (1 / 7): IconStyle.lua:235 user zoom; Profile.lua:281 default 0.1. RollCells.lua:112 `|T%s:%d:%d|t` has no crop (check whether it draws item art). TipMarks.lua:90 is a tinted glyph.
- ItemSearch (1 / 6):
  - ItemSearchHeadIcons.lua:33 `CROP_IN = 4` (of 64, which is 0.0625; the comment wrongly says 0.07), applied at :130-132. `cropped()` at :115-118 treats numeric file ids and `interface\icons\*` as native art.
  - ItemSearchTip.lua:325 and :434 are glyph or blank spacers.
  - CompatSearch.lua:535 is coin art.
  - ItemSearchTipBadge.lua:208 is nine-slice pieces (exempt).
  - Compat.lua:91-95 already resolves item icons (`C_Item.GetItemIconByID`), which the "item icons for top drops" change needs.
- KickCD (2 / 4):
  - Castbar_Frame.lua:303 hardcodes 0.08.
  - IconGrid_Render.lua:906-908 `cfg.zoom or 0.08`; Profile.lua:47 default 0.10.
  - Spells_Rows.lua:137 `{0.07,...}`.
  - Spells_Header.lua:69-117 `ICON_CROP` markup at 5:59 (including ClassIcon art).
- LibKa0sSkinTester (0 / 1): stub only.
- LootHistory (0 / 16):
  - MediaSetup.lua:147 `NS.IconTextureMarkup` uses `4:60` (0.0625) for item icons.
  - Profile.lua:33 `iconZoom = 0.07` (feed).
  - CompatFarm.lua:150 is coin art.
  - FarmKillsView.lua:62 is a swatch.
  - MediaSetup.lua:129-130, 162-163 are tinted glyphs.
- MultiMeters (12 / 10):
  - Row_NameCell.lua:267 `ICON_TRIM 0.07/0.93`, applied at :408, :418, :430.
  - HeaderControls.lua:318 control art crop (exempt).
  - Window_Header.lua:710-725 arrow flips (exempt).
  - |T 5:59: Tooltip_Builders.lua:234, 551, 675 and Tooltip_Lines.lua:731.
  - Schema_Compose.lua:238 `|T%s:14:14:0:0|t` has no crop (check what the path is).
- OutfitterReborn (11 / 2):
  - Bar_Buttons.lua:283 0.08.
  - Dock.lua:306 `ICON_CROP 0.07` at :420.
  - Broker.lua:69 `ART_CROP 0.07`.
  - Dock.lua:354/404/435 and QuickSlots*.lua are Blizzard art sub-rects (exempt).
  - Window_Rows.lua:442 tab coords.
  - IconBrowserSetup.lua:96 is a glyph.
- PanelMaster (5 / 1): Canvas.lua:446/548 and ArtworkGeometry are user artwork UV transforms. Exempt entirely.
- PartyFrameEnhanced (1 / 1): Element.lua:54 0.07 plus IconBorder (HUD).
- PremadeGroupsFilterExtension (0 / 1): stub only.
- PrettyChat (0 / 167): almost all are localized Blizzard GlobalStrings copies (bullets, toast sheets, `|T%1$s:16:16|t` reward formats, coins). These mirror Blizzard text and should be exempt.
- QuickComms (4 / 6):
  - IconStyle.lua:56 `NATIVE_CROP = 0.07` and :151 `WINDOW_CROP`.
  - :181-184 floors a user zoom (default 0, Icons.lua:63) at 0.07 for native art.
  - Dial_Slices, Shine and Anim_Ghost are art (exempt).
  - Raid and world markers (exempt).
- RangeMaster (1 / 2): Containers_SpellChips.lua:253 0.07. BandSets.lua:472 is a swatch.
- CharacterLedger (7 / 3):
  - Rows.lua:52 `ICON_TRIM 0.07`.
  - Rows.lua:143 user `zoom` (default 7%) at :277.
  - Alerts.lua:421.
  - BoxList.lua:95 0.07.
  - Chrome.lua and Window.lua:658-661 are art.
  - Broker.lua:322 and BrokerTooltip.lua:384 `|T%s:0|t` have no crop (profession icons, which should be cropped).
- TradeCraft (4 / 4):
  - ProfessionChooser.lua:106 and TreeReopen.lua:157 are 0.08.
  - MatsBarSlot.lua:495 zoom; Constants.lua:201 `ZOOM = 7`.
  - Holdings.lua:166 `HC.TRIM = 5` (Constants.lua:183), giving 5:59.
  - TreeChrome.lua:120 ink box (exempt).
  - RecipeList.lua:165-166 ReadyCheck (exempt).
- WhatGroup (0 / 1): stub only.

Distinct crop values in use:
- 0.0625: ItemSearch head icons; LootHistory 4:60.
- 0.07: the library everywhere; CM, KCD, MM, OR, PFE, QC, RM, CL; LH feed default; TC bar ZOOM 7; CL zoom 7.
- 0.078 (5:59): `W.IconText`, CT, CM, KCD, MM, TC.
- 0.08: `S.SquareIcon`, CT, KCD castbar and grid fallback, OR bar, TC chooser and reopen, AM defaults, CM 8%.
- 0.10: DW and KCD defaults.
- 0: QC default (floored to 0.07 for native art).
- None: CL Broker and BrokerTooltip, DW RollCells:112, MM Schema_Compose:238 (to be verified as icon art).

Categories that must not be cropped:
1. Ka0s Media catalog glyphs (`lib.IsGlyph`, `S.Mark`/`S.MarkText`, every SkinSetup MarkText stub).
2. Atlas (`SetAtlas`, |A markup).
3. Round or bordered Blizzard UI art: ReadyCheck, Favorites, raid and world markers, coin icons, quest bullets, the toast sheet, Indicator-Green.
4. Sprite-sheet sub-rects and ink-box crops: class-atlas CLASS_ICON_TCOORDS (crop relative to the sub-rect, as CT Results_Table:130 and MM Row_NameCell:430 do), BL Util:222, the WidgetsHeader marks, the WaypointArrow frames, the OR QuickSlots arrows.
5. Nine-slice and seam pieces (OptionsTabs, ItemSearchTipBadge).
6. WHITE8X8 swatches.
7. User artwork (PanelMaster).
8. Mirrored Blizzard GlobalStrings (PrettyChat).
9. The addon's own logo (`## IconTexture`).

The working classifier already exists: native art is a number (file id) or a path under `Interface\Icons\` (ItemSearchHeadIcons.lua:115-118), and it is not `IsGlyph` and not a raid marker (`W.NativeEdge`).

5. PROPOSED API (grounded in what exists)
a) A single constant: `lib.ICON_CROP = 0.08` (Core, or a new small Icon file under the Widgets or Skin major). The library's private 0.07 constants (SkinPaintControls:853, FeedRow:108, FeedModel:152, IconBrowserWindow:191, OptionsIconChooser:91, OptionsIdList:866, OptionsIdSuggest:59, WidgetsAutocomplete:88) all read it, and `S.SquareIcon`'s hardcoded 0.08 (:793) reads it too.
b) `lib.IsIconArt(v)`: the promoted `W.NativeEdge` plus the `cropped()` path test from ItemSearchHeadIcons.lua:115.
c) `lib.CropIcon(tex, z)`: `SetTexCoord(z or ICON_CROP, ...)`. It is a no-op for non-textures. Variants:
   - `lib.SetIcon(tex, icon, z)`: `SetTexture`, then crop when `IsIconArt(icon)`, else reset to 0,1,0,1. This generalizes `W.Icon` without the edge; IconBrowserWindow.lua:229-234 is the template.
   - A sub-rect form `lib.CropIcon(tex, z, coords)` for class atlases, following the pattern of CT Results_Table.lua:127-130.
d) `S.IconBorder`'s default zoom becomes ICON_CROP (0.08). It already only tightens, so a user zoom of 0.10 stays and 0.07 rises to 0.08.
e) `lib.IconText` moves to an exact 0.08 with a 100 grid (`:0:0:100:100:8:92:8:92|t`), or stays at 5:59 (0.078) if the owner accepts that as 0.08. Add an optional crop argument.
f) In the standard: skinning-§11 "Icon art is cropped 0.08" (MUST, citing the API) and anti-pattern #140 "Blizzard icon art drawn uncropped, or cropped by a hand-written constant instead of the library's". The exemption list is the categories in section 4.

Call sites that would migrate:
- LibKa0s: the 8 constants above, plus `S.SquareIcon` and `W.IconText`. The tests test_icon_rule.lua and test_skin_icon_border.lua and docs/test-cases.md:6093-6098 move with them, as does docs/api/README.md:855-880.
- Hardcoded addon sites become `lib.CropIcon` or `lib.SetIcon`:
  - CT Style.lua:744/751, Hud_Chart.lua:67/502
  - CM SkinSetup.lua:332/342
  - KCD Castbar_Frame.lua:303, Spells_Rows.lua:137
  - MM Row_NameCell.lua:267/408/418/430
  - OR Bar_Buttons.lua:283, Dock.lua:306/420, Broker.lua:69
  - PFE Element.lua:54
  - QC IconStyle.lua:56/151
  - RM Containers_SpellChips.lua:253
  - CL Rows.lua:52, Alerts.lua:421, BoxList.lua:95
  - TC ProfessionChooser.lua:106, TreeReopen.lua:157
- |T markup becomes `lib.IconText`:
  - CT RaceWindow_Best.lua:85, Results_Usage.lua:271
  - CM StatPriority.lua:236
  - KCD Spells_Header.lua:79/117
  - MM Tooltip_Builders.lua:234/551/675, Tooltip_Lines.lua:731
  - TC Holdings.lua:166
  - LH MediaSetup.lua:147 (4:60)
  - IS ItemSearchHeadIcons.lua:33/130 (4 of 64)
  - Currently uncropped, to verify: CL Broker.lua:322, BrokerTooltip.lua:384, DW RollCells.lua:112, MM Schema_Compose.lua:238
- AceGUI SetImage crops: CM KCMIconButton and KCMScoreButton, and CL BoxList pass `lib.ICON_CROP` coords.
- User-configurable zoom defaults (owner decision: raise defaults to 0.08 or floor at 0.08, as QC IconStyle.lua:182 floors at 0.07):
  - AM Profile 0.08 (already)
  - CT 0.08 (already)
  - CM 8 (already)
  - DW 0.1 and KCD 0.10 (above 0.08; keep)
  - LH feed 0.07, TC ZOOM 7, CL zoom 7 (raise)
  - QC 0 (floor)
  - FeedModel ICON_ZOOM 0.07 (raise; its default applies to every Feed host)
  - A SavedVariables migration is needed only if stored values at 0.07 should also move. Defaults-only changes do not touch stored overrides.

Open owner questions this raises:
(1) Is 5:59 (0.078) acceptable for markup, or should it be exactly 8:92 on a 100 grid?
(2) Should user zoom settings be floored at 0.08, or only their defaults changed?
(3) Is class-icon art (ClassIcon_* paths and CLASS_ICON_TCOORDS) in or out? The current README rule lists class art as both "Blizzard icon art" (:857) and "round art" (:867); KCD Spells_Header crops ClassIcon_ and CT trims the class atlas.