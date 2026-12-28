# Flip Cards

Build a set of eight flip cards about birds. The front is a portrait photo with only a small "Turn over" label. The back has the name of the bird, its size, where it lives, one true fact and a link to its page. It works as a small quiz: guess first, then turn the card.

## Composition

A headline on the left and one button on the right, then four columns by two rows of cards at 3:4. The back has the name set large at the top, the fact in the middle, then size and place, and a link at the bottom. Text is aligned left. On phones there are two columns, and the back drops the place to stay readable.

## Art direction

A dusk blue field, so the bright photos stand out. Each back is one flat colour taken from its bird: puffin orange, robin rust, cardinal red, bee-eater teal, kingfisher blue, owl sand, toucan yellow and slate grey. Set everything in Albert Sans, 800 for names. Corners are 14px. No borders and no icons.

## Interaction

A card turns with `rotateY` in half a second. The button in the head turns the whole set one after another, 40 milliseconds apart, and then offers to turn it back. A small label on every front says "Turn over", and pointing at a card leans it by 8 degrees.

## Accessibility and fallbacks

Each card has one button that covers it, and leaves the link free once the card is turned. It has `aria-expanded` and a label that never gives away the answer. The back is hidden from everyone until it is turned. Reduced motion swaps the sides at once. With scripting off, the name and fact are printed under each photo.

## Content

Headline: "Do you know these eight?" It is plain text and wraps by itself. Eight species with true and general facts: size, region and one sentence, and a link at the foot of every back to its own page. Any upright photo works on the front, and `--c` sets the colour of the back, so the cards can also hold plants, dishes, team members or exam questions. Credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Albert Sans comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `fc` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The back can never be read or tabbed to before the card is turned.
- All cards can be turned at once and back.
- Every card says that it can be turned.
- The link on the back can be pressed without turning the card.
- Every fact is true.
- Text on every back reaches 4.5 to 1.
- Backs stay readable at 320px.
