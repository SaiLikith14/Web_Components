# Shop Shelf

Build a hero for Ruled, a fictional stationery shop with a very short shelf: four things. The chosen product stands in the middle of the screen in a tall photograph, and the page behind it takes the colour of its backdrop. The product can be bought right there.

## Composition

Three columns under a slim top row. The headline and sentence stand at the bottom left. The photo fills the middle column from the top edge of the screen to the bottom edge. The buying part stands at the bottom right: product name, one line about it, two pack sizes, the price and the bag button. The four products are a row of small square photos above it. On phones the photo comes after the headline as a square, then the shelf, then the buying part.

## Art direction

The field changes with the product: soft blue for the notebook, orange for the scissors, warm white for the pencils and near-black for the paper. Text is near-black ink, or warm white on the dark field. Set everything in Outfit, 600 for the headline with tight spacing. The button uses the text colour of the field. No shadows, outlines or badges.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#65a9de` bg (page background, fills)
- `#0a1018` ink (text)
- `#f8f5ef` paper
- `#65a9de` blue
- `#fc871e` orange (fills)
- `#e1ddda` white (fills)
- `#14131a` black (fills)

**Type and sizes**

- Largest words ("Four good things for a desk.") at 1440px wide: Outfit, 81.9px, weight 600, line height 0.92, letter spacing -0.055em. At 390px wide: 60.5px.
- Body text: Outfit, 20px, weight 400, line height 1.35, letter spacing 0, in `#0a1018`.
- Main button "Add to bag": 60px tall, corners 30px, side padding 28px, 19px at weight 600, `#f8f5ef` on `#0a1018`.

## Interaction

Choosing a product reveals its photo from the bottom up with `clip-path` over the last one, in just under half a second, while the field changes colour. The pack choice changes the price. The bag button adds the pack, counts items in the top row and says what was added.

## Accessibility and fallbacks

Products and packs are native radio buttons with spoken names, so arrow keys work on both. The bag count and the message are status text. Every field and text pair reaches 4.5:1. Reduced motion swaps photo and colour at once. With scripting off, the first product is shown with its price, and all four photos can be seen on the shelf.

## Content

Headline: "Four good things for a desk." Sentence: "We make very little, and keep it in stock." Button: "Add to bag". Four products with a sample price for one and for three. The price for three must be lower for each item, and worked out in the script.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Outfit comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sh` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The field matches the backdrop of each photo.
- The price always equals the chosen pack.
- The bag count goes up by one or three.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- Fast switching ends on the right photo.
- Every photographer is credited.
