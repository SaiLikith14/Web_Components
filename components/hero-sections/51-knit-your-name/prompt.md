# Knit Your Name

Build a hero for Cast On, a fictional knitter that makes jumpers with a name in them. The screen is the front of the jumper, close enough to see single stitches. The headline, stars and zigzag bands are knitted in, as in old northern patterns. Typing a name knits the jumper that name would make.

## Composition

The fabric fills the whole screen. The headline is knitted across it in up to four lines, and the last line is twice as large when there is room. Stars or zigzag bands fill what is left above and below. At the bottom a sewn on label of plain cloth holds the brand, the name field, the wool, the sentence and the button.

## Art direction

Two wools at a time: cream on cranberry, mustard on ink blue, or tomato on oat. Light falls from the upper left, so that every strand has a bright side. Londrina Solid on the label, Mali for the small words. Nothing is flat but the label.

## Interaction

The rows grow from the bottom to the top with a small wave of loose loops at the edge. Each letter typed knits the jumper again with that name alone, as large as it fits; an empty field brings the headline back. Brushing over the wool pushes the stitches aside a little; they spring back.

## Accessibility and fallbacks

The headline is a real h1, and the stitches are read from it. The field has a label and takes ten letters. Wools are radio buttons with names. With reduced motion the new name is there at once. Without WebGL or scripting the headline stands in cream on a cranberry ground with fine stripes. Take out the name field and the wools, and the section still works as a knitted headline.

## Content

Headline: "Knit your name." Sentence: "A wool jumper with your name in it, knitted by hand." Button: "Order my jumper, $210". Wools: Cranberry, Ink, Oat. Say that the price is a sample. To use your own words, type them in the h1 as plain text: they are split into lines and knitted, accents too. The wool colours are the tokens on each radio button.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Londrina Solid and Mali come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `knt` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Single strands and their twist can be seen up close.
- A new name is knitted row by row from below.
- Any headline typed in the h1 is knitted, and long ones get smaller stitches.
- Letters with accents keep them.
- The headline, the sentence and the button are visible at 1280 by 800.
