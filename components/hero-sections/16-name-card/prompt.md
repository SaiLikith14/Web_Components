# Name Card

Build a portfolio hero for Noa Winter, a fictional designer of objects and rooms. The page holds a name set as wide as the screen, whatever its length, one sentence, and an index of six projects. Moving through the index changes one large photograph.

## Composition

The name runs along the bottom of the screen at full width. Above it, the photo takes the left eight columns, and the right four hold the sentence and contact link at the top and the index at the bottom. There is no top bar: the sentence does that job. On phones the name comes first at full width, then the sentence and the link, then the photo, then the index as a list with 48px rows.

## Art direction

A cool light grey page and near-black text, and no other colour, so the photographs bring all of it. Set everything in Host Grotesk at weight 400. The name uses very tight spacing and a line height of 0.84. A short name fills one line; a long one breaks into two or three even lines and gets smaller, so it never leaves the screen. Photos have square corners. There are no lines between index rows and no numbers beside them.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#dfe1e4` bg (page background, fills)
- `#0d1012` ink (text, hover)
- `#55585c` soft (text)
- `#c1c4c8` wait (fills)
- `#0d1012` focus (focus ring)

**Type and sizes**

- Largest words ("Noa Winter") at 1440px wide: Host Grotesk, 299.9px, weight 400, line height 0.84, letter spacing -0.075em. At 390px wide: 77.9px.
- Body text: Host Grotesk, 30px, weight 400, line height 1.18, letter spacing -0.03em, in `#0d1012`.
- Main button "Write to me": 42px tall, corners 0px, side padding 0px, 18px at weight 500, `#0d1012`.

## Interaction

Pointing at a project wipes its photo in from the left with `clip-path` in 400 milliseconds, over the last one. The other titles in the index fade to mid grey. When the pointer leaves, the last project stays. Focus does the same, and a tap does it on touch screens. The caption under the index says what the project is.

## Accessibility and fallbacks

The index is a list of buttons with `aria-pressed`, and the caption is a status region. All six photos have useful alt text. Mid grey text still reaches 4.5:1. Reduced motion swaps photos at once. With scripting off, the first photo is shown and the index is a plain list.

## Content

Name: "Noa Winter". Sentence: "I design objects, rooms and now and then a building." Link: "Write to me". Six invented projects with a short title and a plain caption. Say that they are samples, and credit the photographers. To use your own, type plain text over the name, and give each project a photo in the photo list and a button in the index, in the same order; the caption is the text in its `data-about`. Any photo works, because it fills its frame.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Host Grotesk comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `nc` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The name fills the width at every size without being cut off.
- Moving quickly down the index ends on the right photo.
- The name, sentence and link are visible at 1280 by 800 without scrolling.
- Every project can be opened with the keyboard and by touch.
- Every photographer is credited.
