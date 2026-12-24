# Bento Quotes testimonials section

Build a testimonials section for Stacklet, a developer platform, as a bento grid of seven sample quotes. One large deep-mint tile leads, then a tall tile, two wide tiles and three small ones, all white and one layer deep. The sizes belong to the slots, not the quotes: choosing Engineers, Designers or Founders slides the matching quotes into the lead slots with a FLIP animation and dims the rest, so every filter makes a new, complete composition with no holes.

## Composition

- `<section class="bq" aria-labelledby="bq-title">` on mint, content capped at 1200px.
- Header, 1024px and up: two columns (`7fr` and `5fr`), aligned to the bottom. Left: the h2 "What changed once deploys got boring" and a lede. Right: the sample label and the role chips (All, Engineers, Designers, Founders).
- Grid, 1024px and up: six columns, rows at least 132px, 16px gaps. Slot 1 spans 4 columns and 2 rows (the deep-mint lead), slot 2 spans 2 columns and 2 rows, slots 3 and 4 span 3 columns, slots 5 to 7 span 2.
- 640 to 1023px: four columns; slot 1 spans 4, slot 2 spans 2 by 2 rows, slots 3 to 6 span 2, slot 7 spans 4. Under 640px: one column in DOM order.
- Each tile is an `<li>` holding a `<figure>`: the `<blockquote>` on top, the `<figcaption>` at the bottom with a 44px rounded-square initials monogram, the name and the role at a fictional company.

## Art direction

- Tokens, `bq` prefix: mint oklch(94.5% 0.04 172), line oklch(80% 0.06 172), white oklch(99.6% 0.004 172), ink oklch(23% 0.03 200), muted oklch(42% 0.03 190), deep oklch(40% 0.085 172), deep-ink oklch(30% 0.07 172), on-deep oklch(98.5% 0.01 172), on-deep-soft oklch(90% 0.035 172).
- DM Sans 400 to 700. Heading 36 to 68px, weight 700, tight tracking, capped with `12cqi`. Lead quote 24 to 36px, weight 500; slot 2 quote 20px; the rest 17px.
- Tiles: radius 20px, no border. The tile ground is a `::before` layer (white, or deep mint in slot 1); a dashed `::after` outline waits at opacity 0 for the dimmed state. Chips are 1px outlined pills; the pressed chip fills with ink.

## Interaction

- Chips are toggle buttons with `aria-pressed`, one pressed at a time; All resets.
- On a filter: record each tile's rectangle, append the matching tiles first and the others after, measure again, set each moved tile to `translate(dx, dy)`, force a layout, then transition `transform` to none over 480ms with cubic-bezier(0.2, 0.75, 0.2, 1). Tiles take the size of their new slot immediately and slide from their old place.
- Non-matching tiles get `is-dim`: the white ground fades out, the dashed outline fades in (260ms opacity) and the text turns muted, which still passes 4.5:1 on mint.
- A polite status announces "2 quotes from designers moved to the front. 5 others dimmed."

## Accessibility and fallbacks

- The grid is an `<ol>` labelled "Sample quotes"; monograms are `aria-hidden`.
- Chips are 44px tall with a 3px deep-mint focus ring at 3px offset; the filter group has an `aria-label`.
- Reduced motion: tiles reorder instantly, no fades.
- Without JavaScript the chips are hidden (`.bq:not([data-js]) .bq-filters`) and all seven quotes show in the default bento.

## Content

Stacklet, every quote, name, role and company are samples for a fictional brand. Use only real, attributable quotes from people who gave permission, and keep the visible label ("Sample quotes for a fictional brand...") or adapt it until you have them. Keep each role group at two quotes or more so the lead slot always holds a match. The heading and lede are placeholders.

## Dependencies

Google Fonts: DM Sans (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep quotes as data with a `role` field, derive the ordered list from the filter, and key tiles by id. Run the FLIP in `useLayoutEffect`: read rectangles before the update (keep them in a ref), then apply the inverse transforms after the DOM changes. Framer Motion's `layout` prop is a lighter alternative if the project already uses it.
- Vue: `<TransitionGroup>` with a `move` class gives the same FLIP.
- Plain HTML: paste the file and edit the list items and their `data-bq-role`.
- Map the `--bq-*` tokens to yours and keep selectors under `.bq`. The slot sizes live in `:nth-child` rules, so the grid stays complete whatever the order.

## Acceptance checks

- [ ] Default view fills six columns with no holes at 1440px.
- [ ] Designers moves both designer quotes into slots 1 and 2 and dims the other five.
- [ ] Tiles slide, not jump, when the filter changes, and only `transform` and `opacity` animate.
- [ ] All restores the original order and removes every dim.
- [ ] Dimmed text still passes 4.5:1.
- [ ] Reduced motion reorders instantly.
- [ ] Without scripting all quotes are visible and the chips are hidden.
- [ ] No horizontal scroll from 320px to 1920px.
