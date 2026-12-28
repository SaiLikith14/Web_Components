# Bend Some Light

Build a hero for Left On, a fictional neon workshop. The page is a wall of dark, damp bricks at night. The headline hangs on it as a neon sign. Whatever the visitor draws turns into another tube, and both light the wall: each brick catches light on the side that faces a tube, and wet ones glisten.

## Composition

The sign hangs high in the middle, in one line, or in two or three when the words need it, with one long bent tube under it. The lower half of the wall is free to draw on. A strip at the bottom holds the sentence, the button, the four colours and two small tools.

## Art direction

Black wall until something is lit. The sign is warm coral. Other gases: ice blue, lime and amber. Tubes have a white hot core, coloured glass and small dark holders. Tilt Neon for the sign, Red Hat Display for the rest.

## Interaction

On load the sign flickers twice and stays on, and a second tube draws itself under the words. A line follows the pointer one to one as a hot tube and its light spreads at once. A click without a line lights a small dot. The tools draw a ready shape or clear the wall. The brand switch turns the sign off and on.

## Accessibility and fallbacks

The headline is a real h1. Colours are radio buttons with names. The button that draws a shape does what the pointer does. With reduced motion there is no flicker and shapes appear at once. Without WebGL or scripting the headline glows softly on a dark wall gradient.

## Content

Headline: "Bend some light." Sentence: "Real glass and real gas, bent by hand over a flame. Draw on the wall to try it." Button: "Have it made, from $180". Tools: "Draw one for me" and "Wipe the wall". Say that the price is a sample. To use your own words, type them in the h1 as plain text: they are fitted and lit. The colours of all tubes and of their light come from the tokens.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Tilt Neon and Red Hat Display come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `neo` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Bricks are lit from the side of the nearest tube.
- Any headline typed in the h1 lights up and lights the wall.
- Two colours mix on the wall between two tubes.
- The line follows the pointer without lag.
- The headline can be read while the sign is off.
- The headline, the sentence and the button are visible at 1280 by 800.
