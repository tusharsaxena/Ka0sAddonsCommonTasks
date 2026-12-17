# CurseForge description word diffs (check, 2026-12-17)

## AbsorbTracker

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-1272/1272_passing-green
+https://img.shields.io/badge/Tests-1278/1278_passing-green
@@ ... combat or never for
-all three bars
+every bar
@@ ... if a fight starts
+Unlocking or locking the bars mid sim keeps it playing
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Added Player heal absorb Target heal absorb and Focus heal absorb bars off until you enable them that show how much incoming healing a debuff will soak up The sim gained a healabsorb scenario to try them out A bar can sit on another frame and move with it under Attach on Size and position type the frame's name or click Pick a frame then choose which anchor points meet Added per bar Text position with X and Y offsets Fill direction Border offset Frame strata and Bar maximum which sets a full bar to your max health a custom value or a percentage of max health Bars fade in and out and so do the debug console the copy window the perf panel and the sim's step window Turn it off or change the timing on General Window Locking or unlocking the bars mid sim no longer stops the sim 2

```

## AuraMaster

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-2676/2676_passing-green
+https://img.shields.io/badge/Tests-2679/2679_passing-green
@@ ... the Containers page The
-Container
@@ ... at the top picks
-which
+the
@@ ... until you press Apply
-closing
+Close
@@ ... Apply closing it or
-pressing
+press
@@ ... it or pressing Escape
-puts back
+and
@@ ... skin and test mode
-as they were
+come back
@@ ... guide https://github.com/tusharsaxena/AuraMaster/blob/master/docs/settings-panel.md General Window
-sets how
+fades
@@ ... console and your containers
-appear they fade
@@ ... appear they fade in
-and the windows fade out
@@ ... 2 seconds by default
+and the windows out again as they close
@@ ... the addon back on
-they
@@ ... back on they never
-fade
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Added a Window tab under General that sets how long windows and displays take to fade in and out or turns fading off Containers and test mode's sample auras fade in as they appear and the preset picker and the debug console fade in and out Added headings to the three subsections of the Filters page The tooltips on the spark font and glow settings now name the setting they need and Spark width dims while Show spark is off Added a minimize button to the debug console that folds it down to its title bar Fixed Aura Master ending another Ka0s addon's frame pick when its own containers stood down 2

```

## BankLedger

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-1963/1963_passing-green
+https://img.shields.io/badge/Tests-1976/1976_passing-green
@@ ... pin them in place
+and hide the resize corner
@@ ... the bottom right corner
+bl unlock first if the windows are locked
@@ ... History Version Date Highlights
+2 1 0 2026 12 17 The ledger and session windows gained a minimize mark that folds the window to its title bar A folded window keeps its place and size stays folded with the profile and its title shows TEST MODE SAMPLE or SIM when one of those is on The debug console folds the same way Added window fades The ledger window the session window and the Export dialog fade in when they open and out when they close set on the new Window tab in the settings on by default 0 2 seconds each way Lock frame and bl lock now also hide the resize corner so a locked window can't be resized The simulator and the bl session preview show a sample name and realm instead of your own character's Checked by lint tests and complexity The perf suite was skipped not measured the addon has no combat path to time under its ratified performance 12 exemption

```

## CombatTrail

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-2020/2020_passing-green
+https://img.shields.io/badge/Tests-2030/2030_passing-green
@@ ... then ct lanes lock
-ct lanes toggle flips between the two
@@ ... the top to set
-its look position visibility and ignored spells
+it up
@@ ... Retail the Race window
-and its minimize button folds
+Unlock
@@ ... button folds the HUD
-and the Race window beside it down to its title bar until you click it again The Results window and the detached Combat Sequence window have the same button and so does the Race window once you detach it Unlock it
@@ ... scrolls the rest The
+corner is hidden while the HUD is locked The HUD's minimize button folds it and the Race window beside it down to the title bar until you click it again The Results window the detached Combat Sequence and a detached Race window have one too The
@@ ... button or ct sequence
-ct log works too
@@ ... death but no damage
-because addons get no per hit numbers
@@ ... Training dummies fights and
-so does any creature you add with
@@ ... with ct dummy add
-while it's
+adds
@@ ... while it's your target
+to them
@@ ... old ones now The
-damage chart lasts only until you reload or log out The
@@ ... show Pick a length
-0 30 to 5 00 or Custom up to 15 00
@@ ... reads the last five
-eight voices on the Race mode page an arena announcer by default
@@ ... best and any flags
-such as a cast started after the buzzer
@@ ... a plain dummy fight
-A race you leave early is saved as incomplete and never counts as a best
@@ ... page sets auto arm
-near a dummy
@@ ... a dummy the countdown
+and its voice
@@ ... more play a race
-The sim won't run in combat in test mode in an instance or in a group and nothing
+Nothing
@@ ... opens the skin picker
-while it's up
+which shows
@@ ... lanes and the HUD
-show
@@ ... each skin on them
-the eye beside the list toggles that
@@ ... the fade off or
-sets
+changes
@@ ... your client tells addons
-Everything else is on the addon's page under Settings AddOns and
@@ ... Settings AddOns and ct
-help or combattrail
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Added a minimize mark to the DPS HUD the Race window the Results window and the detached Combat Sequence it folds the window to its title bar and a folded window reads TEST or SIM in test mode or a sim The windows the DPS HUD and the cast lanes fade in and out Settings General gained a Window tab to turn the fade off or set how long it takes A locked window hides its resize grip and the title bar can no longer be hidden The Global font scale setting which did nothing is gone Fixed the DPS HUD footer on WoW Forever for a character with no talent tree read yet it showed nothing and now shows the name 2

```

