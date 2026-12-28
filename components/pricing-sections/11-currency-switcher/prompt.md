# Currency Switcher pricing section

Build a pricing section for Paperwing, a design tool sold worldwide. A currency selector (USD, EUR, GBP, INR, JPY) and a monthly or yearly choice sit above two plans, Solo and Studio, and one Enterprise line. Prices are fixed regional sample prices per currency, not a live conversion, and the section says so. Each price is formatted with `Intl.NumberFormat` in its own locale, and one yellow highlighter stroke marks the price of the recommended plan, sweeping again on every change, like a clean price list marked up with a pen. Online courses and shops that sell abroad can use it as it is.

## Composition

- Root: `<section class="cs" aria-labelledby="cs-title">` inside `<main>`, content capped at 1160px and centred.
- Desktop (900px and up): a two-column head (`minmax(0, 1.2fr) minmax(0, 1fr)`), h2 left, lede bottom-aligned right. A controls row between hairlines: currency on the left, billing on the right. Then the plans in `minmax(0, 5fr) minmax(0, 7fr)`: Solo is a plain column under a 2px ink rule; Studio is a wider paper-blue panel (24px radius) with a two-column feature list. Under them, the Enterprise row (name, one sentence, "Talk to sales") between hairlines, then the tax and sample notes. At 1280x800 both buttons are visible.
- Tablet (720 to 899px): the head stacks; the plans stay side by side; Studio's features drop to one column.
- Mobile (under 720px): everything stacks; currency becomes a five-column grid and billing a two-column grid. Below 400px the symbols hide and the codes remain.

## Art direction

- Tokens: `--cs-white` oklch(99.6% 0.002 250), `--cs-paper` oklch(94% 0.028 245), `--cs-paper-rule` oklch(86% 0.04 245), `--cs-ink` oklch(23% 0.05 258), `--cs-muted` oklch(45% 0.04 255), `--cs-rule` oklch(88% 0.02 250), `--cs-blue` oklch(45% 0.16 258), `--cs-blue-deep`, `--cs-on-blue`, `--cs-highlight` oklch(92% 0.17 103).
- Type: Mona Sans, width 75 to 125, weight 200 to 900. The h2 is 36 to 60px, 800, `font-stretch: 88%`. Prices are 48 to 68px (Studio 56 to 88px), 800, `font-stretch: 85%`, tabular, so long yen and rupee amounts stay compact. Plan names are 24px at 110% width.
- The highlighter is a `::before` behind the Studio price only, covering its lower two thirds, with uneven corner radii and `skewX(-8deg)`. Feature checks are two CSS borders.
- One primary button (blue, Studio). Solo uses an ink outline button; Enterprise is a text link.

## Interaction

- Currency and billing are native radio groups styled as segmented controls, so arrow keys move the selection. The chosen chip turns ink with a yellow symbol.
- On change the figures fade out (100ms), swap, and fade in (160ms) while the highlighter sweeps from `scaleX(0)` to `scaleX(1)` over 420ms.
- Monthly shows the monthly price and "Yearly billing saves $24 a year". Yearly shows the monthly equivalent and "Billed $120 a year. That saves $24." Both figures are computed: equivalent x 12, and the monthly difference x 12.
- The price list is an attribute on each plan: `data-prices="USD 12 10, EUR 12 10, ..."` (currency, a month, a month when paid yearly). `data-locale` on each currency button sets how numbers are written.
- The tax note changes per region (each note is in the page with its currencies in `data-cs-tax`): sales tax added at checkout (USD), VAT included (EUR, GBP), GST added at checkout (INR), consumption tax included (JPY).

## Accessibility and fallbacks

- Fieldsets with legends name both groups; symbols are `aria-hidden`, so chips read "USD", "EUR" and so on.
- One `aria-live="polite"` region, debounced 300ms, reads currency, billing, both prices and the tax note.
- Focus: a 2px blue outline, instant, on the visible chip. Chips and buttons are at least 44px.
- Reduced motion: no fade or sweep.
- Without JavaScript the controls hide through `.cs:not([data-js])`, leaving complete USD monthly prices.
- Contrast: ink on white about 15:1, ink on paper blue about 13:1, white on blue about 8:1.

## Content

Heading "Priced for where you work, not converted to it", a lede, plan descriptions, features and "Sample prices, set for each region. Not a live exchange rate." All prices, features and tax wording are placeholders; check real tax rules before launch.

To make it yours: type over the heading, plan names, sentences and features; put your prices in `data-prices`; delete the currency buttons you do not sell in, or add one with its code and `data-locale`; edit the tax notes. "per editor a month" can be any unit that ends in "a month". There is no photo.

## Dependencies

Google Fonts: Mona Sans (width 75 to 125, weight 200 to 900). No libraries.

## Integrating into an existing codebase

- Ideally write `data-prices` from your billing provider's price list.
- React or Next.js: hold `currency` and `billing` in state, preselect the currency from the visitor's region on the server, and memoise one formatter per locale. Replay the sweep by changing a `key` on the price. Vue: two `ref`s and a `computed`.
- Plain HTML: paste as is. Map `--cs-*` onto your tokens and keep every selector under `.cs`.

## Acceptance checks

- [ ] USD monthly shows $12 and $24; yearly shows $10 and $20, billed $120 and $240.
- [ ] INR yearly shows ₹399, billed ₹4,788, saving ₹1,200, with "GST added at checkout."
- [ ] EUR reads "12 €", and EUR and GBP both say "VAT included."
- [ ] Arrow keys move through both groups; each change replays the highlighter, which marks Studio only.
- [ ] One announcement follows a burst of changes.
- [ ] Reduced motion swaps prices instantly.
- [ ] With JavaScript off, USD monthly prices and notes are complete.
- [ ] No horizontal scroll from 320px to 1920px.
