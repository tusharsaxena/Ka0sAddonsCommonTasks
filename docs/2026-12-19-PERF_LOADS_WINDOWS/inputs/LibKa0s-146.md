# LibKa0s#146: ForeverDB vendorInfo reads vendx.s (the purchase stack) as a stock limit

## Summary

`LibKa0s-ForeverDB-1.0`'s ItemSources `vendorInfo` (minor 5, `ForeverDB.lua` `vendorsFor`, around line 484) reads `vendx[npc][item].s` as the vendor's **stock limit**. In ForeverDB's data `s` is the **purchase stack**, not a limit:

- Shipped rows carry `s = 200` on arrows (2512, 2516, 2519) and `s = 5` on water (159).
- `vp[npc][item]` is `{ price, stack }`, for example `[2516] = {10, 200}`.
- ForeverDB_Collector records each merchant row as `{ price, stack, limit }` from `GetMerchantItemInfo`, and the limit goes only into `vlim[npc][item] = { count, restockSeconds }`.

So every vendor row that has an `s` comes back as `limited = true, stock = <stack size>`.

Found while verifying a review finding in the NPC Search run (ItemSearch#10, CommonTasks `docs/2026-12-18-NPC_SEARCH`). The new `ForeverDBCreatures` `VendorItems` (v1.136.0) already reads this correctly: stack from `vendx.s`, then `vp[2]`, and the limit from `vlim` only. The v1.136.0 docs (`docs/api/ForeverDB/version-7.1-docs.md`) record the `vendorInfo` misread as a known limitation.

## Impact

- **TradeCraft:** `modules/Classify.lua` `unlimitedVendor` treats a vendor as unlimited only when `vendorInfo` says `limited == false`. A vendor that sells an item in stacks therefore counts as limited, and the source category can come out wrong.
- **Any future consumer of `vendorInfo.stock`** gets the stack size as a stock count.

## Fix

- Take `limited`, `stock` and `restock` from `vlim[npc][item]`. Expose `vendx.s` (else `vp[2]`) as `stack`.
- This needs a ForeverDB minor bump, a kit fixture update (the mock's comments still call `s` stock), and a TradeCraft check and re-vendor.

