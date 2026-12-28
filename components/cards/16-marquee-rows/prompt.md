# Marquee Rows

Build two rows of portraits for Second Walk, a fictional dog rescue. Twelve dogs wait for a home. The rows stand still and can be swiped, so every dog can be read and pressed in peace. A button lets them drift slowly in opposite directions, like a parade.

## Composition

A slim head with a big headline on the left, and on the right a quiet button for the movement and one solid link to all dogs. The two rows below run from edge to edge and fill the rest of the screen, six dogs each. The cards are 4:5 photos. The name and age stand under each photo. The second row starts half a card later. On phones the cards are 190px wide.

## Art direction

A white field and black text. The studio backdrops of the photos bring yellow, red, blue, turquoise, pink, orange and green, and neighbours never share a colour. Set the headline in Bagel Fat One and the rest in Nunito Sans. Cards have 20px corners. No borders and no shadows.

## Interaction

At rest each row is a plain scroll area. "Let them walk" starts a linear `transform` animation from the place where the row stands, 40 seconds for one round. A row pauses while the pointer is over it or a card inside has focus. The button then says "Stand still", stops both rows where they are and makes them swipeable again. The photos do not move on hover. The name gets an underline.

## Accessibility and fallbacks

Nothing moves until the visitor asks, and it can always be stopped, as WCAG 2.2.2 asks. The copies that close the loop are hidden from screen readers and from the tab order. Reduced motion takes the button away. With scripting off, the rows scroll by hand.

## Content

Headline: "Twelve good dogs." It is plain text and wraps by itself. Twelve sample names with an age, each with a link to its own page. Any upright photo works, so the rows can also show a team, clients or products. Alt text describes the dog, never a breed you are not sure about. Credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Bagel Fat One and Nunito Sans come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `mr` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The loop has no jump.
- The rows stand still until the button is pressed.
- Starting and stopping never makes a row jump.
- A focused card is always on the screen.
- Two neighbours never have the same backdrop.
- With reduced motion, nothing moves by itself.
