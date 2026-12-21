# Blackjack

A one- or two-hand blackjack table that teaches Hi-Lo card counting. It is a single web page with no build step: open `index.html` in a browser.

## Playing

- Play one or two hands per round. Tap a betting circle to choose which hand gets your chips.
- Chips: $1, $5, $10, $25, $50, $100, $500 and $1,000. You start with $10,000 in play money.
- Hit, stand, double, split and insurance. Each hand can be split once, and you can double after a split. Split aces get one card each.
- Blackjack pays 3 to 2. The dealer checks for blackjack with an ace or a ten showing.
- Keyboard: `H` hit, `S` stand, `D` double, `P` split, `Enter` deal.

## Learning to count

- **Learn mode** shows each card's Hi-Lo value, the running count, decks left, true count and a suggested bet.
- **Quiz mode** hides the count and asks for it after each round.
- **Hidden mode** hides the count until you tap it.
- **Drill** flashes cards at three speeds, or practises converting a running count to a true count.
- **Show me the best play** explains the right move, including the common plays that change with the count in Learn mode.

Settings cover the number of decks (1, 2, 6 or 8), the dealer's soft 17 rule, betting unit, deal speed and sound. The bankroll, bets, settings and progress are saved in the browser.

Strategy advice uses the multi-deck, double-after-split tables. Ideal play for one or two decks differs in a few spots.

## Files

- `index.html`: the whole game. The rules and strategy are in the `engine` script block.
- `tests/engine.test.js`: checks for hand totals, payouts, counting and strategy. Run `node tests/engine.test.js`.

Fonts load from Google Fonts, and the page falls back to system fonts offline.