## ConsumableMaster

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-1731/1731_passing-green
+https://img.shields.io/badge/Tests-1733/1733_passing-green
@@ ... Version Date Highlights 2
+1 0 2026 12 17 On WoW Forever stat priorities now follow the talent tree you've spent the most points in each tree with its own order and Druids get their settings rows back A talent change during a fight such as a level up off a kill waits until combat ends before the stat order moves The macro bar fades in and out and a new General Window tab sets the fade for the bar and the addon's own windows Force resync Force rewrite macros and the resets now say not run when you press them in combat instead of promising to run after it 2

```

## DropWatcher

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-2748/2748_passing-green
+https://img.shields.io/badge/Tests-2763/2763_passing-green
@@ ... you won't need to
-in dungeons raids and solo and on Retail keys delves and scenarios on WoW Forever open world groups
+wherever it watches see below
@@ ... tab the compact view
-is as tall as
+grows and shrinks with
@@ ... tall as its cards
-growing as drops arrive and shrinking as they clear
+up to the height you
@@ ... drag its corner to
-set the tallest it gets or untick Fit the compact view to its drops under
@@ ... under Settings Window Layout
-to size it yourself For
+turns that off and its Card style gives
@@ ... yourself For lighter cards
-pick a Card style under Settings Window Layout Two lines Three lines or Four lines
@@ ... or Four lines with
-no
+fewer
@@ ... lines with no numbers
-a preview shows each The
+the
@@ ... shows each The tooltips
-still have every number
+keep them all
@@ ... gear opens the settings
-The minimize button
+Minimize
@@ ... button folds the window
-down
@@ ... to its title bar
-where it
+which
@@ ... bar where it stays
+folded
@@ ... stays across a reload
-counting
+and counts
@@ ... counting the drops that
-come in
+arrive
@@ ... in meanwhile 2 new
-click
+Click
@@ ... the title bar to
-get the window
+open it
@@ ... get the window back
-at its old size
+up
@@ ... has a key for
-it Windows fade in and out
+the window
@@ ... Window sets how fast
+windows fade in and out
@@ ... lists has Always watch
-which shows an item whatever the filters say
@@ ... and Never watch which
-hides it
+override the filters either way
@@ ... and dw blacklist add
-with
+take
@@ ... item ID or link
-do the same from chat
@@ ... it's won The game's
-own
@@ ... and the same counts
-On WoW Forever a bind on pickup upgrade reads Need upgrade there and one you can't use Greed Pass you can't use it
@@ ... and yours marked YOU
-Click an item's header to fold it
@@ ... the last roll ends
-In a group of more than five Pass and Waiting fold to one line each
@@ ... shows or hides it
-by hand
@@ ... its side and timing
-and can turn
+or turns
@@ ... before the loot starts
-The same strip shows how fresh the inspects are and whether Pawn is on
@@ ... turns that history into
-numbers
@@ ... history into numbers cards
-counting the drops you saw
+and charts
@@ ... you saw your upgrades
-the
+your
@@ ... your upgrades the asks
-you sent the items traded to you
@@ ... you and how often
-an ask
+they
@@ ... often an ask worked
-then charts of
@@ ... then charts of where
-your
@@ ... your upgrades came from
+and
@@ ... hands loot over most
-and what trades gained you Its dropdowns filter
+filtered
@@ ... a toast pops up
-It's on by default
@@ ... default Settings Alerts Toast
-turns it off resizes it and
@@ ... resizes it and sets
+its size
@@ ... five and which way
+or turns it off
@@ ... opens the picker again
-hovering or selecting a
+A
@@ ... selecting a skin previews
+as you hover
@@ ... a skin previews it
-on the addon
@@ ... keeps it and closing
-it
+the picker
@@ ... it any other way
-brings
+puts
@@ ... way brings your old
-skin
+one
@@ ... bar texture and outlines
-To look
+With no group
@@ ... outlines To look around
-without a group
@@ ... kind a sample roll
-in Rolling now and the Rolls panel
@@ ... ends it The simulator
-goes further dw sim start key
@@ ... group through a whole
-key
+run
@@ ... nothing and saving nothing
+dw sim start key
@@ ... mount or token pet
-toy recipe cosmetic equipment
+and the rest
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Added a Card style setting under Settings Window Layout Cards Detailed the cards as before Two lines Three lines or Four lines for the compact Drops and History cards with a live preview On the Drops tab the compact view now grows and shrinks with its cards up to the height you drag its corner to Fit the compact view to its drops under Settings Window Layout turns it off Added a loot specialization reminder on Retail off by default Entering a dungeon raid key or delve with your loot spec set to another spec prints one chat line it never changes the loot spec Added window fades The window the Offer and Rolls panels and the card beside the roll popup fade in and out set on the new Window tab in the settings on by default 0 2 seconds each way Test mode and the simulator show a sample name and realm instead of your character's 2

```

