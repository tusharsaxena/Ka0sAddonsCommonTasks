# ForeverDB: MergeNamedObjects can report a thin sample over a well-recorded one

When objects share a name, `fold` in `ForeverDBSources.lua` keeps the highest chance of the parts with that part's own `seen` and `looted`. A chest seen a few times with a high chance therefore speaks for one recorded many times.

Consider pooling the samples, or preferring the part with the larger sample.
