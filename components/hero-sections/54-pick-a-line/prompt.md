# Pick a Line

Build a hero for Loose Chalk, a fictional climbing gym. The page is its wall: large folded panels, painted in pale lilac, with rows of small bolt holes and four routes of plastic holds. The light comes low from the side, so every fold and every hold throws a long soft shadow.

## Composition

The left two fifths of the wall are flat and empty and carry the headline in up to five short lines, the sentence and the button. The routes climb over the folded part at the right. At the bottom right a white panel lists the four routes, each with its hold, name and grade. On phones the words take the top two fifths, the routes climb below, and the panel is two by two.

## Art direction

Pale lilac wall, black ink, holds in hot pink, yellow, blue and green like cheap toys. The key light is warm, the fill light is cool. Rammetto One for the headline, as thick as a hold, and K2D for the rest.

## Interaction

Pressing a hold or a route in the list lights the route hold by hold from the ground up, draws a black line through it and turns the other holds grey. Dragging sideways over the wall moves the lamp and all shadows swing with it.

## Accessibility and fallbacks

The headline is a real h1. Routes are radio buttons whose labels show the name and the grade. With reduced motion a route is shown at once. Without WebGL or scripting the page shows the words on a lilac wall of flat folds.

## Content

Headline: "Pick a line." Sentence: "Forty routes, soft floors, and somebody who holds the rope." Button: "Book a free first climb". Routes: Pink "Soft Start" V1, Yellow "Long Arms" V3, Blue "Two Left Feet" V5, Green "Ask Somebody" V8. Say that the gym is a sample. To use your own words, type them in the h1 as plain text and rename the routes in the list: levels, classes, treks or courses work as well. The wall and the holds take the colour tokens, and a list of two or three routes works too.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Rammetto One and K2D come from Google Fonts. three.js 0.184.0 is imported from jsDelivr by the script; in a project with a bundler, install the `three` package and import it from there. If it cannot load, the page stays complete without the 3D scene. No other library and no build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `chk` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Shadows move when the light is dragged.
- Only the chosen route keeps its colour.
- The line passes through every hold of the route.
- Any headline typed in the h1 stays on the flat part of the wall.
- Every route can be read by name and grade before anything is pressed.
- The headline, the sentence and the button are visible at 1280 by 800.
