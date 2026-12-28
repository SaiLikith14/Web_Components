# Pick a Line

Build a hero for Loose Chalk, a fictional climbing gym. The page is its wall: large folded panels, painted in pale lilac, with rows of small bolt holes and four routes of plastic holds. The light comes low from the side, so every fold and every hold throws a long soft shadow.

## Composition

The left third of the wall is flat and empty and carries the headline in three short lines, the sentence and the button. The routes climb over the folded part at the right. At the bottom right four colour keys name the routes and their grades.

## Art direction

Pale lilac wall, black ink, holds in hot pink, yellow, blue and green like cheap toys. The key light is warm, the fill light is cool. Rammetto One for the headline, as thick as a hold, and K2D for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#cfc4e4` bg (page background, fills, text)
- `#16111f` ink (text, fills, hover)
- `#bcb0d6` fold (fills)
- `#f9f7fd` paper (text, fills, hover)
- `#fb1678` pink
- `#f6ce00` yellow
- `#2867e4` blue
- `#08af51` green
- `#16111f` focus (focus ring)

**Type and sizes**

- Largest words ("Pick") at 1440px wide: Rammetto One, 158.4px, weight 400, line height 0.98, letter spacing -0.035em. At 390px wide: 56.9px.
- Body text: K2D, 19px, weight 500, line height 1.35, letter spacing 0, in `#16111f`.
- Main button "Try it free on Tuesday": 58px tall, corners 10px, side padding 28px, 18px at weight 700, `#f9f7fd` on `#16111f`.

## Interaction

Pressing a hold or a colour key lights the route hold by hold from the ground up, draws a black line through it and turns the other holds grey. Dragging sideways over the wall moves the lamp and all shadows swing with it.

## Accessibility and fallbacks

The headline is a real h1. Routes are radio buttons with name, colour and grade. The name of the route is announced. With reduced motion a route is shown at once. Without WebGL or scripting the page shows the words on a lilac wall of flat folds.

## Content

Headline: "Pick a line." Sentence: "Forty routes, soft floors, and somebody who holds the rope." Button: "Try it free on Tuesday". Routes: Pink "Soft Start" V1, Yellow "Long Arms" V3, Blue "Two Left Feet" V5, Green "Ask Somebody" V8. Say that the gym is a sample.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Rammetto One and K2D come from Google Fonts. three.js 0.184.0 is imported from jsDelivr by the script; in a project with a bundler, install the `three` package and import it from there. If it cannot load, the page stays complete without the 3D scene. No other library and no build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `chk` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Shadows move when the light is dragged.
- Only the chosen route keeps its colour.
- The line passes through every hold of the route.
- The words stay on the flat part of the wall.
- The headline, the sentence and the button are visible at 1280 by 800.
