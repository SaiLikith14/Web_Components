# Big Letters

Build a hero for Big Breath, a fictional shop that sells foil letter balloons. The visitor types a word and every letter is blown up as a mirror-like foil balloon with wrinkles along its seam, held by a ribbon.

## Composition

The word floats across the upper two thirds of the screen, as wide as it can be. All ribbons run together to one knot at the bottom, in the middle. The headline stands at the bottom left over two lines, and the form at the bottom right: the word, the foil and the button. On phones long words break into two rows, and the text follows below.

## Art direction

A photo studio with a paper sweep: hot pink at the top falls through coral into warm yellow light on the floor. The foil mirrors softboxes, so each letter has hard white streaks and dark edges. Foils: cobalt, cherry, gold and silver. Titan One for the balloons and the headline, Belanosima for the rest. Ink is a dark plum.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#ff9550` bg (page background, fills)
- `#e31d75` top (fills)
- `#ff6a4f` mid (fills)
- `#ffd14b` floor (fills)
- `#ffee97` glow (fills)
- `#3b0525` ink (text, lines, shadow)
- `#fef8ed` paper (text, fills, shadow)
- `#0248ca` cobalt (text, hover)
- `#cc002a` cherry
- `#ebaa2d` gold
- `#d4d0cb` silver
- `#3b0525` focus (focus ring)

**Type and sizes**

- Largest words ("Blow it out of proportion.") at 1440px wide: Titan One, 80.6px, weight 400, line height 0.98, letter spacing -0.01em. At 390px wide: 43.4px.
- Body text: Belanosima, 22px, weight 400, line height 1.3, letter spacing 0, in `#3b0525`.
- Main button "Order WOW!, $16": 60px tall, corners 30px, side padding 24px, 20px at weight 600, `#fef8ed` on `#3b0525`. Full width on phones.

## Interaction

Typing changes the balloons at once: a new letter swells up from flat with a small overshoot, a removed one shrinks. The pointer pushes balloons aside, a press punches one back, and all swing home on a soft spring. The price follows the number of letters. The word is filtered to letters, numbers and a few signs.

## Accessibility and fallbacks

The headline is a real h1. The word is a labelled text field, the foils are radio buttons, and the price is announced. The balloons are decoration for screen readers, because the field holds the same word. With reduced motion they hang still. Without WebGL or scripting the word is set in the same face, large and flat, on the same studio light.

## Content

Headline: "Blow it out of proportion." Sentence: "Foil letters for news too big for a card." Button: "Order WOW!, $16", counted from the word at four dollars a letter. Say that the shop is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Titan One and Belanosima come from Google Fonts. three.js 0.184.0 is imported from jsDelivr by the script; in a project with a bundler, install the `three` package and import it from there. If it cannot load, the page stays complete without the 3D scene. No other library and no build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `bbr` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Any letter or number becomes a closed, round balloon without holes in its skin.
- The word always fits the screen, from one letter to eight.
- The price is always the number of letters times four.
- Balloons come to rest a few seconds after the last touch.
- The headline, the sentence and the button are visible at 1280 by 800.
