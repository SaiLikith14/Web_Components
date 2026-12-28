# Conference Tickets pricing section

Build the tickets section for Offline, a design conference in Lisbon. Three ticket types (Conference only, Conference plus workshop, Online pass) are printed on one strip of off-white stock, joined by dashed perforations with punched notches, on a coral pink field. Each ticket shows today's price very large, the next price and its date in one small line, three things it includes, and a tear-off stub to pick how many. A black counter below adds everything up beside one coral button. Cheerful, with no pressure. Concerts, workshops, museum tickets and market stalls can use the same strip.

## Composition

- `<section class="ct" aria-labelledby="ct-title">` inside `<main>`, content capped at 1200px.
- Head: the `h2` and a facts block (city, dates, the sample-price line), 3:2 from 768px.
- Strip: one rounded off-white block. 1024px and up: three tickets in `1fr 1.18fr 0.9fr` columns, split by 2px dashed seams with a 24px coral notch at each end. Each ticket is a four-row subgrid, so rows line up across tickets. Below 1024px the tickets stack and the seams turn horizontal.
- Ticket: name, today's price at 48 to 68px with "until Feb 28", one line with the next price ("Then $490 until Apr 30"), three features, and a stub with the quantity under a dashed tear line.
- Counter: a black panel, two columns from 768px: the chosen tickets and the group rule on the left, the total (48px) and "Continue with 1 ticket" on the right. At 1280x800 the button is visible.

## Art direction

- Tokens: `--ct-coral` oklch(74% 0.135 18), `--ct-coral-deep` oklch(66% 0.15 18), `--ct-stock` oklch(96.5% 0.012 70), `--ct-stock-2` oklch(92% 0.016 60), `--ct-ink` oklch(19% 0.012 20), `--ct-ink-soft` oklch(38% 0.02 20), `--ct-on-ink` and `--ct-on-ink-soft` for the basket.
- Chakra Petch only, 400 to 700. The h2 is fluid from 36px to 68px at 0.98 leading, with -0.02em tracking. Prices use tabular figures.
- The coral "Continue" button on the black basket is the only primary button.

## Interaction

- Each ticket lists its prices in the page, one line per price with a `<time datetime>` for its last day. On load the script shows the first price whose date has not passed and the one after it, and writes the dates from `datetime`. After the last date the last price stays.
- Steppers: minus and plus around a number input, 0 to 20. A button disables at its limit (focus moves to the input), and typed values are clamped on change.
- Counter: one line per chosen ticket type, the total, and the group rule. The rule is read from its own sentence ("Buy 5 or more in one order and take 15% off."): first the number, then the percent. When it applies, "$202.50 taken off." appears after it. With zero tickets the button reads "Add a ticket first" and is `aria-disabled`.
- The total fades up 4px in 240ms when it changes.

## Accessibility and fallbacks

- Stepper buttons and inputs are labelled with the ticket name, read from its heading.
- Changes are announced once through one polite live region, debounced 300ms.
- Focus rings are 3px ink (coral in the counter), instant. Targets are at least 44px.
- Reduced motion: no total animation or press scale.
- Without JavaScript: all tickets list all three prices with their dates, and the counter shows one Conference only ticket. The steppers are gated by `[data-js]`.

## Content

The names, the city, the dates and the `#checkout` anchor are samples. Keep the "Sample prices" line until yours are real.

To make it yours: type over the heading, the ticket names, prices (any currency sign works), the dates in `datetime`, the features and the group sentence. One price per ticket is fine; delete the other lines. There is no photo.

## Dependencies

Google Fonts: Chakra Petch (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep quantities in state and derive the lines and total from them. Pick today's price in an effect to avoid a hydration mismatch.
- Vue: a reactive quantity object with a computed total. Plain HTML: paste and edit the words.
- Map the `--ct-*` tokens onto your palette and keep selectors under `.ct`. Seams and notches are pseudo-elements on `.ct-ticket + .ct-ticket`.

## Acceptance checks

- [ ] On Dec 22, 2026, Conference only shows $390 and "Then $490 until Apr 30".
- [ ] Two Conference only, one workshop and one Online pass total $1,510 with nothing off.
- [ ] Three Conference only and two Online passes total $1,147.50 with "$202.50 taken off.".
- [ ] Minus disables at 0 and plus at 20, and the action disables with no tickets.
- [ ] One announcement per change.
- [ ] At 1024px and up, ticket rows line up across the strip, and the notches sit on the seams.
- [ ] No horizontal scroll at 320px, and the tickets stack cleanly.
- [ ] With scripting off, every ticket and price is readable.