## ItemSearch

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-584/584_passing-green
+https://img.shields.io/badge/Tests-593/593_passing-green
@@ ... addon alongside Item Search
+the CurseForge app adds it for you
@@ ... holds it in place
+and hides the corner grip until you unlock it
@@ ... The window won't move
+or resize
@@ ... won't move It's locked
+and a locked window has no corner grip
@@ ... History Version Date Highlights
+2 1 0 2026 12 17 Added how each quest ties to the item in the tooltip's Quests section and the window's Quests tab Starts quest Drop for quest Used in quest or Reward from A quest item that ForeverDB ties to no quest reads Quest item quest unknown Added an icon to each tooltip section heading and to the window's section header Pick one per section on Settings Item Search Contents Section icons Added a minimize button that folds the Item Search window to its title bar A locked window now hides its resize grip and its corner no longer resizes it Added a Window tab under General that sets how long the Item Search window and the library's windows take to fade in and out or turns fading off Made ForeverDB a required relation on CurseForge so the CurseForge app installs it with Item Search

```

## KickCD

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-2063/2063_passing-green
+https://img.shields.io/badge/Tests-2069/2069_passing-green
@@ ... grid while it runs
+During a session the grids and cast bars fade in and out with the General page's Window tab so miss is also where you can watch the interruptible spell visibility fade the shielded cast never shows even mid fade kcd sim stop takes the session's grids and bars away at once along with the strip
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Added items to the spell lists a trinket or a Healthstone you carry or wear shows its cooldown beside your spells Choose Item in the Spells page's Add type or use kcd spells add item The icon grids and cast bars fade in and out The General page gained a Window tab to turn the fade off or set how long it takes Fixed the icon grid snapping back to full opacity over the Master alpha you set A large Text Label font now grows away from the icon grid instead of spreading down over the icons The simulator gained an item scenario that plays your item's cooldown beside your kick 2

```

