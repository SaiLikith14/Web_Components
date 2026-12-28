# Tilt Card

Build one large product card for Hum One, a fictional pair of headphones. The card leans toward the pointer like a sheet of thick board. The product name is set as wide as the card and seems to stand behind the headphones.

## Composition

The card takes up most of the screen: up to 1240px wide and about 72% of the height. The heading is at the top left, the price at the top right, the two views at the bottom left and the button at the bottom right. The giant word crosses the middle. Three plain facts and the credit line sit under the card. On phones the card is 4:5, and the views and the button share the bottom edge.

## Art direction

A near-black page with one bright yellow card, the yellow of the backdrop in the photo. The giant word is a deeper yellow. The photo lies on top of it with `mix-blend-mode: multiply`, so its yellow lets the word through and the black headphones cover it. Use Anybody at full width and weight 900 for the word, and Rethink Sans for the rest. No shine, glow or gradient.

## Interaction

The card follows the pointer with a short lag, up to 7 degrees on each axis, and returns to flat when the pointer leaves. The word, the photo and the controls move by different amounts, which gives the depth. The view switch wipes from one photo to the other. After the first press the button gives way to a small counter with minus and plus, and a link to check out with the total. Taking the last pair out brings the button back.

## Accessibility and fallbacks

The views are native radio buttons. The counter buttons have names, the count is a status region, and focus moves with the control that replaces another. The giant word is decoration, so it is hidden from screen readers, and the heading carries the name. Touch can tilt the card by dragging sideways, and the page still scrolls. Reduced motion keeps the card flat. With scripting off, the card is complete and still, with a link to check out.

## Content

Heading: "Hum One, headphones for thinking." It is plain text and wraps by itself. A sample price, typed once, two views named "Standing" and "Lying down", and three sample facts: battery hours, weight and charging port. For your own product, use a photo with a plain bright backdrop, give `--tc-card` that colour, and keep the giant word to three or four letters. Credit the photographer.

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
- Anything added can be taken out again.
