# Flip Cards

Build a set of eight flip cards about birds. The front is a portrait photo with nothing written on it. The back has the name of the bird, its size, where it lives and one true fact. It works as a small quiz: guess first, then turn the card.

## Composition

A headline on the left and one button on the right, then four columns by two rows of cards at 3:4. The back has the name set large at the top, the fact in the middle, and size and place at the bottom. Text is aligned left. On phones there are two columns, and the back drops the place to stay readable.

## Art direction

A dusk blue field, so the bright photos stand out. Each back is one flat colour taken from its bird: puffin orange, robin rust, cardinal red, bee-eater teal, kingfisher blue, owl sand, toucan yellow and slate grey. Set everything in Albert Sans, 800 for names. Corners are 14px. No borders and no icons.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#1e3751` bg (page background, fills)
- `#eff6fb` ink (text, lines, hover)
- `#becdda` soft (text)
- `#07121e` dark (hover, fills, text)
- `#fd923e` puffin
- `#e68a58` robin
- `#f75e51` cardinal
- `#4dc8ba` beeeater
- `#5fb8f2` kingfisher
- `#dec7a7` barn
- `#f4dc4b` toucan
- `#b7bfc7` grey
- `#eff6fb` focus (focus ring)

**Type and sizes**

- Largest words ("Do you know these eight?") at 1440px wide: Albert Sans, 76px, weight 800, line height 0.96, letter spacing -0.05em. At 390px wide: 40px.
- Body text: Albert Sans, 14px, weight 400, line height 1.45, letter spacing 0, in `#becdda`.

## Interaction

A card turns with `rotateY` in half a second. The button in the head turns the whole set one after another, 40 milliseconds apart, and then offers to turn it back. Pointing at a card leans it by 8 degrees to show that it can turn.

## Accessibility and fallbacks

Each card has one button that covers it, with `aria-expanded` and a label that never gives away the answer. The back is hidden from everyone until it is turned. Reduced motion swaps the sides at once. With scripting off, the name and fact are printed under each photo.

## Content

Headline: "Do you know these eight?" Eight species with true and general facts: size, region and one sentence. Credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Albert Sans comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `fc` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The back can never be read or tabbed to before the card is turned.
- All cards can be turned at once and back.
- Every fact is true.
- Text on every back reaches 4.5 to 1.
- Backs stay readable at 320px.
