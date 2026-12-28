# Tilt the Blinds

Build a hero for Half Open, a fictional maker of wooden window blinds. The page is a plaster wall in an empty room. Sun falls through a window that stays out of sight, through slats and the leaves of a tree outside, and paints a leaning patch of light on the wall. Tilting the slats opens and closes the stripes.

## Composition

The headline is painted on the wall at the left, very large, in up to three lines, so that light and shade run over it. It keeps to the left two thirds. The sentence and the button follow under it. At the bottom right stand a slider for the slats and three words for the hour. The patch of light leans over the middle and the right of the wall.

## Art direction

Warm butter light on chalky plaster with fine trowel marks, and cool grey blue shade. In the evening the light turns copper and lies lower. Ink is a dark blue green that looks absorbed by the plaster. Viaoda Libre for the headline, Anek Latin for the rest.

## Interaction

On load the slats open from shut. Dragging up and down on the wall tilts them one to one, the slider does the same, and the hour swings the whole patch over the wall. Moving the pointer stirs the leaves, which calm down after a few seconds.

## Accessibility and fallbacks

The headline is a real h1, and its contrast is kept in light and in shade. The slider says how far the slats are open, and the hours are radio buttons. With reduced motion the light jumps to its place and the leaves stand still. Without WebGL or scripting the wall is a plain gradient of light and shade.

## Content

Headline: "Let the right light in." Sentence: "Wooden blinds, cut to your window to the millimetre." Button: "Measure my window". Hours: Morning, Noon, Evening. Say that the shop is a sample. To use your own words, type them in the h1 as plain text: they are split into lines and fitted.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Viaoda Libre and Anek Latin come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `blk` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Edges of the shadow are soft, and softer at the far end.
- Shut slats leave only thin lines of light.
- Any headline typed in the h1 stays clear of the slats control and can be read at every tilt and hour.
- The leaves come to rest and the drawing stops.
- The headline, the sentence and the button are visible at 1280 by 800.
