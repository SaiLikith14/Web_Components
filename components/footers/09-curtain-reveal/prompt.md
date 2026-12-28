# Curtain Reveal footer

Build a cinematic footer for Vessel Films, a fictional documentary company. The page scrolls up like a lifting curtain and uncovers a dark footer waiting underneath: letterbox bars top and bottom, one huge condensed line, “Tell us the story”, a large email link, an address for each city and a short row of links. It should feel like the last frame of a film.

## Composition

- Full-width dark band; inside, a frame capped at 1360px and centred, between two solid letterbox bars.
- Order: the big line; a hairline; “Commissions and co-productions” over the email beside “Studios” over the cities; then the links left and the copyright right.
- From 768px the middle is two columns, 7 to 5. The cities share a wrapping row: two, three or four of them fit without a change. On phones everything stacks.
- The reveal: the footer is `position: sticky; bottom: 0; z-index: 0`; the content above it is `position: relative; z-index: 1` with a solid background and a soft shadow, so scrolling slides it off the footer. No margin sums needed.
- The sample page above holds one line and a tall photograph, only so there is something to scroll.

## Art direction

- Warm near-black, warm white text, black bars, and brass only on hover and focus.
- Big Shoulders Display at 800 for the line, very large and tight, sentence case. Manrope for everything else; the email is the second largest thing.
- A still film grain from an inline SVG filter at 7% opacity. Never animated.

## Interaction

- As the curtain lifts, a small script moves the big line up 40px into place, in step with how much of the footer is uncovered.
- Hover and focus turn a link brass and draw a 1px underline from the left. The email keeps a faint underline at rest.
- Without a page above it the footer is simply a normal block; the line sits still.

## Accessibility and fallbacks

- On narrow or low windows, and whenever the footer is taller than the window, it becomes a normal static block, checked again on resize.
- Reduced motion: the reveal still follows the visitor’s own scrolling, but the line does not move.
- Without JavaScript the reveal still works, because it is pure CSS.
- Bars and grain are `aria-hidden`; the links sit in a labelled `<nav>`; the list of cities is labelled by “Studios”. Targets are 44px tall and focus outlines are instant.

## Content

- Your own words: type them over the big line, the two small headings, the email and the links. Each city is one `<li>` with a link and a street. Four to seven words work for the big line. The only photo is in the sample page: change its `src` and its credit, or delete it with that page.
- Names, addresses and link targets are samples. Photo by Ivan Bandura on Unsplash.

## Dependencies

Google Fonts: Big Shoulders Display (700, 800) and Manrope (400 to 600). No libraries.

## Integrating into an existing codebase

- The curtain is your own layout: give the wrapper right before the footer `position: relative; z-index: 1`, a solid background and the shadow. No parent of the footer may have `overflow: hidden`, which breaks sticky.
- React or Next.js: render the footer last in the layout, with the scroll listener in `useEffect` and its cleanup.
- Vue: the same in `onMounted` and `onBeforeUnmount`.
- Keep brass as the only accent and only for interaction. Keep selectors under `.cr`.

## Acceptance checks

- At 1440 by 900, scrolling to the end lifts the page off the footer, with a shadow on the curtain’s edge.
- The big line comes to rest exactly in its place.
- With the sample page deleted the footer is complete.
- At 390px the footer is static and nothing overflows.
- A seven-word line wraps inside the frame.
