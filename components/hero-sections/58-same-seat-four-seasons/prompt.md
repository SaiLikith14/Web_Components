# Same Seat, Four Seasons

Build a hero for One Bench, a fictional group of friends that looks after the seats in a park. There is one bench under one big tree on an endless lawn. Turning the scene once lets a year go by: blossom, dense green, red and yellow leaves that fall one by one, bare branches, snow.

## Composition

The tree stands right of the middle and reaches out of the picture at the top. The bench stands under it, left of the slider, and never moves, so the thing on offer is in view all year. The headline is at the left in two or three lines, low, with the sentence and the button under it. The month and the slider sit at the bottom right.

## Art direction

Ground, haze and sky have one colour together, and it changes with the season: cool mint, warm hay, apricot, blue white. Everything is matt, like a model made of paper. Ink is a dark bark brown. Gowun Batang for the headline, Sunflower for the rest.

## Interaction

Dragging sideways turns the tree and the year together, one to one, and it runs on a little after letting go. The slider does the same month by month. Leaves fall only while time passes; if the hand goes back, they rise again to their twigs.

## Accessibility and fallbacks

The headline is a real h1 on the plain haze. The slider speaks the month. With reduced motion the scene changes at once and no flakes drift. Without WebGL or scripting the words stand on a soft gradient of all four seasons.

## Content

Headline: "Same seat, four seasons." Sentence: "Forty benches in one park, and each of them has somebody who paints it." Button: "Adopt this bench". Months from March to February. Say that the group is a sample. To use your own words, type them in the h1 as plain text: they are split into lines and fitted.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Gowun Batang and Sunflower come from Google Fonts. three.js 0.184.0 is imported from jsDelivr by the script; in a project with a bundler, install the `three` package and import it from there. If it cannot load, the page stays complete without the 3D scene. No other library and no build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `bnc` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Leaves fall one after another and lie on the grass.
- Going back in time puts them on the tree again.
- In winter snow lies on the bench.
- The bench stands in the same place in every month.
- Any headline typed in the h1 fits beside the tree.
- Turning the tree once is exactly one year.
- The headline, the sentence and the button are visible at 1280 by 800.
