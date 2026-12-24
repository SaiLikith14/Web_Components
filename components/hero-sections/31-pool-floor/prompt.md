# Pool Floor

Build a hero for Lido Forty, a fictional outdoor swimming pool. The visitor looks straight down into sunny water, and the headline is laid in mosaic tiles on the pool floor. The water is a real ripple simulation that bends everything beneath it.

## Composition

The pool fills the upper three quarters from edge to edge, and the headline fills the pool in two lines. Below it runs the flat pool deck, which carries the sentence, the controls and the button in one row. On phones the headline has three lines.

## Art direction

Bright turquoise water, deep navy letters, a pale stone deck, and one coral button like a swim cap. Small square tiles with light grout, each a slightly different shade. Moving nets of sunlight lie over the floor. Alfa Slab One for the letters, Mukta for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#4ed3e1` water (fills)
- `#abecef` tile
- `#003174` letter (text)
- `#f9fbe0` sun
- `#efebe1` deck (fills)
- `#08264a` ink (text)
- `#f05940` cap (lines, fills)
- `#cec7b8` edge (lines)
- `#08264a` focus (focus ring)

**Type and sizes**

- Largest words ("Forty metres of outdoor pool, heated all winter ") at 1440px wide: Mukta, 22px, weight 500, line height 1.25, letter spacing 0. At 390px wide: 20px.
- Body text: Mukta, 22px, weight 500, line height 1.25, letter spacing 0, in `#08264a`.
- Main button "Book a swim, $8": 60px tall, corners 30px, side padding 32px, 19px at weight 700, `#08264a` on `#f05940`. Full width on phones.

## Interaction

The pointer leaves a wake. Rings spread, bounce off the edges and cross each other. A tap drops one stone. "Make a splash" drops a big one in the middle. "Calm the water" stops all movement.

## Accessibility and fallbacks

The headline is a real h1 and the canvas is hidden from screen readers. Nothing that must be read depends on the water. Movement can be stopped, and stops off screen. Reduced motion shows still water. Without WebGL the headline is navy on flat turquoise.

## Content

Headline: "Come on in." Sentence: "Forty metres of outdoor pool, heated all winter and open from six." Button: "Book a swim, $8". Say that times and price are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Alfa Slab One and Mukta come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pf` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Ripples bend the letters and the tiles together.
- Rings reflect from the edges of the pool.
- The letters are easy to read again within three seconds.
- Calm water stops the drawing.
- The headline, sentence and button are visible at 1280 by 800.
