# Conference Tickets pricing section

Build the tickets section for Offline, a design conference in Lisbon. Three ticket types (Conference only, Conference plus workshop, Online pass) are printed on one strip of off-white stock, joined by dashed perforations with punched notches, on a coral pink field. Each ticket shows its price windows (Early, Standard, Late) as a dated timeline, with the current window picked from today's date, and a tear-off stub holds its quantity stepper. A black basket counter adds everything up and applies a stated sample group rate. Cheerful, with no pressure.

## Composition

- `<section class="ct" aria-labelledby="ct-title">` inside `<main>`, content capped at 1200px.
- Head: the `h2` and a facts block (city, dates, a sample-price line naming today), 3:2 from 768px.
- Strip: one rounded off-white block. 1024px and up: three tickets in `1fr 1.18fr 0.9fr` columns, split by 2px dashed seams with a 24px coral notch at each end. Each ticket is a six-row subgrid, so rows line up across tickets. Below 1024px the tickets stack and the seams turn horizontal.
- Ticket: name with "Admits one", the current price at 40 to 52px, one line of copy (boxed as the recommendation on the workshop ticket), three features, the window row, and a stub under a dashed tear line.
- Basket: a black panel. 1024px and up it has three columns (lines, group rate, totals and action); at 768px two; on phones one.

## Art direction

- Tokens: `--ct-coral` oklch(74% 0.135 18), `--ct-coral-deep` oklch(66% 0.15 18), `--ct-stock` oklch(96.5% 0.012 70), `--ct-stock-2` oklch(92% 0.016 60), `--ct-ink` oklch(19% 0.012 20), `--ct-ink-soft` oklch(38% 0.02 20), `--ct-on-ink` and `--ct-on-ink-soft` for the basket.
- Chakra Petch only, 400 to 700. The h2 is fluid from 36px to 68px at 0.98 leading, with -0.02em tracking. Prices use tabular figures.
- The window row is one 2px black outline split in three. The current cell is inverted (black with off-white text) and carries a small coral "Now" flag.
- The coral "Continue" button on the black basket is the only primary button.

## Interaction

- On load the script finds the window that holds today (end dates inclusive): Early to Feb 28, Standard to Apr 30, Late to Jun 9, 2027, all samples. It sets the big price, the "Now" flag, `aria-current` and the "to" or "ended" labels. After the last date it shows Late prices and says the dates have passed.
- Steppers: minus and plus around a number input, 0 to 20. A button disables at its limit (focus moves to the input), and typed values are clamped on change.
- Basket: one line per ticket type with a quantity above zero, then the subtotal, group rate and total. At 5 or more tickets the whole order is 15% off (rounded to cents), and the status line says "Applied". With zero tickets the action reads "Add a ticket to continue" and is `aria-disabled`.
- The total fades up 4px in 240ms when it changes.

## Accessibility and fallbacks

- Stepper buttons and inputs are labelled with the ticket name.
- Basket changes are announced once through one polite live region, debounced 300ms.
- The current window is marked with text ("Now") and `aria-current`, not colour alone.
- Focus rings are 3px ink (coral in the basket), instant. Targets are at least 44px.
- Reduced motion: no total animation or press scale.
- Without JavaScript: all tickets, windows and Early prices show, and the basket shows the default of one Conference only ticket. The steppers are gated by `[data-js]`.

## Content

`WINDOWS`, `TICKETS`, `GROUP_MIN` and `GROUP_RATE` are sample data. The ticket copy, the city, the dates and the `#checkout` anchor are placeholders. Keep the "Sample prices" line and the "Demo basket" note.

## Dependencies

Google Fonts: Chakra Petch (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep quantities in state and derive the basket with the pure `basket(qty, windowId)`. Compute the window in an effect to avoid a hydration mismatch.
- Vue: a reactive quantity object with a computed basket. Plain HTML: paste and edit the constants.
- Map the `--ct-*` tokens onto your palette and keep selectors under `.ct`. Seams and notches are pseudo-elements on `.ct-ticket + .ct-ticket`.

## Acceptance checks

- [ ] On Dec 22, 2026, Early is marked "Now" on all three tickets.
- [ ] Two Conference only, one workshop and one Online pass total $1,510 with no group rate.
- [ ] Three Conference only and two Online passes total $1,147.50 after $202.50 off.
- [ ] Minus disables at 0 and plus at 20, and the action disables with an empty basket.
- [ ] One announcement per change.
- [ ] At 1024px and up, ticket rows line up across the strip, and the notches sit on the seams.
- [ ] No horizontal scroll at 320px, and the tickets stack cleanly.
- [ ] With scripting off, every ticket and price is readable.
