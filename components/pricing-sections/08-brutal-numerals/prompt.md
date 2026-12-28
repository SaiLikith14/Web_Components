# Brutal Numerals pricing section

Build the pricing for Bunker, a company that rents out storage units, in a raw brutalist style. Three sizes (Pit, Vault, Silo) are tall concrete slabs separated by 4px black joints. Each slab is as wide as its room is big and is dominated by a price numeral so large it nearly fills it, followed by one plain sentence, one button and three facts. A site picker (Dockside, Northgate, Old Town) changes the prices, and every numeral rolls over to its new value digit by digit. It should feel heavy and honest, with one safety-orange note. Skip hire, web hosting, gyms and tool rental can use it as it is.

## Composition

- `<section class="bn" aria-labelledby="bn-title">` inside `<main>`, 40px top and 56px bottom padding, content capped at 1240px.
- Header grid, `minmax(0, 1fr) auto`. On the left: the h2 "Rent some room", an intro and the sample note. On the right: the “Which site?” `<fieldset>`, three joined blocks. Under 1000px the picker drops below the header, and under 560px its blocks stack.
- Slabs: a `<ul>` grid of `minmax(0, 1fr) minmax(0, 1.2fr) minmax(0, 1.45fr)` with a 4px gap on black (the gaps read as joints) inside a 4px black border. One column under 1000px.
- Each slab `<li>` has `container-type: inline-size`. In this order: the name (h3), the price block (currency, numeral, "a month"), one plain sentence that says what fits, the full-width button "Rent a Pit/Vault/Silo", then a `<dl>` of Size, Door and Open. At 1280x800 all three buttons are visible. Vault has an orange band: "Start here if you are moving home."
- When a slab is 560px or wider (container query), the numeral and the facts sit side by side.

## Art direction

- Tokens with the `bn` prefix: concrete oklch(83% 0.006 95), deep concrete oklch(76% 0.007 95), speck oklch(70% 0.008 95 / 0.55), black and ink oklch(16% 0.004 95), soft ink oklch(34% 0.006 95), orange oklch(72% 0.19 48), deep orange oklch(64% 0.19 45).
- Bebas Neue for the numerals: `clamp(5rem, 54cqi, 13rem)`, tabular, 0.9 line height, and the script shrinks a price that would not fit its slab. Archivo (variable width) for everything else: the h2 at 900 weight and 125% width, `clamp(2.5rem, 5vw + 0.5rem, 5rem)`; slab names at 900 weight and 112% width.
- Concrete: two offset `radial-gradient` speck layers. Spec rows have 2px rules, with bold right-aligned values.
- Buttons are square with a 4px hard offset shadow: black with an orange shadow, or orange with a concrete shadow when the slab is inverted.

## Interaction

- Hovering a slab, or focusing inside it, snaps it to inverted with no transition: black background, concrete text, orange numerals. It works through slab-level custom properties (`--bn-fg`, `--bn-num`, `--bn-btn-bg`).
- Site: native radios. The 16px square fills black when checked, on an orange block, and arrow keys move between sites.
- Prices are read from the slabs and multiplied by the `value` of the chosen radio (1, 0.9, 1.15), rounded to cents. Cents show only when there are any. The currency sign is whatever stands around the price in the HTML.
- Roll-over: new digits slide up into the clipped numeral box (460ms, 45ms stagger) while the old digits slide out above in a temporary layer.
- Buttons lift 2px on hover and press into their shadow on active.
- One `aria-live="polite"` region announces the site and all three prices, debounced by 300ms.

## Accessibility and fallbacks

- The visual numeral is `aria-hidden`. A visually hidden line carries the spoken price ("$108").
- Focus rings are 4px black, or concrete inside an inverted slab, and appear instantly. Targets are at least 52px.
- Reduced motion: digits swap in place and buttons do not move.
- Without JavaScript: the radios ship `disabled` with Dockside checked, and its prices are in the markup.
- Ink on concrete and orange on black both pass 7:1.

## Content

Bunker, the units, the prices ($40, $120, $260), the facts and the sites are sample content. Keep "Sample prices in US dollars, tax included" until the prices are real.

To make it yours: type over the heading and, in each `<li>`, the name, the price (any currency sign works), the sentence, the button and the facts. Change the site names and their `value`, or delete the whole fieldset when there is one price for everyone.

## Dependencies

Google Fonts: Bebas Neue and Archivo (variable width and weight). No libraries.

## Integrating into an existing codebase

- React or Next.js: pass the plans and sites as props and keep the chosen site in state. A `<RollingNumber value>` component keeps the previous string in a ref to build the outgoing layer.
- Vue: a `<TransitionGroup>` per digit can replace the manual roll.
- Plain HTML: paste as is and edit the words.
- Map `--bn-*` onto your tokens, but keep the slab-level properties the inversion relies on. Keep every selector under `.bn`.

## Acceptance checks

- [ ] Northgate shows $36, $108 and $234. Old Town shows $46, $138 and $299.
- [ ] A price of $1,249.50 still fits its slab at 320px.
- [ ] Digits roll on change, and only swap with reduced motion.
- [ ] Hover, or Tab to a Rent button, and its slab inverts with a visible focus ring.
- [ ] The selected site shows a filled square as well as orange.
- [ ] Numerals never wrap or overflow their slab from 320px to 1920px.
- [ ] With scripting off, the Dockside prices are complete.
