# One Push

Build a hero for Smallstart, a fictional app for building habits. A field of standing dominoes fills the screen. One push sends a wave through it, and the fallen dominoes show the headline on their faces. The idea of the product and the picture are the same.

## Composition

The field is seen from above and a little in front, and runs off all sides of the screen. The headline lies across it in two lines. A flat bar at the bottom holds the sentence, the reset control and the button. On phones the field is narrower and the headline keeps its two lines.

## Art direction

Lavender floor, ivory dominoes, violet faces, and lemon faces for the letters. Clear, flat light from the left with true shadows on the floor. Bowlby One SC for the letters, Grandstander for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#baa4e5` floor (fills)
- `#9478c4` shade
- `#f6f2e3` body
- `#6226b0` back (fills)
- `#f8e94c` letter (text, fills)
- `#251144` ink (text, fills, lines)
- `#251144` focus (focus ring)

**Type and sizes**

- Largest words ("Smallstart") at 1440px wide: Grandstander, 22px, weight 700, line height 1, letter spacing 0. At 390px wide: 22px.
- Body text: Grandstander, 22px, weight 700, line height 1.2, letter spacing 0, in `#251144`.
- Main button "Start with one": 60px tall, corners 8px, side padding 32px, 19px at weight 700, `#f8e94c` on `#251144`. Full width on phones.

## Interaction

The field falls by itself once, from the left. A click on the field stands all the dominoes up in a quick ripple, and pushes them again from the clicked spot, so they fall away from it on both sides. "Stand them up" leaves them standing until the next push.

## Accessibility and fallbacks

The headline is a real h1 and the canvas is hidden from screen readers. The button "Push" does the same as a click. Drawing stops when the last domino lies still. With reduced motion the dominoes are already down. Without WebGL the headline is lemon on violet.

## Content

Headline: "One push." Sentence: "Pick one tiny habit. We handle what happens next." Button: "Start with one". Say that it is a sample app.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Bowlby One SC and Grandstander come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `op` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Each domino leans on the next one, not through it.
- The wave starts exactly where the field was clicked.
- The headline can be read as soon as the wave has passed.
- Nothing runs once all have fallen.
- The headline, sentence and button are visible at 1280 by 800.
