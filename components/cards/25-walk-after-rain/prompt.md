# Walk After Rain

Build a photo carousel for Last Train Tokyo, a fictional guide to night walks. Ten photos of neon streets stand left and right along a dark wet street, and the reader walks past them.

## Composition

The street fills the upper three quarters. The nearest photo is large on one side, the next ones get smaller towards the middle on both sides. Below it, on plain night blue, stand the headline on the left and the name of the street with a wide slider on the right. On phones these are stacked.

## Art direction

Everything is night blue so that the pink, yellow and green of the photos glow. The type is the pale yellow of a lit window. RocknRoll One, a lively Japanese shop face, for the headline, and M PLUS 2 for the rest.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#050f23` bg (page background, fills)
- `#f8e9a3` ink (text, fills)
- `#485e85` line (fills)
- `#f8e9a3` focus (focus ring)

**Type and sizes**

- Largest words ("The city is best after the rain.") at 1440px wide: RocknRoll One, 66.2px, weight 400, line height 1.06, letter spacing -0.03em. At 390px wide: 33.5px.
- Body text: M PLUS 2, 17px, weight 500, line height 1.45, letter spacing 0, in `#f8e9a3`.

## Interaction

Dragging moves the walker with a little momentum. The slider does the same and can be used with the arrow keys. A photo that is passed slides out beside the walker and the street starts again after the last one. Reflections are broken by small ripples and dry patches.

## Accessibility and fallbacks

The slider is a real range input that reads out the name of the street. Reduced motion jumps from photo to photo. Without WebGL or scripting the photos are a row that scrolls.

## Content

Headline: "The city is best after the rain." Ten short names. Credit every photographer. Say that it is a sample guide.

## Dependencies

Plain HTML, CSS and JavaScript in one file. RocknRoll One and M PLUS 2 come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `wr` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The nearest photo is sharp and never cut off in the middle.
- Reflections move with the photos and break up in the ripples.
- Far photos fade into the night.
- The street has no end.
- Nothing is drawn while nobody walks.
