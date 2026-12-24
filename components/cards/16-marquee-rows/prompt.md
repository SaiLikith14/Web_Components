# Marquee Rows

Build two rows of portraits for Second Walk, a fictional dog rescue. Twelve dogs wait for a home. The rows drift slowly in opposite directions, like a parade, and stop as soon as somebody looks closer.

## Composition

A slim head with a big headline on the left and a pause button on the right. The two rows below run from edge to edge and fill the rest of the screen, six dogs each. The cards are 4:5 photos. The name and age stand under each photo. The second row starts half a card later. On phones the cards are 190px wide.

## Art direction

A white field and black text. The studio backdrops of the photos bring yellow, red, blue, turquoise, pink, orange and green, and neighbours never share a colour. Set the headline in Bagel Fat One and the rest in Nunito Sans. Cards have 20px corners. No borders and no shadows.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fefdf9` bg (page background, fills, hover)
- `#0b0d12` ink (text, lines, hover)
- `#55585e` soft (text)
- `#d4d8de` wait (fills)
- `#0b0d12` focus (focus ring)

**Type and sizes**

- Largest words ("Twelve good dogs") at 1440px wide: Bagel Fat One, 82.6px, weight 400, line height 0.9, letter spacing -0.03em. At 390px wide: 44px.
- Body text: Nunito Sans, 14px, weight 400, line height 1.45, letter spacing 0, in `#55585e`.

## Interaction

Each row moves with a linear `transform` animation, 60 seconds for one round. A row stops while the pointer is over it or a card inside has focus. The pause button stops both and changes to "Move again". The photos do not move on hover. The name gets an underline.

## Accessibility and fallbacks

Moving content can always be paused, as WCAG 2.2.2 asks. The copies that close the loop are hidden from screen readers and from the tab order. Reduced motion replaces the movement with two rows that scroll sideways by hand. With scripting off, the rows also scroll by hand.

## Content

Headline: "Twelve good dogs." Twelve sample names with an age, each with a link. Alt text describes the dog, never a breed you are not sure about. Credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Bagel Fat One and Nunito Sans come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `mr` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The loop has no jump.
- Pausing with the button survives moving the pointer away.
- A focused card is always on the screen.
- Two neighbours never have the same backdrop.
- With reduced motion, nothing moves by itself.
