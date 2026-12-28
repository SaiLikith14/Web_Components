# Configurator pricing section

Build a product configurator for Fern, a fictional steel water bottle, in a quiet, product-first style. A large photo fills a rounded stage on the left. On the right, three choices appear as selectable tiles: colour (lilac, mint, pine), size and an extra. Choosing a colour crossfades to the photo of that colour, and the big total follows every choice beside "Add to bag". On phones the total and the button ride along in a sticky bar. Furniture, bikes, headphones and gifts need only new photos and names.

## Composition

- Root: `<section class="cf" aria-labelledby="cf-title">` inside `<main>`, content capped at 1200px and centred.
- Desktop (900px and up): `minmax(0, 1.15fr) minmax(0, 1fr)`, 64px gap. Left: the stage (32px radius, at least 560px tall, as tall as the choices) with one photo per colour stacked in it, each `object-fit: cover`. Right: h2 and lede, three fieldsets of three tiles (`repeat(3, minmax(0, 1fr))`), a line that names the choice over a hairline, the total bar (total left, action right) and the sample note with the photo credit. At 1280x800 the total and button are visible.
- Under 900px: one column. The stage becomes a 5:4 photo on top. The total bar becomes `position: sticky; bottom: 0` at full width with a hairline, white background and soft upward shadow.
- Under 480px: swatches stack above their names, tiles tighten, and the "Total" label is visually hidden while the number stays.

## Art direction

- Tokens: `--cf-white` oklch(99.6% 0 0), `--cf-soft` oklch(97% 0.004 150), `--cf-stage` oklch(94.5% 0.006 150), `--cf-ink` oklch(21% 0.012 150), `--cf-muted` oklch(45% 0.012 150), `--cf-rule` oklch(88% 0.006 150), `--cf-fern` oklch(47% 0.12 150), `--cf-fern-deep`, `--cf-fern-wash`, `--cf-on-fern`, and the swatches `--cf-colour-1` lilac oklch(76% 0.08 305), `--cf-colour-2` mint oklch(76% 0.06 185), `--cf-colour-3` pine oklch(34% 0.05 170), plus edge and shadow tokens.
- The photos carry the colour of the page: warm sunlight, one bottle, plain backgrounds. The rest stays white and grey.
- Type: Manrope 400 to 800. The h2 is 36 to 56px at 800, -0.035em; tile names 16px at 700; the total 40 to 56px at 800, tabular.
- Tiles are soft grey with a 1px inset ring. The chosen tile gets a fern wash and a 2px fern inset ring, drawn with `box-shadow` so nothing shifts. Fern green appears only on selection, focus and the one primary action.

## Interaction

- Each group is a native radio group: arrow keys move within it, Tab moves between groups.
- Colour: the second and third photo fade in over the first (opacity, 380ms) through `:has()` on the checked radio, so the picture changes without script. Photos and colour tiles are matched by order, up to five.
- Size $24, $28 or $34. Extra: bottle only, straw lid +$5, your name on it +$8. Names, prices and the currency sign are read from the tiles; the total is their sum.
- The line above the total restates the choice: "Lilac, 500 ml, bottle only".

## Accessibility and fallbacks

- Legends name each group. Swatches are decorative; every photo has its own alt text.
- One `aria-live="polite"` region, debounced 300ms, reads the choice and the total.
- Focus: a 2px fern outline, instant, around the visible tile. Tiles are at least 64px tall, the action 52px.
- Reduced motion: the photo swaps instantly.
- Without JavaScript the tiles still work and change the photo; the total and the line above it describe the default (Lilac, 500 ml, bottle only, $28), so the figure stays true to what it names.
- Contrast: ink on white about 16:1, muted about 8:1, white on fern about 6:1.

## Content

Heading "Make your Fern", a lede and "Sample prices in US dollars." The product, names and prices are samples.

To make it yours: type over the heading and the tiles (any currency sign works); change the `src` and `alt` of each photo, in the same order as the colour tiles; set the swatches in `--cf-colour-1` to `3`. A price with a plus is added to the price of the size.

## Dependencies

Google Fonts: Manrope (400 to 800). Three photos linked from `images.unsplash.com`, credited on the page. No libraries.

## Integrating into an existing codebase

- Write the tiles from your catalogue, with the real product codes as radio values.
- React or Next.js: keep `{ colour, size, extra }` in state or the URL, derive the price with `useMemo`, and post the SKU to your cart on "Add to bag". The `:has()` photo swap can stay in CSS. Vue: a `reactive` configuration and a `computed` price.
- Plain HTML: paste as is. Map `--cf-*` onto your tokens and keep every selector under `.cf`.

## Acceptance checks

- [ ] The default shows "Lilac, 500 ml, bottle only" and $28.
- [ ] 750 ml with your name on it shows $42.
- [ ] Mint and pine crossfade to their own photo.
- [ ] Arrow keys move within each group; focus is clearly visible.
- [ ] At 390px the total and "Add to bag" stay pinned while you scroll the choices.
- [ ] One announcement follows a burst of changes.
- [ ] Reduced motion swaps the photo instantly.
- [ ] No horizontal scroll from 320px to 1920px.
