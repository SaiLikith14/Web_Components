# Bento Hero

Build a bento hero for Kestrel, a fictional bank account. The whole first screen is a grid of five flat tiles. The largest one holds the headline. Two others are working pieces of the app, so visitors try the bank before they read about it. The last two are a photo and one plain fact, which any business can fill in a minute.

## Composition

The tiles fill the screen with 12px gaps and a slim top row above. The first row has the headline tile, seven columns of twelve, and the bill splitter, five columns. The second row has the photo, four columns, the week of spending, five columns, and the fact, three columns. A small line with the sample note and the credit closes the page. On tablets the headline takes a full row and the others pair up. On phones every tile is full width, with the headline first.

## Art direction

White page, and flat tiles: coral, sky, stone and lemon, with a photo in deep green and red between them. All text is near-black ink. Set everything in Figtree, 800 for the headline and the numbers. Tiles have 24px corners and no borders, shadows or inner boxes. The photo fills its tile to the edges and has no words on it.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fcfeff` bg (page background, fills)
- `#11161f` ink (text, fills, lines)
- `#f6f9fb` white (text, hover)
- `#ff7e66` coral (fills)
- `#96d8f8` sky (fills)
- `#e8e6e0` stone (fills)
- `#f6e55c` lemon (fills)
- `#bbb7ad` bar (fills)
- `#424853` dim (text, hover)
- `#11161f` focus (focus ring)

**Type and sizes**

- Largest words ("$28.00") at 1440px wide: Figtree, 105px, weight 800, line height 0.95, letter spacing -0.055em. At 390px wide: 60.5px.
- Body text: Figtree, 19px, weight 500, line height 1.35, letter spacing 0, in `#11161f`.
- Main button "Open an account": 56px tall, corners 28px, side padding 28px, 18px at weight 600, `#f6f9fb` on `#11161f`. Full width on phones.

## Interaction

The splitter takes an amount and a number of people from 2 to 12 and shows the share to the cent. The week shows seven bars, and choosing a day shows its total.

## Accessibility and fallbacks

Both tools use native inputs or buttons with visible labels. Bars are radio buttons with the day and amount spoken, so arrow keys move along the week. Results are status text. Reduced motion removes the short scale changes. With scripting off, every tile shows a finished sample.

## Content

Headline: "Money with nothing to hide." Sentence: "One account, no small print, and tools you can try right here." Button: "Open an account". Fact: "$0 a month, and nothing to read twice." All figures are samples. Every total must be worked out from the sample list, never typed in. To use your own words, type over the heading and the fact, and swap the photo for any photo of your place, product or people: it is a plain image that fills its tile. The seven amounts stand in the HTML, one for each day. A tool that does not suit you can be replaced by a second photo or fact without touching the rest.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Figtree comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `bh` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Shares multiplied by people are never less than the bill.
- The week total equals the sum of its seven days.
- Another photo fills its tile without any change to the CSS.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- No tile contains another box.
