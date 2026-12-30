# Floating button (D23, item CS-FLOAT)

**Status: approved (D24, D25), ready to build.** Mockups with the gallery and the settings: `inputs/mockups-round3/index.html`.

Three independent elements: a ring and a ticker, on by default, and a tag stack, off by default. Each has its own switch, position and settings:

| Element | On | Its own settings |
|---|---|---|
| Ring | yes | show the number, wave when an ad arrives, latest ads on hover (0, 3, 5) |
| Ticker | yes | width, show the player name, keep an ad for (3 s, 5 s, until the next) |
| Tag stack | no | most rows (3 to 6), order (busiest first, newest first, tag order) |

Each also has: size, opacity, lock in place, fade when quiet (on), hide in combat (off), hide in instances (on). Shared: the picture, which tags count, the alert dots.
The right-click menu of an element can turn it off. 
## The picture (D25)
- **Funnel** by Delapouite, from game-icons.net (CC BY 3.0), credited in the README's Credits. LibKa0s ships it as a white TGA, `media/icons/game-icons/funnel.tga`: take it through the
  library's icon declaration, never as a second copy.
- **Colors come from the skin and follow a skin change at once.** The funnel takes the skin's accent, the disc behind it the window background, the ring's track and the borders the
  border color, the text the text colors. No fixed color, but for the tags' own and the alert kinds', which are the player's settings. The funnel must stand out from its disc in every shipped
  skin: a test walks all skins and asks for a contrast of at least 3 to 1, and falls back to the text color where the accent is too close.
- **Size.** Sharp at every size setting: no more than the TGA's own pixels, snapped to whole pixels. Starting sizes at 100%: ring 56 px across with a 26 px funnel, optically centered (its spout is
  light, so it sits a little low); ticker 28 px high with an 18 px funnel; tag stack header 18 px. The mockup drew them larger. Check them against the minimap button (31 px) so the ring reads as its bigger sibling.

The same in every design: left-click toggles the board and clears the count of new ads; right-click opens the minimap button's menu; drag moves it, with a lock; alert dots
share the kinds, colors and switches of `NS.Notify` and open the notification list; it fades when quiet; no movement in combat, and settings to hide it in combat and in
instances; settings for on or off, size, opacity, lock, fading and which tags count. Never a protected frame, never shown or hidden through one.
