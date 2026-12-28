# Share It. Or Don’t.

Build a hero for Snap and Daughters, a fictional maker of dark chocolate. A whole bar lies on a pink table, seen from above at an angle, with cocoa powder around it. Every piece is a real solid with rounded edges, a stamped S and a broken side. Pressing a piece snaps it off.

## Composition

The bar lies at the right and runs out of the picture at the corner. The headline stands at the left in two lines of fat letters, the sentence and the button under it. At the bottom right a small counter says how many pieces are left and what that means.

## Art direction

Hot pink light on a pink table, nearly black chocolate with soft window reflections, and cocoa dust. The ink is the brown of the chocolate, the button is cream. Sour Gummy for the headline, Red Rose for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#ff88a7` bg (page background, fills, text)
- `#33150e` ink (text, fills, hover)
- `#ffbbc0` light (fills)
- `#e75084` deep (fills)
- `#fef4e3` cream (fills, text, hover)
- `#33150e` focus (focus ring)

**Type and sizes**

- Largest words ("Share it.") at 1440px wide: Sour Gummy, 172.8px, weight 800, line height 0.86, letter spacing -0.035em. At 390px wide: 89.7px.
- Body text: Red Rose, 20px, weight 500, line height 1.35, letter spacing 0, in `#33150e`.
- Main button "Hide one in my drawer, $9": 60px tall, corners 16px, side padding 32px, 18px at weight 700, `#33150e` on `#fef4e3`.

## Interaction

A press makes the piece jump, turn over and land beside the bar with a small bounce, while crumbs fly and the bar gives a tiny kick. The button breaks off the next piece at the corner. When all are gone, a new bar slides in on request.

## Accessibility and fallbacks

The headline is a real h1 on the plain table. The counter is announced. The button does what a press on the bar does. With reduced motion pieces change place at once. Without WebGL or scripting the words stand on the pink gradient.

## Content

Headline: "Share it. Or don’t." Sentence: "Seventy percent cocoa, twenty four pieces, no judgement." Button: "Hide one in my drawer, $9". Counter lines from "24 left. Generous." to "None left. We saw that." Say that the price is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Sour Gummy and Red Rose come from Google Fonts. three.js 0.184.0 is imported from jsDelivr by the script; in a project with a bundler, install the `three` package and import it from there. If it cannot load, the page stays complete without the 3D scene. No other library and no build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cho` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Any piece can be broken off, not only the next one.
- Crumbs fall and stay on the table.
- Shadows of pieces and bar fall on the pink table.
- The counter always fits the bar.
- The headline, the sentence and the button are visible at 1280 by 800.
