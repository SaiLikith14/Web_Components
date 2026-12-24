# Split Slider

Build a full-screen slider for Marl & Co, a fictional clothes brand. Five looks are shown one at a time. The screen is split in two: a portrait photo on one side, and the name, price and button on the other. The two halves pass each other when the look changes.

## Composition

Both halves are exactly 50% of the width and the full height of the screen. The name is set as large as the text half allows, at the bottom left, with one line about the cloth and the price above the button. The arrows sit at the top right of the text half beside the counter. On phones the photo is on top at 56% of the height, the text is below, and the halves move sideways.

## Art direction

The text half has the colour of the backdrop in the photo: rust red, teal, ochre, midnight blue and pink. Its text colour is chosen for each so it always reads well. Set everything in Syne, 800 for the names, which are wide and fill the width. No borders, no gaps and no corners.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#81140a` bg (page background, fills)
- `#fcefe5` ink (text)
- `#81140a` red
- `#fce4c4` red ink
- `#005e6e` teal
- `#eaf8fb` teal ink
- `#d49323` gold
- `#400502` gold ink
- `#10142a` night
- `#eedf3f` night ink
- `#e3a4ab` pink
- `#0d244f` pink ink
- `#fcefe5` focus (focus ring)

**Type and sizes**

- Largest words ("Long Trench") at 1440px wide: Syne, 99.2px, weight 800, line height 0.88, letter spacing -0.055em. At 390px wide: 55.5px.
- Body text: Syne, 19px, weight 500, line height 1.4, letter spacing 0, in `#fce4c4`.
- Main button "Add to bag": 56px tall, corners 0px, side padding 32px, 17px at weight 700, `#81140a` on `#fce4c4`.

## Interaction

One number describes the position. The photos travel up while the texts travel down, in step. A mouse drag or a swipe moves both directly, and letting go settles on the nearest look. After the last look comes the first again, by travelling back through all of them. It never plays by itself.

## Accessibility and fallbacks

The arrows are buttons with names. The left, right, up and down keys work when the slider has focus. Only the current text half can be reached by keyboard and screen readers, and its change is announced. Reduced motion changes looks without travel. With scripting off, all five looks are listed below each other.

## Content

Section name: "Five looks for one cold week." Five pieces with a short name, one sentence about the material, a size range and a sample price. Credit the photographer in each look.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Syne comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sl` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Photo and text always belong together at rest.
- Dragging moves both halves the same distance in opposite directions.
- Every name fits its half from 320 to 1920px.
- Text reaches 4.5 to 1 on all five colours.
- A vertical swipe on a phone still scrolls the page.
