# Drag Gallery

Build a shop gallery for Fourteen Stems, a fictional flower photographer who sells prints. Fourteen photos lie on a table that is much larger than the screen. The visitor starts in the middle, at the headline, drags the table to find the rest and orders a print.

## Composition

The table is 2600 by 1520 units and fills the section. One unit is a thousand and fiftieth of the screen height, so the photos around the headline are seen almost whole. The headline and one sentence sit in the middle with photos on all sides, in three shapes and several sizes, with no overlaps and uneven gaps. A bar under the table holds a small map with a count, the name and price of the chosen print, a quiet button back to the middle and one solid link. On phones a unit is 0.62 pixels and the bar has two rows.

## Art direction

A dusty pink field with dark wine text. Half of the photos have black backgrounds and half have bright ones, and they are mixed so that neither side of the table feels heavy. Set the headline in Young Serif and everything else in Karla. Photos have square corners, no frames and no shadows. On the map a photo is an outline, and solid once it has been seen.

## Interaction

The table is a normal scroll area in both directions, so touch, wheels and trackpads work without help. A mouse can also drag it, one to one, and it glides on for a moment after letting go. Pressing a flower brings it to the middle, grows it by almost half and fades the others; the bar then shows its name and price and the link changes from "See all prints" to "Order this print". Pressing it again, dragging away or Escape brings the rest back. The map marks every photo that has been on screen, shows where you are, and a press on it jumps there.

## Accessibility and fallbacks

The scroll area can take focus and moves with the arrow keys. Each photo is a button named after its flower, and focusing one scrolls it into view. Each caption is a real link to that print. The map is an extra for the pointer and hidden from screen readers. Touch scrolling passes on to the page at the edges. Reduced motion jumps without gliding. With scripting off, the table can still be scrolled and every print has its link.

## Content

Headline: "Go on, look around." It is plain text: type your own, it is split into even lines and shrinks only when it has to. Fourteen photos, each a `figure` with an image, a name, a price and a link; change those and the bar and the map follow. Place a photo with `--x`, `--y`, `--w` and `--r`. It works as well for paintings, rooms, dishes or tattoos. Say that prints and prices are samples, and credit the photographer beside each photo.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Young Serif and Karla come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `dg` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The table opens with the headline in the middle.
- The map and the count agree with what has been on screen.
- The link in the bar always belongs to the chosen print.
- Dragging never presses a photo by accident.
- The page still scrolls on a phone from the edges of the table.
- No photos overlap at any size.
