# Tests: the skin picker case fails when the suite runs in 3 shards

`lua tests/run.lua --jobs 3` fails one case: "Skin picker: it shows after login, from addon:OnEnable's idle job, never in the login frame" (expected 1, got 0). With 5 shards every case passes. The case seems to depend on which suites run before it in the same shard.
