# Brutal Numerals pricing section

Build the pricing for Bunker, a server hosting company, in a raw brutalist style. Three plans (Pit, Vault, Silo) are tall concrete slabs separated by 4px black joints. Each slab is as wide as its machine is big and is dominated by a price numeral so large it nearly fills it, with the specs in a bare two-column list underneath. A region picker (Frankfurt, Virginia, Singapore) applies sample regional rates, and every numeral rolls over to its new value digit by digit. It should feel heavy and honest, with one safety-orange note.

## Composition

- `<section class="bn" aria-labelledby="bn-title">` inside `<main>`, 48px top and 64px bottom padding, content capped at 1240px.
- Header grid, `minmax(0, 1fr) auto`. On the left: the h2 "Rent the metal", an intro and the sample note. On the right: the Region `<fieldset>`, three joined blocks. Under 1000px the picker drops below the header, and under 560px its blocks stack.
- Slabs: a `<ul>` grid of `minmax(0, 1fr) minmax(0, 1.2fr) minmax(0, 1.45fr)` with a 4px gap on black (the gaps read as joints) inside a 4px black border. One column under 1000px.
- Each slab `<li>` has `container-type: inline-size`. It holds the name (h3), the price block (currency, numeral, "a month", hourly line), a `<dl>` of vCPU, RAM, Storage and Transfer, and "Deploy a Pit/Vault/Silo" at the bottom. Vault has an orange band: "Recommended for a production app that keeps its database on the same box."
- When a slab is 560px or wider (container query), the numeral and specs sit side by side.

## Art direction

- Tokens with the `bn` prefix: concrete oklch(83% 0.006 95), deep concrete oklch(76% 0.007 95), speck oklch(70% 0.008 95 / 0.55), black and ink oklch(16% 0.004 95), soft ink oklch(34% 0.006 95), orange oklch(72% 0.19 48), deep orange oklch(64% 0.19 45).
- Bebas Neue for the numerals: `clamp(5rem, 34cqi, 13.5rem)`, tabular, 0.9 line height. Archivo (variable width) for everything else: the h2 at 900 weight and 125% width, `clamp(2.5rem, 5vw + 0.5rem, 5rem)`; slab names at 900 weight and 112% width.
- Concrete: two offset `radial-gradient` speck layers. Spec rows have 2px rules, with bold right-aligned values.
- Buttons are square with a 4px hard offset shadow: black with an orange shadow, or orange with a concrete shadow when the slab is inverted.

## Interaction

- Hovering a slab, or focusing inside it, snaps it to inverted with no transition: black background, concrete text, orange numerals. It works through slab-level custom properties (`--bn-fg`, `--bn-num`, `--bn-btn-bg`).
- Region: native radios. The 16px square fills black when checked, on an orange block, and arrow keys move between regions.
- Prices are the base times the regional rate (1, 0.9, 1.15), rounded to cents. The hourly line divides by 730 hours, to four decimals. The labels "Base rate", "10% less" and "15% more" come from the same rates.
- Roll-over: new digits slide up into the clipped numeral box (460ms, 45ms stagger) while the old digits slide out above in a temporary layer.
- Buttons lift 2px on hover and press into their shadow on active.
- One `aria-live="polite"` region announces the region and all three prices, debounced by 300ms.

## Accessibility and fallbacks

- The visual numeral is `aria-hidden`. A visually hidden line carries the spoken price ("$21.60 a month").
- Focus rings are 4px black, or concrete inside an inverted slab, and appear instantly. Targets are at least 52px.
- Reduced motion: digits swap in place and buttons do not move.
- Without JavaScript: the radios ship `disabled` with Frankfurt checked, and the Frankfurt figures are in the markup.
- Ink on concrete and orange on black both pass 7:1.

## Content

Bunker, the plans, base prices ($6, $24, $96), specs, rates and the band are sample content. Keep "Sample prices in US dollars a month, before tax. Regional rates are sample."

## Dependencies

Google Fonts: Bebas Neue and Archivo (variable width and weight). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `PLANS` and `REGIONS` as constants and the region in state. A `<RollingNumber value>` component keeps the previous string in a ref to build the outgoing layer.
- Vue: a `<TransitionGroup>` per digit can replace the manual roll.
- Plain HTML: paste as is and edit the two data objects.
- Map `--bn-*` onto your tokens, but keep the slab-level properties the inversion relies on. Keep every selector under `.bn`.

## Acceptance checks

- [ ] Virginia shows $5.40, $21.60 and $86.40. Singapore shows $6.90, $27.60 and $110.40.
- [ ] Frankfurt hourly lines read $0.0082, $0.0329 and $0.1315.
- [ ] Digits roll on change, and only swap with reduced motion.
- [ ] Hover, or Tab to a Deploy button, and its slab inverts with a visible focus ring.
- [ ] The selected region shows a filled square as well as orange.
- [ ] Numerals never wrap or overflow their slab from 320px to 1920px.
- [ ] With scripting off, the Frankfurt prices are complete.
