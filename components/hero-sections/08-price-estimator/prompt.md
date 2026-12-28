# Price Estimator

Build a hero for Fresh Lane, a fictional home cleaning service, where the headline is the price. "Your home, clean for $112." stands over a photograph of a sunlit bedroom, and the number changes as the visitor describes their home. No quote form, no waiting for an email.

## Composition

A photograph fills the screen behind three rows. A slim top row, then the headline on two lines at the left, ending in the price on a white block, with one sentence under it, then a white bar that touches both sides and the bottom of the screen. The bar has four equal parts split by thin lines: bedrooms, bathrooms, how often, and the main button with the length of the visit above it. On phones the button follows the sentence, and the controls stack in the white bar below.

## Art direction

One bright, quiet photograph of a real room with the light coming in, empty on the left where the words stand. A soft wash of the wall colour runs in from the left so the words stay readable. Warm near-black ink, white, and one deep green used for the price, the range handles and the button. Set everything in Bricolage Grotesque, 600 for the headline with tight spacing. No icons or shadows. Credit the photographer on the page.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#ede7de` bg (page background, fills)
- `#221c15` ink (text, fills, hover)
- `#554f47` soft (text)
- `#fefdfb` white (fills, lines, text)
- `#e1ddd7` line (lines)
- `#145538` green (text, focus ring, shadow)
- `#0a3d27` deep (hover)
- `#221c15` focus (focus ring)

**Type and sizes**

- Largest words ("Your home, clean for") at 1440px wide: Bricolage Grotesque, 108.2px, weight 600, line height 1.02, letter spacing -0.05em. At 390px wide: 54.6px.
- Body text: Bricolage Grotesque, 21px, weight 500, line height 1.45, letter spacing 0, in `#221c15`.
- Main button "Book this clean": 56px tall, corners 12px, side padding 20px, 19px at weight 600, `#fefdfb` on `#145538`. Full width on phones.

## Interaction

The price is worked out from hours: a base, plus time for each room, multiplied by an hourly rate, less a stated amount off for regular visits. The words "in total" stand beside the price, and "a visit" when the visits are regular. When a control moves, the number counts to its new value in a third of a second. The names of the values follow the numbers, such as "1 bedroom" and "2 bedrooms". The button sums up the choice and answers in the page.

## Accessibility and fallbacks

Rooms are native ranges with visible labels and spoken values such as "2 bedrooms". How often is a group of native radio buttons. The new price is announced once, after a short pause. The price block keeps its width while counting, so words do not jump. Reduced motion changes the number at once. With scripting off, the headline shows a true sample price and the ranges are hidden.

## Content

Headline: "Your home, clean for $112." Sentence: "Set the size of your home. The price above is the price you pay." Button: "Book this clean". Rate, hours and amounts off are samples, and the page says so. To use your own words, type over the heading: the price is its own element right after it, so it always follows your words on the same line or the next. The two ranges can count anything (rooms, windows, trees, hours); their names stand on them as `data-one` and `data-many`. Swap the photo for any wide photo that is calm on the left.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Bricolage Grotesque comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `pe` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The headline always equals the price from the stated rate and hours.
- Three digit and two digit prices both fit at 320px.
- Singular and plural names are correct.
- Words over the photo keep 4.5:1 at every width.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- Weekly is never more expensive for each visit than a single clean.
