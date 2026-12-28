# Drop Notes

Build a hero for Tumble & Tock, a fictional workshop for wooden toys. The headline is made of thick wooden letters. Balls fall on it, bounce off the real curves of each letter, collect in the gaps, and roll off the edge. A framed photo of a toy stands beside the words, and balls land on its frame too. Each letter is tuned, so the balls play a tune.

## Composition

The headline fills the left three quarters in two to four lines, and one tall photo stands at its right, as solid as the letters. The bottom row holds the sentence on the left, two small controls, and the button on the right. The rest is free air for the balls. On phones the headline has three to five lines, with the photo in a wide frame under it.

## Art direction

Pale mint page, tomato red letters with a darker red side that gives them thickness, and balls in navy, yellow, white and green. All flat paint with one small highlight, as on real painted toys. Rammetto One for the letters, M PLUS Rounded 1c for the rest.

## Interaction

A click drops one ball where the pointer is. Holding the button pours a stream. "Pour a handful" does the same from the keyboard. A letter that is hit dips and springs back. "Sound" is off at first; when it is on, each letter plays its note, louder for a harder hit.

## Accessibility and fallbacks

The headline is a real h1 and the canvas is hidden from screen readers. Sound never starts by itself. The number of balls is limited, and drawing stops once they rest. With reduced motion no balls fall on their own. Without scripting the letters are plain red text beside the photo.

## Content

To use your own words, type plain text over the heading in the HTML: the script splits it into even lines and shrinks it only when it has to, and hand-made lines can be kept by wrapping each one in a span. The photo is an ordinary img, cropped to fill its frame: swap it for one clear picture of your product. Sample headline: "Let it all drop." Sentence: "Wooden toys that fall, roll and click just right." Button: "See the marble runs". Say that it is a sample shop and credit the photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Rammetto One and M PLUS Rounded 1c come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `dn` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Balls follow the curves of the letters and can fall through their holes.
- Balls come to rest in gaps and on flat tops.
- Balls land on the photo and roll off its edge.
- A headline of seven words stays whole, inside its own column.
- Hit letters move and spring back.
- Sound is off until it is turned on.
- The headline, sentence and button are visible at 1280 by 800.
