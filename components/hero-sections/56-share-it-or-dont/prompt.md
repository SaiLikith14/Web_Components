# Share It. Or Don’t.

Build a hero for Snap and Daughters, a fictional maker of dark chocolate. A whole bar lies on a pink table, seen from above at an angle, with cocoa powder around it. Every piece is a real solid with rounded edges, a stamped S and a broken side. Pressing a piece snaps it off.

## Composition

The bar lies at the right and runs out of the picture at the corner. The headline stands on the plain left half in two to four lines of fat letters, the sentence and the button under it. At the bottom right a small counter says how many pieces are left and what that means.

## Art direction

Hot pink light on a pink table, nearly black chocolate with soft window reflections, and cocoa dust. The ink is the brown of the chocolate, the button is cream. Sour Gummy for the headline, Red Rose for the rest.

## Interaction

A press makes the piece jump, turn over and land beside the bar with a small bounce, while crumbs fly and the bar gives a tiny kick. The button breaks off the next piece at the corner. When all are gone, a new bar slides in on request.

## Accessibility and fallbacks

The headline is a real h1 on the plain table. The counter is announced. The button does what a press on the bar does. With reduced motion pieces change place at once. Without WebGL or scripting the words stand on the pink gradient.

## Content

Headline: "Share it. Or don’t." Sentence: "Seventy percent cocoa, twenty four pieces, no judgement." Button: "Order a bar, $9". Counter lines from "24 left. Generous." to "None left. We saw that." Say that the price is a sample. To use your own words, type them in the h1 as plain text: they are split into lines and fitted.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Sour Gummy and Red Rose come from Google Fonts. three.js 0.184.0 is imported from jsDelivr by the script; in a project with a bundler, install the `three` package and import it from there. If it cannot load, the page stays complete without the 3D scene. No other library and no build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cho` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Any headline typed in the h1 stays on the pink table, clear of the chocolate.
- Any piece can be broken off, not only the next one.
- Crumbs fall and stay on the table.
- Shadows of pieces and bar fall on the pink table.
- The counter always fits the bar.
- The headline, the sentence and the button are visible at 1280 by 800.
