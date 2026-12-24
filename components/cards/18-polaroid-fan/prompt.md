# Polaroid Fan

Build a photo story for Long Weekend, a fictional travel club. Seven instant photos are held like a hand of cards. Each has a handwritten line, and read from left to right they tell one weekend by the sea.

## Composition

The headline is centred at the top, and the fan takes the middle of the section. The photos are up to 270px wide and turn around one point far below them, so they form an even arc. One button sits under the fan, with the credit line at the bottom. On phones the photos are 150px wide and the arc is tighter.

## Art direction

A flat coral field with near-black text. The photos have a clean white frame with a wide lower edge, square corners and a soft shadow, because they are objects lying on each other. Handwriting is Reenie Beanie at a large size. The rest is Work Sans, 700 for the headline. The blues in the photos are the only cold colours.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#fd826a` bg (page background, fills)
- `#1f0b08` ink (text, fills, hover)
- `#421c16` soft (text)
- `#fcfaf6` paper (fills, text, hover)
- `#a9c3cb` wait (fills)
- `#6d170d at 30%` shadow (shadow)
- `#1f0b08` focus (focus ring)

**Type and sizes**

- Largest words ("We only went for the weekend") at 1440px wide: Work Sans, 64px, weight 700, line height 0.98, letter spacing -0.055em. At 390px wide: 36px.
- Body text: Work Sans, 14px, weight 400, line height 1.45, letter spacing 0, in `#421c16`.
- Main button "Gather them up": 52px tall, corners 26px, side padding 28px, 17px at weight 600, `#fcfaf6` on `#1f0b08`.

## Interaction

Pressing a photo pulls it up out of the fan, straightens it and grows it by a quarter, while the others make a little room. Pressing it again puts it back. The button slides all photos into one untidy pile and spreads them out again. The movement is short, with a slight overshoot.

## Accessibility and fallbacks

Each photo is a button named after its caption, with `aria-expanded` for the pulled one. The left and right arrows pull the next photo, and Escape puts it back. Reduced motion changes places at once. With scripting off, the photos lie in rows with a small turn each.

## Content

Headline: "We only went for the weekend." Seven handwritten captions of two to five words in one voice. Credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Work Sans and Reenie Beanie come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pn` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The fan is centred at every width and never leaves the screen.
- The pulled photo is fully visible and on top.
- Every caption fits on one line.
- The order of the photos stays the same after gathering.
- All photos can be reached by keyboard.