## LootHistory

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-3483/3483_passing-green
+https://img.shields.io/badge/Tests-3514/3514_passing-green
@@ ... Keybindings Ka0s Loot History
-it has none until you pick one
@@ ... the bottom right corner
-and
@@ ... it with the padlock
-in the
+and fold it to its
@@ ... in the title bar
-The
+with the
@@ ... mark beside the gear
-folds it to its title bar
+Windows
@@ ... its title bar and
-back Every window fades
+displays fade
@@ ... the settings Window tab
+sets how fast or
@@ ... settings Window tab turns
-Fade windows and displays
+it
@@ ... windows and displays off
-or sets the Fade in duration s and Fade out duration s 0 is instant
@@ ... Blacklist item and Delete
-Blacklisting skips future loots of the item but keeps the row so delete that too if you want it gone
@@ ... gained and lost bars
-Keep Timeline history for on the settings History tab sets how long it remembers
@@ ... CSV or TSV only
-It opens
+in
@@ ... It opens a box
-with the text selected for
@@ ... text selected for you
-to
@@ ... for you to copy
+from
@@ ... total its value and
-how long ago
+when
@@ ... tooltip and AH price
-Only the places someone uses appear and on a narrow window the extra columns step aside so Name and Total stay
@@ ... Item and currency tooltips
-also
@@ ... Loot History Holdings block
+too
@@ ... character plus the Warband
-with counts for bags worn gear bank mail auction house and on Retail the warband bank
@@ ... the Tooltip settings page
-turns it off
+changes its lines and layout
@@ ... modifier is held or
-changes its lines and layout
+turns it off
@@ ... ups near the top
-with a Third feed
+and
@@ ... you can turn on
+a third
@@ ... on the card says
-click the slot on a sample toast
@@ ... and what it shows
-A feed wears your skin until you change its colors border or font
@@ ... feed in one go
+from
@@ ... items money and currencies
-Intermediate one feed for everything Advanced
+to Expert
@@ ... for everything Advanced Loot
+Progress
@@ ... everything Advanced Loot and
-Progress the new profile setup and Expert those two plus
@@ ... for money and currencies
-The
+Apply preset on the
@@ ... currencies The Presets tab
-previews each on screen and Apply
+or lh toast
@@ ... screen and Apply preset
+expert
@@ ... replaces your feeds with
-it lh toast preset expert does the same after asking
+one
@@ ... buys and AH deposits
-Below that it lists money loot costs and activity
@@ ... offers to start one
-once per instance
+but
@@ ... finish saves the run
+unless it gained nothing
@@ ... with Details and Discard
-a run that gained nothing isn't saved
@@ ... tab lists each kill
-you looted or got experience from
@@ ... what it dropped grouped
-by mob subzone zone or 10 minute block
+as you choose
@@ ... this character's saved runs
-beside it
@@ ... vendor or AH prices
-grouped by zone day or week if you like
@@ ... best of them all
-Saved runs are listed on the
+The
@@ ... History window's Farm tab
+lists saved runs too
@@ ... window's Farm tab and
-its
@@ ... and its Farm Insights
-tab
@@ ... tab adds them up
-click a zone there to list that zone's runs on the Farm tab
@@ ... or hides the panel
-The Farm settings page holds the pauses how many sessions each character keeps 100 by default which instances make an offer and which activity lines show
@@ ... kept and Ignore ammunition
-and thrown weapons
+used up in combat That last one is
@@ ... default on WoW Forever
-where every shot spends one
+and drops only the arrows bullets and thrown weapons you shoot or throw buying selling looting mailing trading or banking them is still recorded
@@ ... lh sim start loot
-goes further it
@@ ... panel beside the window
-which says SIM while it runs
@@ ... ah bank social craft
+farm
@@ ... and on Retail key
-It
+A simulation
@@ ... combat and outside instances
+stops if
@@ ... outside instances anything real
-that
@@ ... anything real that happens
-stops it
+and saves
@@ ... happens stops it nothing
-it records is saved and
@@ ... on the addon's windows
-on sample rows which its eye button toggles if the History window was shut
@@ ... to put things back
-The settings Skin tab adds font texture and outline choices
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Farm sessions gained a Kills tab in the Details window a Vendor AH price switch grouping by zone day or week and a blue star on your best run Farm Insights moved to its own tab The Holdings tab was laid out around who holds how many of an item and where and now opens on every character The History and farm Details windows fold to their title bars and every window fades in and out set on the new Window tab Toasts can show the item's own icon Fixed Fish caught missing catches and Open in Loot History listing items that only share part of a name On WoW Forever Ignore ammunition now skips only ammunition used up in combat so arrows you buy mail sell or bank are recorded 2

```

## MultiMeters

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-2822/2822_passing-green
+https://img.shields.io/badge/Tests-2834/2834_passing-green
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Added an Insights window opened from a meter window's segment menu or mm insights After combat it explains a finished segment group DPS and HPS each player's share of every stat avoidable damage by spell and every death with its killing blow Rows now slide to their new rank and fade in and out as players arrive and leave and a changed cell can pulse Each has its own switch on Windows Bars Bar Windows fade in and out set on a new General Window tab that also covers Insights the export window and the debug console The title bar is always shown and the Show title bar setting is gone A window you had hidden it on gets it back Sim mode no longer puts your character's real name on its rows tooltips and exports 2

```

