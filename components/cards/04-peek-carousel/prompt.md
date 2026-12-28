# Peek Carousel

Build a homes carousel for Lowfield, a fictional estate agent. Large landscape photos sit on a track that scrolls sideways, and the next house always peeks in from the right. It is the carousel most sites need, done carefully and without a library.

## Composition

A headline on the left and two round arrow buttons on the right, capped at 1280px. The track below runs the full width of the screen, but its first card lines up with the headline. Each card is up to 860px wide, or 78% of the section, with the photo at 54% of the screen height. Under it: the name and price on one line, then bedrooms, size and a link. A thin progress line and the photo credits close the section. On phones a card takes 86% of the width, the link drops to its own line, and the arrow buttons are hidden because a swipe does the same.

## Art direction

White, near-black text, one clear blue for links and focus. Set everything in Instrument Sans with a tight, medium-weight headline. Corners are only 4px and there are no shadows or borders, so the photographs carry all the colour. Choose sharp architecture photos in strong daylight or at dusk.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fcfcfa` white (page background, fills, hover)
- `#111418` ink (text, lines, hover)
- `#54585f` muted (text)
- `#cfd1d5` line (lines, fills)
- `#0056c5` blue (focus ring, text)
- `#b3c0ca` wait (fills)

**Type and sizes**

- Largest words ("Houses with good light") at 1440px wide: Instrument Sans, 68px, weight 500, line height 1, letter spacing -0.045em. At 390px wide: 36px.
- Body text: Instrument Sans, 14px, weight 400, line height 1.45, letter spacing 0, in `#54585f`.

## Interaction

Use a native scroll container with `scroll-snap-type: x mandatory`, so touch, trackpad and wheel work by themselves. The arrow buttons move one card and are disabled at each end. A mouse can drag the track, and a quick flick moves on one card. Snapping is switched off during the drag and comes back after the glide. Each photo is 116% of its frame and drifts a little against the scroll, using `transform` only.

## Accessibility and fallbacks

The track is a labelled, focusable list. Left, right, Home and End keys move it. Links name the house they open. Focus is a 3px blue outline. Reduced motion removes the drift and the smooth scrolling. Without scripting, the arrows and progress line are hidden and the track still scrolls and snaps. A photo that fails to load is tried twice more.

## Content

Headline: "Houses with good light". It is plain text and wraps by itself. Five houses with a short name, bedrooms, size, a sample price and a link to their own page. Each house is one list item, so change its photo and words there. Any wide photo works, for rooms, finished jobs or products too. Say that listings and prices are samples, and credit every photographer with links to their Unsplash profile and to Unsplash.

## Dependencies

Plain HTML, CSS and JavaScript in one file. The fonts come from Google Fonts and the photos are linked from `images.unsplash.com` at a sensible size. No carousel library is needed.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React, keep pointer tracking in refs, not state, and remove listeners and observers on unmount.

## Acceptance checks

- The next card is always partly visible until the last one.
- The first card lines up with the headline at every width.
- Links can still be clicked after a drag.
- Prices and names stay on one line at 390px.
- Only the track scrolls sideways, never the page.
