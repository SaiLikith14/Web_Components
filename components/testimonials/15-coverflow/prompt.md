# Coverflow testimonial section

Build the testimonial section for Northlight, a fictional photo editing app. Six cards stand in a coverflow on deep teal: the centre card faces the visitor, and the cards on either side swing away in 3D under a teal veil. The top of each card is a photograph of the kind its writer edits (a wedding table, an archive, a kitchen, a heron, a bowl of soup, a stack of newspapers), with one short quote below.

## Composition

- `<section class="cf" aria-labelledby="cf-title">` on deep teal, content capped at 1240px.
- A centred head capped at 760px: the h2 "The edit that won them over" and a short light-weight lede.
- The carousel region: a stage, then a centred controls row (previous arrow, six numbered dot buttons, next arrow), then the sample label.
- Each card is about 400px wide (74% of the stage on tablets, 80% on phones), 20px radius, one layer: a 4:3 photo across the full width, then the quote and the figcaption (name, then role) with 28px at the sides and 24px between them.
- All cards share one grid cell, so the stage takes the tallest card's height. It clips sideways only; at 390px a sliver of each neighbour shows.

## Art direction

- Tokens with the `cf` prefix: teal oklch(31% 0.055 200), teal deep oklch(25% 0.045 202), on-teal oklch(96.5% 0.01 190), on-teal muted oklch(83% 0.03 190), card oklch(99% 0.003 190), ink oklch(25% 0.04 205), muted oklch(44% 0.03 205), gold oklch(82% 0.1 85), a translucent teal veil and a shadow token.
- Lexend Deca 300 to 600. The h2 is 32 to 56px, weight 500, tight tracking, capped at `11cqi`. Quotes are 17 to 20px with 1.5 leading.
- Gold is the one accent: the focus ring and the current number. Choose six photos that differ in light and subject, and credit each photographer on the page. Depth comes from perspective and one soft shadow.

## Interaction

- Each card gets three custom properties from the script: `--d` (signed offset from the centre, clamped to 3), `--a` (absolute offset) and `--s` (sign). CSS turns them into `translateX(d × step) translateZ(a × -140px) rotateY(s × -42deg)` inside a 1400px perspective, with `z-index: calc(10 - a)`. The step is 64% of the card width (70% on phones).
- Transforms transition over 560ms with cubic-bezier(0.2, 0.7, 0.2, 1). Side cards fade a teal veil to full (hover lifts it slightly); cards more than two away go transparent and ignore the pointer.
- Moving: the previous and next arrows (disabled at the ends), the numbered buttons, clicking a side card, Left and Right (Home and End) anywhere in the carousel, and a horizontal swipe of 40px or more on the stage with any pointer. A swipe never also fires a click.
- The carousel opens on card 3 so both sides are populated.

## Accessibility and fallbacks

- The region has `aria-roledescription="carousel"` and a label; each card is a group with `aria-roledescription="slide"` and "3 of 6". Only the centre card is in the tab order (`tabindex="0"`); side cards are `aria-hidden`. If the centre card has focus when it changes, focus follows to the new centre.
- Numbered buttons carry "Quote 3 of 6" and `aria-current`; arrows have visually hidden labels. A polite live region announces the position and the name.
- Nothing auto-advances.
- Reduced motion: a flat slider with no rotation, no depth and no transitions; cards sit a full card width apart.
- Without JavaScript the cards sit in a horizontal scroll-snap row and the controls are hidden (gated by `[data-js]`).
- Focus rings are 3px gold and instant; every control is at least 44px.

## Content

Every photographer, studio, club, archive and quote is a fictional sample, as the visible label says. Use only real, attributable quotes that customers have permitted, and keep or adapt the label until then. Every photo has a description. The photos are not by the people quoted, so do not say that they are.

## Dependencies

Google Fonts: Lexend Deca (300, 400, 500, 600). No libraries.

## Integrating into an existing codebase

- React or Next.js: hold the index in state and set `--d`, `--a` and `--s` as inline custom properties on each card; keep the swipe start point in a ref.
- Vue: bind the same properties with `:style`.
- Plain HTML: paste it; add a card by copying one; the numbers are generated.
- Map the `--cf-*` tokens to your own and keep selectors under `.cf`.

## Acceptance checks

- [ ] On load, card 3 faces forward with two cards angled on each side.
- [ ] Arrows, numbers, side-card clicks, arrow keys and swipes all move the centre.
- [ ] Previous is disabled on card 1 and next on card 6.
- [ ] Only the centre card can be reached with Tab.
- [ ] Reduced motion shows a flat slider with no rotation.
- [ ] With scripting off, every quote is readable in a scrollable row.
- [ ] No horizontal page scroll from 320px to 1920px.
- [ ] The sample label is visible and no aggregate proof appears.
