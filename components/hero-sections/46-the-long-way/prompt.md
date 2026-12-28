# The Long Way

Build a hero for Slow Line, a fictional company with sleeper trains. The page is the wall of a compartment, painted green, with one very wide window. Behind the glass runs a real landscape with fields, woods, a river and small villages, which the script marches through ray by ray.

## Composition

The window goes from edge to edge of the wall in the upper two thirds, with round corners and a brass rail under it. Under the window, on the plain wall, stands the headline at the left in one line or two, the sentence and the button in a column of fixed width at the right. The window gives up height when the headline needs a second line. The brass rail is the slider for the time.

## Art direction

Wall in deep bottle green with a soft light from the window on it. Land in summer colours: wheat, rape, clover and dark woods, then copper evening, blue dusk, and at night only lamps in the villages and the moon on the river. Kaisei Decol for the headline, Trirong for the rest.

## Interaction

On load the train rolls and slowly stops at a good view. Dragging the land pulls the train along one to one, and it runs on for a while. The slider sets the hour and moves the train with it. Lamps come on one village after another.

## Accessibility and fallbacks

The headline is a real h1 on the plain wall. The slider speaks the hour. With reduced motion the train stands and only the light changes. Without WebGL or scripting the window shows a gradient of sky and field.

## Content

Headline: "Take the long way." Sentence: "Fourteen hours, one bed, and nothing to do but look." Button: "Pick a berth". Times from 12:00 to 24:00. Say that the train is a sample. To use your own words, type them in the h1 as plain text: they are split into lines and fitted.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Kaisei Decol and Trirong come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `lwy` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Near fields pass faster than far hills.
- At night villages have lights and the land is dark, not black.
- The train keeps rolling after a drag and comes to rest.
- Any headline typed in the h1 fits the wall and leaves the button in its place.
- The words never lie on the moving land.
- The headline, the sentence and the button are visible at 1280 by 800.
