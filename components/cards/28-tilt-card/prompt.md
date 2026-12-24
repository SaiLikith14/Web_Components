# Tilt and They Dance

Build a carousel for Studio Barefoot, a fictional dance school. All eight photos are in one ribbed plastic card, like the wobble pictures that came with sweets. Tilting the card changes the picture.

## Composition

One large upright card stands in the middle, almost as high as the screen. The headline is at the top left in very large letters. The name of the dance, the count and the arrows are at the lower right, across from it. On phones the headline is on top, then the card, then the text.

## Art direction

One flat tomato red wall with nearly black type. The photos are full of movement and strong single colours. Abril Fatface, a poster face with thick and thin strokes, for the headline, Assistant for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f65236` bg (page background, fills, text)
- `#200a08` ink (text, fills, hover)
- `#5d0204 at 55%` shade (shadow)
- `#200a08` focus (focus ring)

**Type and sizes**

- Largest words ("Tilt it") at 1440px wide: Abril Fatface, 91.1px, weight 400, line height 0.92, letter spacing -0.025em. At 390px wide: 44.1px.
- Body text: Assistant, 15px, weight 500, line height 1.4, letter spacing 0, in `#200a08`.

## Interaction

Fine vertical ribs cover the photo. Each rib bends the light, so while the card tilts, the next photo appears in stripes from one side and both can be seen for a moment. The card turns in space as it is dragged. Moving the pointer over it makes it wobble enough to show the next pose at the edge.

## Accessibility and fallbacks

The arrows are buttons and the name of the dance is announced. Only the photo on show is read out. Reduced motion changes the photo at once. Without WebGL the photos change without ribs. Without scripting they are a row that scrolls.

## Content

Headline: "Tilt it and they dance." Eight photos with a dance and a day. Say that it is a sample school and credit every photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Abril Fatface and Assistant come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ln` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The ribs are fine, even and have a small shine.
- The change starts at one side and runs across the card.
- At rest only one photo is visible.
- The card turns in the direction of the drag.
- Nothing is drawn while the card is still.
