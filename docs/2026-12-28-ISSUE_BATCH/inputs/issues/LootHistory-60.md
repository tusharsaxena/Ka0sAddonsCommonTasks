# 60 Holdings gold broker (LDB) with a gold summary tooltip, and a gold tracker window (Accountant-style) (OPEN)

## Request

Two related pieces, reported by the owner on 2026-12-25. **This needs a brainstorming session before any build**, with mockups for the visual choices.

### 1. A holdings broker (LDB) that shows gold

A LibDataBroker data object for holdings. Its broker text is the account's gold, and its tooltip is a gold summary in the style of the owner's reference screenshot (another addon's "Gold information" tooltip). From that reference:

- **Header:** the scope, e.g. *All Realms / All factions*.
- **Per character:** name in class color, faction mark, gold.
- **Account Bank (warband) gold.**
- **Totals:** total gold per faction; total plus the account bank.
- **Profits for this character:** Session, Today, Yesterday, This Week, Last Week, This month, Last month. Each row has a green up arrow or red down arrow and an amount.
- **Profits for all characters:** the same periods.
- **A hint footer:** for example, left-click opens something, right-click opens the options menu, and right-click on a character row removes that entry.

### 2. A gold tracker window

A separate window that brings together holdings, profit and loss, and related figures, along the lines of the Accountant addon. For example:

- income and expenses by source (loot, vendor, auction house, mail, quests, repairs, trainers, transfers to alts) per period;
- per-character and account totals;
- a history over time.

## What LootHistory already has to build on

- **Gold per holder, account-wide:** `db.global.holdings[holder].money`, the warband holder included (`modules/Holdings.lua`, `Holdings:ApplyMoney`). It's read through the public holdings API (`modules/HoldingsAPI.lua`).
- **The daily rollup:** every total change is closed into `NS.Rollup` (`noteClose(holder, "g", ...)`). That is the raw material for Today, Yesterday, week and month deltas without a new store.
- **The gains and losses ledger:** by reason, by character and by kind (`modules/AnalyticsLedger.lua`, Insights tab). That is the raw material for the profit and loss breakdown and for the window's by-source view.
- **The launcher:** `core/LauncherSetup.lua` already registers one LibKa0s-Launcher object, a minimap button plus a broker. A second, holdings-only broker would be a new data object beside it, or a mode of the existing one. That's a design question.

## Questions for the brainstorm

- **Broker:** a new broker, or the existing launcher's text and tooltip? What it shows by default: account total, this character, or a choice.
- **Profit definition:** the change in gold held, as in the reference, or the ledger's attributed income minus expenses? How each treats transfers between own characters and the warband bank, which shouldn't count as profit.
- **Session start:** login, or the last `/reload`. Where the week starts: the server reset day or Monday.
- **Scope:** the realm, faction and character filters in both pieces. How Forever (no warband bank) and Retail differ.
- **Window:** whether it's a new standalone window or a tab in the existing browser (Holdings or Insights). Which Accountant features are in scope (by-source income and expense tables, periods, per-character), and which are out.
- **Removing a character entry**, as in the reference footer: whether it lives in the tooltip, in the window, or both.
- **Performance:** the tooltip and broker text must read cached totals, never walk the ledger on hover.

## Done when

The brainstorm's design is approved, with mockups. This issue is then split into build items: broker, tooltip, window, smoke rows.



