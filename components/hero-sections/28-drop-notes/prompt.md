# Drop Notes

Build a hero for Tumble & Tock, a fictional workshop for wooden toys. The headline is made of thick wooden letters. Balls fall on it, bounce off the real curves of each letter, collect in the gaps, and roll off the edge. Each letter is tuned, so the balls play a tune.

## Composition

The headline fills the width in two lines, a little above the middle. The bottom row holds the sentence on the left, two small controls, and the button on the right. The rest is free air for the balls. On phones the headline has three lines.

## Art direction

Pale mint page, tomato red letters with a darker red side that gives them thickness, and balls in navy, yellow, white and green. All flat paint with one small highlight, as on real painted toys. Rammetto One for the letters, M PLUS Rounded 1c for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#cbf2e3` page (fills, hover, text)
- `#e74230` letter (text)
- `#9c1b18` side
- `#132548` ink (text, lines, hover)
- `#193978` ball 1
- `#fac629` ball 2
- `#f9fdfb` ball 3
- `#169065` ball 4
- `#fdfcf7` shine
- `#132548` focus (focus ring)

**Type and sizes**

- Largest words ("Tumble & Tock") at 1440px wide: Rammetto One, 20px, weight 400, line height 1.4, letter spacing 0. At 390px wide: 20px.
- Body text: M PLUS Rounded 1c, 20px, weight 800, line height 1.3, letter spacing 0, in `#132548`.
- Main button "See the marble runs": 56px tall, corners 28px, side padding 28px, 17px at weight 800, `#cbf2e3` on `#132548`. Full width on phones.

## Interaction

A click drops one ball where the pointer is. Holding the button pours a stream. "Pour a handful" does the same from the keyboard. A letter that is hit dips and springs back. "Sound" is off at first; when it is on, each letter plays its note, louder for a harder hit.

## Accessibility and fallbacks

The headline is a real h1 and the canvas is hidden from screen readers. Sound never starts by itself. The number of balls is limited, and drawing stops once they rest. With reduced motion no balls fall on their own. Without scripting the letters are plain red text.

## Content

Headline: "Let it all drop." Sentence: "Wooden toys that fall, roll and click just right." Button: "See the marble runs". Say that it is a sample shop.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Rammetto One and M PLUS Rounded 1c come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `dn` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Balls follow the curves of the letters and can fall through their holes.
- Balls come to rest in gaps and on flat tops.
- Hit letters move and spring back.
- Sound is off until it is turned on.
- The headline, sentence and button are visible at 1280 by 800.
