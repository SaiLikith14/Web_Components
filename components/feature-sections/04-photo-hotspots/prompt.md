# Photo Hotspots

Build a feature section for the Oblong, a fictional leather backpack. One strong product photo carries four points. Choosing a point moves the photo in on that part of the bag and explains it. It should feel like picking the bag up and turning it in your hands.

## Composition

A hard split. The left half is black and holds the headline at the top, the explanation in the middle, the four parts as a list, and a last row with the price and one buy button. The right half is the photo, edge to edge. On phones the photo comes after the headline in a square frame, followed by the list, the explanation, and the price with a full-width button.

## Art direction

Black and the lime yellow of the photo background, nothing else. Geologica at 800 for the headline, 300 for the large explanation, 500 for the list. The points are 44px lime discs with a black plus. The chosen point turns into a ring. The buy button is solid lime with black text. No shadows, borders or cards.

## Interaction

Choosing a part scales the photo to 1.5 and slides it so that part comes near the centre, in 700ms with a strong ease-out. The points stay the same size. The explanation changes. Pressing the chosen part again, or "Zoom out", moves back out. Escape also moves back out.

## Accessibility and fallbacks

Points and list lines are buttons with the same names, and both show the pressed state. The points are kept out of the tab order, since the list does the same job. The explanation is a polite live region. Reduced motion jumps straight to the new view. With scripting off, all four explanations are listed under their names and the points are left out.

## Content

Headline: "Four things, done properly." Parts: "Handle", "Clasp", "Straps", "Base", each with one sentence about what it is made of and why. Price and button: "$240", "Buy the Oblong". The bag, the brand and the price are samples. To make it yours, change the img and type over the words in the HTML. Each part is one list item that holds its name, its sentence and where its point sits, as --x and --y in percent of the photo. The script draws the points from that list, so parts can be added or taken away. Works for a shoe, a chair, a bike or a room.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Geologica comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `hs` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Each point sits on the part it names at every screen size.
- The photo never shows an empty edge while zoomed.
- The list and the points always agree.
- Escape returns to the whole bag.
- A new photo only needs new positions in the list.
- Name, sentence and position of a part are written in one place.
- Price and button are in view without scrolling at 1280 by 800.
