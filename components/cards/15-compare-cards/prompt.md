# Compare Cards

Build a comparison for Two Wheels Good, a fictional bike shop. Two bikes stand head to head in large photos that touch in the middle. Each side can be swapped for any of the six bikes. Below them the numbers are compared, with the difference said in words.

## Composition

A headline at the top. Under it the two photos fill the full width, half each, with no gap. Below each photo is a row of six small photos to choose from. Then come four rows in three columns: the value on the left, the difference in the middle and the value on the right. On phones the photos stay side by side as tall crops, the choices scroll, and the difference stands above the two values.

## Art direction

An acid lime field with black text. The photos show bikes against coloured walls, so the pair always makes a strong contrast. Set the headline, names and values in Sofia Sans Condensed at 900, and the rest in Sofia Sans. Only black lines separate the rows. Corners are square.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#d4ee40` bg (page background, fills)
- `#0c0f05` ink (text, fills, focus ring)
- `#343c16` soft (text)
- `#aabb5f` wait (fills)
- `#0c0f05` focus (focus ring)

**Type and sizes**

- Largest words ("Pick two. Keep one.") at 1440px wide: Sofia Sans Condensed, 90.9px, weight 900, line height 0.82, letter spacing -0.045em. At 390px wide: 70.2px.
- Body text: Sofia Sans, 15px, weight 400, line height 1.45, letter spacing 0, in `#343c16`.

## Interaction

Choosing a bike wipes its photo in from the outer edge. All numbers and differences are worked out from the data at once, and the better value of each row is underlined. Choosing the bike that already stands on the other side swaps the two.

## Accessibility and fallbacks

Each row of choices is a radio group named after its side, with the names of the bikes as labels. The comparison is a real table with row headers. A short summary is announced after every change. Reduced motion swaps photos at once. With scripting off, the first pair is shown with its full comparison.

## Content

Headline: "Pick two. Keep one." Six invented bikes with a sample weight, gears, price and best use. Credit the photographers.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Sofia Sans Condensed and Sofia Sans come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `cc` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Every difference is right for all pairs, in both directions.
- The same bike never stands on both sides.
- The better value is marked by more than colour.
- Equal values are called equal.
- The table fits a 320px screen.
