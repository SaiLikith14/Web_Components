# Open to Detail

Build a plant shelf for Leafhold, a fictional houseplant shop. Eight portraits of plants stand in a grid. Pressing one makes its photo grow out of the grid and settle beside a short care sheet. Closing sends the photo back to where it came from.

## Composition

A headline and one sentence at the top left, then a grid of four columns by two rows. Photos are 4:5 with the name underneath. The open sheet covers the screen: the photo on the left at the same 4:5 shape, and on the right the name, one useful sentence, a list of light, water and pets, and the arrows. On phones the grid has two columns and the sheet stacks, with the photo on top.

## Art direction

A deep leaf green field and pale green-white text. The photos share one warm beige backdrop, so the set looks like one shoot. The sheet is that pale tone with dark green text. Set everything in Onest, 500 for headings with tight spacing. Photos have 6px corners. No shadows and no icons for care facts.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#173f24` bg (page background, fills, hover)
- `#edf5e6` ink (text, hover)
- `#c0d1b7` soft (text)
- `#eaf2e2` sheet (fills, text, hover)
- `#092613` dark (text, lines, fills)
- `#3b5842` mid (text)
- `#b2c4ae` line (lines)
- `#bbab9a` wait (fills)
- `#edf5e6` focus (focus ring, hover)

**Type and sizes**

- Largest words ("Plants that forgive you") at 1440px wide: Onest, 76px, weight 500, line height 1, letter spacing -0.055em. At 390px wide: 40px.
- Body text: Onest, 19px, weight 400, line height 1.45, letter spacing 0, in `#c0d1b7`.

## Interaction

On opening, measure the photo in the grid and the one in the sheet, then move the second from the place of the first with `transform`. Both have the same shape, so nothing stretches. It takes just under half a second. The text fades in behind it. Closing plays the same path back. The arrows and arrow keys change the plant inside the open sheet.

## Accessibility and fallbacks

Use a native `dialog`, so focus stays inside, Escape closes it and focus returns to the plant that is showing. Care facts are a description list. The change of plant is announced. Reduced motion opens and closes at once. With scripting off, every care sheet is printed under its photo.

## Content

Headline: "Plants that forgive you." Eight common houseplants with true, general care advice: light, water and whether it is safe for pets. Credit the photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Onest comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `od` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The photo starts and ends exactly on its place in the grid.
- Closing after stepping to another plant returns to that plant.
- Escape, the close button and a press outside the sheet all close it.
- Care facts match the plant in the photo.
- The sheet fits a phone without sideways scrolling.
