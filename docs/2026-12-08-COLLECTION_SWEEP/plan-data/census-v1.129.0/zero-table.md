| Major | Export | Evidence | Hits by class | Verdict |
|---|---|---|---|---|
| Core | `lib.HasSettings` | no host calls it; the library's own suite (tests/test_header_buttons.lua) is its only reader | call 0 | zero — kept, documented |
| Core | `lib.RegisterSettingsOpener` | internal only: called by Launcher:New for every host | call 0 | zero — kept, documented |
| Core | `Hide` (descriptor) | scan artifact; `d` there is a texture, not a descriptor | call 0 | zero — kept, documented |
| Tooltip | `lib.CLOSE_STRINGS` | internal only: read by `lib.CloseTip` (Tooltip.lua:686, line re-pinned at v1.129.0) | call 0 | zero — kept, documented |
| Tooltip | `lib.GroupOf` | internal only; DropWatcher's `RT.GroupOf` (modules/RowTooltip.lua:101) is its own resolver for its docked panels, handed to `PlaceBeside` as an explicit group, not a copy of this one | call 0 · name-only 3 · def 2 · test 16 | zero — kept, documented |
| Tooltip | `lib.SetCloseTip` | no host calls it; the library's own suite is its only caller | call 0 | zero — kept, documented |
| TooltipBlock | `lib.RULE_INSET` | internal only: read at `TooltipBlock.lua:648` | call 0 · name-only 1 · test 1 | zero — kept, documented |
| TooltipBlock | `lib.RULE_TEXTURE` | internal only: read at `TooltipBlock.lua:640` | call 0 · name-only 3 · test 1 | zero — kept, documented |
| TooltipBlock | `lib.RULE_TOKEN` | internal only: read at `TooltipBlock.lua:646` | call 0 | zero — kept, documented |
| TooltipBlock | `Color` (instance) | internal only: read at `TooltipBlock.lua:504` | call 0 · name-only 176 · def 7 · stub 22 · test 487 | zero — kept, documented |
| TooltipBlock | `Held` (instance) | no host calls it; the library's own suite is its only reader | call 0 · name-only 3 · def 2 · test 89 | zero — kept, documented |
| TooltipBlock | `Hung` (instance) | no host calls it; the library's own suite is its only reader | call 0 · test 9 | zero — kept, documented |
| TooltipBlock | `ResetWidth` (instance) | no host calls it; the library's own suite is its only reader | call 0 | zero — kept, documented |
| TooltipBlock | `RuleOf` (instance) | no host calls it; the library's own suite is its only reader | call 0 · test 20 | zero — kept, documented |
| TooltipBlock | `Unmark` (instance) | no host calls it; the library's own suite is its only reader | call 0 | zero — kept, documented |
| Role | `lib.TALENT_GROUP_ROLE` | internal only: read through its local alias | call 0 | zero — kept, documented |
| Lifecycle | `Hold` (instance) | stubs only (18 stub lines across 6 hosts) | call 0 · name-only 6 · def 6 · stub 38 · test 180 | zero — kept, documented |
| Lifecycle | `PrintHolds` (instance) | stubs only | call 0 · stub 19 · test 6 | zero — kept, documented |
| Lifecycle | `Release` (instance) | stubs only; the 7 name hits are other tables' `Release` | call 0 · name-only 26 · def 11 · stub 37 · test 240 | zero — kept, documented |
| Lifecycle | `name` (instance) | instance data field | call 0 · name-only 1367 · def 10 · stub 336 · test 16551 | zero — kept, documented |
| Schema | `lib.STRINGS` | no host reads the table by name | call 0 · name-only 1 · stub 5 · test 196 | zero — kept, documented |
| ForeverDB | `lib.TrainerSpells` | no host calls it; the library's own suite is its only reader | call 0 | zero — kept, documented |
| ForeverDB | `lib.VendorPrice` | no host calls it; the library's own suite is its only reader | call 0 · def 2 · test 1 | zero — kept, documented |
| ForeverDB | `lib.WorldToMap` | internal only: read at `ForeverDB.lua:747` | call 0 | zero — kept, documented |
| Recipes | `build` (descriptor) | scan artifact; `d` there is `lib.__data`, not a descriptor | call 0 | zero — kept, documented |
| Recipes | `rows` (descriptor) | scan artifact; `d` there is `lib.__data`, not a descriptor | call 0 | zero — kept, documented |
| Verdict | `lib.CLIENTS` | internal only: read at `Verdict.lua:181` | call 0 · test 11 | zero — kept, documented |
| Verdict | `lib.Reads` | internal only: read at `Verdict.lua:149` | call 0 · stub 1 · test 12 | zero — kept, documented |
| Verdict | `lib.VerdictModeFor` | internal only: read at `Verdict.lua:219` | call 0 · def 1 | zero — kept, documented |
| Verdict | `BagItemLevelQuality` (instance) | internal only: read at `VerdictFacts.lua:173` | call 0 · def 1 | zero — kept, documented |
| Verdict | `BagItemLink` (instance) | internal only: read at `VerdictGear.lua:189` | call 0 · name-only 4 · def 2 · test 3 | zero — kept, documented |
| Verdict | `BagSlotCount` (instance) | internal only: read at `VerdictGear.lua:188` | call 0 · name-only 4 · def 2 · test 3 | zero — kept, documented |
| Verdict | `CanRequestItemLoad` (instance) | internal only: read at `VerdictFacts.lua:436` | call 0 | zero — kept, documented |
| Verdict | `CanRequestSpellLoad` (instance) | internal only: read at `VerdictFacts.lua:339` | call 0 | zero — kept, documented |
| Verdict | `Changed` (instance) | internal only: read at `VerdictCollect.lua:270` | call 0 · name-only 59 · def 9 · test 54 | zero — kept, documented |
| Verdict | `Client` (instance) | no host calls it; the library's own suite is its only reader | call 0 · def 1 · test 45 | zero — kept, documented |
| Verdict | `CollectionsChanged` (instance) | internal only: read at `VerdictCollect.lua:276` | call 0 | zero — kept, documented |
| Verdict | `Config` (instance) | internal only: read at `VerdictGear.lua:447` | call 0 · name-only 83 · def 9 · test 87 | zero — kept, documented |
| Verdict | `Debug` (instance) | internal only: read at `Verdict.lua:234` | call 0 · name-only 1116 · stub 82 · test 706 | zero — kept, documented |
| Verdict | `DebugOnce` (instance) | internal only: read at `VerdictScore.lua:346` | call 0 · name-only 52 · def 3 · stub 35 · test 46 | zero — kept, documented |
| Verdict | `Events` (instance) | no host calls it; the library's own suite is its only reader | call 0 · name-only 5 · def 1 · test 42 | zero — kept, documented |
| Verdict | `GetDetailedItemLevel` (instance) | internal only: read at `VerdictFacts.lua:193` | call 0 · name-only 3 · def 1 · test 3 | zero — kept, documented |
| Verdict | `GetItemInfo` (instance) | internal only: read at `VerdictFacts.lua:191` | call 0 · name-only 47 · def 4 · test 172 | zero — kept, documented |
| Verdict | `GetItemSpecs` (instance) | internal only: read at `VerdictFacts.lua:279` | call 0 | zero — kept, documented |
| Verdict | `GetItemStats` (instance) | internal only: read at `VerdictFacts.lua:273` | call 0 · test 14 | zero — kept, documented |
| Verdict | `GetItemUniqueness` (instance) | internal only: read at `VerdictFacts.lua:238` | call 0 · test 1 | zero — kept, documented |
| Verdict | `GetItemUpgradeInfo` (instance) | internal only: read at `VerdictFacts.lua:228` | call 0 · def 1 · test 6 | zero — kept, documented |
| Verdict | `GlobalString` (instance) | internal only: read at `VerdictReads.lua:95`, through `lib.Reads` (the default reads' own `globalString`), not through an instance's `v.R` | call 0 · name-only 7 · def 1 · test 16 | zero — kept, documented |
| Verdict | `InventoryItemLevel` (instance) | internal only: read at `VerdictGear.lua:136` | call 0 · name-only 1 · def 2 · test 5 | zero — kept, documented |
| Verdict | `InventoryItemLink` (instance) | internal only: read at `VerdictGear.lua:129` | call 0 · name-only 11 · def 3 · test 25 | zero — kept, documented |
| Verdict | `IsCosmeticItem` (instance) | internal only: read at `VerdictCollect.lua:203` | call 0 · name-only 3 · def 1 · test 15 | zero — kept, documented |
| Verdict | `IsItemBindToAccount` (instance) | internal only: read at `VerdictFacts.lua:288` | call 0 · test 3 | zero — kept, documented |
| Verdict | `IsItemBindToAccountUntilEquip` (instance) | internal only: read at `VerdictFacts.lua:286` | call 0 · test 2 | zero — kept, documented |
| Verdict | `IsSecret` (instance) | internal only: read at `VerdictFacts.lua:223` | call 0 · name-only 276 · def 1 · test 137 | zero — kept, documented |
| Verdict | `IsStoodDown` (instance) | no host calls it; the library's own suite is its only reader | call 0 · name-only 433 · def 20 · stub 2 · test 303 | zero — kept, documented |
| Verdict | `IsToy` (instance) | internal only: read at `VerdictCollect.lua:210` | call 0 | zero — kept, documented |
| Verdict | `ItemClassRestriction` (instance) | internal only: read at `VerdictFacts.lua:258` | call 0 | zero — kept, documented |
| Verdict | `ItemEquipLoc` (instance) | internal only: read at `VerdictGear.lua:181` | call 0 · name-only 2 · def 1 · test 6 | zero — kept, documented |
| Verdict | `ItemIDFromLink` (instance) | internal only: read at `VerdictFacts.lua:224` | call 0 · name-only 20 · def 5 · test 36 | zero — kept, documented |
| Verdict | `ItemOpens` (instance) | internal only: read at `VerdictCollect.lua:211` | call 0 | zero — kept, documented |
| Verdict | `ItemPrimaryStats` (instance) | internal only: read at `VerdictFacts.lua:274` | call 0 | zero — kept, documented |
| Verdict | `ItemUseText` (instance) | internal only: read at `VerdictFacts.lua:253` | call 0 · def 1 · test 3 | zero — kept, documented |
| Verdict | `JudgeFacts` (instance) | internal only: read at `VerdictGear.lua:476` | call 0 · test 1 | zero — kept, documented |
| Verdict | `LoadItem` (instance) | internal only: read at `VerdictFacts.lua:419` | call 0 · name-only 7 · def 3 · test 26 | zero — kept, documented |
| Verdict | `MountCollected` (instance) | internal only: read at `VerdictCollect.lua:227` | call 0 | zero — kept, documented |
| Verdict | `MountFromItem` (instance) | internal only: read at `VerdictCollect.lua:206` | call 0 | zero — kept, documented |
| Verdict | `OnGearDeferEnd` (instance) | internal only: read at `VerdictGear.lua:532` | call 0 | zero — kept, documented |
| Verdict | `OnGearEvent` (instance) | internal only: read at `VerdictGear.lua:515` | call 0 | zero — kept, documented |
| Verdict | `PawnClassScales` (instance) | internal only: read at `VerdictScore.lua:266` | call 0 | zero — kept, documented |
| Verdict | `PawnCustomScale` (instance) | internal only: read at `VerdictScore.lua:282` | call 0 | zero — kept, documented |
| Verdict | `PawnIsReady` (instance) | internal only: read at `VerdictScore.lua:355` | call 0 · name-only 3 · def 1 · test 22 | zero — kept, documented |
| Verdict | `PawnItemData` (instance) | internal only: read at `VerdictScore.lua:264` | call 0 | zero — kept, documented |
| Verdict | `PawnItemValue` (instance) | internal only: read at `VerdictScore.lua:267` | call 0 · name-only 1 · def 1 · test 6 | zero — kept, documented |
| Verdict | `PawnScaleForSpec` (instance) | internal only: read at `VerdictScore.lua:243` | call 0 · name-only 1 · def 1 · test 12 | zero — kept, documented |
| Verdict | `PawnUpgradeInfo` (instance) | internal only: read at `VerdictScore.lua:229` | call 0 | zero — kept, documented |
| Verdict | `PawnVisibleScale` (instance) | internal only: read at `VerdictScore.lua:244` | call 0 · name-only 1 · def 1 · test 11 | zero — kept, documented |
| Verdict | `PerfNote` (instance) | internal only: read at `VerdictGear.lua:314` | call 0 · test 2 | zero — kept, documented |
| Verdict | `PerfStart` (instance) | internal only: read at `VerdictGear.lua:311` | call 0 · test 2 | zero — kept, documented |
| Verdict | `PetCollected` (instance) | internal only: read at `VerdictCollect.lua:231` | call 0 | zero — kept, documented |
| Verdict | `PetSpeciesFromItem` (instance) | internal only: read at `VerdictCollect.lua:208` | call 0 | zero — kept, documented |
| Verdict | `PlayerHasTransmog` (instance) | internal only: read at `VerdictFacts.lua:246` | call 0 · test 9 | zero — kept, documented |
| Verdict | `PlayerSpecID` (instance) | internal only: read at `VerdictGear.lua:158` | call 0 · name-only 14 · def 2 · test 41 | zero — kept, documented |
| Verdict | `PlayerTalentTree` (instance) | internal only: read at `VerdictGear.lua:159` | call 0 | zero — kept, documented |
| Verdict | `ProfessionSkillLines` (instance) | internal only: read at `VerdictCollect.lua:218` | call 0 | zero — kept, documented |
| Verdict | `QualityFromLink` (instance) | internal only: read at `VerdictFacts.lua:204` | call 0 · name-only 1 · def 3 · test 9 | zero — kept, documented |
| Verdict | `ReadGear` (instance) | internal only: read at `VerdictGear.lua:313` | call 0 | zero — kept, documented |
| Verdict | `ReadTooltipLine` (instance) | internal only: read at `VerdictReads.lua:227`, through `lib.Reads` (the default `InventoryItemLevel`), not through an instance's `v.R` | call 0 · name-only 2 · def 1 · test 1 | zero — kept, documented |
| Verdict | `RecipeKnown` (instance) | internal only: read at `VerdictCollect.lua:239` | call 0 | zero — kept, documented |
| Verdict | `RequestSpellLoad` (instance) | internal only: read at `VerdictFacts.lua:416` | call 0 | zero — kept, documented |
| Verdict | `ScheduleGear` (instance) | internal only: read at `VerdictGear.lua:123` | call 0 · test 1 | zero — kept, documented |
| Verdict | `SpecName` (instance) | internal only: read at `VerdictSettings.lua:437`, by name through the strip's `read` (a host's `spec.reads`, else `lib.Reads`), not through an instance's `v.R` | call 0 · name-only 9 · def 3 · test 7 | zero — kept, documented |
| Verdict | `TalentTreeNames` (instance) | internal only: read at `VerdictSettings.lua:437`, by name through the strip's `read` (a host's `spec.reads`, else `lib.Reads`), not through an instance's `v.R` | call 0 | zero — kept, documented |
| Verdict | `TierTokenSlot` (instance) | internal only: read at `VerdictFacts.lua:267` | call 0 · test 2 | zero — kept, documented |
| Verdict | `ToyCollected` (instance) | internal only: read at `VerdictCollect.lua:235` | call 0 | zero — kept, documented |
| Verdict | `UnitClass` (instance) | internal only: read at `VerdictGear.lua:151` | call 0 · name-only 24 · def 5 · stub 5 · test 110 | zero — kept, documented |
| Verdict | `UnitLevel` (instance) | internal only: read at `VerdictGear.lua:162` | call 0 · name-only 6 · def 3 · test 75 | zero — kept, documented |
| Toast | `lib.DURATION` | name-only hits are host constants of the same name | call 0 · name-only 5 · test 25 | zero — kept, documented |
| Toast | `lib.HEIGHT` | name-only hits are host constants of the same name | call 0 · name-only 41 · test 122 | zero — kept, documented |
| Toast | `lib.MAX_QUEUE` | name-only hits are host constants of the same name | call 0 · name-only 5 · test 7 | zero — kept, documented |
| Toast | `lib.POINT` | name-only hits are host constants of the same name | call 0 · name-only 4 · stub 6 · test 101 | zero — kept, documented |
| Toast | `lib.STRATA` | name-only hits are host constants of the same name | call 0 · name-only 110 · test 133 | zero — kept, documented |
| Toast | `lib.WIDTH` | name-only hits are host constants of the same name | call 0 · name-only 56 · test 65 | zero — kept, documented |
| Toast | `soundKit` (descriptor) | no host passes it | call 0 | zero — kept, documented |
| Feed | `lib.DROP_FADE` | internal only: read at `FeedModel.lua:414` | call 0 | zero — kept, documented |
| Feed | `lib.ENTER_TIME` | internal only: read at `FeedModel.lua:193` | call 0 | zero — kept, documented |
| Feed | `lib.FADE_TIME` | internal only: read at `FeedModel.lua:195` | call 0 | zero — kept, documented |
| Feed | `lib.GAP` | internal only: read at `FeedModel.lua:180` | call 0 · name-only 97 · test 296 | zero — kept, documented |
| Feed | `lib.HOLD` | internal only: read at `FeedModel.lua:194` | call 0 · name-only 21 · test 54 | zero — kept, documented |
| Feed | `lib.ICON_SIZE` | internal only: read at `FeedModel.lua:182` | call 0 · name-only 2 | zero — kept, documented |
| Feed | `lib.MAX_DT` | internal only: read at `Feed.lua:587` | call 0 | zero — kept, documented |
| Feed | `lib.MAX_QUEUE` | internal only: read at `FeedModel.lua:271` | call 0 · name-only 5 · test 7 | zero — kept, documented |
| Feed | `lib.MERGE_WINDOW` | internal only: read at `FeedModel.lua:198` | call 0 | zero — kept, documented |
| Feed | `lib.NUDGE_LIMIT` | internal only: read at `FeedModel.lua:171` | call 0 | zero — kept, documented |
| Feed | `lib.NUDGE_MAX` | internal only: read at `FeedModel.lua:171` | call 0 · test 2 | zero — kept, documented |
| Feed | `lib.PADDING` | internal only: read at `FeedModel.lua:179` | call 0 · test 1 | zero — kept, documented |
| Feed | `lib.PULSE_TIME` | internal only: read at `FeedModel.lua:493` | call 0 | zero — kept, documented |
| Feed | `lib.ROW_HEIGHT` | internal only: read at `FeedModel.lua:178` | call 0 · name-only 2 · test 4 | zero — kept, documented |
| Feed | `lib.SHOWN` | internal only: read at `FeedModel.lua:176` | call 0 · stub 1 · test 97 | zero — kept, documented |
| Feed | `lib.SHOWN_MAX` | internal only: read at `FeedModel.lua:176` | call 0 · test 3 | zero — kept, documented |
| Feed | `lib.SLIDE_TIME` | internal only: read at `Feed.lua:318` | call 0 | zero — kept, documented |
| Feed | `lib.SLOTS` | internal only: read at `FeedModel.lua:134` | call 0 · name-only 26 · test 54 | zero — kept, documented |
| Feed | `lib.SLOT_INSET` | internal only: read at `FeedModel.lua:292` | call 0 | zero — kept, documented |
| Feed | `lib.STRATA` | internal only: read at `Feed.lua:576` | call 0 · name-only 110 · test 133 | zero — kept, documented |
| Feed | `lib.WIDTH` | internal only: read at `FeedModel.lua:177` | call 0 · name-only 56 · test 65 | zero — kept, documented |
| Feed | `IsLocked` (instance) | no host calls it; the library's own suite is its only reader | call 0 · name-only 26 · def 9 · test 40 | zero — kept, documented |
| Feed | `Repaint` (instance) | no host or library file calls it; the library's own suite (`tests/test_feed.lua`) is its only reader | call 0 · name-only 13 · def 6 · test 17 | zero — kept, documented |
| Feed | `RepaintAll` (instance) | no host calls it; the library's own suite is its only reader | call 0 · def 1 | zero — kept, documented |
| Feed | `Update` (instance) | no host calls it; the library's own suite is its only reader | call 0 · name-only 46 · def 23 · test 236 | zero — kept, documented |
| Feed | `Visible` (instance) | no host calls it; the library's own suite is its only reader | call 0 · name-only 11 · def 13 · test 116 | zero — kept, documented |
| Callout | `lib.ANIMS` | internal only (Callout.lua:313, 841; lines re-pinned at v1.129.0) | call 0 | zero — kept, documented |
| Callout | `lib.CHANNELS` | internal only (Callout.lua:314, line re-pinned at v1.129.0); the name hits are Combat Trail's own `Share.CHANNELS` and other addons' locals | call 0 · name-only 2 · test 2 | zero — kept, documented |
| Callout | `lib.DEFAULTS` | internal only; read by Combat Trail's tests (tests/test_countdown.lua) to hold its seeded profile to it | call 0 · name-only 6 · stub 1 · test 17 | zero — kept, documented |
| Callout | `lib.FOLLOW_FROM` | internal only | call 0 | zero — kept, documented |
| Callout | `lib.FONT_DEFAULT` | internal only (Callout.lua:486, CalloutSettings.lua:253; lines re-pinned at v1.129.0) | call 0 | zero — kept, documented |
| Callout | `lib.FONT_FACES` | internal only | call 0 | zero — kept, documented |
| Callout | `lib.FONT_GAME` | internal only (Callout.lua:485, CalloutSettings.lua:282; lines re-pinned at v1.129.0) | call 0 | zero — kept, documented |
| Callout | `lib.FONT_SKIN` | internal only; Skill Master's `FONT_SKIN` (settings/Trainers.lua:67) is a WaypointArrow settings word, not this | call 0 | zero — kept, documented |
| Callout | `lib.FROM_SKIN` | internal only; every host name hit is LibKa0s-Skin-1.0's `FROM_SKIN` or a host stub's copy of it | call 0 · name-only 17 · stub 65 · test 64 | zero — kept, documented |
| Callout | `lib.FollowKeys` | internal only | call 0 | zero — kept, documented |
| Callout | `lib.GLOWS` | no reader at all, inside the library or out: kept for the published surface | call 0 | zero — kept, documented |
| Callout | `lib.KINDS` | internal only (Callout.lua:128, CalloutSettings.lua:484; line re-pinned at v1.129.0); read by Combat Trail's tests (tests/test_callout_settings.lua:55) to count the rows | call 0 · name-only 14 · test 41 | zero — kept, documented |
| Callout | `lib.LINES` | read by Combat Trail's tests only (tests/test_countdown.lua:156); the library builds it from `STOCK_ORDER` and `MAX_FROM` | call 0 · name-only 2 · stub 1 · test 20 | zero — kept, documented |
| Callout | `lib.MAX_FROM` | internal only; read by Combat Trail's tests (tests/test_countdown.lua:358) | call 0 · test 1 | zero — kept, documented |
| Callout | `lib.MEANING` | internal only | call 0 | zero — kept, documented |
| Callout | `lib.MoveToSkin` | no host calls it; the library's own suite is its only reader | call 0 | zero — kept, documented |
| Callout | `lib.OFF` | internal only; the name hits are other tables' `OFF` | call 0 · name-only 10 · stub 10 · test 111 | zero — kept, documented |
| Callout | `lib.OUTLINES` | internal only (Callout.lua:308, line re-pinned at v1.129.0) | call 0 | zero — kept, documented |
| Callout | `lib.PACKS` | internal only; read by Combat Trail's tests (tests/test_countdown.lua:152) to hold `NS.CALLOUT_PACKS` to it | call 0 · test 10 | zero — kept, documented |
| Callout | `lib.PLAY_COUNTDOWN` | internal only (CalloutSettings.lua:298, line re-pinned at v1.129.0); read by Combat Trail's tests (tests/test_countdown.lua:176) | call 0 · test 2 | zero — kept, documented |
| Callout | `lib.SETTINGS` | no reader outside its own definition (Callout.lua:320, line re-pinned at v1.129.0); the name hits are other majors' `SETTINGS` | call 0 · name-only 2 · stub 1 · test 17 | zero — kept, documented |
| Callout | `lib.SETTINGS_SIDE_TABS` | internal only | call 0 | zero — kept, documented |
| Callout | `lib.SETTINGS_STRINGS` | internal only (CalloutSettings.lua:206, line re-pinned at v1.129.0) | call 0 | zero — kept, documented |
| Callout | `lib.SETTINGS_TABS` | internal only | call 0 | zero — kept, documented |
| Callout | `lib.SIZE_MAX` | internal only (Callout.lua:308, CalloutSettings.lua:401; lines re-pinned at v1.129.0) | call 0 · name-only 4 | zero — kept, documented |
| Callout | `lib.SIZE_MIN` | internal only (Callout.lua:308, CalloutSettings.lua:401; lines re-pinned at v1.129.0) | call 0 · name-only 5 | zero — kept, documented |
| Callout | `lib.SOUND_EXT` | internal only; read by Combat Trail's tests (tests/test_countdown.lua:157) | call 0 · test 2 | zero — kept, documented |
| Callout | `lib.STOCK` | internal only (CalloutRoute.lua:73, CalloutSettings.lua:299; line re-pinned at v1.129.0) | call 0 · test 1 | zero — kept, documented |
| Callout | `lib.STOCK_ORDER` | internal only (Callout.lua:166, CalloutRoute.lua:130) | call 0 | zero — kept, documented |
| Callout | `lib.STRATA` | internal only; the name hits are other majors' and hosts' `STRATA` | call 0 · name-only 110 · test 133 | zero — kept, documented |
| Callout | `lib.TTS` | internal only (Callout.lua:288, CalloutSettings.lua:449; lines re-pinned at v1.129.0) | call 0 | zero — kept, documented |
| Callout | `lib.WIDTH` | internal only; the name hits are other tables' `WIDTH` | call 0 · name-only 56 · test 65 | zero — kept, documented |
| Callout | `BuildSettings` (instance) | internal only: read at `CalloutSettings.lua:744` | call 0 · def 1 · test 2 | zero — kept, documented |
| Callout | `Frame` (instance) | no host or library file calls it; the library's own suite (`tests/fixture_callout.lua`) is its only reader | call 0 · name-only 85 · def 38 · stub 3 · test 1453 | zero — kept, documented |
| Callout | `GetColor` (instance) | internal only: read at `CalloutSettings.lua:556` | call 0 · def 1 | zero — kept, documented |
| Callout | `GetGlowColor` (instance) | no host calls it; the library's own suite is its only reader | call 0 · def 1 · test 2 | zero — kept, documented |
| Callout | `Locked` (instance) | internal only: read at `CalloutSettings.lua:610` | call 0 · def 1 · test 355 | zero — kept, documented |
| Callout | `Look` (instance) | internal only: read at `CalloutSettings.lua:563` | call 0 · name-only 20 · def 5 · test 107 | zero — kept, documented |
| Callout | `Preview` (instance) | no host or library file calls it; the library's own suite (`tests/test_callout_settings.lua`) is its only reader | call 0 · name-only 178 · def 9 · test 1114 | zero — kept, documented |
| Callout | `ResetPosition` (instance) | internal only: read at `CalloutSettings.lua:671` | call 0 · name-only 21 · def 22 · test 35 | zero — kept, documented |
| Callout | `Set` (instance) | internal only: read at `CalloutSettings.lua:330` | call 0 · name-only 353 · def 36 · stub 47 · test 3824 | zero — kept, documented |
| Callout | `SetColor` (instance) | internal only: read at `CalloutSettings.lua:490` | call 0 · name-only 8 · def 4 · test 9 | zero — kept, documented |
| Callout | `SettingsRows` (instance) | internal only: read at `CalloutSettings.lua:905` | call 0 · name-only 6 · def 3 · test 1 | zero — kept, documented |
| Callout | `SettingsTabs` (instance) | no host calls it; the library's own suite is its only reader | call 0 · def 1 | zero — kept, documented |
| Callout | `Stats` (instance) | no host or library file calls it; the library's own suite (`tests/test_callout.lua`) is its only reader | call 0 · name-only 44 · def 17 · test 539 | zero — kept, documented |
| Callout | `Suspended` (instance) | no host calls it; the library's own suite is its only reader | call 0 · def 1 · test 6 | zero — kept, documented |
| Callout | `TestCountdown` (instance) | internal only: read at `CalloutSettings.lua:667` | call 0 · def 1 | zero — kept, documented |
| Callout | `TtsVoices` (instance) | internal only: read at `CalloutSettings.lua:428` | call 0 · def 1 | zero — kept, documented |
| Callout | `Voices` (instance) | internal only: read at `CalloutSettings.lua:421` | call 0 · def 1 · test 1 | zero — kept, documented |
| Callout | `label` (descriptor) | no descriptor passes it (CombatTrail modules/Countdown.lua:88 and core/CalloutSetup.lua:90-95 are the only fields set) | call 0 | zero — kept, documented |
| Callout | `soundsBase` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| Callout | `vendorPath` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| WaypointArrow | `lib.ARRIVE` | internal only; Skill Master keeps the default | call 0 · test 1 | zero — kept, documented |
| WaypointArrow | `lib.ART` | internal only; Skill Master's `C.ART` (modules/Chrome.lua:114) is its own control-strip pitch | call 0 · name-only 4 · test 14 | zero — kept, documented |
| WaypointArrow | `lib.COMPACT_FROM` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.DEFAULTS` | internal only; read by Skill Master's tests (tests/test_round8.lua:670, tests/test_round9.lua:81) to hold its seeded profile to it | call 0 · name-only 6 · stub 1 · test 17 | zero — kept, documented |
| WaypointArrow | `lib.DEFAULT_POINT` | internal only | call 0 · name-only 3 | zero — kept, documented |
| WaypointArrow | `lib.DEFAULT_STYLE` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.DISTANCE_UNITS` | internal only (WaypointArrow.lua:201, WaypointArrowSettings.lua:137) | call 0 | zero — kept, documented |
| WaypointArrow | `lib.Distance` | internal only; Skill Master's `NS.Trainers.Distance` (modules/Trainers.lua:150) is its own trainer-popup measure | call 0 · name-only 5 · def 3 · test 10 | zero — kept, documented |
| WaypointArrow | `lib.DistanceUnitsValues` | internal only; Skill Master takes the row through `SettingsRows` | call 0 | zero — kept, documented |
| WaypointArrow | `lib.FAR` | internal only (WaypointArrow.lua:237, 1264) | call 0 · test 11 | zero — kept, documented |
| WaypointArrow | `lib.FLAGS_FROM_SKIN` | internal only (WaypointArrow.lua:129, 663) | call 0 · name-only 3 | zero — kept, documented |
| WaypointArrow | `lib.FONT_DEFAULT` | internal only (WaypointArrow.lua:128, WaypointArrowSettings.lua:200) | call 0 | zero — kept, documented |
| WaypointArrow | `lib.FONT_FLAGS` | internal only (WaypointArrow.lua:195); Skill Master's `FONT_FLAGS` (settings/Trainers.lua:61) is a settings word it hands `SettingsRows` | call 0 · name-only 1 · stub 5 · test 21 | zero — kept, documented |
| WaypointArrow | `lib.FONT_SIZE_MAX` | internal only (WaypointArrow.lua:192, WaypointArrowSettings.lua:220) | call 0 | zero — kept, documented |
| WaypointArrow | `lib.FONT_SIZE_MIN` | internal only (WaypointArrow.lua:192, WaypointArrowSettings.lua:220) | call 0 | zero — kept, documented |
| WaypointArrow | `lib.Fade` | internal only | call 0 · test 15 | zero — kept, documented |
| WaypointArrow | `lib.FormatDistance` | internal only; Skill Master overrides its words through `d.strings` | call 0 | zero — kept, documented |
| WaypointArrow | `lib.GROUND` | internal only (WaypointArrow.lua:257, 263) | call 0 | zero — kept, documented |
| WaypointArrow | `lib.GroundFrame` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.GroundTexCoord` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.HIT_PAD` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.IsStyle` | no reader outside its own definition (WaypointArrow.lua:1269); the library's suite is its only caller: kept for the published surface | call 0 | zero — kept, documented |
| WaypointArrow | `lib.MEDIA_DIR` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.MENU_ITEMS` | no reader at all, inside the library or out (WaypointArrow.lua:154): kept for the published surface | call 0 | zero — kept, documented |
| WaypointArrow | `lib.Mix` | internal only | call 0 · test 1 | zero — kept, documented |
| WaypointArrow | `lib.NEAR` | internal only (WaypointArrow.lua:237, 1264) | call 0 · test 17 | zero — kept, documented |
| WaypointArrow | `lib.POSITION_MAX` | internal only (WaypointArrow.lua:202) | call 0 | zero — kept, documented |
| WaypointArrow | `lib.POSITION_MIN` | internal only (WaypointArrow.lua:202) | call 0 | zero — kept, documented |
| WaypointArrow | `lib.PlayerFacing` | internal only, through the local | call 0 | zero — kept, documented |
| WaypointArrow | `lib.Rotation` | internal only; read by Skill Master's tests (tests/test_round6.lua:1169) | call 0 · test 3 | zero — kept, documented |
| WaypointArrow | `lib.SAMPLE_ROTATION` | internal only; read by Skill Master's tests (tests/test_round6.lua:1363) | call 0 · test 1 | zero — kept, documented |
| WaypointArrow | `lib.SAMPLE_YARDS` | internal only; read by Skill Master's tests (tests/test_round6.lua:1362) | call 0 · test 1 | zero — kept, documented |
| WaypointArrow | `lib.SCALE_MAX` | internal only (WaypointArrow.lua:189, WaypointArrowSettings.lua:172) | call 0 | zero — kept, documented |
| WaypointArrow | `lib.SCALE_MIN` | internal only (WaypointArrow.lua:189, WaypointArrowSettings.lua:172) | call 0 | zero — kept, documented |
| WaypointArrow | `lib.SCALE_STEP` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.SETTINGS` | internal only; Skill Master reaches it through `ConfigureFrom` | call 0 · name-only 2 · stub 1 · test 17 | zero — kept, documented |
| WaypointArrow | `lib.SETTINGS_STRINGS` | internal only (WaypointArrowSettings.lua:115) | call 0 | zero — kept, documented |
| WaypointArrow | `lib.SHADOW_BOX` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.SHADOW_OFFSET` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.SHARE_LEAD` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.SKIN_FAR` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.SKIN_NEAR` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.STRATA` | internal only (WaypointArrow.lua:539); the name hits are other majors' and hosts' `STRATA` | call 0 · name-only 110 · test 133 | zero — kept, documented |
| WaypointArrow | `lib.STRINGS` | internal only (WaypointArrow.lua:277, 897) | call 0 · name-only 1 · stub 5 · test 196 | zero — kept, documented |
| WaypointArrow | `lib.STYLES` | internal only (WaypointArrow.lua:1269, WaypointArrowSettings.lua:126) | call 0 · name-only 7 · test 23 | zero — kept, documented |
| WaypointArrow | `lib.ShareText` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.StyleValues` | internal only; Skill Master takes the row through `SettingsRows` | call 0 | zero — kept, documented |
| WaypointArrow | `lib.TEXT_GAP` | internal only | call 0 · name-only 7 · test 1 | zero — kept, documented |
| WaypointArrow | `lib.TEXT_POSITIONS` | internal only (WaypointArrow.lua:199, WaypointArrowSettings.lua:136) | call 0 | zero — kept, documented |
| WaypointArrow | `lib.TEXT_ROOM` | internal only | call 0 | zero — kept, documented |
| WaypointArrow | `lib.TextPositionValues` | internal only; Skill Master takes the row through `SettingsRows` | call 0 | zero — kept, documented |
| WaypointArrow | `lib.UNITS` | internal only; Skill Master's `UNITS` (settings/Trainers.lua:75) is a settings word | call 0 · name-only 11 · test 62 | zero — kept, documented |
| WaypointArrow | `Apply` (instance) | internal only: read at `WaypointArrow.lua:1118` | call 0 · name-only 88 · def 39 · test 983 | zero — kept, documented |
| WaypointArrow | `Colors` (instance) | no host or library file calls it; the library's own suite (`tests/test_waypoint_arrow.lua`) is its only reader | call 0 · name-only 1 · def 1 · test 28 | zero — kept, documented |
| WaypointArrow | `Configure` (instance) | internal only: read at `WaypointArrow.lua:1130` | call 0 · def 1 · test 4 | zero — kept, documented |
| WaypointArrow | `Get` (instance) | no host or library file calls it; the library's own suite (`tests/test_waypoint_arrow.lua`) is its only reader | call 0 · name-only 627 · def 62 · stub 19 · test 2693 | zero — kept, documented |
| WaypointArrow | `GetPosition` (instance) | no host calls it; the library's own suite is its only reader | call 0 | zero — kept, documented |
| WaypointArrow | `MenuItems` (instance) | no host calls it; the library's own suite is its only reader | call 0 · test 3 | zero — kept, documented |
| WaypointArrow | `OpenMenu` (instance) | no host calls it; the library's own suite is its only reader | call 0 · name-only 11 · def 4 · test 38 | zero — kept, documented |
| WaypointArrow | `SampleShown` (instance) | no host calls it; the library's own suite is its only reader | call 0 | zero — kept, documented |
| WaypointArrow | `SetLocked` (instance) | internal only: read at `WaypointArrow.lua:1001` | call 0 · name-only 21 · def 13 · test 75 | zero — kept, documented |
| WaypointArrow | `SetPosition` (instance) | no host calls it; the library's own suite is its only reader | call 0 · name-only 7 · def 3 · test 27 | zero — kept, documented |
| WaypointArrow | `SetProvider` (instance) | no host or library file calls it; the library's own suite (`tests/test_waypoint_arrow.lua`) is its only reader | call 0 · name-only 9 · def 7 · test 20 | zero — kept, documented |
| WaypointArrow | `Stats` (instance) | no host or library file calls it; the library's own suite (`tests/test_waypoint_arrow.lua`) is its only reader | call 0 · name-only 44 · def 17 · test 539 | zero — kept, documented |
| WaypointArrow | `Suspended` (instance) | no host calls it; the library's own suite is its only reader | call 0 · def 1 · test 6 | zero — kept, documented |
| WaypointArrow | `arrive` (descriptor) | no descriptor passes it (Skill Master's one `Arrow:New`, modules/WaypointArrow.lua:209) | call 0 | zero — kept, documented |
| WaypointArrow | `canDrag` (descriptor) | no descriptor passes it; the omission is recorded at the call | call 0 | zero — kept, documented |
| WaypointArrow | `far` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| WaypointArrow | `format` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| WaypointArrow | `mediaBase` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| WaypointArrow | `menu` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| WaypointArrow | `near` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| WaypointArrow | `onMoved` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| WaypointArrow | `parent` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| WaypointArrow | `point` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| WaypointArrow | `vendorPath` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| Charts | `lib.RangeScale` | internal only | call 0 | zero — kept, documented |
| Charts | `lib.StripLabels` | internal only | call 0 | zero — kept, documented |
| Charts | `lib.StripSlots` | internal only | call 0 · name-only 1 · test 2 | zero — kept, documented |
| Charts | `lib.tipText` | internal only; DropWatcher's `tipText` (tests/run.lua:101) is its own test helper | call 0 · test 45 | zero — kept, documented |
| Charts | `Reskin` (instance) | internal only: read at `Charts.lua:456` | call 0 · name-only 21 · def 14 · test 138 | zero — kept, documented |
| Charts | `bindBarText` (instance) | internal only: read at `ChartsRender.lua:357` | call 0 | zero — kept, documented |
| Charts | `paletteMap` (instance) | host duplicate: LootHistory modules/AnalyticsFormat.lua:146-150, the same loop as `Ctx:paletteMap` (Charts.lua:537) | call 0 · def 1 | zero — host duplicate → DECLINES.md |
| Charts | `placeAxisLine` (instance) | internal only: read at `ChartsRender.lua:554` | call 0 | zero — kept, documented |
| Charts | `placeScale` (instance) | internal only: read at `ChartsRender.lua:461` | call 0 | zero — kept, documented |
| Media | `lib.BACKGROUNDS` | no host call | call 0 | zero — kept, documented |
| Media | `lib.BORDERS` | no host call | call 0 | zero — kept, documented |
| Media | `lib.Border` | no host call | call 0 · name-only 5 · def 3 · test 149 | zero — kept, documented |
| Media | `lib.FONTS` | no host reads the table by name | call 0 · test 37 | zero — kept, documented |
| Media | `lib.ICONS` | internal only; read by five hosts' tests (BankLedger, LibKa0sSkinTester, LootHistory, PrettyChat, RangeMaster tests/test_mediasetup.lua) to hold their pruned `media/icons/` to it | call 0 · test 43 | zero — kept, documented |
| Media | `lib.ICON_SETS` | internal only | call 0 | zero — kept, documented |
| Media | `lib.IconAuthor` | internal only, from another major | call 0 | zero — kept, documented |
| Media | `lib.TEXTURES` | no host reads the table by name | call 0 · test 5 | zero — kept, documented |
| Media | `lib.Texture` | ConsumableMaster's two `Texture` hits are its own `MacroDisplay.Texture` | call 0 · name-only 12 · def 2 · stub 2 · test 216 | zero — kept, documented |
| Media | `lib.VENDOR_PATH` | default value | call 0 · test 2 | zero — kept, documented |
| Skin | `lib.CLIENT_DEFAULTS` | internal only; read by host tests only | call 0 · test 6 | zero — kept, documented |
| Skin | `lib.GetOverride` | no host calls it; read by hand | call 0 · test 36 | zero — kept, documented |
| Skin | `lib.GetSkin` | no host calls it; read by hand | call 0 · test 14 | zero — kept, documented |
| Skin | `lib.IsFromSkin` | no host calls it; read by hand | call 0 | zero — kept, documented |
| Skin | `lib.OUTLINE_DEFAULT` | name-only hits are unrelated host tables | call 0 · test 23 | zero — kept, documented |
| Skin | `lib.OUTLINE_MODES` | name-only hits are unrelated host tables | call 0 · test 19 | zero — kept, documented |
| Skin | `lib.OnReloadRequest` | no host calls it; read by hand | call 0 · test 7 | zero — kept, documented |
| Skin | `lib.OwnerLabel` | no host calls it; read by hand | call 0 · test 16 | zero — kept, documented |
| Skin | `lib.Owners` | no host calls it; read by hand | call 0 | zero — kept, documented |
| Skin | `lib.RETIRED_FONTS` | internal only; fifteen hosts carry a local `RETIRED_FONTS` copy in `core/Database.lua` or `core/Database_Migrations.lua` (for example PartyFrameEnhanced core/Database.lua:147, WhatGroup core/Database.lua:30) | call 0 · name-only 12 | zero — kept, documented |
| Skin | `lib.RegisterSkin` | no host calls it; read by hand | call 0 · test 46 | zero — kept, documented |
| Skin | `lib.Repaint` | no host calls it; read by hand | call 0 · name-only 13 · def 6 · test 17 | zero — kept, documented |
| Skin | `lib.SOURCES` | name-only hits are unrelated host tables | call 0 · name-only 2 · test 17 | zero — kept, documented |
| Skin | `lib.Track` | name-only and def hits are QuickComms own `Slices.Track` | call 0 · name-only 2 · def 2 · test 63 | zero — kept, documented |
| Skin | `lib.VOCAB` | stub hits are comments naming it | call 0 · stub 19 · test 17 | zero — kept, documented |
| Skin | `lib.WriteChoice` | no host calls it; read by hand | call 0 · test 60 | zero — kept, documented |
| Skin | `lib.byOwner` | name-only and stub hits are unrelated host words | call 0 · test 2 | zero — kept, documented |
| Skin | `lib.euiFacade` | name-only and stub hits are unrelated host words | call 0 | zero — kept, documented |
| Skin | `lib.euiPainted` | name-only and stub hits are unrelated host words | call 0 | zero — kept, documented |
| Skin | `lib.euiRegistered` | name-only and stub hits are unrelated host words | call 0 | zero — kept, documented |
| Skin | `lib.facades` | name-only and stub hits are unrelated host words | call 0 · test 1 | zero — kept, documented |
| Skin | `lib.owners` | name-only and stub hits are unrelated host words | call 0 · test 108 | zero — kept, documented |
| Skin | `lib.painted` | name-only and stub hits are unrelated host words | call 0 · name-only 4 · stub 1 · test 889 | zero — kept, documented |
| Skin | `lib.prim` | name-only and stub hits are unrelated host words | call 0 · test 13 | zero — kept, documented |
| Skin | `lib.shared` | name-only and stub hits are unrelated host words | call 0 · name-only 4 · stub 31 · test 1048 | zero — kept, documented |
| Skin | `lib.skins` | name-only and stub hits are unrelated host words | call 0 · stub 4 · test 215 | zero — kept, documented |
| Skin | `addonName` (descriptor) | not a Skin descriptor field | call 0 | zero — kept, documented |
| Skin | `thirdPartySkinAddons` (descriptor) | not a descriptor field | call 0 | zero — kept, documented |
| Skin | `thirdPartySkinsOff` (descriptor) | not a descriptor field | call 0 | zero — kept, documented |
| Widgets | `lib.AUTOCOMPLETE` | no host reads it | call 0 | zero — kept, documented |
| Widgets | `lib.ApplyDropRecord` | internal only: read at `WidgetsDragPlace.lua:488` | call 0 | zero — kept, documented |
| Widgets | `lib.BAR` | internal only; Skill Master's degradation stub mirrors it (core/WidgetsSetup.lua:97) and its tests read it | call 0 · name-only 5 · stub 1 · test 55 | zero — kept, documented |
| Widgets | `lib.BarCompute` | internal only; read by host tests only | call 0 · test 6 | zero — kept, documented |
| Widgets | `lib.ChartMath` | no host calls it; LootHistory aligns its in/out strip through the chart instance's `XToPixel` instead | call 0 · test 2 | zero — kept, documented |
| Widgets | `lib.DRAG_HANDLE_STRINGS` | internal only | call 0 | zero — kept, documented |
| Widgets | `lib.DRAG_PLACE` | internal only: read at `WidgetsDragPlace.lua:214` | call 0 | zero — kept, documented |
| Widgets | `lib.DropRecord` | internal only: read at `WidgetsDragPlace.lua:486` | call 0 | zero — kept, documented |
| Widgets | `lib.HEADER_STRINGS` | internal only; read by WhatGroup's tests (tests/test_frame_header.lua:109) | call 0 · test 2 | zero — kept, documented |
| Widgets | `lib.HeaderButton` | internal only | call 0 · test 3 | zero — kept, documented |
| Widgets | `lib.OwnerWarnings` | no reader at all, inside the library or out (defined at Widgets.lua:219, line re-pinned at v1.129.0; Charts.lua names it only in a comment): kept for the published surface | call 0 | zero — kept, documented |
| Widgets | `lib.SnapNearest` | internal only: read at `WidgetsDragPlace.lua:406` | call 0 | zero — kept, documented |
| Widgets | `lib.SnapRect` | internal only: read at `WidgetsDragPlace.lua:480` | call 0 | zero — kept, documented |
| Widgets | `IsShown` (instance) | no host or library file calls it; the library's own suite (`tests/test_widgets_autocomplete.lua`) is its only reader | call 0 · name-only 584 · def 17 · stub 43 · test 4810 | zero — kept, documented |
| Widgets | `Layout` (instance) | internal only: read at `WidgetsBar.lua:477` | call 0 · name-only 86 · def 27 · stub 1 · test 490 | zero — kept, documented |
| Widgets | `LayoutMarks` (instance) | internal only: read at `WidgetsBar.lua:410` | call 0 | zero — kept, documented |
| Widgets | `LayoutSegments` (instance) | internal only: read at `WidgetsBar.lua:402` | call 0 | zero — kept, documented |
| Widgets | `PaintMarks` (instance) | internal only: read at `WidgetsBar.lua:476` | call 0 · name-only 1 · def 1 | zero — kept, documented |
| Widgets | `Park` (instance) | internal only: read at `WidgetsBar.lua:630` | call 0 · name-only 6 · def 3 · test 25 | zero — kept, documented |
| Widgets | `RedrawTimer` (instance) | internal only: read at `WidgetsBar.lua:484` | call 0 | zero — kept, documented |
| Widgets | `Refresh` (instance) | internal only: read at `WidgetsAutocomplete.lua:395` | call 0 · name-only 414 · def 85 · stub 1 · test 1199 | zero — kept, documented |
| Widgets | `Release` (instance) | internal only: read at `WidgetsAutocomplete.lua:486` | call 0 · name-only 26 · def 11 · stub 37 · test 240 | zero — kept, documented |
| Widgets | `Repaint` (instance) | internal only: read at `WidgetsBar.lua:524` | call 0 · name-only 13 · def 6 · test 17 | zero — kept, documented |
| Widgets | `SetEnabled` (instance) | no host or library file calls it; the library's own suite (`tests/test_widgets_autocomplete.lua`) is its only reader | call 0 · name-only 84 · def 8 · stub 45 · test 422 | zero — kept, documented |
| Widgets | `applySkin` (descriptor) | no host passes it since v1.80.0 | call 0 | zero — kept, documented |
| Widgets | `backdrop` (descriptor) | no `CopyWindow` descriptor passes it | call 0 | zero — kept, documented |
| Widgets | `clear` (descriptor) | no host passes it; every host keeps the default (`Widgets.lua:663`) | call 0 | zero — kept, documented |
| Widgets | `hoverXs` (descriptor) | hit scan sees no descriptor literal naming it | call 0 | zero — kept, documented |
| Widgets | `inset` (descriptor) | no `TestStrip` options or `DockTestStrip` spec passes it | call 0 | zero — kept, documented |
| Widgets | `integer` (descriptor) | hit scan sees no descriptor literal naming it | call 0 | zero — kept, documented |
| Widgets | `makeCloseButton` (descriptor) | no `CopyWindow` descriptor passes it | call 0 | zero — kept, documented |
| Widgets | `markers` (descriptor) | hit scan sees no descriptor literal naming it | call 0 | zero — kept, documented |
| Widgets | `onSettings` (descriptor) | no `CopyWindow` passes it; AbsorbTracker's `onSettings` (modules/Bar.lua:149) goes to `DragHandle`'s options table, an alias of its `settings` (WidgetsDragHandle.lua:559, line re-pinned at v1.129.0), outside this definition | call 0 | zero — kept, documented |
| Widgets | `scrollName` (descriptor) | library-internal caller only | call 0 | zero — kept, documented |
| Widgets | `series` (descriptor) | hit scan sees no descriptor literal naming it | call 0 | zero — kept, documented |
| Widgets | `xMax` (descriptor) | hit scan sees no descriptor literal naming it | call 0 | zero — kept, documented |
| Widgets | `xMin` (descriptor) | hit scan sees no descriptor literal naming it | call 0 | zero — kept, documented |
| Widgets | `yMax` (descriptor) | hit scan sees no descriptor literal naming it | call 0 | zero — kept, documented |
| Widgets | `yMin` (descriptor) | hit scan sees no descriptor literal naming it | call 0 | zero — kept, documented |
| Export | `lib.Cell` | internal only: read at `Export.lua:156` | call 0 · name-only 5 · def 2 · test 24 | zero — kept, documented |
| Export | `lib.FORMATS` | internal only: read at `ExportWindow.lua:104` | call 0 · test 1 | zero — kept, documented |
| Export | `lib.FORMAT_LABEL` | internal only: read at `ExportWindow.lua:81` | call 0 | zero — kept, documented |
| Export | `lib.IsBook` | internal only: read at `Export.lua:387` | call 0 | zero — kept, documented |
| Export | `lib.Plain` | internal only: read at `Export.lua:111` | call 0 · name-only 3 · def 2 · stub 4 · test 91 | zero — kept, documented |
| Export | `lib.WINDOW` | internal only: read at `ExportWindow.lua:56` | call 0 · name-only 56 · stub 6 · test 121 | zero — kept, documented |
| Export | `lib.WINDOW_STRINGS` | internal only: read at `ExportWindow.lua:88` | call 0 | zero — kept, documented |
| Export | `Export` (instance) | internal only: read at `ExportWindow.lua:350` | call 0 · name-only 31 · def 2 · stub 1 · test 686 | zero — kept, documented |
| Export | `GetChoice` (instance) | no host or library file calls it; the library's own suite (`tests/test_export_window.lua`) is its only reader | call 0 · name-only 10 · test 147 | zero — kept, documented |
| Export | `formats` (descriptor) | no host passes it; every host keeps the default (`ExportWindow.lua:104`) | call 0 | zero — kept, documented |
| Export | `strings` (descriptor) | no host passes it; every host keeps the default (`ExportWindow.lua:89`) | call 0 | zero — kept, documented |
| DebugLog | `lib.AT_ENABLE_MAX` | tuning constant | call 0 · test 1 | zero — kept, documented |
| DebugLog | `lib.BUFFER_SLACK` | tuning constant | call 0 · test 1 | zero — kept, documented |
| DebugLog | `lib.DIAG_MAX_LINES` | tuning constant | call 0 · test 1 | zero — kept, documented |
| DebugLog | `lib.DIAG_MAX_PER_LIST` | tuning constant | call 0 | zero — kept, documented |
| DebugLog | `lib.GATE_MAX_KEYS` | tuning constant | call 0 | zero — kept, documented |
| DebugLog | `lib.MAX_BUFFER` | read by host tests only | call 0 · test 8 | zero — kept, documented |
| DebugLog | `lib.MakeCloseButton` | the 21 name hits are `Core.MakeCloseButton` calls | call 0 · name-only 51 · def 21 · stub 41 · test 181 | zero — kept, documented |
| DebugLog | `lib.STRINGS` | no host reads the table by name | call 0 · name-only 1 · stub 5 · test 196 | zero — kept, documented |
| DebugLog | `lib.TIME_COPY` | diagnostic switch | call 0 | zero — kept, documented |
| DebugLog | `lib.UNCHANGED_SUFFIX_FORMAT` | internal only: read at `DebugLogGates.lua:172` | call 0 · test 1 | zero — kept, documented |
| DebugLog | `BufferSize` (instance) | read by host tests only (62 hits) | call 0 · stub 17 · test 72 | zero — kept, documented |
| DebugLog | `BuildDiagnostics` (instance) | read by host tests only | call 0 · stub 23 · test 54 | zero — kept, documented |
| DebugLog | `CopyText` (instance) | read by host tests only | call 0 · stub 7 · test 31 | zero — kept, documented |
| DebugLog | `FindLine` (instance) | read by host tests only (88 hits) | call 0 · stub 17 · test 120 | zero — kept, documented |
| DebugLog | `LastLine` (instance) | read by host tests only | call 0 · stub 17 · test 53 | zero — kept, documented |
| DebugLog | `MakeCloseButton` (instance) | mirror of the lib-level member | call 0 · name-only 51 · def 21 · stub 41 · test 181 | zero — kept, documented |
| DebugLog | `Text` (instance) | the 15 name hits are `Sl:Text` (LibKa0s-Slash-1.0) calls | call 0 · name-only 353 · def 8 · stub 56 · test 615 | zero — kept, documented |
| DebugLog | `buffer` (instance) | read by host tests only (478 hits) | call 0 · stub 23 · test 668 | zero — kept, documented |
| DebugLog | `applySkin` (descriptor) | no host passes it since v1.80.0 | call 0 | zero — kept, documented |
| DebugLog | `diagnosticsEnablesLogging` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| DebugLog | `makeCloseButton` (descriptor) | BankLedger core/DebugLogSetup.lua:146 and LootHistory core/DebugLogSetup.lua:163 record why | call 0 | zero — kept, documented |
| DebugLog | `onSettings` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| DebugLog | `skin` (descriptor) | no descriptor passes it (MultiMeters settings/Schema_Compose.lua:248 is a locale key) | call 0 | zero — kept, documented |
| Slash | `lib.PERF_HELD_LINE` | no host calls it; the library's own suite is its only reader | call 0 · stub 4 · test 15 | zero — kept, documented |
| Slash | `CliResetAll` (instance) | LootHistory settings/Slash.lua:433-435 and BankLedger settings/Slash.lua:478-479 record why | call 0 · name-only 6 · def 3 · stub 13 · test 64 | zero — deliberate host copy |
| Launcher | `lib.STRINGS` | no host reads the table by name | call 0 · name-only 1 · stub 5 · test 196 | zero — kept, documented |
| Launcher | `Object` (instance) | read by host tests only (110 hits) | call 0 · name-only 5 · def 3 · stub 17 · test 168 | zero — kept, documented |
| Launcher | `L` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| Launcher | `entryClients` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| Launcher | `owner` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| Options | `lib.APPEARANCE_STRINGS` | no host call | call 0 · stub 1 · test 1 | zero — kept, documented |
| Options | `lib.KEYBIND_STRINGS` | no host call | call 0 · test 9 | zero — kept, documented |
| Options | `lib.LAYOUT` | KickCD core/Constants.lua:109-116 records the deletion; no host reads the table by name | call 0 · name-only 7 · stub 2 · test 109 | zero — kept, documented |
| Options | `lib.PatchAlwaysShowScrollbar` | reached through `EnsureScroll` | call 0 · stub 18 · test 25 | zero — kept, documented |
| Options | `lib.SKIN_NOTICE_VERSION` | internal only; read by Combat Trail's test harness (tests/run.lua:72) | call 0 · test 24 | zero — kept, documented |
| Options | `lib.SKIN_PICKER_STRINGS` | no host call | call 0 · test 17 | zero — kept, documented |
| Options | `lib.STRINGS` | no host reads the table by name | call 0 · name-only 1 · stub 5 · test 196 | zero — kept, documented |
| Options | `FONT_FLAGS` (instance) | MultiMeters settings/Schema_Compose.lua:165-184 records why | call 0 · name-only 1 · stub 5 · test 21 | zero — deliberate host copy |
| Options | `FONT_FLAGS_SORT` (instance) | MultiMeters settings/Schema_Compose.lua:184 | call 0 · stub 4 · test 18 | zero — deliberate host copy |
| Options | `ID_NAME_HINT` (instance) | reached through `IdInput` | call 0 · stub 26 · test 4 | zero — kept, documented |
| Options | `IconChooserIsStoodDown` (instance) | no host calls it; the library's own suite is its only reader | call 0 · stub 11 · test 11 | zero — kept, documented |
| Options | `IconChooserLease` (instance) | no host or library file calls it (`OptionsIconChooser.lua:234` only aliases it as `O.__iconChooserLease`, the suite's name); the library's own suite (`tests/test_options_icon_chooser.lua`) is its only reader | call 0 · stub 11 · test 11 | zero — kept, documented |
| Options | `IconChooserStandDown` (instance) | no host calls it; the library's own suite is its only reader | call 0 · stub 8 · test 11 | zero — kept, documented |
| Options | `IconChooserStandUp` (instance) | no host calls it; the library's own suite is its only reader | call 0 · stub 8 · test 11 | zero — kept, documented |
| Options | `KeybindRows` (instance) | stubs only | call 0 · stub 33 · test 34 | zero — kept, documented |
| Options | `PatchAlwaysShowScrollbar` (instance) | reached through `EnsureScroll` | call 0 · stub 18 · test 25 | zero — kept, documented |
| Options | `RenderSchema` (instance) | superseded in practice | call 0 · stub 23 · test 25 | zero — kept, documented |
| Options | `SetChromeHeight` (instance) | reached through the chrome makers | call 0 · stub 22 · test 3 | zero — kept, documented |
| Options | `TAB_H` (instance) | no host measures its own strip today | call 0 · name-only 11 · stub 6 · test 39 | zero — kept, documented |
| Options | `UnnamedCandidates` (instance) | reached through `IdInput` | call 0 · stub 23 · test 2 | zero — kept, documented |
| Options | `VISIBILITY_SORT` (instance) | MultiMeters settings/Schema_Compose.lua:602-611 records why | call 0 · stub 4 · test 18 | zero — deliberate host copy |
| Options | `VISIBILITY_VALUES` (instance) | MultiMeters settings/Schema_Compose.lua:602-611 records why | call 0 · stub 4 · test 18 | zero — deliberate host copy |
| Options | `afterRestoreAll` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| IconBrowser | `lib.BUILTIN_TABS` | internal only | call 0 · test 3 | zero — kept, documented |
| IconBrowser | `lib.FALLBACK_ICON` | internal only: read at `IconBrowserLease.lua:67` | call 0 · name-only 5 · test 6 | zero — kept, documented |
| IconBrowser | `lib.GLYPH_LABELS` | internal only | call 0 · test 2 | zero — kept, documented |
| IconBrowser | `lib.MacroIcons` | internal only | call 0 · test 4 | zero — kept, documented |
| IconBrowser | `lib.Resolve` | internal only: read at `OptionsIconChooser.lua:115`, Options' icon chooser, through `LibStub("LibKa0s-IconBrowser-1.0")`, the file's `IB()` lookup | call 0 · name-only 129 · def 22 · stub 21 · test 409 | zero — kept, documented |
| IconBrowser | `lib.SKIN_TOKENS` | internal only; the name hits are each host's own `NS.SKIN_TOKENS` | call 0 · name-only 34 · stub 20 · test 61 | zero — kept, documented |
| IconBrowser | `lib.STRINGS` | no host reads the table by name; the name hits are other majors' `STRINGS` | call 0 · name-only 1 · stub 5 · test 196 | zero — kept, documented |
| IconBrowser | `lib.Sources` | internal only | call 0 · name-only 9 · def 2 · test 68 | zero — kept, documented |
| IconBrowser | `lib.WOWHEAD_ICONS` | internal only | call 0 · test 2 | zero — kept, documented |
| IconBrowser | `Built` (instance) | no host calls it; the library's own suite is its only reader | call 0 · name-only 1 · def 1 · test 57 | zero — kept, documented |
| IconBrowser | `fileIdOnly` (descriptor) | no host passes it; every host keeps the default (`IconBrowser.lua:838`) | call 0 | zero — kept, documented |
| IconBrowser | `header` (descriptor) | library-internal: a field of IconBrowser's private `lib.__window` Build spec, which `build` fills itself (`IconBrowser.lua:794`) and IconBrowserWindow's `Build` reads (`IconBrowserWindow.lua:375`); `lib.New`'s documented spec has no such field, so there is nothing for a host to pass | call 0 | zero — kept, documented |
| IconBrowser | `height` (descriptor) | library-internal: a field of IconBrowser's private `lib.__window` Build spec, which `build` fills itself (`IconBrowser.lua:794`) and IconBrowserWindow's `Build` reads (`IconBrowserWindow.lua:369`); `lib.New`'s documented spec has no such field, so there is nothing for a host to pass | call 0 | zero — kept, documented |
| IconBrowser | `onClose` (descriptor) | library-internal: a field of IconBrowser's private `lib.__window` Build spec, which `build` fills itself (`IconBrowser.lua:795`) and IconBrowserWindow's `Build` reads (`IconBrowserWindow.lua:381`); `lib.New`'s documented spec has no such field, so there is nothing for a host to pass | call 0 | zero — kept, documented |
| IconBrowser | `pageName` (descriptor) | library-internal: a field of IconBrowser's private `lib.__window` Build spec, which `build` fills itself (`IconBrowser.lua:793`) and IconBrowserWindow's `Build` reads (`IconBrowserWindow.lua:375`); `lib.New`'s documented spec has no such field, so there is nothing for a host to pass | call 0 | zero — kept, documented |
| IconBrowser | `releasePicker` (descriptor) | no host passes it; every host keeps the default (`IconBrowser.lua:236`) | call 0 | zero — kept, documented |
| IconBrowser | `trackPicker` (descriptor) | no host passes it; every host keeps the default (`IconBrowser.lua:244`) | call 0 | zero — kept, documented |
| IconBrowser | `width` (descriptor) | library-internal: a field of IconBrowser's private `lib.__window` Build spec, which `build` fills itself (`IconBrowser.lua:794`) and IconBrowserWindow's `Build` reads (`IconBrowserWindow.lua:369`); `lib.New`'s documented spec has no such field, so there is nothing for a host to pass | call 0 | zero — kept, documented |
| Perf | `lib.DEFAULT_RING` | default value | call 0 · test 2 | zero — kept, documented |
| Perf | `lib.SCHEMA` | read by host tests only | call 0 · name-only 1 · stub 1 · test 27 | zero — kept, documented |
| Perf | `lib.STRINGS` | no host reads the table by name | call 0 · name-only 1 · stub 5 · test 196 | zero — kept, documented |
| Perf | `Announce` (instance) | reached through `OnCommand` | call 0 · name-only 4 · def 1 · test 31 | zero — kept, documented |
| Perf | `BuildRecord` (instance) | reached through `OnCommand` | call 0 · name-only 1 · def 1 · test 27 | zero — kept, documented |
| Perf | `Cancel` (instance) | reached through `OnCommand` | call 0 · name-only 163 · def 14 · stub 10 · test 177 | zero — kept, documented |
| Perf | `Close` (instance) | no host brackets with `Open`/`Close` | call 0 · name-only 56 · def 19 · stub 4 · test 242 | zero — kept, documented |
| Perf | `Context` (instance) | reached through `OnCommand` | call 0 · name-only 18 · def 6 · test 46 | zero — kept, documented |
| Perf | `ContextLines` (instance) | reached through `OnCommand` | call 0 | zero — kept, documented |
| Perf | `EXPERIMENTS` (instance) | library-internal table (not in the instance table) | call 0 | zero — kept, documented |
| Perf | `FormatReport` (instance) | reached through `OnCommand` | call 0 · test 3 | zero — kept, documented |
| Perf | `HidePanel` (instance) | reached through `OnCommand` and the panel | call 0 · name-only 18 · stub 1 · test 122 | zero — kept, documented |
| Perf | `IsPanelShown` (instance) | read by host tests only | call 0 · name-only 18 · stub 1 · test 155 | zero — kept, documented |
| Perf | `LABELS` (instance) | library-internal table (not in the instance table) | call 0 · name-only 10 · test 37 | zero — kept, documented |
| Perf | `Log` (instance) | reached through `OnCommand` | call 0 · name-only 30 · def 3 · test 125 | zero — kept, documented |
| Perf | `MarkReviewed` (instance) | reached through `OnCommand` | call 0 · test 1 | zero — kept, documented |
| Perf | `Measure` (instance) | reached through `OnCommand` | call 0 · name-only 8 · def 2 · test 40 | zero — kept, documented |
| Perf | `Open` (instance) | no host brackets with `Open`/`Close` | call 0 · name-only 98 · def 32 · stub 5 · test 994 | zero — kept, documented |
| Perf | `PanelIsActionable` (instance) | no `decorate` host | call 0 | zero — kept, documented |
| Perf | `PanelStateOf` (instance) | no `decorate` host | call 0 · test 2 | zero — kept, documented |
| Perf | `Progress` (instance) | reached through the panel | call 0 · name-only 8 · def 1 · test 93 | zero — kept, documented |
| Perf | `RefreshPanel` (instance) | reached through the library's own transitions | call 0 · name-only 60 · stub 15 · test 64 | zero — kept, documented |
| Perf | `Reset` (instance) | reached through `OnCommand` | call 0 · name-only 11 · def 16 · stub 18 · test 755 | zero — kept, documented |
| Perf | `Resume` (instance) | reached through `OnCommand` | call 0 · name-only 30 · def 58 · test 342 | zero — kept, documented |
| Perf | `SCHEMA` (instance) | read by host tests only | call 0 · name-only 1 · stub 1 · test 27 | zero — kept, documented |
| Perf | `STEPS` (instance) | reached through the panel | call 0 · name-only 2 · test 22 | zero — kept, documented |
| Perf | `Save` (instance) | reached through `OnCommand` | call 0 · name-only 8 · def 7 · test 245 | zero — kept, documented |
| Perf | `ShowPanel` (instance) | reached through `OnCommand` | call 0 · name-only 11 · test 101 | zero — kept, documented |
| Perf | `Start` (instance) | reached through `OnCommand` | call 0 · name-only 30 · def 23 · test 565 | zero — kept, documented |
| Perf | `StatusLines` (instance) | reached through `OnCommand` | call 0 · test 1 | zero — kept, documented |
| Perf | `Stop` (instance) | reached through `OnCommand` | call 0 · name-only 88 · def 17 · stub 1 · test 387 | zero — kept, documented |
| Perf | `Suspend` (instance) | reached through `OnCommand` | call 0 · name-only 16 · def 64 · test 250 | zero — kept, documented |
| Perf | `TogglePanel` (instance) | reached through `OnCommand` | call 0 · name-only 6 · test 1 | zero — kept, documented |
| Perf | `Usage` (instance) | reached through `OnCommand` | call 0 · name-only 29 · def 1 · test 192 | zero — kept, documented |
| Perf | `context` (instance) | instance data field (not in the instance table) | call 0 · name-only 3 · def 4 · test 276 | zero — kept, documented |
| Perf | `descriptor` (instance) | instance data field (not in the instance table) | call 0 · def 1 · stub 12 · test 1064 | zero — kept, documented |
| Perf | `name` (instance) | instance data field (not in the instance table) | call 0 · name-only 1367 · def 10 · stub 336 · test 16551 | zero — kept, documented |
| Perf | `ringMax` (instance) | instance data field (not in the instance table) | call 0 | zero — kept, documented |
| Perf | `slash` (instance) | instance data field (not in the instance table) | call 0 · name-only 3 · stub 121 · test 2103 | zero — kept, documented |
| Perf | `title` (instance) | instance data field (not in the instance table) | call 0 · name-only 507 · def 11 · stub 39 · test 2636 | zero — kept, documented |
| Perf | `decorate` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| Perf | `onSettings` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| Perf | `ring` (descriptor) | no descriptor passes it | call 0 | zero — kept, documented |
| Sim | `lib.SAMPLE` | internal only: read at `Sim.lua:432` (`Sample` copies from it); no host or host test reads it in code (Bank Ledger's and Character Ledger's suites name it in comments only) | call 0 · name-only 7 · test 16 | zero — kept, documented |
| Sim | `lib.STRINGS` | no host reads the table by name; LootHistory settings/Slash.lua:233 is LibKa0s-Slash-1.0's `lib.STRINGS` | call 0 · name-only 1 · stub 5 · test 196 | zero — kept, documented |
| Sim | `PanelRows` (instance) | reached through the library's step panel; the host defs are library-absent stubs | call 0 · name-only 2 · def 6 · test 47 | zero — kept, documented |
| Sim | `Pause` (instance) | BankLedger's and MultiMeters' only "calls" are their library-absent stubs (core/SimSetup.lua:98-101 and :132-135, host contract H9), plain assignments the block detector misses; the other name hits are hosts' own stubs and other tables' members | call 2 · name-only 6 · def 4 · test 43 | zero — kept, documented (read by hand) |
| Sim | `RefreshPanel` (instance) | BankLedger's and MultiMeters' only "calls" are their library-absent stubs (core/SimSetup.lua:98-101 and :132-135, host contract H9), plain assignments the block detector misses; the other name hits are hosts' own stubs and other tables' members | call 2 · name-only 58 · stub 15 · test 64 | zero — kept, documented (read by hand) |
| Sim | `Restart` (instance) | BankLedger's and MultiMeters' only "calls" are their library-absent stubs (core/SimSetup.lua:98-101 and :132-135, host contract H9), plain assignments the block detector misses; the other name hits are hosts' own stubs and other tables' members | call 2 · name-only 4 · test 31 | zero — kept, documented (read by hand) |
| Sim | `Resume` (instance) | BankLedger's and MultiMeters' only "calls" are their library-absent stubs (core/SimSetup.lua:98-101 and :132-135, host contract H9), plain assignments the block detector misses; the other name hits are hosts' own stubs and other tables' members | call 2 · name-only 28 · def 58 · test 342 | zero — kept, documented (read by hand) |
| Sim | `Step` (instance) | AuraMaster's hits are `E.LuaCurveType.Step`; the host defs are library-absent stubs | call 0 · name-only 5 · def 7 · test 179 | zero — kept, documented |
| Sim | `TogglePanel` (instance) | BankLedger's and MultiMeters' only "calls" are their library-absent stubs (core/SimSetup.lua:98-101 and :132-135, host contract H9), plain assignments the block detector misses; the other name hits are hosts' own stubs and other tables' members | call 2 · name-only 4 · test 1 | zero — kept, documented (read by hand) |
| Sim | `addonName` (descriptor) | library-internal: SimPanelRender.lua's renderer (`StepPanel`, moved out of SimPanel.lua at Sim minor 9) reads `d.addonName` off the table SimPanel.lua's adapter builds (`SimPanelRender.lua:183`, line re-pinned at v1.129.0), not off the host's descriptor | call 0 | zero — kept, documented |
| Sim | `close` (descriptor) | library-internal: SimPanelRender.lua's renderer (`StepPanel`, moved out of SimPanel.lua at Sim minor 9) reads `d.close` off the table SimPanel.lua's adapter builds (`SimPanelRender.lua:202`, line re-pinned at v1.129.0), not off the host's descriptor | call 0 | zero — kept, documented |
| Sim | `footer` (descriptor) | library-internal: SimPanelRender.lua's renderer (`StepPanel`, moved out of SimPanel.lua at Sim minor 9) reads `d.footer` off the table SimPanel.lua's adapter builds (`SimPanelRender.lua:136`, line re-pinned at v1.129.0), not off the host's descriptor | call 0 | zero — kept, documented |
| Sim | `onClick` (descriptor) | library-internal: SimPanelRender.lua's renderer (`StepPanel`, moved out of SimPanel.lua at Sim minor 9) reads `d.onClick` off the table SimPanel.lua's adapter builds (`SimPanelRender.lua:251`, line re-pinned at v1.129.0), not off the host's descriptor | call 0 | zero — kept, documented |
| Sim | `rows` (descriptor) | library-internal: SimPanelRender.lua's renderer (`StepPanel`, moved out of SimPanel.lua at Sim minor 9) reads `d.rows` off the table SimPanel.lua's adapter builds (`SimPanelRender.lua:123`, line re-pinned at v1.129.0), not off the host's descriptor | call 0 | zero — kept, documented |
| Sim | `tooltip` (descriptor) | library-internal: SimPanelRender.lua's renderer (`StepPanel`, moved out of SimPanel.lua at Sim minor 9) reads `d.tooltip` off the table SimPanel.lua's adapter builds (`SimPanelRender.lua:234`, line re-pinned at v1.129.0), not off the host's descriptor | call 0 | zero — kept, documented |
