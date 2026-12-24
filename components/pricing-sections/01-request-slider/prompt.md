# Request Slider pricing section

Build a usage-based pricing section for Quanta, a geocoding API. A large slider sets monthly requests on a logarithmic scale from 10 thousand to 50 million. Its track is cut into four price bands with the rate printed above each, so the price per 1,000 visibly falls as you drag. A huge live total answers "what will this cost me", and a real table shows how many requests land in each band and what each band costs. It should feel like a calm, exact developer tool: white paper, ink, one cobalt accent.

## Composition

- Root: `<section class="rs" aria-labelledby="rs-title">` inside `<main>`, content capped at 1200px and centred.
- Desktop (900px and up): a two-column head (`minmax(0, 1.15fr) minmax(0, 1fr)`), h2 left, lede bottom-aligned right. Below, the meter panel spans the width: readout ("Requests a month" and the count) top left, preset chips top right, the banded track underneath. Then a result row (`minmax(0, 1fr) minmax(0, 1.3fr)`): total block left, breakdown table right.
- Tablet (600 to 899px): head and result stack. Mobile (under 600px): the meter stacks readout, track, chips.
- The track is a native range input (48px tall, transparent track, 32px thumb) over a grid of four bars (`12fr 12fr 12fr 7fr`, 4px gaps) inset 16px each side, half the thumb, so ticks, bands and thumb share one scale. Ticks for 10k, 100k, 1M, 10M and 50M sit under it.

## Art direction

- Tokens: `--rs-paper` oklch(99.3% 0.002 265), `--rs-wash` oklch(96.8% 0.008 265), `--rs-ink` oklch(21% 0.03 266), `--rs-muted` oklch(47% 0.025 266), `--rs-rule` oklch(89% 0.012 266), `--rs-cobalt` oklch(47% 0.2 264), `--rs-cobalt-deep` oklch(40% 0.18 264), `--rs-band` oklch(91% 0.035 264), `--rs-band-free` oklch(94.5% 0.018 264), `--rs-shadow`.
- Type: Schibsted Grotesk 400 to 900. The h2 is 36 to 60px at 800, -0.035em. The total is 800 weight, sized `min(7.5rem, 22cqi)` against its container so "$16,050" always fits. Numbers use tabular figures.
- The meter is a 16px-radius wash panel with a 1px rule. Table rules are 1px, ink under the head and above the total. Each row carries a 4px progress bar.

## Interaction

- The slider indexes 44 friendly values: 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9 per decade from 10k to 9M, then 10M to 50M. Arrows, Page Up, Page Down, Home and End all work natively.
- Rates in whole cents per 1,000: first 100k free, then $0.50 to 1M, $0.40 to 10M, $0.30 to 50M. Each band's cost is integer cents; the total is their sum.
- On input the readout, `aria-valuetext` ("1.2 million requests"), total, average per 1,000, caption, rows and footer update. Each segment fills with `scaleX()` (140ms). Empty rows fade to 55%; the band now filling turns cobalt.
- Preset chips (100k, 1M, 10M) set the slider and show `aria-pressed`.
- Above 20 million a note appears with a "Talk to us about volume" link.

## Accessibility and fallbacks

- The range has a visible label and a visible `<output>`. One `aria-live="polite"` region, debounced 300ms, announces the price.
- The breakdown is a real `<table>` with a caption, `scope="col"` heads and `scope="row"` band names; bars are decorative.
- Focus: 2px cobalt outline, instant. Chips and the action are at least 44px.
- Reduced motion: fills and fades update instantly.
- Without JavaScript the meter hides through `.rs:not([data-js])`, and the HTML reads as a complete quote for 1,000,000 requests.
- Contrast: ink on paper about 16:1, muted about 7:1, white on cobalt about 7:1.

## Content

Heading "Pay per lookup, and less as you grow", a lede, the action "Create a free API key" and "Sample prices in US dollars, billed monthly." Bands, rates and the 20 million threshold are placeholders.

## Dependencies

Google Fonts: Schibsted Grotesk (400 to 900). No libraries.

## Integrating into an existing codebase

- Keep the block between `// <calc>` and `// </calc>` as a shared module (`bill(n)`), so the pricing page and billing use the same numbers.
- React or Next.js: hold the slider index in state, derive the bill with `useMemo`, render rows from `bill(n).rows`, and debounce the live text in an effect. Vue: a `ref` and a `computed`.
- Plain HTML: paste as is; edit `BANDS`, `VALUES` and the band labels together, and keep the track's `fr` values equal to each band's index span.
- Map the `--rs-*` tokens onto your design tokens and keep every selector under `.rs`.

## Acceptance checks

- [ ] 1,000,000 requests shows $450: 100,000 at $0 and 900,000 at $450.
- [ ] 10,000,000 shows $4,050 and 50,000,000 shows $16,050.
- [ ] The segments fill in step with the thumb at 390, 768 and 1440px.
- [ ] Keys move the slider; the chips jump to 100k, 1M and 10M.
- [ ] The volume note appears only above 20 million.
- [ ] A screen reader hears one announcement after dragging stops.
- [ ] With JavaScript off, the default quote is complete.
- [ ] No horizontal scroll from 320px to 1920px.
