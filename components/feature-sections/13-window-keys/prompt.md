# Window Keys

Build a feature section for Tack, a fictional shared house with rooms to work, make, rest and eat. Its four rooms are four keys. Pressing a key opens that room: its photo grows and the others move aside. It should feel fast, exact and a little like an instrument, and show the whole place in four presses.

## Composition

Three bands, full width. The top one holds the headline and one short instruction on the left and the main button on the right. The middle one is the desk: the open room as a large photo with its name and one sentence on it, and the others stacked in a narrow column beside it. The bottom one is a row of giant keys, each with its number and its name. On phones the open room is on top, the others are a row under it, and the keys form two rows of two, followed by the button.

## Art direction

Light warm grey field, near-black type and one strong orange for the open room: its key and the block behind its words. Sometype Mono for everything, 700 for the headline and the key numbers. Keys are plain near-black rectangles with rounded corners. The photos have square corners and no frames. No window buttons, bars or icons.

## Interaction

Pressing a key, its number on the keyboard, or a photo opens that room. Panels glide and grow to their new places in 220ms. Arrow left and right open the room before or after. The keys are built from the rooms in the HTML, so names and numbers always match.

## Accessibility and fallbacks

Keys are buttons with a pressed state. The keyboard shortcuts only work while the focus is inside the section, so they never take keys from the rest of the page. The open room is announced in words. Reduced motion moves the panels at once. With scripting off, all rooms are shown in a grid with their sentences, without keys.

## Content

Headline: "Four rooms. One key." Rooms: "Work", "Make", "Rest", "Eat", each with a photo and one sentence. Button: "Book a trial day". The house is fictional. To make it yours, type over the words in the HTML and give each article your own img, name and sentence. Three to five articles work, and each gets its key by itself. A hotel, a gym, a school, a clinic or a studio with a few services can use it.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Sometype Mono comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `wk` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The number keys work after clicking anywhere in the section.
- The number keys do nothing while the focus is elsewhere.
- The name on a key is the name on its photo, written once.
- The words have a solid ground, so any photo works.
- Removing or adding a room keeps the desk full.
- The main button is in view without scrolling at 1280 by 800.
