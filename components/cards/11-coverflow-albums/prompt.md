# Coverflow Albums

Build a coverflow for Low Tide Records, a fictional record label. Seven square sleeves stand in a row in perspective. The front one faces you and the others turn away a little on both sides, open enough to see each cover. Under them is the track list of the front record.

## Composition

A headline at the top left and two arrow buttons at the top right. The sleeves run across the full width of the section, with the front one in the centre at up to 360px. A short reflection falls under each. Below them, the title, the artist, the price and one solid link to listen stand on the left, and its five tracks with their lengths on the right in one column. On phones the sleeve is 60% of the width and the tracks follow the title.

## Art direction

A soft lilac field with near-black text, so the dark covers stand out like objects on a shelf. Set everything in Red Hat Display, 900 for the title. Covers have square corners, no border and nothing printed on them. The reflection is a flipped copy that fades out, at a quarter of full strength.

## Interaction

One number describes the position of the row. Dragging changes it directly, letting go rounds it to a sleeve with a little momentum, and the arrows change it by one. From that number each sleeve gets its place, turn and depth with `transform`. Pressing a side sleeve brings it forward. The track list changes as soon as a new sleeve leads.

## Accessibility and fallbacks

Sleeves are buttons named after their record, and the front one has `aria-current`. The arrow keys work on the row. The title is announced when it changes. The first and last positions switch off an arrow. Reduced motion jumps between positions without easing. With scripting off, the sleeves become a row that scrolls sideways and all track lists are shown.

## Content

Headline: "Seven records for late hours." It is plain text and wraps by itself. Seven invented records with invented artists, a price, a link and five tracks each, all typed in the HTML in the same order as the covers. Any square crop works as a cover, so it also suits podcasts and books. Add up the total time from the track lengths. Say that they are samples and credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Red Hat Display comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cf` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The front sleeve is always the one in the track list.
- Dragging follows the pointer without lag.
- The total time matches the tracks.
- Side sleeves can be pressed.
- Every record has its own link.
- The page still scrolls when a touch starts on the sleeves.
