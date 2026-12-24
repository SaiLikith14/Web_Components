# Iron Filings

Build a hero for Room Nine, a fictional series of evening science talks. The headline is made of loose iron filings on a yellow sheet, and the visitor holds a bar magnet. The filings behave like the real thing, so the page teaches a little physics before a word is read.

## Composition

The headline fills the screen in two lines, set wide. A bar magnet lies at the right of the second line, waiting. The sentence, the button and two small controls run along the bottom in one row. On phones the headline breaks into three lines and the magnet lies under it.

## Art direction

One flat, strong yellow, and black. The only other colours are the red and white of the magnet. Each filing is a tiny dark sliver with a pale edge and a small shadow. Encode Sans Expanded Black for the shape of the letters, Encode Sans for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f8d219` paper (fills, text)
- `#191610` iron (text, lines, fills)
- `#a9a497` shine
- `#ce0e1a` north (fills)
- `#f7f5ef` south (fills, text)
- `#1a1610 at 55%` shade (shadow)
- `#191913 at 16%` rim (shadow)
- `#191610` focus (focus ring)

**Type and sizes**

- Largest words ("Room Nine") at 1440px wide: Encode Sans, 20px, weight 700, line height 1.45, letter spacing -0.02em. At 390px wide: 20px.
- Body text: Encode Sans, 20px, weight 500, line height 1.3, letter spacing -0.01em, in `#191610`.
- Main button "Get a seat, $15": 56px tall, corners 0px, side padding 28px, 18px at weight 700, `#f8d219` on `#191610`. Full width on phones.

## Interaction

The magnet follows the pointer. Filings near it swing to line up with the field and crowd around both ends, showing the curved lines between them. When it moves away, they spring back into the letters. "Turn the magnet" rotates it a quarter turn. "Scatter" throws them all in the air and they fall back into place.

## Accessibility and fallbacks

The headline is a real h1 and the canvas is hidden from screen readers. The magnet is a button that moves with the arrow keys. Everything stops as soon as the filings are still. Reduced motion starts with the headline already formed. Without WebGL the headline is solid black.

## Content

Headline: "Feel the pull." Sentence: "Eight evenings of physics you can hold, from magnets to black holes." Button: "Get a seat, $15". Say that the talks are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Encode Sans Expanded and Encode Sans come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `fe` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The headline can be read when the magnet is away.
- Curved field lines can be seen between the two ends of the magnet.
- Turning the magnet turns the pattern with it.
- The magnet can be moved with the keyboard.
- Nothing runs once the filings are still.
- The headline, sentence and button are visible at 1280 by 800.
