# 168 Composed settings rows emit 'Default: <value>.' in their tooltips (options-ui-§32, standard v2.138.0) (OPEN)

Standard v2.138.0, options-ui-§32: every row's tooltip states its default as `Default: <value>.`, placed before the fixed tails (Needs, then Multiplied, then `Applies after a /reload.`). A composed row's default sentence comes from the LibKa0s release that adds it. Hosts never patch those rows, and a gap there is filed on LibKa0s (options-ui-§32).

**Owed:** the library's composers have to emit the default sentence. That covers `OptionsCompose*` (Master controls, font groups, the Window tab, call-out, waypoint arrow, verdict and the others), in the right place in the tail order, and from the same default table the row's getter uses, so the two can't drift apart. This needs tests per composer, a minor bump per major, and a smoke row.

Until it ships, `/dev-copilot:wow-settings-review` files every composed row's missing default as a LibKa0s finding, not a host finding. KickCD's panel review is the first to hit this.