## OutfitterReborn

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-1795/1795_passing-green
+https://img.shields.io/badge/Tests-1841/1841_passing-green
@@ ... EllesmereUI's sheet Click it
-and
+to open
@@ ... and the outfit window
-opens
@@ ... window opens down the
+sheet's
@@ ... down the right side
-of the sheet
@@ ... steps aside in combat
-coming back afterwards if the sheet is still open
@@ ... still open Set keys
-in
+under
@@ ... keys in Options Keybindings
-Ka0s Outfitter Reborn
@@ ... spec and class outfits
-already carry
+come with
@@ ... carry their triggers but
-have
@@ ... with the Equipment Manager
-the
+a row's
@@ ... Equipment Manager the icon
-on each row
@@ ... each row shows whether
-an
+the
@@ ... and clicking it saves
-putting the outfit on first
@@ ... first or removes it
-outside
+out of
@@ ... it stays on top
-every
+each
@@ ... means the outfit uses
-that
+the
@@ ... on a question mark
-means its
+that the
@@ ... and an empty box
-means
+that
@@ ... means the outfit leaves
-that
+the
@@ ... the game's flyout with
-only
@@ ... aren't wearing best first
-and with the sheet open every flyout opens
@@ ... away from your character
+out of combat picking an item up from its slot opens it too
@@ ... it bind it to
-one of ten
+a
@@ ... of ten Wear outfit
-keys
+key
@@ ... stats change its icon
-its gear your bags the game's icons or a colored glyph
@@ ... Automation holds the trigger
-pick one
+picked
@@ ... trigger pick one from
-General Activities PvP Questing your
+a list grouped by activity
@@ ... PvP Questing your class
-or your specializations
+and specialization
@@ ... a buff a target
-whether to skip dungeons battlegrounds or PvP
+and the places it skips
@@ ... the outfits that use
-an item General Behavior Tooltips
+them
@@ ... by its header which
-carries
+holds
@@ ... a minimize button a
+settings
@@ ... minimize button a gear
-for its settings
@@ ... Minimize folds the bar
-down
@@ ... down to its header
-and stays that way until you expand it again and it never moves the bar
+in place
@@ ... in and out set
-how fast
+the speed
@@ ... equipped and the samples
-show
+cover
@@ ... the samples show every
+outfit
@@ ... samples show every state
-an outfit can be in
+from
@@ ... can be in worn
-triggered disabled missing items
+to
@@ ... disabled missing items banked
-and so on
@@ ... the bar Sample menus
-open with every
@@ ... open with every change
-disabled
+nothing
@@ ... or reset all settings
-The
+Left click the
@@ ... settings The minimap button
-opens
+for
@@ ... button opens the settings
-on a left click
@@ ... click right click it
-to turn
+for a menu that turns
@@ ... to turn the addon
+or test mode
@@ ... turn the addon on
-or
+and
@@ ... addon on or off
-lock
+locks
@@ ... off lock the bar
-toggle test mode or open
+and opens
@@ ... mode or open the
-outfit
@@ ... open the outfit window
-the settings
@@ ... from your first login
-while it is up
@@ ... the bar and window
-show test mode's samples in
+preview
@@ ... skin you're looking at
-the eye turns that off
@@ ... that off Apply saves
-your pick
+it
@@ ... a Complete outfit on
-and
+or
@@ ... Accessory on or off
-and announce it
+with an
@@ ... announce it on screen
-unless
+note
@@ ... on screen unless you
+can
@@ ... screen unless you turn
-that
@@ ... and understand macro conditionals
+as in
@@ ... spec 1 Tank DPS
-wears Tank in your first specialization and DPS in any other
@@ ... iteminfo write their lists
-into
+to
@@ ... into the debug console
-for you
@@ ... in is the last
-button of the
@@ ... of the side tab
-strip
@@ ... Character Tabs is on
-The game won't let an addon open the sheet cleanly so
@@ ... minimap and broker menus
+can't open the sheet there so they
@@ ... menus ask you to
-open it
@@ ... on the broker open
-the sheet and the window together
+both
@@ ... the ranged slot and
-the
@@ ... slot and the ammo
-slot Ammo is up to each outfit a
+if you want it A
@@ ... made from Current items
-holds
+takes
@@ ... worn ammo is ticked
-which it is by
+the
@@ ... on a hunter or
-when your
+with a
@@ ... when your ranged weapon
+that
@@ ... box on the sheet
-turns it on or off
+changes that
@@ ... outfit switches to its
-kind of
@@ ... ammo out of combat
-and a kind
+ammo
@@ ... ammo slot's arrow lists
-the ammo
+what
@@ ... your ranged weapon fires
-and a
@@ ... fires and a click
-switches
+one
@@ ... a click switches to
-it out of combat
+switch
@@ ... for things Forever lacks
+such as
@@ ... vehicles pet battles arenas
+and
@@ ... arenas Tree of Life
-and the like
@@ ... page under Settings AddOns
-which
@@ ... Settings AddOns which or
-or outfitterreborn
@@ ... on its own opens
+it
@@ ... opens and or help
-prints the full
+lists every
@@ ... prints the full command
-list
@@ ... Version Date Highlights 2
+1 0 2026 12 17 On WoW Forever an outfit can hold your ammo an option per outfit that starts on for hunters and for characters with a bow gun or crossbow form and aura triggers match every rank of the spell and the outfit window key now works while the character sheet is closed Sorted the trigger list for each client Talent Tree now Chosen Specializations is Retail only Spirit Regeneration is WoW Forever only the smallest categories were merged into others and several triggers were renamed outfits keep their triggers through the move Added a minimize button to the outfit bar that folds it down to its title band The outfit window the outfit bar and the dialogs fade in and out with the timing or no fade set on a new Window tab on the General page Clicking a filled slot on the character sheet opens its item flyout through Blizzard's own arrow so the addon no longer calls Blizzard's flyout code 2

