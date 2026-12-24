# Drag Gallery

Build a gallery for Fourteen Stems, a fictional flower photographer. Fourteen photos lie on a table that is much larger than the screen. The visitor starts in the middle, at the headline, and drags the table to find the rest.

## Composition

The table is about 2600 by 1520 pixels and fills the whole section. The headline sits in its middle with photos around it on all sides, in three shapes and several sizes, with no overlaps and uneven gaps. A slim bar under the table has a short hint, a button back to the middle and the credit. On phones the same table is drawn at 62% of its size.

## Art direction

A dusty pink field with dark wine text. Half of the photos have black backgrounds and half have bright ones, and they are mixed so that neither side of the table feels heavy. Set the headline in Young Serif and everything else in Karla. Photos have square corners, no frames and no shadows.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#eab3bc` bg (page background, fills, text)
- `#430c1c` ink (text, hover, fills)
- `#672d3a` soft (text, lines, hover)
- `#9b747a` wait (fills)
- `#430c1c` focus (focus ring)

**Type and sizes**

- Largest words ("Go on, look around") at 1440px wide: Young Serif, 104px, weight 400, line height 0.96, letter spacing -0.04em. At 390px wide: 64.5px.
- Body text: Karla, 15px, weight 400, line height 1.2, letter spacing 0, in `#430c1c`.
- Main button "Back to the middle": 48px tall, corners 24px, side padding 24px, 17px at weight 600, `#eab3bc` on `#430c1c`.

## Interaction

The table is a normal scroll area in both directions, so touch, wheels and trackpads work without help. A mouse can also drag it, one to one, and it glides on for a moment after letting go. Pressing a flower brings it to the middle, grows it by a fifth and fades the others. Pressing it again or dragging away brings them back.

## Accessibility and fallbacks

The scroll area can take focus and moves with the arrow keys. Each photo is a button named after its flower, and focusing one scrolls it into view. Touch scrolling passes on to the page at the edges. Reduced motion jumps without gliding. With scripting off, the table can still be scrolled.

## Content

Headline: "Go on, look around." Fourteen photos of single flowers and small bunches. Name only the flowers you are sure of and describe the rest by colour. Credit the photographer beside each photo.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Young Serif and Karla come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `dg` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The table opens with the headline in the middle.
- Dragging never presses a photo by accident.
- A pressed flower ends up in the middle, except near the edges of the table.
- The page still scrolls on a phone from the edges of the table.
- No photos overlap at any size.
