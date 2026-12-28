# Usage Slider pricing section

Build a pay as you go pricing section for Quanta, which sends text messages for shops, clinics and schools. A large slider sets how many texts someone sends in a month, from 100 to 100,000. Its track is cut into four price bands with the price of one text printed above each, so the price visibly falls as you drag. One huge live number answers "what will this cost me", beside the main button. The table behind the number is folded under "How this is worked out". White paper, ink, one cobalt accent. Anything sold by use can take it: prints, parcels, meals, miles, hours or API requests.

## Composition

- Root: `<section class="rs" aria-labelledby="rs-title">` inside `<main>`, content capped at 1200px and centred.
- Desktop (900px and up): a two-column head (`minmax(0, 1.15fr) minmax(0, 1fr)`), h2 left, one sentence bottom-aligned right. Below, the meter panel spans the width: readout ("Texts a month" and the count) top left, preset chips top right, the banded track underneath. Then the result row (`minmax(0, 1.35fr) minmax(0, 1fr)`): "Your bill for a month" over the giant total on the left; the price of one text, the main button and the sample note on the right. Then the folded breakdown. Everything but the open table fits 1280x800.
- Tablet (600 to 899px): head and result stack. Mobile (under 600px): the meter stacks readout, track, chips.
- The track is a native range input (48px tall, transparent track, 32px thumb) over a grid of bars (one per band, as wide as its steps, 4px gaps) inset 16px each side, half the thumb, so ticks, bands and thumb share one scale. The first value and every band edge are printed under it.

## Art direction

- Tokens: `--rs-paper` oklch(99.3% 0.002 265), `--rs-wash` oklch(96.8% 0.008 265), `--rs-ink` oklch(21% 0.03 266), `--rs-muted` oklch(47% 0.025 266), `--rs-rule` oklch(89% 0.012 266), `--rs-cobalt` oklch(47% 0.2 264), `--rs-cobalt-deep` oklch(40% 0.18 264), `--rs-band` oklch(91% 0.035 264), `--rs-band-free` oklch(94.5% 0.018 264), `--rs-shadow`.
- Type: Schibsted Grotesk 400 to 900. The h2 is 36 to 60px at 800, -0.035em. The total is 800 weight, sized `min(11rem, 26cqi)` against its container so a five-figure bill still fits. Numbers in the table use tabular figures.
- The meter is a 16px-radius wash panel with a 1px rule. Table rules are 1px, ink under the head and above the total. Each row carries a 4px progress bar. The button that opens the table is an underlined text link.

## Interaction

- The slider steps through friendly values (1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9 in every power of ten) from `data-from` to the end of the last band, and always stops on a band edge. Arrows, Page Up, Page Down, Home and End all work natively.
- The table is the only place with prices: each row has `data-upto` (where the band ends) and the price for one as text. Sample: first 500 free, then $0.04 to 5,000, $0.03 to 20,000, $0.02 to 100,000. The currency sign is read from the first price.
- On input the readout, `aria-valuetext`, the total, the price of one, the rows and the footer update. Each segment fills with `scaleX()` (140ms). Inside the free band the line says "All of it is free. Nothing to pay."
- Preset chips (1,000, 5,000, 20,000) set the slider and show `aria-pressed`.
- Above 50,000 (`data-rs-volume`) a note appears with an "Ask for a better price" link.
- "How this is worked out" is a native `<details>`, closed on arrival.

## Accessibility and fallbacks

- The range has a visible label and a visible `<output>`. One `aria-live="polite"` region, debounced 300ms, announces the price.
- The breakdown is a real `<table>` with a caption, `scope="col"` heads and `scope="row"` band names; bars are decorative.
- Focus: 2px cobalt outline, instant. Chips and the action are at least 44px.
- Reduced motion: fills and fades update instantly.
- Without JavaScript the meter hides through `.rs:not([data-js])`, and the HTML reads as a complete quote for 5,000 texts, with the table one press away.
- Contrast: ink on paper about 16:1, muted about 7:1, white on cobalt about 7:1.

## Content

Heading "Pay per text, and less as you grow", one sentence, the action "Start with 500 free texts" and "Sample prices in US dollars, billed monthly." Bands, prices and the 50,000 threshold are placeholders.

To make it yours: type over the heading, the sentence and the word "texts" where it stands in the HTML, then edit the table rows (name, `data-upto`, price for one). The track, its labels and every sum follow. Set `data-from` and `data-start` on the slider and the numbers on the three chips.

## Dependencies

Google Fonts: Schibsted Grotesk (400 to 900). No libraries.

## Integrating into an existing codebase

- Keep `bill(n)` as a shared module, so the pricing page and billing use the same numbers.
- React or Next.js: hold the slider index in state, derive the bill with `useMemo`, and debounce the live text in an effect. Vue: a `ref` and a `computed`.
- Plain HTML: paste as is and edit the table.
- Map the `--rs-*` tokens onto your design tokens and keep every selector under `.rs`.

## Acceptance checks

- [ ] 5,000 texts shows $180: 500 free and 4,500 at $0.04.
- [ ] 20,000 shows $630 and 100,000 shows $2,230.
- [ ] Changing a price or a band in the table changes the track and the sums.
- [ ] The segments fill in step with the thumb at 390, 768 and 1440px.
- [ ] Keys move the slider; the chips jump to 1,000, 5,000 and 20,000.
- [ ] The volume note appears only above 50,000.
- [ ] A screen reader hears one announcement after dragging stops.
- [ ] With JavaScript off, the default quote is complete.
- [ ] No horizontal scroll from 320px to 1920px.
