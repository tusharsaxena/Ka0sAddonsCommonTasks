# ForeverDB: read gathering node kinds from its gnode table

`GatherNodes.lua` is a hand-kept list. ForeverDB's `gnode` table had 152 object ids with a kind, and a skill for most herbs and ores, in the build of 2026-12-27. Reading it at run time could answer kind and skill by object id.

It is not complete yet: that build lacks both Obsidian Chunks and has no skill for several rows. The rows must be read at run time, never copied into the library.
