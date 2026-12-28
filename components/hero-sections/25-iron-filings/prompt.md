# Iron Filings

Build a hero for Room Nine, a fictional series of evening science talks. The headline is made of loose iron filings on a yellow sheet, and the visitor holds a bar magnet. The filings behave like the real thing, so the page teaches a little physics before a word is read.

## Composition

The headline fills the screen in two or three lines, set wide. A bar magnet lies waiting beside the shortest line, or under the words when every line is long. Along the bottom run a small photo of what is on offer, the sentence, two quiet controls and the button. On phones the headline takes three to five lines, the magnet lies under it, and the photo stands beside the sentence.

## Art direction

One flat, strong yellow, and black. The only other colours are the red and white of the magnet. Each filing is a tiny dark sliver with a pale edge and a small shadow, packed tightly. A faint print of fine iron dust lies under the filings in the shape of the words, so they can be read even while the filings move. Encode Sans Expanded Black for the shape of the letters, Encode Sans for the rest.

## Interaction

The magnet follows the pointer. Filings near it swing to line up with the field and crowd around both ends, showing the curved lines between them. When it moves away, they spring back into the letters. "Turn the magnet" rotates it a quarter turn. "Scatter" throws them all in the air and they fall back into place. While the magnet lies still its pull is weak, so it does not disturb the words.

## Accessibility and fallbacks

The headline is a real h1 and the canvas is hidden from screen readers. The magnet is a button that moves with the arrow keys. Everything stops as soon as the filings are still. Reduced motion starts with the headline already formed. Without WebGL the headline is solid black.

## Content

To use your own words, type plain text over the heading in the HTML: the script splits it into even lines and shrinks it only when it has to, and hand-made lines can be kept by wrapping each one in a span. The photo is an ordinary img of any shape: swap it for a picture of your product, place or event. Sample headline: "Feel the pull." Sentence: "Eight evenings of physics you can hold, from magnets to black holes." Button: "Get a seat, $15". Say that the talks are samples and credit the photographer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Encode Sans Expanded and Encode Sans come from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `fe` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- A headline of any length can be read at once, and the resting magnet does not touch it.
- Curved field lines can be seen between the two ends of the magnet.
- Turning the magnet turns the pattern with it.
- The magnet can be moved with the keyboard.
- Nothing runs once the filings are still.
- The headline, sentence and button are visible at 1280 by 800.
