# Give Monthly pricing section

Build the donation picker for River Commons Trust, a fictional river conservation charity. Givers choose monthly or one time, pick one of four amounts or type their own, and can tick an example 25% top-up. Every amount is written as the stretch of river it pays for ("plants 5 metres of riverbank"), and the gift is read back as one plain serif sentence. Payment is switched off in the demo and says so. It should feel like a page from the trust's annual report: quiet, specific, never pushy.

## Composition

- `<section class="gm" aria-labelledby="gm-title">` on warm paper white, content capped at 1160px.
- 960px and up: two columns, `5fr` and `7fr`. Left: the h2 "Keep the river running clear, month after month", a lede, a drawn river (wavy blue-green strokes with a few reeds, inline SVG, `aria-hidden`) and "Sample amounts in US dollars. Impacts are sample estimates." Right, a `<form>`: Monthly or One time as underlined serif tabs; a 2 by 2 grid of amount tiles, each with a serif amount and its impact; a sample costs note; "Or another amount" as a large underlined field with a "$" prefix; the top-up checkbox on a pale reed panel; the summary under a 2px ink rule; the disabled action and its demo note.
- Under 960px: one column, story first. Under 600px: the drawing hides, tiles stay two across, the action spans the width.

## Art direction

- Tokens with the `gm` prefix: paper oklch(98.5% 0.005 120), page oklch(96.5% 0.008 150), ink oklch(23% 0.03 215), muted oklch(42% 0.03 210), rule oklch(85% 0.02 190), river oklch(44% 0.08 200), river soft oklch(94% 0.03 195), river light oklch(72% 0.07 200), reed oklch(52% 0.1 135), reed soft oklch(93% 0.04 130), on-river oklch(98.5% 0.01 195).
- Lora 500 and 600 (and 500 italic for the summary) for heading, tabs, amounts and summary; Hind 400 to 600 for text. Heading 36 to 60px; tile amounts 36px.
- Tiles are hairline rectangles with a 4px radius; the chosen tile floods river blue-green with paper text. The checked tab gets a 3px river underline. The summary is a 22px italic serif sentence, like a pull quote.

## Interaction

- Frequency and amounts are native radio groups with arrow keys. The tab underline scales in over 220ms; the chosen tile's fill fades in over 200ms (pseudo-element opacity).
- A valid other amount (up to two decimals, $1 to $50,000; "$" and commas allowed) unchecks the tiles and takes over. Invalid input shows an inline message and `aria-invalid`; clearing the field returns to the checked tile.
- Impact uses sample costs: $2 a metre of bank, $5 a water test, $25 a patrol hour, $25 a square metre of reed bed. A custom amount uses the work of the largest preset it reaches and scales proportionally ($35 tests the water at 7 points). Tests are whole numbers; other quantities floor to one decimal under 10.
- The top-up adds a stated example 25% to what the trust receives, and the impact is recomputed on that ($25 becomes $31.25, enough for 6 tests).
- The summary restates the gift ("You're giving $25 every month, $300 over a year. Each month that tests the water at 5 points.") and fades in over 240ms when it changes.
- "Continue to payment" is `aria-disabled="true"` and focusable; on click or Enter it shows "Demo: payment is switched off, nothing was sent."

## Accessibility and fallbacks

- Fieldsets and legends for both radio groups; the checkbox label includes the example disclaimer.
- One polite status region reads the summary, debounced by 300ms.
- Focus rings are 3px river and instant, drawn around the whole tile.
- Reduced motion: no underline slide or fades.
- Without JavaScript the tabs, other field, checkbox and radios are hidden (gated by `[data-js]`); the $25 tile shows chosen, with "Showing a $25 monthly gift" and the matching summary.

## Content

River Commons Trust, the amounts, impacts, unit costs, lede and top-up scheme are placeholders. Use audited costs before going live, and keep the example scheme labelled or swap in a real one.

## Dependencies

Google Fonts: Lora (500, 600, 500 italic) and Hind (400, 500, 600). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `cents`, `monthly`, `topUp` and the raw field in state; use the pure `impactOf`, `received` and `parseAmount` functions; build the summary in one function so the screen and live region match.
- Vue: the same with refs and a computed sentence.
- Plain HTML: paste and edit `IMPACTS`, the tiles and the costs note together.
- Map the `--gm-*` tokens to yours and keep selectors under `.gm`. Replace the demo submit handler with your payment provider's hosted checkout.

## Acceptance checks

- [ ] Default reads "$25 every month, $300 over a year" and "5 points".
- [ ] One time reads "You're giving $25 once."
- [ ] The top-up says the trust receives $31.25 and 6 tests.
- [ ] Typing 35 unchecks the tiles and reads 7 points; 0.50 shows the minimum message.
- [ ] $100 reads "restores 4 square metres of reed bed".
- [ ] The action never submits and says "nothing was sent".
- [ ] With scripting off the $25 monthly summary is readable.
- [ ] No horizontal scroll from 320px to 1920px.
