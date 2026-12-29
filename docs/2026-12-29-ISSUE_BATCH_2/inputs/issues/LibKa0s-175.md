# Verdict: debug text is built even when the host's logging is off

## What

`LibKa0s-Verdict-1.0`'s `methods:Debug` (`LibKa0s/Verdict.lua:224`, v1.147.0) formats its line whenever the host passed a `debug` function. It never asks whether the host's logging is on, so the text is built and thrown away while logging is off. `DebugOnce` goes through the same path.

It runs on each changed gear snapshot, each full item cache and each finished score retry, so the cost is small. The debug-logging rules still ask for no text to be built while logging is off.

## Proposal

Ask the host first, as `LibKa0s/Schema.lua` already does with its optional `debugEnabled` function: when the host passes one and it answers false, return before formatting. A host that passes none behaves as today.

Found by Search Master's debug coverage check of 2026-12-28 (DC-16).

## Done when

- [ ] With the host's logging off, no verdict debug line is formatted, and a test shows it
- [ ] A host without `debugEnabled` still gets its lines

