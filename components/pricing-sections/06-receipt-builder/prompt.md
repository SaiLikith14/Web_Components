# Receipt Builder pricing section

Build a build-your-own pricing section for Lunchbox, an office lunch delivery plan. On the left the visitor chooses meals per week, team size and add-ons. On the right a thermal receipt hangs from a printer slot on a tomato-red panel and prints every line item, the subtotal, a sample tax and the weekly total. Each change feeds the paper and reprints the lines that changed, so the price feels itemised and honest. Cleaners, print shops, caterers and party hire can print the same receipt.

## Composition

- Root: `<section class="rb" aria-labelledby="rb-title">` inside `<main>`, content capped at 1200px and centred.
- Desktop (900px and up): two equal columns, 64px gap. Left: h2, lede, controls (meal tiles, team stepper, add-on switches), sample line. Right: the red panel with the printer slot on its top edge, the paper tucked 8px under it, then "Start this plan".
- Under 900px: one column, controls first. A sticky bar at the bottom of the controls shows the weekly total (24px) and the "Start this plan" button; the receipt follows below. Under 480px the paper drops to 13px type.
- Receipt: wordmark, "Office lunch plan, weekly", a sample date, dashed cut, line items with dotted leaders, dashed cut, subtotal, tax, a ruled weekly total, per person, a CSS barcode and "Thank you". The bottom edge is a zigzag from a repeating conic gradient.

## Art direction

- Tokens: `--rb-wall` oklch(96.6% 0.016 125), `--rb-receipt` oklch(99.4% 0.004 95), `--rb-ink` oklch(23% 0.02 40), `--rb-muted` oklch(43% 0.02 60), `--rb-rule` oklch(85% 0.025 120), `--rb-faint`, `--rb-tomato` oklch(61% 0.2 32), `--rb-leaf` oklch(74% 0.17 142), `--rb-slot` oklch(24% 0.03 30), `--rb-slot-edge`, `--rb-shadow`.
- Type: Bricolage Grotesque (opsz 12 to 96, 400 to 800) for the heading and controls, the h2 36 to 56px at 800. Space Mono 400 and 700 for the receipt and the number field, because the receipt is the material.
- Meal tiles are 36px numerals on receipt white with a 2px rule border; the chosen tile turns leaf green with an ink border. Switches are 48 by 28px ink-outlined tracks that fill leaf green. The one primary button is leaf green with an ink border and a hard 4px ink shadow it sinks into when pressed.

## Interaction

- Names, numbers, prices, the tax percent and the currency sign are read from the words on the page; the receipt is written from them.
- Meals a week: a native radio group, 3, 4 or 5 at $12.50, $12.00 and $11.50 a meal.
- People: labelled minus and plus buttons around a number field, 1 to 60. At a limit the button gets `aria-disabled="true"` and does nothing, so focus is never lost. Valid typing updates at once; leaving the field clamps it.
- Add-ons: checkboxes with `role="switch"`, drink $1.75, dessert $2.25, compostable plates $0.50, each per meal.
- Arithmetic in whole cents: meals x people x unit price per line, subtotal, tax at 8% rounded to the cent, total, and per person rounded.
- When the total moves, the paper feeds (`translateY(-16px)` to 0 over 320ms in `steps(4)`, like a thermal printer), changed lines fade in from 15% opacity, and switched-off add-ons drop off the receipt.

## Accessibility and fallbacks

- Fieldsets with legends group the tiles and switches; the stepper buttons are "One person fewer" and "One person more".
- One `aria-live="polite"` region, debounced 300ms: "Weekly total $492.48 for 32 meals, tax included."
- Focus: a 3px ink outline, instant, on the visible tile or switch face.
- Reduced motion: no feed, fade or knob slide.
- Without JavaScript the controls hide through `.rb:not([data-js])` and the receipt shows the complete default plan (4 meals, 8 people, drink and plates: $492.48).
- Contrast: ink on receipt white about 15:1, muted about 8:1, ink on leaf green about 8:1.

## Content

Heading "Lunch for the office, priced line by line", one lede, "Sample prices in US dollars, with a sample 8% tax." Brand, prices, add-ons and the tax rate are samples.

To make it yours: type over the heading, the three tiles, the add-ons (add or remove whole lines), "Lunch" on the receipt, the name at its top and the percent in "Sample tax 8%". Any currency sign works. The limit on people is `min` and `max` on the number field. The receipt is the picture, so there is no photo.

## Dependencies

Google Fonts: Bricolage Grotesque (opsz, 400 to 800) and Space Mono (400, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `{ meals, people, addons }` in state, derive the quote with `useMemo`, render lines from the quote, and run the feed with `element.animate`. Vue: a `reactive` plan and a `computed` quote.
- Plain HTML: paste as is and edit the words.
- Swap the sample tax for your real tax service. Map the `--rb-*` tokens onto your own and keep every selector under `.rb`.

## Acceptance checks

- [ ] The default receipt reads $384.00, $56.00, $16.00, subtotal $456.00, tax $36.48, total $492.48.
- [ ] 5 meals for 60 people with every add-on totals $5,184.00.
- [ ] Turning an add-on off removes its line and reprints the totals.
- [ ] The stepper stops at 1 and 60; typing 99 clamps to 60 on blur.
- [ ] The paper feeds on change, and not at all with reduced motion.
- [ ] At 390px the sticky total and "Start this plan" stay visible while you change the controls.
- [ ] With JavaScript off, the default receipt is complete.
- [ ] No horizontal scroll from 320px to 1920px.
