# One Day Bento

Build a feature section for Slowday, a fictional day spa by a lake. It is a grid of tiles, but the tiles are not separate pictures: the tall white one shows the visitor's own day, and the tiles beside it change that day at once. The last tile says when the day ends and books it. Visitors plan a day before they know they are doing it.

## Composition

Three columns with 12px gaps. The left one holds the headline and one sentence on the page colour, a photo tile that takes the height that is left, and the tile for time between things. The tall day tile fills the middle column from top to bottom. The right one holds arrival, lunch and the result, with the main button. On tablets the right column becomes a row under the other two. On phones the order is headline, photo, day, choices, result.

## Art direction

Strong cobalt page, tiles in a slightly lighter blue with near-white text, and the day in white with cobalt text. Reddit Sans, 800 for the headline and the result, 500 for the rest. Things to do are solid cobalt blocks; free time is pale with a dashed outline. The photo is the only other colour. Tiles have 20px corners, no borders, shadows or inner cards. The main button is solid white.

## Interaction

Arrival is one of three times. The time between things can be 0, 10 or 20 minutes. Lunch is on or off. Every change moves each block to its new place in 450ms. The time before the first block and after the last one is shown as free time, so the day is always full. The result tile gives the time the last block ends. If the list is longer than the day, the day grows.

## Accessibility and fallbacks

Arrival and time between are radio groups, lunch is a switch, and all work with the keyboard. The day is an ordered list with the start of each block written out. The result is status text. Reduced motion moves the blocks at once. With scripting off, the plain list of the day, the photo and the button remain.

## Content

Headline: "Give the day its edges back." Six sample things to do, each with a name and a length in minutes. Button: "Book this day". To make it yours, type over the headline and the sentences in the HTML, change the img, and write your own list: one li for each thing, with its length in data-len. The opening hours and lunch are attributes on the list. Start times are worked out, never typed. It works for a workshop, an open day at a school, a guided tour, a conference or a clinic visit.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Reddit Sans comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ob` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- No two blocks ever overlap.
- Nothing is placed in the lunch hour when lunch is on.
- The time between blocks is at least the chosen one.
- The time in the result tile equals the end of the last block.
- The day tile is full when the page opens.
- A longer or shorter list still fits the tile.
- The booking button is in view without scrolling at 1280 by 800.
