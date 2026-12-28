# Rolling Swell

Build a photo carousel for Cold Water Club, a fictional surf school. Ten tall surf photos are printed on one endless strip. When it is thrown, a swell runs through it and all the photos ride up and down on it. Every photo is a lesson with a price and a link.

## Composition

The headline is one very wide line at the top. The strip runs from edge to edge below it and is two thirds of the screen high. The photo in the middle is the largest. Below it, between two buttons, stand its name, the length and price of the lesson and one solid booking link. On phones one photo fills most of the width.

## Art direction

Pale sea-mist background and very dark blue type, so that the turquoise water and the orange evenings are the only strong colours. Krona One, a very wide face, for the headline, Exo 2 for the rest.

## Interaction

The strip is a real surface with many points. At rest it is flat and only slightly curved towards the viewer. A throw sends waves through it that die away as it slows down, and the photos bend with them. It always comes to rest with one photo in the middle. A press on a photo at the side brings it there.

## Accessibility and fallbacks

The strip can be focused and moved with the arrow keys. The buttons do the same. The name of the photo in the middle is announced. Reduced motion moves at once and without waves. Without WebGL or scripting the lessons are a row that scrolls and snaps, each with its link.

## Content

Headline: "Catch one with us." It is plain text: type your own, and it shrinks a little or takes a second line when it is longer. Every lesson is one list item with a photo, a name, a line of facts and a link; change those and the script reads the rest from there. Any upright photo works: sailing, yoga, a beach hotel. Credit every photographer. Say that lessons and prices are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Krona One and Exo 2 come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `rw` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- At rest the photos are flat, sharp and evenly spaced.
- A hard throw makes higher waves than a soft one.
- The strip has no first and no last photo.
- The booking link always belongs to the photo in the middle.
- It always stops with one photo in the middle.
- Nothing is drawn while the strip is still.