```

## PanelMaster

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-1321/1321_passing-green
+https://img.shields.io/badge/Tests-1323/1323_passing-green
@@ ... up a panel takes
-four
+five
@@ ... it until it does
+While unlocked the panel's name says which frame it follows and whether that frame is hidden or hasn't turned up yet
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Added a label to panels one line of text such as Damage Meter in the font size outline and color you choose pinned to any corner edge or the middle from the new Label tab or pm panel labelText A panel can sit behind another frame Name it in Target frame or press Pick a frame and the panel takes that frame's size and place follows it when it moves or resizes and hides when it hides with a padding for each side The Fade unless hovered option now fades over a fraction of a second instead of snapping and panels fade in when they show and out when they hide timed or turned off on the new General Window tab Dragging the Width Height Panel scale and offset sliders moves the panel as you drag and a mouse wheel nudge on them is now saved Checked with lint the unit tests and the complexity scan Panel Master has no offline performance scenarios so performance was not measured for this release 2

```

## PartyFrameEnhanced

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-781/781_passing-green
+https://img.shields.io/badge/Tests-787/787_passing-green
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Added a style for each party member The Cast Bars Target Frames and Pet Frames pages have a Style for picker so one member's bar text and icon can differ from the rest and Same as others puts them back Added Own range check to the out of range fade It measures range with your class's heal or resurrect spell and dims cast bars target frames and pet frames to an opacity you set for each Added stage marks to empowered cast bars on Retail and a Show cast target option that writes who a cast is aimed at after the spell name as in Flash Heal Tank Added an optional target of target line under each target frame On Blizzard's classic party layout your own row now attaches to the player frame Added a Window tab to the General page that fades the unlock preview's stand in frame and the addon's windows in and out The stand in now shows a sample name instead of your character's 2

```

## PremadeGroupsFilterExtension

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-691/691_passing-green
+https://img.shields.io/badge/Tests-695/695_passing-green
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Added a leader blocklist Block leader in a group's right click menu hides that leader's groups and marks their tooltip Blocked by PGFE with a Blocked Leaders settings page and pgfe block pgfe unblock and pgfe blocklist Made presets also save and restore Premade Groups Filter's own Dungeons settings difficulty rating role counts the dungeon ticks and your advanced filter Added EllesmereUI's accent ring and square to the panel's checkboxes when PremadeGroupsFilter EllesmereUI is loaded Made the filter panel fade in and out as it opens and closes with an on off switch and the timings under Settings General Window 2

```

## PrettyChat

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-768/768_passing-green
+https://img.shields.io/badge/Tests-770/770_passing-green
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Restyled fifteen more lines skill ups newly learned skills recipes and spells zone discoveries and new mounts pets toys heirlooms appearances and Warband scenes Each Categories tab has a Test this category button beside its Enable switch and the tab of a category you switched off is grayed out The Categories page shows its note only while Enable PrettyChat is off or General visibility is not Always and names the setting that is keeping messages from being rewritten The debug console fades in and out timed or turned off on a new Window tab on the General page Checked by lint tests and complexity The perf suite was skipped not measured the addon has no combat path to time under its ratified performance 12 exemption 2

