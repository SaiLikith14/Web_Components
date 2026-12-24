# Stir the Ink

Build a hero for Float and Comb, a fictional paper marbling studio that runs evening classes. The headline fills the screen, and its letters are shallow trays of wet ink. Moving through them stirs the ink with a real fluid simulation, and the result can be saved as a picture. The visitor does the class before reading about it.

## Composition

The headline takes two lines. The first line runs the full width of the screen. The second is one short word on the left, and the space beside it holds the sentence, the booking button, the ink choices and the small tools. The brand and one link sit above. On phones the headline breaks into three lines at full width, and the words follow below it.

## Art direction

Cool white paper and near-black text. All colour comes from the inks: five flat colours in thin, sharp bands, folded into arches the way combed marbling is. The letters are cut into the paper, so a soft shadow falls inside their top edge. Gasoek One for the headline, because its strokes are nearly solid blocks. Hanken Grotesk for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f4f7f9` paper (fills, text, hover)
- `#0d1321` ink (text, fills, lines)
- `#c6cbcf` line
- `#101c42` a (text, hover)
- `#f63f0d` b
- `#f8e097` c
- `#0061d8` d
- `#feaebb` e
- `#00421c` 2a
- `#fab700` 2b
- `#f1f0d6` 2c
- `#dd243b` 2d
- `#8cc36d` 2e
- `#191125` 3a
- `#ff2292` 3b
- `#cde736` 3c
- `#6331a0` 3d
- `#40d0df` 3e
- `#0d1321` focus (focus ring)

**Type and sizes**

- Largest words ("Then lift it onto paper. Two-hour marbling class") at 1440px wide: Hanken Grotesk, 24px, weight 500, line height 1.2, letter spacing -0.025em. At 390px wide: 20px.
- Body text: Hanken Grotesk, 24px, weight 500, line height 1.2, letter spacing -0.025em, in `#0d1321`.
- Main button "Book a tray, $38": 56px tall, corners 0px, side padding 28px, 18px at weight 700, `#f4f7f9` on `#0d1321`. Full width on phones.

## Interaction

The pointer pushes the ink along as it moves, with no press needed. Eddies form and settle in two or three seconds. "Comb it" pulls a row of teeth through the whole tray. Three ink sets swap colours without losing the pattern. "Fresh tray" starts again. "Save my print" downloads the picture.

## Accessibility and fallbacks

The headline is a real h1, and the canvas is hidden from screen readers. Every action has a button, so nothing depends on dragging. The simulation sleeps as soon as the ink is still. Reduced motion skips the opening comb, and "Comb it" jumps to the finished pattern. Without WebGL the headline is solid ink.

## Content

Headline: "Stir the ink." Sentence: "Then lift it onto paper. Two-hour marbling classes, every Thursday." Button: "Book a tray, $38". Ink sets: Harbour, Orchard, Night market. Say that the class and price are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Gasoek One and Hanken Grotesk come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ik` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The bands of ink stay sharp however long they are stirred.
- Ink never shows outside the letters.
- Changing the inks keeps the pattern that was made.
- The saved picture matches the screen.
- Nothing runs once the ink is still.
- The headline, sentence and button are visible at 1280 by 800.
