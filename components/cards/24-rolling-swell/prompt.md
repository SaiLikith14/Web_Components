# Rolling Swell

Build a photo carousel for Cold Water Club, a fictional surf school. Ten tall surf photos are printed on one endless strip. When it is thrown, a swell runs through it and all the photos ride up and down on it.

## Composition

The headline is one very wide line at the top. The strip runs from edge to edge below it and is two thirds of the screen high. The photo in the middle is the largest, and its name stands below it between two buttons. On phones one photo fills most of the width.

## Art direction

Pale sea-mist background and very dark blue type, so that the turquoise water and the orange evenings are the only strong colours. Krona One, a very wide face, for the headline, Exo 2 for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#d0e6ec` bg (page background, fills, hover)
- `#00243e` ink (text, lines, hover)
- `#00243e` focus (focus ring)

**Type and sizes**

- Largest words ("Catch one with us.") at 1440px wide: Krona One, 96.5px, weight 400, line height 1, letter spacing -0.065em. At 390px wide: 48.4px.
- Body text: Exo 2, 14px, weight 500, line height 1.45, letter spacing 0, in `#00243e`.

## Interaction

The strip is a real surface with many points. At rest it is flat and only slightly curved towards the viewer. A throw sends waves through it that die away as it slows down, and the photos bend with them. It always comes to rest with one photo in the middle. A press on a photo at the side brings it there.

## Accessibility and fallbacks

The strip can be focused and moved with the arrow keys. The buttons do the same. The name of the photo in the middle is announced. Reduced motion moves at once and without waves. Without WebGL or scripting the photos are a row that scrolls and snaps.

## Content

Headline: "Catch one with us." Ten photos with short names. Credit every photographer. Say that it is a sample school.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Krona One and Exo 2 come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `rw` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- At rest the photos are flat, sharp and evenly spaced.
- A hard throw makes higher waves than a soft one.
- The strip has no first and no last photo.
- It always stops with one photo in the middle.
- Nothing is drawn while the strip is still.
