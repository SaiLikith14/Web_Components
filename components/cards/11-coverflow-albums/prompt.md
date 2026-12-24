# Coverflow Albums

Build a coverflow for Low Tide Records, a fictional record label. Seven square sleeves stand in a row in perspective. The front one faces you and the others lean away on both sides. Under them is the track list of the front record.

## Composition

A headline at the top left and two arrow buttons at the top right. The sleeves run across the full width of the section, with the front one in the centre at up to 360px. A short reflection falls under each. Below them, the title and artist of the record stand on the left, and its five tracks with their lengths on the right in one column. On phones the sleeve is 60% of the width and the tracks follow the title.

## Art direction

A soft lilac field with near-black text, so the dark covers stand out like objects on a shelf. Set everything in Red Hat Display, 900 for the title. Covers have square corners, no border and nothing printed on them. The reflection is a flipped copy that fades out, at a quarter of full strength.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#cdbfe9` bg (page background, fills, hover)
- `#151024` ink (text, lines, hover)
- `#413659` soft (text)
- `#a496c1` line (lines)
- `#2f2b3b` wait (fills)
- `#151024` focus (focus ring)

**Type and sizes**

- Largest words ("Seven records for late hours") at 1440px wide: Red Hat Display, 64px, weight 900, line height 0.96, letter spacing -0.05em. At 390px wide: 36px.
- Body text: Red Hat Display, 17px, weight 500, line height 1.45, letter spacing 0, in `#413659`.

## Interaction

One number describes the position of the row. Dragging changes it directly, letting go rounds it to a sleeve with a little momentum, and the arrows change it by one. From that number each sleeve gets its place, turn and depth with `transform`. Pressing a side sleeve brings it forward. The track list changes as soon as a new sleeve leads.

## Accessibility and fallbacks

Sleeves are buttons named after their record, and the front one has `aria-current`. The arrow keys work on the row. The title is announced when it changes. The first and last positions switch off an arrow. Reduced motion jumps between positions without easing. With scripting off, the sleeves become a row that scrolls sideways and all track lists are shown.

## Content

Headline: "Seven records for late hours." Seven invented records with invented artists and five tracks each. Add up the total time from the track lengths. Say that they are samples and credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Red Hat Display comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cf` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The front sleeve is always the one in the track list.
- Dragging follows the pointer without lag.
- The total time matches the tracks.
- Side sleeves can be pressed.
- The page still scrolls when a touch starts on the sleeves.
