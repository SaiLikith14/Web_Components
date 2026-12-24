# Subscription Desk pricing section

Build the subscriptions section for The Sunday Ledger, a weekend newspaper. It reads like the paper's own offers page: a dateline naming this Sunday's issue, a big serif headline, and three offers (Print and Digital, Digital, Print on Sunday) in newspaper columns of unequal width with black column rules. A "Give as a gift" switch turns monthly prices into fixed-term gift totals, and a sample postcode check answers delivery. Calm, credible, plainly priced.

## Composition

- `<section class="sd" aria-labelledby="sd-title">` inside `<main>`, content capped at 1200px and centred. 48px top padding on phones, 56px from 1024px.
- Dateline row: 4px double rule above, 1px rule below. Nameplate "The Sunday Ledger" (left), the issue date (centre), "Sample prices in US dollars" (right). It stacks on phones.
- Head: the `h2` and the standfirst. From 1024px they sit in a 7:4 grid, aligned to the bottom.
- Desk row (scripted only): the gift switch, the gift-length radio group (only in gift mode) and a mode note pushed right.
- Offers grid between a 2px rule and a 1px rule. 1024px and up: `1.7fr 1fr 1.25fr` with 1px column rules. The lead column (Print and Digital) has the larger headline, a drop-capped lede and the biggest price. 640 to 1023px: the lead spans both columns (lede left, price right), with two columns below. Under 640px: stacked, separated by hairlines, lead first.
- Foot: the delivery check and the small print, side by side from 640px.

## Art direction

- Tokens: `--sd-paper` oklch(93% 0.006 250), `--sd-paper-2` oklch(89.5% 0.008 250), `--sd-ink` oklch(27% 0.075 262) deep blue, `--sd-ink-soft` oklch(40% 0.045 262), `--sd-rule` oklch(17% 0.012 262) near-black, `--sd-hair` oklch(70% 0.02 262), `--sd-on-ink` oklch(96% 0.006 250), `--sd-error` oklch(45% 0.16 27). Cool newsprint grey, never cream.
- Playfair Display 700 for headlines, 900 for prices and the drop cap, with lining tabular figures. Source Sans 3 400, 600 and 700 for text and controls.
- The h2 is fluid from 38px to 68px at 1.02 leading. The lead price runs 52px to 72px and the others are 44px.
- Square corners. Only the lead offer has the primary (deep blue) button; the others are outline buttons. List bullets are short 10px rules.

## Interaction

- Gift switch (`role="switch"`): off shows monthly prices, a weekly figure ("About $5.54 a week") and "Subscribe to ..." actions. On shows the gift-length radios (3, 6 or 12 months, 6 by default), totals for the term ("for 6 months") and "Give 6 months of ..." actions. 12-month gifts include one free month, and the line states the saving computed from the data.
- The lead's recommendation line computes how much less the combined offer costs than Digital plus Print bought apart ($6 a month, $36 for a 6-month gift).
- Changed prices fade up from 20% opacity in 260ms; the switch thumb slides in 180ms.
- Postcode check: 4 or more characters gives a "Sample result" line that says no lookup was made. Fewer marks the field invalid.
- The dateline computes the coming Sunday with `Intl.DateTimeFormat`.

## Accessibility and fallbacks

- Native radios give arrow keys in the gift-length group. The switch is a real button with `aria-checked`.
- Price changes are announced once through a single polite live region, debounced 300ms. The postcode result has its own status line.
- Focus rings are 2px ink, instant. Targets are at least 44px.
- Reduced motion: no fade, no thumb slide, no press.
- Without JavaScript: monthly prices, weekly figures and all three actions show. The desk row and postcode form stay hidden (gated by `[data-js]`). The small print still explains delivery and gift terms.

## Content

Sample data lives in `OFFERS` (24, 12 and 18 dollars a month) and `FREE_MONTHS`. Offer copy, the brand, the delivery time and the anchors are placeholders. Keep "Sample prices in US dollars" visible.

## Dependencies

Google Fonts: Playfair Display (500, 700, 900) and Source Sans 3 (400, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: hold `{ gift, term }` in state and derive every figure with `quote` and `bundleSaving`. Update the live region from a debounced effect.
- Vue: the same, as computed properties. Plain HTML: paste and edit `OFFERS`.
- Map the `--sd-*` tokens onto your own, keep selectors under `.sd`, and point the `#subscribe-*` anchors at your checkout.

## Acceptance checks

- [ ] Monthly prices are $24, $12 and $18, with weekly figures of $5.54, $2.77 and $4.15.
- [ ] Gift for 6 months shows $144, $72 and $108, and the lead line says $36 less.
- [ ] Gift for 12 months shows $264, with "you save $24".
- [ ] Every action's wording follows the mode and the term.
- [ ] A 3-character postcode shows an error; 4 or more shows the sample result.
- [ ] One announcement per change, not per keystroke.
- [ ] Columns follow 3, then 2 + lead, then 1 across the breakpoints, with no horizontal scroll at 320px.
- [ ] With scripting off, the monthly offers are complete and readable.
