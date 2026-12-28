# Scribble Underline navbar

Build the navigation for Ivy Park, a fictional illustrator, as a loose, airy bar on pale pink paper: her name with a small blue pen doodle on the left, a line saying she is an illustrator in Bristol, and five generously spaced links on the right. No rule under the bar. Hovering or focusing a link draws a hand-drawn blue scribble underneath it, a different one for every link, as if marked with a ballpoint. The current page is circled, like a note ringed in a sketchbook margin.

## Composition

- Root: `<header class="su">` with a skip link and a bar (`.su-bar`) holding the identity block (name link with doodle, then the sub-line), a Menu button, and `<nav aria-label="Main" id="su-sheet">` with five links.
- The bar stays at the top while you scroll: `position: sticky` with a small negative `top`, so the air above the name slides away and the page fades out softly under the bar.
- 1024px and up: flex, space-between, capped at 1280px, 48px side padding. Name 32px; links 19px, up to 48px apart, closer in a narrower window. Too many for one row wrap to a second.
- 768px to 1023px: the same row, 18px links 32px apart.
- Below 768px: the name block and Menu share the row. The nav becomes a sheet that drops under the bar, inset 12px each side: 28px links stacked, each with its scribble drawn.
- Each link is `position: relative` and holds its label, its scribble SVG (absolute, `calc(100% + 8px)` wide, 12px tall, 4px above the bottom edge) and, on the current page, a ring SVG (`calc(100% + 32px)` wide) around the word.
- Sample page: a paint shop front page with photographs, on the same 1280px container as the bar.

## Art direction

- Tokens: `--su-paper` oklch(95.6% 0.024 8), `--su-sheet` oklch(97.6% 0.014 8), `--su-ink` oklch(21% 0.012 20), `--su-muted` oklch(44% 0.02 15), `--su-blue` oklch(55% 0.22 263), `--su-shadow` oklch(21% 0.012 20 / 0.12).
- Type: DM Sans only. Name 700 at optical size 40, -0.02em; links 500 (600 in the sheet); sub-line 15px muted.
- Scribbles are single SVG paths with round caps and joins, 2 to 2.25px strokes, `preserveAspectRatio="none"` and a viewBox shaped to each word: a lazy wave for Work, a zigzag for Picture books, small loops for Shop, a bouncy wave for About, a double swoosh for Contact. The ring overshoots its start like a real pen loop.
- Menu is its label inside a hand-drawn oval. The phone sheet has a 2px ink border with uneven corner radii (20px, 6px, 22px, 8px) and a flat 6px offset shadow.
- Blue appears only in scribbles, the ring and the doodle. Text stays ink.

## Interaction

- Every path has `pathLength="1"`, `stroke-dasharray: 1 1.2` and `stroke-dashoffset: 1.1` at rest. Hover or focus-visible animates the offset to 0 over 480ms `cubic-bezier(0.45, 0, 0.2, 1)`; leaving rubs it out.
- The current page's ring draws once on load (900ms after 300ms) and stays; its underline is hidden.
- Menu toggles the sheet with `aria-expanded` and the label Close. The sheet fades and settles from 8px up with a slight tilt (260ms), and its scribbles draw in 70ms apart.
- Esc closes the sheet and returns focus to Menu when focus was inside. A tap outside, choosing a link, tabbing out or widening past 768px also closes it.

## Accessibility and fallbacks

- Skip link first, visible on focus. The current link has `aria-current="page"`. SVGs are `aria-hidden`.
- The closed sheet is `visibility: hidden`, so its links leave the tab order.
- Focus: 2px ink outline at 6px offset, instant, plus the scribble. Targets are at least 48px.
- Reduced motion: scribbles and the ring appear at once; the sheet appears without movement.
- Without JavaScript: a `<noscript>` style hides Menu. On phones the links wrap under the name with every scribble drawn.
- Ink on pink passes 15:1, muted 6.8:1, and the blue strokes 4.4:1 against the paper.

## Content

Name, location and link labels are placeholders. To make it yours, type over the names, add or delete an `<li>`, and move `aria-current="page"` together with the ring drawing beside it. Every scribble stretches to its word, so any of the five fits any name; to use your own drawings, keep `pathLength="1"`.

## Dependencies

Google Fonts: DM Sans (optical size 9 to 40, weight 400 to 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: render scribbles from an array of `{ label, href, viewBox, d }`. Derive `aria-current` from the router and render the ring only on the active link, so it draws on each route change. Keep `open` in state and close on navigation.
- Vue: `v-for` and a computed active route. Plain HTML: paste as is.
- Map the `--su-*` tokens onto yours and keep every selector under `.su`.

## Acceptance checks

- [ ] Hover and keyboard focus draw a different scribble under each link.
- [ ] The current page is circled and the ring draws once on load.
- [ ] Scrolled down, the name and the links are still at the top.
- [ ] At 390px Menu opens a sheet where every link shows its scribble.
- [ ] Esc, a tap outside and choosing a link close the sheet; Esc returns focus to Menu.
- [ ] Reduced motion shows scribbles without drawing.
- [ ] With scripting off, every link is visible at every width.
- [ ] The layout stays airy and unclipped at 768px and 1440px.
- [ ] No horizontal scroll from 320px to 1920px.
