# Tilt Card

Build one large product card for Hum One, a fictional pair of headphones. The card leans toward the pointer like a sheet of thick board. The product name is set as wide as the card and seems to stand behind the headphones.

## Composition

The card takes up most of the screen: up to 1240px wide and about 72% of the height. The heading is at the top left, the price at the top right, the two views at the bottom left and the button at the bottom right. The giant word crosses the middle. Three plain facts and the credit line sit under the card. On phones the card is 4:5, and the views and the button share the bottom edge.

## Art direction

A near-black page with one bright yellow card, the yellow of the backdrop in the photo. The giant word is a deeper yellow. The photo lies on top of it with `mix-blend-mode: multiply`, so its yellow lets the word through and the black headphones cover it. Use Anybody at full width and weight 900 for the word, and Rethink Sans for the rest. No shine, glow or gradient.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#0f0d08` bg (page background, fills)
- `#f8f5ea` ink (text, hover)
- `#b6b1a3` soft (text)
- `#ffd302` card (fills)
- `#ed9f00` word (text)
- `#130f06` dark (text, shadow, focus ring)
- `#ffd302` focus (focus ring)

**Type and sizes**

- Largest words ("Hum One, headphones for thinking") at 1440px wide: Rethink Sans, 42.1px, weight 700, line height 1, letter spacing -0.045em. At 390px wide: 28px.
- Body text: Rethink Sans, 14px, weight 400, line height 1.45, letter spacing 0, in `#b6b1a3`.
- Main button "Add to bag": 60px tall, corners 12px, side padding 32px, 19px at weight 700, `#f8f5ea` on `#130f06`. Full width on phones.

## Interaction

The card follows the pointer with a short lag, up to 7 degrees on each axis, and returns to flat when the pointer leaves. The word, the photo and the controls move by different amounts, which gives the depth. The view switch wipes from one photo to the other. The button counts what is in the bag.

## Accessibility and fallbacks

The views are native radio buttons. The button says what it adds, and the count is a status region. The giant word is decoration, so it is hidden from screen readers, and the heading carries the name. Touch can tilt the card by dragging sideways, and the page still scrolls. Reduced motion keeps the card flat. With scripting off, the card is complete and still.

## Content

Heading: "Hum One, headphones for thinking." A sample price, two views named "Standing" and "Lying down", and three sample facts: battery hours, weight and charging port. Credit the photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Anybody and Rethink Sans come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `tc` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The word is hidden behind the headphones in both views.
- All text stays sharp and readable while the card is tilted.
- The tilt never goes over 7 degrees.
- The card returns to flat when the pointer leaves.
- The headphones are not cut off on a phone.
