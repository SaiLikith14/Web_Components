# Polaroid Fan

Build a photo story for Long Weekend, a fictional travel club. Seven instant photos are held like a hand of cards. Each has a handwritten line, and read from left to right they tell one weekend by the sea. The section sells that weekend.

## Composition

The headline and one line with the offer are centred at the top, and the fan takes the middle of the section. The photos are up to 264px wide and turn around one point far below them, so they form an even arc, and one photo lies in front from the start. Under the fan stands one solid link with a quiet button beside it. On phones the photos are a third of the width, the arc is tighter, and the pulled photo grows more.

## Art direction

A flat coral field with near-black text. The photos have a clean white frame with a wide lower edge, square corners and a soft shadow, because they are objects lying on each other. Handwriting is Reenie Beanie at a large size. The rest is Work Sans, 700 for the headline. The blues in the photos are the only cold colours.

## Interaction

Pressing a photo pulls it out of the fan, straightens it, and grows it by a quarter, so its line can be read in full, while the others make a little room. Pressing it again puts it back. The button slides all photos into one untidy pile and spreads them out again. The movement is short, with a slight overshoot.

## Accessibility and fallbacks

Each photo is a button named after its caption, with `aria-expanded` for the pulled one. The left and right arrows pull the next photo, and Escape puts it back. Reduced motion changes places at once. With scripting off, the photos lie in rows with a small turn each.

## Content

Headline: "We only went for the weekend." It is plain text and wraps by itself. One line with what is offered and from what price, marked as a sample, and one link. Seven handwritten captions of two to five words in one voice; each is typed under its own photo in the HTML. Any photo works, since each is cropped to a square. Credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Work Sans and Reenie Beanie come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pn` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The fan is centred at every width and never leaves the screen.
- The pulled photo is fully visible and on top.
- The caption of the pulled photo can be read in full.
- The link is visible before anything is pressed.
- The order of the photos stays the same after gathering.
- All photos can be reached by keyboard.
