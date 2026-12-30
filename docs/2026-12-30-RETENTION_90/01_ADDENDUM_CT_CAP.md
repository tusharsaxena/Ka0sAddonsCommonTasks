# Addendum: CombatTrail's fight cap counts only fights that hold no best (CT-02)

Owner ruling, 2026-12-30: yes to `history.maxFights` counting only the fights that hold no best.

**Why.** Bests are exempt from the purge, and the cap counted them. The owner's store held 1,932 fights on 1,905
boards against a cap of 500, so every purge removed nearly every fight that was not a best, whatever
`history.days` said, and 90 days would have changed nothing.

**What.** With **Never purge a fight that holds a best** on, the cap keeps the newest `maxFights` fights that
hold no best, and every best beside them. With it off nothing is exempt, so the cap counts every fight, as
before. 0 is still no cap. The default stays 500. No schema step: no stored value changes meaning for a player
under the cap. The setting's label or tooltip says what is counted.

**Cost.** At most 500 more stored fights for a player already over the cap; the sequence limit
(`sequence.store.fights`) is untouched.
