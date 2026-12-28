# Bend Some Light

Build a hero for Left On, a fictional neon workshop. The page is a wall of dark, damp bricks at night. The headline hangs on it as a neon sign. Whatever the visitor draws turns into another tube, and both light the wall: each brick catches light on the side that faces a tube, and wet ones glisten.

## Composition

The sign hangs high in the middle, in one line. The lower half of the wall is free to draw on. A strip at the bottom holds the sentence, the button, the four colours and two small tools.

## Art direction

Black wall until something is lit. The sign is warm coral. Other gases: ice blue, lime and amber. Tubes have a white hot core, coloured glass and small dark holders. Tilt Neon for the sign, Red Hat Display for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#0c0605` bg (page background, fills, text)
- `#faf0e8` ink (text, fills)
- `#331511` wall (fills)
- `#ff7263` coral (text, hover)
- `#54d8f4` ice
- `#b1ef4a` lime
- `#ffb439` amber
- `#ffb439` focus (focus ring)

**Type and sizes**

- Largest words ("Left On") at 1440px wide: Red Hat Display, 18px, weight 700, line height 1.2, letter spacing 0. At 390px wide: 18px.
- Body text: Red Hat Display, 17px, weight 500, line height 1.35, letter spacing 0, in `#faf0e8`.
- Main button "Have it made, from $180": 52px tall, corners 26px, side padding 28px, 16px at weight 700, `#0c0605` on `#faf0e8`. Full width on phones.

## Interaction

On load the sign flickers twice and stays on. A line follows the pointer one to one as a hot tube and its light spreads at once. A click without a line lights a small dot. The tools draw a ready shape or clear the wall. The brand switch turns the sign off and on.

## Accessibility and fallbacks

The headline is a real h1. Colours are radio buttons with names. The button that draws a shape does what the pointer does. With reduced motion there is no flicker and shapes appear at once. Without WebGL or scripting the headline glows softly on a dark wall gradient.

## Content

Headline: "Bend some light." Sentence: "Real glass, real gas, bent by hand over a flame." Button: "Have it made, from $180". Tools: "Draw one for me" and "Wipe the wall". Say that the price is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Tilt Neon and Red Hat Display come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `neo` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Bricks are lit from the side of the nearest tube.
- Two colours mix on the wall between two tubes.
- The line follows the pointer without lag.
- The headline can be read while the sign is off.
- The headline, the sentence and the button are visible at 1280 by 800.
