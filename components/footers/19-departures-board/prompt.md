# Departures Board footer

Build a footer for Interline, a fictional travel magazine, set as a split-flap departures board. Each page of the site is a row: destination, gate and status. The current page reads “Boarding”, the others “On time”, and the one you want people to take “Final call” on bright tiles. Pointing at a row makes its letters clatter before they settle. Below the board stand the address, email, phone and one button. Like a station at night: near-black, warm yellow, mechanical.

## Composition

- Container capped at 1200px and centred.
- Top row: the name and one sentence left, “Your local time” with a five-tile clock right.
- Board: a head row and one row for each link, in three columns from 720px. On phones each row takes two lines: destination, then gate and status.
- Under a rule: address, email and phone left, the solid yellow “Get the next issue” right, then social links and the legal line.

## Art direction

- Near-black field, dark grey tiles with a seam across the middle, warm yellow letters. “Final call” is inverted: yellow tiles, dark letters.
- Chivo Mono for everything on the board, because mono is the material; Chivo for the name and the text.
- The current row has a yellow bar at its left; a hovered row lifts its background and gets the bar too.

## Interaction

- The script splits each text into tiles and keeps the plain text for screen readers. It counts the letters itself: every column is as wide as its longest text, tiles get narrower when room is short, and a name that is still too long wraps onto a second line of tiles.
- Hover with a mouse, or focus, runs the row through a few random letters, tile by tile, before each lands on its own.
- When the board first scrolls into view all rows flip once, one after the other.
- The clock flips only the tiles that changed.

## Accessibility and fallbacks

- Rows are links in `<nav aria-label="Sections">`; tiles are `aria-hidden`, so a link reads “Features 01 Boarding”.
- Instant 2px focus ring inside the row; every target is at least 44px tall.
- Reduced motion: letters are set at once and nothing flips.
- Without JavaScript the rows show as plain yellow mono text in columns, every link works, and the clock shows “--:--”.

## Content

- Your own words: type any names, numbers and statuses in the rows; add or remove rows freely. “Final call” gets its bright tiles from the class `db-flap--alert`. For another trade, change the three column heads, for example Service, Room and Open. Then type over the name, the sentence, the button and the contact details. There is no photo.
- Statuses point the way; they are not live data. Name, address and phone are samples.

## Dependencies

Google Fonts: Chivo Mono (500) and Chivo (400, 600, 800).

## Integrating into an existing codebase

- Plain HTML: paste the footer, the CSS from `:root` down and the script; delete the sample page.
- React or Next.js: a `Flap` component that takes the text and the number of tiles and offers `spin()` through a ref; clear its timers on unmount. Take “Boarding” from the current route.
- Vue: the same with `defineExpose`.
- Keep the tile size in `--db-w` and every selector under `.db`.

## Acceptance checks

- At 390, 768 and 1440px the columns line up and nothing overflows.
- A name of 17 letters fits or wraps; no letter is lost.
- Pointing at Destinations flips only that row and it settles on the right text.
- A screen reader reads each row as one link.
- With reduced motion nothing flips.
- With JavaScript off the board is readable and every link works.