```

## QuickComms

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-2276/2276_passing-green
+https://img.shields.io/badge/Tests-2308/2308_passing-green
@@ ... a raid marker a
+world marker a
@@ ... raid marker a macro
+a cooldown
@@ ... One press can do
-up to four
+several
@@ ... mark Kill skull first
+A callout can also place a world marker on the ground the eight colored markers or Clear all which takes every world marker off Press the button then click the ground where it goes In a raid it needs leader or assist The built in World markers group holds all eight from the yellow star to the white skull then Clear all with no chat line It comes after Raid marks on a new profile's pad and dial and waits in your groups on an older profile until you add it On WoW Forever world markers are not yet checked in game where the client has none the button says so and does nothing
@@ ... as it pings Because
-both
+these groups
@@ ... needs leader or assist
+Three built in groups run a game command on each button some saying something to the group first Leader tools Ready check Pull in 10 Pull in 5 Cancel pull Role check Convert to raid Everyone assist in any group Loot and status Roll Tiebreak roll AFK DND Stopwatch always and Focus and assist Focus target Clear focus Target focus Assist focus Mark focus skull in dungeons raids and arenas The Raid group's Pull in 10 also starts the game's pull timer Each button's command is an ordinary macro you can edit These groups wait in your groups list on no pad or dial until you add them to one The built in Social group Welcome Nice job Sorry Next time Thanks One sec Congrats Bye in any group says each line in one of several wordings picked at random most with a fitting emote The In Group callouts Hello tyff Ready GLHF ggty ggnt brb and Summon and Solo's Thanks and Invite me have extra wordings too on an older profile they arrive only where you never edited the callout Like the three above Social waits in your groups list until you add it to a pad or dial
@@ ... Version Date Highlights 2
+1 0 2026 12 17 A callout can carry several wordings and sends one of them at random each time and the shipped In Group and Solo callouts now come with a few each Added a cooldown per callout so a mashed button cannot spam chat with a sweep on the button while it runs Two new callout actions place a world marker and run your own macro lines New built in groups Raid marks World markers and Pings on a new profile's pad and dial and Leader tools Loot and status Focus and assist and Social in your groups the Raid group's Pull in 10 also starts the game's pull timer The pads the Preview as window and the callout editor fade in as they open set under General Window 2

```

## RangeMaster

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-987/987_passing-green
+https://img.shields.io/badge/Tests-990/990_passing-green
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Displays can now sit on ElvUI and Shadowed Unit Frames target focus and pet frames Spell chips gained a spell list for each class add a spell by ID link or name drag to reorder or remove one up to 12 Alts on a shared profile keep their own lists and Use class defaults goes back to the shipped spells Displays and the preset picker fade in and out General gained a Window tab to turn the fade off or set how long it takes Test mode and the sweep light a spell chip only for a spell your character knows as a live display does General's Defaults no longer brings back the first run skin picker 2

```

## CharacterLedger

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-1352/1352_passing-green
+https://img.shields.io/badge/Tests-1395/1395_passing-green
@@ ... estimates from published formulas
+A weapon skill's tooltip sets a same level target beside a 3 boss in two columns
@@ ... if you use TomTom
+or Character Ledger's arrow anyway if you set Arrow source to it on the Trainers and Waypoints page
@@ ... waypoints go to TomTom
+unless you set Trainers and Waypoints Arrow source to Character Ledger's arrow
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Added profession specializations Gnomish and Goblin Engineering Dragonscale Elemental and Tribal Leatherworking Armorsmith and Weaponsmith with the gates and trainers in the row tooltip the trainer popup and the Journal's alt list Added a line under each stat and weapon skill in the row tooltip that says what the value does with miss dodge parry and crit against a same level mob and a 3 boss Reworked the row tooltips labels tinted by whether you or the mob acts and numbers colored from green to red Added a minimize button to every window's title bar and windows that fade in and out General Window Added an Arrow source setting that uses Character Ledger's arrow even with TomTom loaded and locked windows now hide their resize grip 2

```

