# Pool Floor

Build a hero for Lido Forty, a fictional outdoor swimming pool. The visitor looks straight down into sunny water, and the headline is laid in mosaic tiles on the pool floor. The water is a real ripple simulation that bends everything beneath it. Another business can lay its own picture on the floor in place of the tiles.

## Composition

The pool fills the upper three quarters from edge to edge, and the headline fills the pool in two or three lines. Below it runs the flat pool deck, which carries the sentence, the controls and the button in one row. On phones the headline has two to five lines.

## Art direction

Bright turquoise water, deep navy letters, a pale stone deck, and one coral button like a swim cap. Small square tiles with light grout, each a slightly different shade. Moving nets of sunlight lie over the floor. Alfa Slab One for the letters, Mukta for the rest.

## Interaction

The pointer leaves a wake. Rings spread, bounce off the edges and cross each other. A tap drops one stone. "Make a splash" drops a big one in the middle. "Calm the water" stops all movement.

## Accessibility and fallbacks

The headline is a real h1 and the canvas is hidden from screen readers. Nothing that must be read depends on the water. Movement can be stopped, and stops off screen. Reduced motion shows still water. Without WebGL the headline is navy on flat turquoise.

## Content

To use your own words, type plain text over the heading in the HTML: the script splits it into even lines and shrinks it only when it has to, and hand-made lines can be kept by wrapping each one in a span. For another floor, take the <img class="pf-floor"> line out of its comment and put in your picture: pebbles, fabric, food, a garden. The tiles disappear, the picture is made a little paler so the dark letters stay readable, and the water moves over it. Sample headline: "Come on in." Sentence: "Forty metres of outdoor pool, heated all winter and open from six." Button: "Book a swim, $8". Say that times and price are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Alfa Slab One and Mukta come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pf` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- A headline of seven words lies whole inside the pool.
- Ripples bend the letters and the tiles together.
- Rings reflect from the edges of the pool.
- The letters are easy to read again within three seconds.
- Calm water stops the drawing.
- The headline, sentence and button are visible at 1280 by 800.
