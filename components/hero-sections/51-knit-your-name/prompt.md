# Knit Your Name

Build a hero for Cast On, a fictional knitter that makes jumpers with a name in them. The screen is the front of the jumper, close enough to see single stitches. Letters, stars and zigzag bands are knitted in, as in old northern patterns. Typing a name takes the lower rows off the needle and knits them again with that name.

## Composition

The fabric fills the whole screen. A band of stars runs along the top, then the words "Knit your" in stitches, then the name in letters twice as large, then a zigzag band. At the bottom a sewn on label of plain cloth holds the name field, the wool, the sentence and the button.

## Art direction

Two wools at a time: cream on cranberry, mustard on ink blue, or tomato on oat. Light falls from the upper left, so that every strand has a bright side. Londrina Solid on the label, Mali for the small words. Nothing is flat but the label.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#7d0a23` bg (page background, fills, text)
- `#3f191a` ink (text, fills, lines)
- `#f1e7d2` wool (text)
- `#f7f1e6` label (fills, text)
- `#d5c0a9` line (focus ring)
- `#182c53` night
- `#f0b135` mustard
- `#dfd3bf` oat
- `#d7371d` tomato
- `#7d0a23` focus (focus ring)

**Type and sizes**

- Largest words ("Cast On") at 1440px wide: Londrina Solid, 30px, weight 900, line height 1, letter spacing 0. At 390px wide: 30px.
- Body text: Mali, 16px, weight 500, line height 1.35, letter spacing 0, in `#3f191a`.
- Main button "Start my jumper, $210": 56px tall, corners 4px, side padding 24px, 24px at weight 400, `#f7f1e6` on `#7d0a23`. Full width on phones.

## Interaction

The rows grow from the bottom to the top with a small wave of loose loops at the edge. Each letter typed starts the knitting again from the row where the name begins. Brushing over the wool pushes the stitches aside a little; they spring back.

## Accessibility and fallbacks

The headline is a real h1. The field has a label and takes ten letters or digits. Wools are radio buttons with names. With reduced motion the new name is there at once. Without WebGL or scripting the headline stands in cream on a cranberry ground with fine stripes.

## Content

Headline: "Knit your name." Sentence: "Real wool, your name, six weeks of somebody’s evenings." Button: "Start my jumper, $210". Wools: Cranberry, Ink, Oat. Say that the price is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Londrina Solid and Mali come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `knt` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Single strands and their twist can be seen up close.
- A new name is knitted row by row from below.
- Long names still fit, because the stitches get smaller.
- Letters and digits only; anything else is left out.
- The headline, the sentence and the button are visible at 1280 by 800.
