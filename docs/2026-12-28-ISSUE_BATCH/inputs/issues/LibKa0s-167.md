# 167 Tool window scale: one collection-wide setting for the library's tool windows (settings coverage SC-7, later) (OPEN)

From the LibKa0s settings coverage report (`docs/settings-coverage/2026-12-24/`, gap **SC-7**). The owner ruled it **later** on 2026-12-24.

The library's tool windows have no scale control: the debug console, copy, export, perf, sim and icon browser windows. Their size follows only the client's UI scale. A player who shrinks or grows a HUD with *Master scale* still gets full-size tool windows.

**Owed:** a collection-wide *Tool window scale* design. It has to cover:
- how it combines with *Master scale* and the client's UI scale;
- where the row sits (the Window tab is the likely place);
- one stored value per addon or one per installation;
- the default 1.0, which keeps today's size (options-ui-§26).

Then build it in LibKa0s and let addons pick it up when they re-vendor.



