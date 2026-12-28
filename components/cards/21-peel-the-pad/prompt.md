# Peel the Pad

Build a photo carousel for Slow Roads, a fictional travel magazine. Ten photos of Morocco lie on top of each other like a thick pad of prints. The top one is peeled off by hand and shows the next, and every page has a story to read.

## Composition

The pad stands upright on the right and is almost as high as the screen. On the left are the headline, the name of the place, one line about its story, the link to read it, two quieter arrows and the count. The curled page flies out over the text for a moment. On phones the pad is on top and the text is below.

## Art direction

A dusty pink wall and deep blue type, the two colours of the towns in the photos. The photos have no frame. The back of a page is plain warm paper with a faint shadow of the picture. Aboreto for the headline, Alata for the rest.

## Interaction

One corner is always slightly lifted. Dragging from anywhere on the photo bends the paper around a roll that follows the pointer, in the direction of the pull. Letting go past a third of the way sends the page off to the left. Before that it falls back. The left arrow brings the last page back. Name, line and link change as soon as a page starts to turn.

## Accessibility and fallbacks

The arrows are buttons and the name of the place is announced. Only the photo on top is read out. Reduced motion swaps the photos without the curl. Without WebGL the same happens. Without scripting the pages form a row that scrolls, each with its name and link.

## Content

Headline: "Morocco, one page at a time." It is plain text and wraps by itself. Every page is one list item with a photo, a name, one line and a link; change those and the script reads the rest from there. Any upright photo works, so the pad can also hold weddings, houses or dishes. Credit every photographer. Say that the stories are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Aboreto and Alata come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pt` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The paper bends around the pull at any angle.
- The next photo lies in the shadow of the roll.
- A short pull falls back, a long pull turns the page.
- The first page follows the last.
- The link always leads to the story of the page on top.
- Nothing is drawn while no page moves.
