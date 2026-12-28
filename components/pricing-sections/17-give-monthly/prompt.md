# Give Monthly pricing section

Build the donation picker for River Commons Trust, a fictional river conservation charity. Givers choose monthly or one time, pick one of four amounts or type their own, and can tick an example 25% top-up. Every amount is written as the stretch of river it pays for ("plants 5 metres of riverbank"), the gift is read back as one plain serif sentence, and one button says what will happen: "Give $25 a month". A photo of the river sits beside it. It should feel like a page from the trust's annual report: quiet, specific, never pushy. Churches, schools and animal shelters need only new words and a new photo.

## Composition

- `<section class="gm" aria-labelledby="gm-title">` on warm paper white, content capped at 1160px.
- 960px and up: two columns, `5fr` and `7fr`. Left: the h2 "Keep the river running clear, month after month", a lede, a photo that fills the height that is left (`object-fit: cover`), and the sample note with the photo credit. Right, a `<form>`: Monthly or One time as underlined serif tabs; a 2 by 2 grid of amount tiles, each with a serif amount and what it does; "Or another amount" beside a large underlined field; the top-up checkbox on a pale reed panel; the summary under a 2px ink rule; the button. At 1280x800 the button is visible.
- Under 960px: one column, story first, the photo at 5:2. Under 600px: tiles stay two across, the button spans the width.

## Art direction

- Tokens with the `gm` prefix: paper oklch(98.5% 0.005 120), ink oklch(23% 0.03 215), muted oklch(42% 0.03 210), rule oklch(85% 0.02 190), river oklch(44% 0.08 200), reed soft oklch(93% 0.04 130), on-river oklch(98.5% 0.01 195).
- Lora 500 and 600 (and 500 italic for the summary) for heading, tabs, amounts and summary; Hind 400 to 600 for text. Heading 36 to 60px; tile amounts 36px.
- Tiles are hairline rectangles with a 4px radius; the chosen tile floods river blue-green with paper text. The checked tab gets a 3px river underline. The summary is a 22px italic serif sentence, like a pull quote.

## Interaction

- Frequency and amounts are native radio groups with arrow keys. The tab underline scales in over 220ms; the chosen tile's fill fades in over 200ms (pseudo-element opacity).
- A valid other amount (up to two decimals, between `data-min` and `data-max`; a currency sign and commas are allowed) unchecks the tiles and takes over. Invalid input shows an inline message and `aria-invalid`; clearing the field returns to the checked tile.
- Amounts, their sentences and the currency sign are read from the tiles. A custom amount takes the sentence of the largest tile it reaches and adds "and more" ($35 "tests the water at 5 points, and more").
- The top-up adds the percent written in its own label to what the trust receives ($25 becomes $31.25). Delete the whole label if you have no such scheme.
- The summary restates the gift ("You're giving $25 every month, $300 over a year. Each month that tests the water at 5 points.") and fades in over 240ms when it changes.
- The button text follows the choice ("Give $50 once"). The form sends `amount` and `gm-freq` to its `action`. While `action` is "#" it stays on the page and says "This is a demo, so nothing was sent."

## Accessibility and fallbacks

- Fieldsets and legends for both radio groups; the checkbox label includes the example disclaimer.
- One polite status region reads the summary, debounced by 300ms.
- Focus rings are 3px river and instant, drawn around the whole tile.
- Reduced motion: no underline slide or fades.
- Without JavaScript the tabs, other field, checkbox and radios are hidden (gated by `[data-js]`); the $25 tile shows chosen, with the matching summary and button.

## Content

River Commons Trust, the amounts, what they do, the lede and the top-up are samples. Use costs you can stand behind before going live.

To make it yours: type over the heading and lede; type each amount (any currency sign works) and what it does; change the `src` and `alt` of the one photo; put your payment page in the form's `action`.

## Dependencies

Google Fonts: Lora (500, 600, 500 italic) and Hind (400, 500, 600). One photo linked from `images.unsplash.com`, credited on the page. No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `cents`, `monthly`, `topUp` and the raw field in state; keep `impactOf`, `received` and `parseAmount` as pure functions; build the summary in one function so the screen and live region match.
- Vue: the same with refs and a computed sentence.
- Plain HTML: paste and edit the words.
- Map the `--gm-*` tokens to yours and keep selectors under `.gm`.

## Acceptance checks

- [ ] Default reads "$25 every month, $300 over a year" and "5 points".
- [ ] One time reads "You're giving $25 once."
- [ ] The top-up says "With the top-up we get $31.25 a month."
- [ ] Typing 35 unchecks the tiles and reads "and more"; 0.50 shows the minimum message.
- [ ] $100 reads "restores 4 square metres of reeds".
- [ ] With `action="#"` the button says "nothing was sent"; with a real address it submits.
- [ ] With scripting off the $25 monthly summary is readable.
- [ ] No horizontal scroll from 320px to 1920px.
