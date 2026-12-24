# Photo Hotspots

Build a feature section for the Oblong, a fictional leather backpack. One strong product photo carries four points. Choosing a point moves the photo in on that part of the bag and explains it. It should feel like picking the bag up and turning it in your hands.

## Composition

A hard split. The left half is black and holds the headline at the top, the explanation in the middle and the four parts as a list at the bottom. The right half is the photo, edge to edge. On phones the photo comes after the headline in a square frame, followed by the list and the explanation.

## Art direction

Black and the lime yellow of the photo background, nothing else. Geologica at 800 for the headline, 300 for the large explanation, 500 for the list. The points are 44px lime discs with a black plus. The chosen point turns into a ring. No shadows, borders or cards.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#0d0e09` bg (page background, fills, lines)
- `#e8ef58` ink (text, fills, hover)
- `#4e4f3c` line (lines)
- `#e8ef58` focus (focus ring)

**Type and sizes**

- Largest words ("Four things, done properly.") at 1440px wide: Geologica, 71.5px, weight 800, line height 0.96, letter spacing -0.055em. At 390px wide: 50.7px.
- Body text: Geologica, 30px, weight 300, line height 1.32, letter spacing 0, in `#e8ef58`.

## Interaction

Choosing a part scales the photo to 1.5 and slides it so that part comes near the centre, in 700ms with a strong ease-out. The points stay the same size. The explanation changes. Pressing the chosen part again, or "Whole bag", moves back out. Escape also moves back out.

## Accessibility and fallbacks

Points and list lines are buttons with the same names, and both show the pressed state. The points are kept out of the tab order, since the list does the same job. The explanation is a polite live region. Reduced motion jumps straight to the new view. With scripting off, all four explanations are listed.

## Content

Headline: "Four things, done properly." Parts: "Handle", "Clasp", "Straps", "Base", each with one sentence about what it is made of and why. The bag and the brand are fictional. Point positions are written as percentages of the photo.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Geologica comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `hs` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Each point sits on the part it names at every screen size.
- The photo never shows an empty edge while zoomed.
- The list and the points always agree.
- Escape returns to the whole bag.
- A new photo only needs four new positions.
