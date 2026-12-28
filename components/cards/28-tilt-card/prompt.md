# Tilt and They Dance

Build a carousel for Studio Barefoot, a fictional dance school. All eight photos are in one ribbed plastic card, like the wobble pictures that came with sweets. Tilting the card changes the picture and the class beside it. While the card rests the photo is clear.

## Composition

One large upright card stands in the middle, almost as high as the screen. The headline is at the top left in very large letters. The name of the class, its day and price, the booking link and two quieter arrows are at the lower right, across from it. On phones the headline is on top, then the card, then the text.

## Art direction

One flat tomato red wall with nearly black type. The photos are full of movement and strong single colours. Abril Fatface, a poster face with thick and thin strokes, for the headline, Assistant for the rest.

## Interaction

At rest the photo is clean and sharp. As soon as the card moves, fine vertical ribs rise on it. Each rib bends the light, so the next photo appears in stripes from one side and both can be seen for a moment. The card turns in space as it is dragged, and the ribs melt away when it settles. Moving the pointer over it makes it wobble a little.

## Accessibility and fallbacks

The arrows are buttons and the name of the class is announced. Only the photo on show is read out. Reduced motion changes the photo at once. Without WebGL the photos change without ribs. Without scripting the classes are a row that scrolls, each with its link.

## Content

Headline: "Tilt it and they dance." It is plain text: type your own, it is split into even lines and shrinks only when it has to. Every class is one list item with a photo, a name, a line of facts and a link; change those and the script reads the rest from there. Any upright photo works: players, actors, cooks or haircuts. Say that classes and prices are samples and credit every photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Abril Fatface and Assistant come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ln` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- At rest the photo has no ribs and no blur.
- While it moves the ribs are fine, even and have a small shine.
- The change starts at one side and runs across the card.
- The name, the facts and the link belong to the photo on show.
- The card turns in the direction of the drag.
- Nothing is drawn while the card is still.
