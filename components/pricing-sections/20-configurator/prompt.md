# Configurator pricing section

Build a product configurator for Fern, a fictional e-reader, in a quiet Apple-inspired style. A CSS-drawn device sits on a soft grey stage on the left. On the right, three choices appear as selectable tiles: finish (sage, charcoal, sand), storage (16, 32 or 64 GB) and a protection plan. The finish recolours the device with a crossfade, and the total and a sample 12-month 0% instalment figure follow every choice. On phones the total and "Add to bag" ride along in a sticky bar.

## Composition

- Root: `<section class="cf" aria-labelledby="cf-title">` inside `<main>`, content capped at 1200px and centred.
- Desktop (900px and up): `minmax(0, 1.15fr) minmax(0, 1fr)`, 64px gap. Left: the stage (32px radius, at least 640px tall, `position: sticky; top: 24px`) with the device centred. Right: h2 and lede, three fieldsets of three tiles (`repeat(3, minmax(0, 1fr))`), a configuration line over a hairline, the total bar (total and monthly left, action right) and the sample note.
- Under 900px: one column. The stage stops sticking and the device shrinks to 260px. The total bar becomes `position: sticky; bottom: 0` at full width with a hairline, white background and soft upward shadow.
- Under 480px: swatches stack above their names, tiles tighten, and the "Total" label is visually hidden while the number stays.
- The device: a 3 by 4.25 rounded body with a 72px chin, three stacked body layers in the finish colours, an e-ink screen of rounded text bars with a heading bar and a page marker, and an embossed leaf drawn as one SVG stroke.

## Art direction

- Tokens: `--cf-white` oklch(99.6% 0 0), `--cf-soft` oklch(97% 0.004 150), `--cf-stage` oklch(94.5% 0.006 150), `--cf-ink` oklch(21% 0.012 150), `--cf-muted` oklch(45% 0.012 150), `--cf-rule` oklch(88% 0.006 150), `--cf-fern` oklch(47% 0.12 150), `--cf-fern-deep`, `--cf-fern-wash`, `--cf-on-fern`, finishes `--cf-sage` oklch(73% 0.05 145), `--cf-charcoal` oklch(32% 0.008 250), `--cf-sand` oklch(85% 0.04 80), `--cf-eink`, `--cf-eink-ink`, plus emboss, sheen, edge and shadow tokens.
- Type: Manrope 400 to 800. The h2 is 36 to 56px at 800, -0.035em; tile names 16px at 700; the total 32 to 44px at 800, tabular.
- Tiles are soft grey with a 1px inset ring. The chosen tile gets a fern wash and a 2px fern inset ring, drawn with `box-shadow` so nothing shifts. Fern green appears only on selection, focus and the one primary action.

## Interaction

- Each group is a native radio group: arrow keys move within it, Tab moves between groups.
- Finish: the charcoal and sand layers fade in over the sage base (opacity, 380ms) through `:has()` on the checked radio, so recolouring needs no script. The leaf turns light on charcoal.
- Storage $144, $168 or $192. Protection: none, 2 years +$24, 3 years +$36. Tile prices are written from the same data as the total.
- Total = storage + protection, in cents. Monthly = total / 12 rounded up to the cent, with the last payment absorbing any remainder. With these sample prices it is always exact ($14.00 for $168); otherwise the line reads "with a final $12.38".
- The configuration line restates the choice: "Total for Fern in Sage with 32 GB and no protection plan."

## Accessibility and fallbacks

- Legends name each group. Swatches are decorative and the stage is `aria-hidden`, since the configuration line says the same in words.
- One `aria-live="polite"` region, debounced 300ms, reads the configuration, total and monthly figure.
- Focus: a 2px fern outline, instant, around the visible tile. Tiles are at least 64px tall, the action 52px.
- Reduced motion: the finish swaps instantly.
- Without JavaScript the tiles still work and recolour the preview; the total and its configuration line describe the default (Sage, 32 GB, no plan, $168), so the figure stays true to what it names.
- Contrast: ink on white about 16:1, muted about 8:1, white on fern about 6:1.

## Content

Heading "Make your Fern", a lede, "Covers drops, spills and a cracked screen. Sample terms." and "Sample prices in US dollars. The 12-month 0% plan is a sample of instalment terms." Prices, plans and terms are placeholders.

## Dependencies

Google Fonts: Manrope (400 to 800). No libraries.

## Integrating into an existing codebase

- Keep `STORAGE`, `CARE` and `price()` (between `// <calc>` and `// </calc>`) beside your catalogue and load real SKUs and prices into them.
- React or Next.js: keep `{ finish, storage, care }` in state or the URL, derive the price with `useMemo`, and post the SKU to your cart on "Add to bag". The `:has()` recolour can stay in CSS. Vue: a `reactive` configuration and a `computed` price.
- Plain HTML: paste as is. Swap the instalment sample for your payment provider's real terms. Map `--cf-*` onto your tokens and keep every selector under `.cf`.

## Acceptance checks

- [ ] The default shows $168 and $14.00 a month for 12 months.
- [ ] 64 GB with 3 years of cover shows $228 and $19.00 a month.
- [ ] Charcoal and sand crossfade the device colour.
- [ ] Arrow keys move within each group; focus is clearly visible.
- [ ] At 390px the total and "Add to bag" stay pinned while you scroll the choices.
- [ ] One announcement follows a burst of changes.
- [ ] Reduced motion swaps the finish instantly.
- [ ] No horizontal scroll from 320px to 1920px.
