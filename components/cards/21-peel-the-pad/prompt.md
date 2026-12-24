# Peel the Pad

Build a photo carousel for Slow Roads, a fictional travel magazine. Ten photos of Morocco lie on top of each other like a thick pad of prints. The top one is peeled off by hand and shows the next.

## Composition

The pad stands upright on the right and is almost as high as the screen. On the left are the headline, the name of the place, the count and two arrows. The curled page flies out over the text for a moment. On phones the pad is on top and the text is below.

## Art direction

A dusty pink wall and deep blue type, the two colours of the towns in the photos. The photos have no frame. The back of a page is plain warm paper with a faint shadow of the picture. Aboreto for the headline, Alata for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#ebbaad` bg (page background, fills, hover)
- `#182974` ink (text, lines, hover)
- `#f8f1e7` sheet (shadow)
- `#431d16 at 45%` shade (shadow)
- `#182974` focus (focus ring)

**Type and sizes**

- Largest words ("Morocco, one page at a time.") at 1440px wide: Aboreto, 102.9px, weight 400, line height 0.98, letter spacing -0.035em. At 390px wide: 43.8px.
- Body text: Alata, 14px, weight 400, line height 1.45, letter spacing 0, in `#182974`.

## Interaction

One corner is always slightly lifted. Dragging from anywhere on the photo bends the paper around a roll that follows the pointer, in the direction of the pull. Letting go past a third of the way sends the page off to the left. Before that it falls back. The left arrow brings the last page back.

## Accessibility and fallbacks

The arrows are buttons and the name of the place is announced. Only the photo on top is read out. Reduced motion swaps the photos without the curl. Without WebGL the same happens. Without scripting the photos form a row that scrolls.

## Content

Headline: "Morocco, one page at a time." Ten real places with short names. Credit every photographer. Say that it is a sample magazine.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Aboreto and Alata come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pt` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The paper bends around the pull at any angle.
- The next photo lies in the shadow of the roll.
- A short pull falls back, a long pull turns the page.
- The first page follows the last.
- Nothing is drawn while no page moves.
