# Masonry Wall

Build a wall of photos for Elsewhere Prints, a fictional print shop. Fourteen landscapes in their own proportions fill the columns without gaps. A filter at the top keeps one kind of place, and the photos left over slide together to close the wall.

## Composition

The headline is a sentence with the filter inside it: "Take me to", followed by five large words to choose from. The wall has four columns on wide screens, three on small laptops and two on phones, with gaps of 16px. Each photo has a caption line with the name of the place on the left. The credit for the photographer stands in the same line.

## Art direction

A pale blue-grey field with ink blue text. The chosen word is solid ink, and the others are a lighter ink that still reads well. Set everything in Epilogue, 500 for the headline with tight spacing. Photos have square corners and no borders. The photos bring all the other colour.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#e1e9ef` bg (page background, fills)
- `#081e33` ink (text, hover, focus ring)
- `#536676` soft (text)
- `#acb9c3` wait (fills)
- `#081e33` focus (focus ring)

**Type and sizes**

- Largest words ("Take me to") at 1440px wide: Epilogue, 51.7px, weight 500, line height 1.02, letter spacing -0.06em. At 390px wide: 37.4px.
- Body text: Epilogue, 15px, weight 400, line height 1.4, letter spacing 0, in `#081e33`.

## Interaction

The wall is laid out with CSS columns. When the filter changes, note where every photo is, hide the ones that do not match, and move the rest from their old place to the new one with `transform` in just under half a second. Photos that come back fade in and grow slightly. The number of photos is announced.

## Accessibility and fallbacks

The filter is a radio group, so the arrow keys work, and the words are its labels. Hidden photos leave the tab order and the reading order. Every photo has useful alt text. Reduced motion changes the wall at once. With scripting off, the whole wall is shown and the filter is hidden.

## Content

Headline: "Take me to the sea, desert, forest or city." Fourteen photos in four groups with short, general captions, never a made-up location. Link every photographer beside their own photo.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Epilogue comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `mw` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- No gaps are left in the columns after filtering.
- Fast changes never leave a photo in the wrong place.
- Captions stay with their photos during the move.
- The filter fits in the headline at 320px.
- Every photographer is credited.
