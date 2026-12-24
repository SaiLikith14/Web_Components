# Bento Hero

Build a bento hero for Kestrel, a fictional bank account. The whole first screen is a grid of five flat colour tiles. The largest one holds the headline. The other four are working pieces of the app, so visitors try the bank before they read about it.

## Composition

The tiles fill the screen with 12px gaps and a slim top row above. The first row has the headline tile, seven columns of twelve, and the bill splitter, five columns. The second row has the card, three columns, the week of spending, five columns, and round-ups, four columns. On tablets the headline takes a full row and the tools pair up. On phones every tile is full width, with the headline first.

## Art direction

White page, and five flat tiles: coral, sky, ink, stone and lemon. All text is near-black ink except on the ink tile. Set everything in Figtree, 800 for the headline and the numbers. Tiles have 24px corners and no borders, shadows or inner boxes. No pictures of phones or bank cards.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fcfeff` bg (page background, fills)
- `#11161f` ink (text, fills, lines)
- `#f6f9fb` white (text, hover)
- `#ff7e66` coral (fills)
- `#96d8f8` sky (fills)
- `#e8e6e0` stone (fills)
- `#f6e55c` lemon (fills, text)
- `#bbb7ad` bar (fills)
- `#424853` dim (hover)
- `#c7dbe4` ice (fills)
- `#11161f` focus (focus ring)

**Type and sizes**

- Largest words ("$28.00") at 1440px wide: Figtree, 105px, weight 800, line height 0.95, letter spacing -0.055em. At 390px wide: 60.5px.
- Body text: Figtree, 19px, weight 500, line height 1.35, letter spacing 0, in `#11161f`.
- Main button "Open an account": 56px tall, corners 28px, side padding 28px, 18px at weight 600, `#f6f9fb` on `#11161f`. Full width on phones.

## Interaction

The splitter takes an amount and a number of people from 2 to 12 and shows the share to the cent. The card tile has one switch: when frozen it fades to a pale tile and says so. The week shows seven bars, and choosing a day shows its total. Round-ups let you choose the next 1, 2 or 5 dollars and add up what six sample purchases would have saved.

## Accessibility and fallbacks

Every tool uses native inputs or buttons with visible labels. Bars are radio buttons with the day and amount spoken, so arrow keys move along the week. Results are status text. Colour is never the only sign that the card is frozen. Reduced motion removes the short scale and colour changes. With scripting off, every tile shows a finished sample.

## Content

Headline: "Money with nothing to hide." Sentence: "One account, no small print, and tools you can try right here." Button: "Open an account". All figures are samples. Every total must be worked out from the sample list, never typed in.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Figtree comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `bh` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Shares multiplied by people are never less than the bill.
- The week total equals the sum of its seven days.
- Round-up savings are correct for 1, 2 and 5 dollars.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- No tile contains another box.
