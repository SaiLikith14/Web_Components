# Walk After Rain

Build a photo carousel for Last Train Tokyo, a fictional company for night walks. Ten photos of neon streets stand on a dark wet street. The chosen one stands in the middle and faces the reader, and below it are its name, its price and a link to book it.

## Composition

The street fills the upper three quarters. The chosen photo is large, sharp and whole in the middle. The next ones stand further back on both sides, turned a little towards it. Below, on plain night blue, stand the headline on the left, and on the right the name of the walk, one line of facts, the booking link and a slider. On phones these are stacked.

## Art direction

Everything is night blue so that the pink, yellow and green of the photos glow. The type and the link are the pale yellow of a lit window. RocknRoll One, a lively Japanese shop face, for the headline, and M PLUS 2 for the rest.

## Interaction

Dragging sideways moves the walker with a little momentum. The slider does the same and can be used with the arrow keys. A press on a photo at the side brings it to the middle. The photo that is left behind slides out beside the walker, and the street starts again after the last one. Name, facts and link change at once. Reflections are broken by small ripples and dry patches.

## Accessibility and fallbacks

The slider is a real range input that reads out the name of the walk. Reduced motion jumps from photo to photo. Without WebGL or scripting the walks are a row that scrolls, each with its own name, facts and link.

## Content

Headline: "The city is best after the rain." It is plain text: type your own, it wraps by itself. Every walk is one list item with an image, a name, a line of facts and a link; change those and the script reads the rest from there. Any upright photo works, and night photos glow the most. Credit every photographer. Say that walks and prices are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. RocknRoll One and M PLUS 2 come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `wr` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The chosen photo faces the reader and nothing covers it.
- The name, the facts and the link always belong to the photo in the middle.
- Reflections move with the photos and break up in the ripples.
- The street has no end.
- The page still scrolls when a finger moves up or down on the photos.
- Nothing is drawn while nobody walks.
