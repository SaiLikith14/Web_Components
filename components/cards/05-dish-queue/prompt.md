# Dish Queue

Build a full-screen menu carousel for Nightjar Kitchen, a fictional restaurant. One dish fills the whole section. The next three wait as small cards in the lower right corner, and choosing one makes that card grow out of its place until it is the new background.

## Composition

The photo covers the full section, at least one screen high. The headline sits top left. The dish name, very large, one sentence with the price and one solid button to book a table sit bottom left. Bottom right holds three waiting cards of 156 by 216px, with a count and two round arrow buttons under them. The photo credits run along the bottom. Below 900px everything stacks: the photo fills the top 60% and fades into black, with the name, the booking button, the three cards in one row and the arrows beneath it.

## Art direction

Near-black and warm cream only, so the food has the colour. Set dish names in Bodoni Moda at weight 500, tight and large, and everything else in Jost. Use close, low-lit food photos with dark surroundings. Lay the same dark fade over every photo, strongest at the left and the bottom, so text reads the same on each.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#0a0705` black (page background, fills, hover)
- `#f5eee0` cream (text, focus ring, hover)
- `#d6ccbc` soft (text)
- `#f6efe0 at 55%` line (lines)
- `#050302 at 88%` shade (fills)
- `#060402 at 50%` half (fills)
- `#000000 at 0%` clear (fills)

**Type and sizes**

- Largest words ("Red fruit and sorbet") at 1440px wide: Bodoni Moda, 111px, weight 500, line height 0.96, letter spacing -0.035em. At 390px wide: 48px.
- Body text: Jost, 20px, weight 400, line height 1.45, letter spacing 0, in `#d6ccbc`.

## Interaction

When a waiting card is chosen, place the new photo as a full-size layer, cut it with `clip-path` to the exact position of the card, and scale the photo to match. Then animate both to full size over 900ms. The old name lifts away and the new one rises in after it, and the other cards move up one place. Going back wipes the current photo away to show the previous dish beneath. Arrow keys and sideways swipes work too. Ignore new input until a change has finished, and wait for the photo to be decoded before moving.

## Accessibility and fallbacks

Waiting cards are buttons labelled "Show" and the dish name. The dish name and sentence are a polite live region. Focus stays in the row of cards after a choice. With reduced motion the dish changes at once. Without scripting, the section is a readable grid of all six dishes with the booking button. A photo that fails to load is tried twice more over black.

## Content

Headline: "Tonight at Nightjar Kitchen". It is plain text and wraps by itself. Six dishes, each with a two or three word name, one plain sentence and a sample price. The list in the page is the only place to change them: photo, name, sentence and price, with `data-at` for the part of the photo to keep in view. One link books a table for them all. Rooms, trips or cakes work as well. Say that it is a sample menu, and credit every photographer with links to their Unsplash profile and to Unsplash.

## Dependencies

Plain HTML, CSS and JavaScript in one file. The fonts come from Google Fonts and the photos are linked from `images.unsplash.com` at a sensible size. No carousel library is needed.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React, keep pointer tracking in refs, not state, and remove listeners and observers on unmount.

## Acceptance checks

- The growing photo starts exactly where the small card was.
- Only one background layer is left after each change.
- Fast repeated clicks never break the order.
- Text reads clearly over all six photos.
- The booking button is always in the same place, whatever dish is shown.
- The whole section fits one screen at 1280 by 800 and 390 by 844.
