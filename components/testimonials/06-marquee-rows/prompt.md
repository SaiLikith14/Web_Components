# Marquee Rows testimonials section

Build a testimonials section for Gridline, a fictional design system tool. Two rows of hairline-outlined quote cards drift slowly in opposite directions, with a large heading set between them on a black field. The motion frames the heading rather than competing with it, and any card you hover, tap or tab to stops its row so it can be read. Calm, precise, monochrome.

## Composition

- `<section class="mr" aria-labelledby="mr-title">` on near-black. Order: first row, heading block, second row.
- Rows are capped at 1680px and centred, with 64px fade masks at each edge (24px on phones). Each row is a `<div role="group" aria-label="Quotes, first row">` holding a `<ul>` track of five cards, 352px wide (288px on phones), 16px apart.
- Heading block, capped at 1200px: from 900px, two columns (`7fr` and `4fr`) with the h2 "Overheard in design reviews" on the left and, on the right, the sample label and the Pause motion button aligned to the bottom. Below 900px they stack.
- Each card is a `<figure>`: quote on top, then a `<figcaption>` with a 40px outlined initials square, the name, and role and company.

## Art direction

- Tokens with the `mr` prefix: black oklch(16% 0.004 270), raise oklch(20% 0.004 270), paper oklch(96% 0.006 95), muted oklch(74% 0.006 270), line oklch(38% 0.005 270), strong line oklch(70% 0.005 270). No accent colour.
- Hanken Grotesk 400, 500 and 700. The h2 is 40 to 88px bold, line-height 0.95, letter-spacing -0.035em, capped at 15cqi of its column so "Overheard" never breaks. Quotes 17px; names 16px bold; roles 14px muted.
- Cards: 1px line border, 6px radius, 24px padding. Hover lifts the border to the strong line; focus turns it paper with a 2px paper outline.

## Interaction

- The script clones each row's cards once (clones are `aria-hidden`, `inert`, and out of the tab order) and drives each track with the Web Animations API: `translateX(0)` to `translateX(-L)`, where L is the distance from the first card to its clone, so the loop is seamless. Row one moves left at 36px a second; row two moves right at 30px a second.
- A row pauses while the pointer is over it or focus is inside it. When a focused card is outside the visible area, the row seeks so the card sits fully in view, then holds there.
- The Pause motion button stops both rows and becomes Play motion with a play icon.
- The animation is re-measured on resize and once web fonts load, keeping its position.

## Accessibility and fallbacks

- Every card is focusable for reading; clones never are.
- The Pause button satisfies WCAG 2.2.2; hover and focus also pause.
- Reduced motion, no scripting, or no Web Animations support: no clones and no motion. Each row is a horizontal scroll strip with `scroll-snap-type: x mandatory`, a thin scrollbar and a visible hint, "Scroll each row sideways to read every quote". The Pause button is hidden (gated by `[data-js]` and `[data-anim]`). Changing the reduced motion setting switches modes live.
- Muted text on black passes 4.5:1; focus rings are instant.

## Content

All ten quotes, names, roles and companies are fictional samples. The visible label reads "Sample quotes for a fictional brand." Publish only real, attributable quotes with the customer's permission, and keep or adapt the label until every sample is gone. No review counts, averages or logo walls.

## Dependencies

Google Fonts: Hanken Grotesk (400, 500, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: render the cards from an array, render the clone set only on the client after checking `prefers-reduced-motion`, and keep the animation objects in refs. Cancel them on unmount.
- Vue: the same with `onMounted` and `onBeforeUnmount`.
- Plain HTML: paste the file and edit the cards.
- Map the `--mr-*` tokens to your neutrals, keep selectors under `.mr`, and keep the card width fixed per breakpoint so L stays stable.

## Acceptance checks

- [ ] The rows move in opposite directions and loop with no visible jump.
- [ ] Hovering a row pauses only that row.
- [ ] Tabbing through cards pauses the row and every focused card is fully visible.
- [ ] Clones are never reached by Tab or a screen reader.
- [ ] Pause motion stops both rows; Play motion resumes them.
- [ ] Reduced motion shows two static scroll-snap rows and no Pause button.
- [ ] With scripting off every quote is readable by scrolling.
- [ ] No horizontal page scroll from 320px to 1920px.
