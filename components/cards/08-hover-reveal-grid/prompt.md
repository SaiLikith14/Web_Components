# Hover Reveal Grid

Build a grid of six evening classes for Handmade Mondays, a fictional craft studio. At rest each card is a dark, warm photo of hands at work with the name, date and price of the class below it. Pointing at a card slides up a drawer with the time, the places left and a button.

## Composition

A headline on the left and one sentence on the right, then a grid of three columns by two rows. Cards are 4:5. The name of the class sits on a solid strip at the bottom of the photo, with the date and price at its right, and is the top edge of the drawer. On tablets there are two columns. On phones there is one column of cards at 5:4 and the details are always open underneath.

## Art direction

An ochre field with near-black text. The photos are dark and lit from the side, so they look like windows in the wall. Strips and drawers are near-black with warm white text, and the button is ochre. Set everything in Zilla Slab, 600 for the headline and names. Corners are square. No icons, no shadows.

## Interaction

The drawer moves up with `transform` in 320 milliseconds when a card is pointed at or anything inside it has focus. Pressing "Hold a place" lowers the number of places and changes the button to a quieter "Let it go", which gives the place back. A solid link to book the class appears beside it.

## Accessibility and fallbacks

Every card is an `article` with a heading. The button is always in the tab order, and focusing it opens the drawer. Touch screens never need hover, because the details are open. The count is a status region. Reduced motion shows the drawer at once. With scripting off, the drawers are open and every card has its booking link.

## Content

Headline: "Make something on a Monday." Six classes: throwing bowls, hand planes, glass beads, loom weaving, leather and silver. The headline is plain text and wraps by itself. Each class has a sample date, a sample price, a number of places and a link, all typed once in its own card. Any photo works, since each is cropped, so the cards also suit gyms, tours and salons. Credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Zilla Slab comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `hr` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Name, date and price are visible at rest and when open.
- The drawer opens with the keyboard.
- Nothing depends on hover on a touch screen.
- The count and the button always agree.
- Text on the drawer reaches 4.5 to 1.
