# Raked Sand

Build a hero for Long Exhale, a fictional weekend retreat. The whole screen is a dry sand garden seen from above in low evening sun. The headline is pressed into the sand, three smooth stones lie beside it, and raked lines flow around them. The visitor holds the rake.

## Composition

The sand fills the screen. The headline lies left of the middle in three or four lines and uses at most six tenths of the width. The stones sit on the right, one large and two small, with rings raked around them, and each one moves aside when a line of the headline comes near. A solid strip of dark wood runs along the bottom and carries the sentence, the reset and the button. On phones the stones sit under the headline.

## Art direction

Everything is one warm sand colour, shaped only by light and shadow from the left. The stones are dark grey and slightly rough. The strip is dark brown with pale text. The type is plain and wide so it can be read in shadow.

## Interaction

Dragging pulls a wooden rake with seven teeth through the sand. It leaves real grooves with ridges, crosses older lines and wipes them out, and flows over the letters too. "Smooth the sand" brings the first pattern back in one slow wave from left to right.

## Accessibility and fallbacks

The headline is a real h1 and the canvas is hidden from screen readers. Nothing moves by itself. The reset is a button. With reduced motion the sand is smooth again at once. Without WebGL the headline is dark brown on plain sand, still split and sized to fit.

## Content

To use your own words, type plain text over the heading in the HTML: the script splits it into even lines and shrinks it only when it has to, and hand-made lines can be kept by wrapping each one in a span. The sand, the stones and the wood are colour tokens. Sample headline: "Slow it right down." Sentence: "Two quiet days, no signal, and somebody else does the cooking." Button: "Pick a weekend". Say that it is a sample retreat.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Rubik Mono One and Alegreya Sans come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `rs` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- No stone lies on a word, however long the headline is.
- The light comes from the left everywhere, on the lines, letters and stones.
- New grooves cut through old ones.
- The stones cannot be raked away.
- Nothing is drawn while nobody rakes.
- The headline, sentence and button are visible at 1280 by 800.
