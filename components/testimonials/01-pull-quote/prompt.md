# Pull Quote testimonial section

Build the testimonial section for Fieldnote Press, a fictional book design studio. It shows one client quote at a time, set like a magazine pull quote: a large red quote mark as a graphic, the quote in big Bodoni type, and the name and role in small sans type under a hairline. Numbers 01 to 05 and a thin progress hairline move between quotes. It should feel like turning to a well-designed page, not like a slider widget.

## Composition

- `<section class="pq" aria-labelledby="pq-title">` on cool white, content capped at 1200px and centred, with a 1px black rule across the top.
- 900px and up: two columns, `4fr` and `8fr`. Left: the h2 "What authors said when the proofs came back" (Public Sans 700) and the sample label. Right: the carousel, with the red mark, the quote stack, then the controls.
- Each quote is a `<figure>` with a `<blockquote>` and a `<figcaption>`. The caption sits under a 1px black hairline: name in bold, role and company muted.
- Controls: the number row with a 2px progress track under it on the left, and two round 48px previous and next buttons with thin arrows on the right.
- Under 900px: one column. Under 560px the numbers spread across the width and the arrows sit at either end of their own row.

## Art direction

- Tokens with the `pq` prefix: paper oklch(98.4% 0.004 250), ink oklch(17% 0.012 260), muted oklch(44% 0.014 260), rule oklch(85% 0.008 260), red oklch(55% 0.21 27).
- Red is used once, for the quote mark. Everything else is black on cool white.
- Libre Bodoni 400 for the quote at 26 to 46px, line height 1.16, capped at 24ch and at `8.4cqi` of its column so long words never break. Public Sans for the UI: 15px bold names, 14px muted roles, 15px tabular numbers.
- The quote mark is an inline SVG ball-and-tail pair in `currentColor`, 88 to 168px wide.

## Interaction

- Previous and next wrap around. A number jumps to its quote and gets `aria-current="true"` and full ink.
- Slides share one grid cell, so the height never jumps. The old quote fades out over 380ms and the new one fades in over 520ms after a 140ms delay.
- The mark drifts sideways a few pixels per quote (0, 14, -6, 22, 6px) with a tiny matching rotation, over 700ms.
- The progress fill is a `scaleX` transform from 1/5 to 5/5 over 500ms. There is no auto-advance.

## Accessibility and fallbacks

- The region has `aria-roledescription="carousel"` and a label. Each figure has `role="group"`, `aria-roledescription="slide"` and a label like "2 of 5". Hidden slides are `inert` and `aria-hidden`.
- Left, Right, Home and End work anywhere in the carousel. If focus was on a number, it follows the new number.
- A polite live region announces "Quote 3 of 5, Priya Lindqvist".
- Focus rings are 2px ink and instant. Every control is at least 44px.
- Reduced motion: no fades, drift or fill animation.
- Without scripting all five quotes are stacked and readable, and the controls are hidden through `[data-js]`.

## Content

The quotes, names, roles and companies are fictional samples. Keep the visible label "Sample quotes for a fictional brand." Use only real, attributable quotes you have permission to publish, and keep or adapt the label until every sample is replaced. Never add rating totals, client counts or logos. Keep quotes between 15 and 40 words, each about a specific moment.

## Dependencies

Google Fonts: Libre Bodoni (400, 500) and Public Sans (400, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: keep `current` in state and render figures from an array of `{ quote, name, role }`. Keep the single-cell stack and toggle `inert` per slide.
- Vue: the same with a `ref` index and `v-for`, binding `aria-current` on the numbers.
- Plain HTML: paste the section, styles and script. Add or remove figures, number buttons and `DRIFT` values together.
- Map the `--pq-*` tokens to your design tokens and keep every selector under `.pq`.

## Acceptance checks

- [ ] With scripting on, one quote shows and the section height stays the same between quotes.
- [ ] Next on quote 5 goes to quote 1, and previous on quote 1 goes to quote 5.
- [ ] The current number has `aria-current="true"` and the hairline matches its position.
- [ ] Arrow keys, Home and End work with focus anywhere in the carousel.
- [ ] Screen readers hear "Quote N of 5" with the name after each change.
- [ ] With reduced motion, quotes change instantly and the mark stays put.
- [ ] With scripting off, all five quotes are readable and no controls show.
- [ ] No horizontal scroll and no mid-word breaks from 320px to 1920px.