## TradeCraft

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-864/864_passing-green
+https://img.shields.io/badge/Tests-898/898_passing-green
@@ ... Point at a recipe
-for a tooltip with
+to see
@@ ... tooltip with its mats
-a check or a cross and
@@ ... cross and how many
+of each
@@ ... where the rest sits
+Right click a recipe you know and the game's menu also offers Add to shopping list and Add to tracker EllesmereUI also restyles the recipe rows so with it installed TradeCraft asks once per profile the first time you open a profession which of the two draws them Use TradeCraft keeps the marks name colors and profits and turns off EllesmereUI's Profession Tabs option after a reload Use EllesmereUI keeps its icons and skill up chances TradeCraft leaves the rows alone but keeps its tooltip tags tree shopping list and tracker Change it later with Profession window on the Recipe list page
@@ ... its name Gathered Herb
-or Mining Skinning and so on with its auction house value in coins when Auctionator has scanned it
@@ ... your professions makes it
+Once Auctionator has scanned a gathered mat its tag adds the auction value marked AH Gathered Herb AH 89c
@@ ... reagents Recipe tree and
-Shopping
+Add to shopping
@@ ... the recipe you select
-It opens with the window until
+Once
@@ ... until you close it
-then
+it
@@ ... and each crafted mat
-with
+that has
@@ ... own are header bands
+and a
@@ ... are header bands click
+on
@@ ... bands click one or
+on
@@ ... one or its arrow
-to fold
+folds
@@ ... or a double click
-since a click brings back the recipe card
@@ ... one for a waypoint
-arrow
+to its nearest spot
@@ ... Professions Link to chat
-Shopping
+Add to shopping
@@ ... chat Shopping list and
-Track
+Add to tracker
@@ ... to its title bar
-and back
@@ ... handle then tc lock
-and
@@ ... it off and on
-The Mats bar
+Its
@@ ... Mats bar settings page
-holds its look
+adds
@@ ... to see every source
-Shopping
+Add to shopping
@@ ... opens it any time
-Track on the Recipe tree adds
+Add to tracker puts
@@ ... tree adds the recipe
-to
+on
@@ ... list and the tracker
-each
+both
@@ ... with the minimize mark
-and stay folded until you expand them
@@ ... and a waypoint appear
-each
@@ ... waypoint appear each under
-an
@@ ... each under an amber
-band
+bands
@@ ... pass for your own
+the waypoint only while TradeCraft's arrow shows your waypoints
@@ ... own The reagent tags
-in the Professions window show
+get
@@ ... window show sample prices
-each starting
+that start
@@ ... TEST and a window
-you have
@@ ... title bar says TEST
-on its title bar
+there
@@ ... combat to end it
+The EllesmereUI chooser's sample rows carry an amber PREVIEW band
@@ ... skin to preview it
+over
@@ ... to preview it test
-mode runs while the picker is up so there is something to look at and
+mode's samples
@@ ... at and the eye
-turns it off and on
+hides them
@@ ... off until tc enable
+A source's waypoint goes to TomTom when you have it installed otherwise to TradeCraft's own arrow and a chat line says where it was set To change that use Show waypoints with on the Recipe tree page TomTom TradeCraft's arrow or Chat only which names the map and the spot in chat and draws no arrow
@@ ... it takes each way
-Everything else is on the addon's page under Settings AddOns and
@@ ... never shows a bar
+Why does it ask about EllesmereUI EllesmereUI and TradeCraft both draw on the recipe rows and would overlap so you pick one per profile Use TradeCraft turns off EllesmereUI's Profession Tabs option it applies after a reload Use EllesmereUI needs no reload Change it with Profession window on the Recipe list page
@@ ... History Version Date Highlights
+2 1 0 2026 12 17 Added a choice between TradeCraft and EllesmereUI for who styles the Professions window's recipe rows asked the first time the window opens with EllesmereUI's profession restyle installed Added Add to shopping list and Add to tracker to a recipe row's right click menu and renamed the Shopping list and Track buttons to the same words Made reagent prices show in coins on the badges the item tooltip and the Recipe tree's Cost rows with an AH mark on a gathered reagent's auction price and let a source's waypoint go to TomTom TradeCraft's arrow or chat Added a minimize mark that folds the shopping list the tracker and the floating Recipe tree to their title bar and a fade for every window under Settings General Window Fixed recipe rows not selecting on click the skill up prefix showing the game's tooltip instead of TradeCraft's and recipe names drawing white until the pointer crossed them instead of in their difficulty color

```

## WhatGroup

```diff
@@ ... https://img.shields.io/badge/License-MIT-orange Standard https://img.shields.io/badge/Ka0s-WoW_Addon_Standard-yellow Tests
-https://img.shields.io/badge/Tests-1202/1202_passing-green
+https://img.shields.io/badge/Tests-1209/1209_passing-green
@@ ... and the popup once
+with an amber preview strip on the popup
@@ ... fade in and out
+and the skin window fades in
@@ ... Version Date Highlights 2
+1 0 2026 12 17 Added a Window tab to the General page The popup now fades in when it opens and the tab turns the fade off or sets its in and out times which the debug console and the skin picker follow too A long group title or instance path now ends at the popup's right edge on one line instead of running past it and wg test long shows the longest sample so you can check it Added an amber PREVIEW strip to the popup for wg test notify and the Test notification button Right click it to end the preview Added a minimize mark to the debug console's title bar Fixed the skin picker's preview ending at once when Reset all settings offered the picker again 2

```
