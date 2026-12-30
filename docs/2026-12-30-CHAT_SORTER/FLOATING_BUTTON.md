# Floating button (D23, item CS-FLOAT)

**Status: all three are built (D24); waiting for the owner to pick the picture.** Mockups with the gallery and the settings: `inputs/mockups-round3/index.html`.

Three independent elements: a ring and a ticker, on by default, and a tag stack, off by default. Each has its own switch, position and settings:

| Element | On | Its own settings |
|---|---|---|
| Ring | yes | show the number, wave when an ad arrives, latest ads on hover (0, 3, 5) |
| Ticker | yes | width, show the player name, keep an ad for (3 s, 5 s, until the next) |
| Tag stack | no | most rows (3 to 6), order (busiest first, newest first, tag order) |

Each also has: size, opacity, lock in place, fade when quiet (on), hide in combat (off), hide in instances (on). Shared: the picture, which tags count, the alert dots.
The right-click menu of an element can turn it off. The picture ships as TGA; one from game-icons.net is credited in the README's Credits (CC BY 3.0).

The same in every design: left-click toggles the board and clears the count of new ads; right-click opens the minimap button's menu; drag moves it, with a lock; alert dots
share the kinds, colors and switches of `NS.Notify` and open the notification list; it fades when quiet; no movement in combat, and settings to hide it in combat and in
instances; settings for on or off, size, opacity, lock, fading and which tags count. Never a protected frame, never shown or hidden through one.
