# Stir the Ink

Build a hero for Float and Comb, a fictional paper marbling studio that runs evening classes. The headline fills the screen, and its letters are shallow trays of wet ink. Moving through them stirs the ink with a real fluid simulation, and the result can be saved as a picture. The visitor does the class before reading about it.

## Composition

The headline takes two lines. The first line runs the full width of the screen. The second is one short word on the left, and the space beside it holds the sentence, the booking button and two quiet text buttons. When the last line would run into that corner, the whole headline moves above it and gets smaller. The brand and one link sit above. On phones the headline breaks into three to five lines at full width, and the words follow below it.

## Art direction

Cool white paper and near-black text. All colour comes from the inks: five flat colours in thin, sharp bands, folded into arches the way combed marbling is. The letters are cut into the paper, so a soft shadow falls inside their top edge. Gasoek One for the headline, because its strokes are nearly solid blocks. Hanken Grotesk for the rest.

## Interaction

The pointer pushes the ink along as it moves, with no press needed. Eddies form and settle in two or three seconds. "Stir it for me" pulls a comb through the whole tray. "Save my print" downloads the picture. There are no other controls, so the booking button stays the loudest thing beside the headline.

## Accessibility and fallbacks

The headline is a real h1, and the canvas is hidden from screen readers. Every action has a button, so nothing depends on dragging. The simulation sleeps as soon as the ink is still. Reduced motion skips the opening comb, and "Stir it for me" jumps to the finished pattern. Without WebGL the headline is solid ink.

## Content

To use your own words, type plain text over the heading in the HTML: the script splits it into even lines and shrinks it only when it has to, and hand-made lines can be kept by wrapping each one in a span. The five ink colours are the --ik-a to --ik-e tokens: put in your own brand colours, dark and light mixed. Sample headline: "Stir the ink." Sentence: "Then lift it onto paper. Two-hour marbling classes, every Thursday." Button: "Book a tray, $38". Say that the class and price are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Gasoek One and Hanken Grotesk come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ik` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The bands of ink stay sharp however long they are stirred.
- Ink never shows outside the letters.
- A headline of any length stays clear of the sentence and the button.
- The saved picture matches the screen.
- Nothing runs once the ink is still.
- The headline, sentence and button are visible at 1280 by 800.
