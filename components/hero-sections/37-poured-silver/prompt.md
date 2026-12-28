# Poured Silver

Build a hero for Argent and Daughters, a fictional family of silversmiths. The headline is a pool of molten silver in the shape of heavy handwriting. It reflects a studio with soft lamps, moves slightly, and merges with loose drops that the visitor can push around. Beside it, a ring of the same silver holds one round photo of the work.

## Composition

The headline is very large and takes the left two thirds, in two to four lines. At its right stands a round photo in a thick poured ring. The name is top left. The sentence is bottom left, with the melt control and the button bottom right. On phones the headline has three to five lines and the photo stands under it.

## Art direction

One hot orange from edge to edge, like metal in a furnace, and bright silver. The silver mirrors white lamps above, a dark horizon, and the orange below. Text is near black. Oleo Script Bold for the headline, Questrial for the rest.

## Interaction

Loose drops follow the pointer on springs, stretch, and flow into the letters when they touch. The surface of the metal ripples near the pointer. "Melt it" lets the letters sag and drip for a moment, and then they flow back into shape.

## Accessibility and fallbacks

The headline is a real h1 and the canvas is hidden from screen readers. The melt control is a button. The drawing stops when the drops have come to rest. Reduced motion shows the finished word, without drops that move. Without WebGL the headline is near white on orange.

## Content

To use your own words, type plain text over the heading in the HTML: the script splits it into even lines and shrinks it only when it has to, and hand-made lines can be kept by wrapping each one in a span. The photo is an ordinary img, cropped to a circle: swap it for one clear picture of your product, with the product in the middle. Sample headline: "Poured by hand." Sentence: "Rings and cups cast in our own small foundry since we could lift the ladle." Button: "See the silver". Say that it is a sample shop and credit the photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Oleo Script and Questrial come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ps` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The metal looks smooth and round, with no hard steps.
- Drops join the letters with a soft neck, and snap off again.
- The photo sits inside the silver ring with no gap, at every screen size.
- The orange page is mirrored in the lower edges.
- The word can be read at rest and two seconds after melting.
- The headline, sentence and button are visible at 1280 by 800.
