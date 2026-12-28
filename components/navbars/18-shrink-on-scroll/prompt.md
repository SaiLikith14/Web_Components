# Shrink on Scroll navbar

Build the navigation for Casa Alba, a fictional coastal hotel. At the top of the page the nav is transparent over the hero: a centred Bodoni wordmark in ivory, three links to its left, two links and a Book a stay button to its right. After 80px of scroll the whole row draws in and settles on a solid ivory bar, and the text turns ink. On phones it is the wordmark and a Menu button that opens a full-screen sea-blue menu with the booking action.

## Composition

- Root: `<header class="sh">`, fixed (absolute without scripting), holding a skip link, `.sh-bg` (the ivory bar layer) and `.sh-inner` with the wordmark, Menu and `#sh-panel`. The panel holds `<nav aria-label="Main">` (a left list, then a right group with a list and Book a stay) and a reservations line for phones.
- 960px and up: header 104px. `.sh-inner` is a grid capped at 1280px, `minmax(0, 1fr) auto minmax(0, 1fr)`, 32px gaps, 40px gutters. Between 960px and 1280px the gaps shrink with the window, so longer names still fit. Panel and nav are `display: contents`: the left list in column 1 (start), the wordmark centred in column 2, the right group in column 3 (end).
- Below 960px: header 72px, grid `minmax(0, 1fr) auto` with the wordmark left and Menu right. The panel becomes a fixed full-screen layer under the bar: large serif links, Book a stay, then the reservations email at the bottom.
- `scroll-padding-top` on `html` (96px, 88px wide) keeps anchors clear.
- The shade that keeps the ivory text readable belongs to the bar, not to the photo: `.sh::before`, a deep-sea gradient that reaches below the header and fades out. Any photograph works under it.
- For a page that does not begin with a photo, write `<header class="sh" data-solid>`: the bar is ivory from the start and takes its own space.
- Sample page: a full-width hotel photograph under the bar, then rooms and text, long enough to scroll well past the hero.

## Art direction

- Tokens: `--sh-sea` oklch(33% 0.075 238), `--sh-sea-deep` oklch(27% 0.065 240), `--sh-sea-light` oklch(55% 0.075 222), `--sh-sand` oklch(87% 0.048 82), `--sh-ivory` oklch(97.6% 0.012 90), `--sh-ink` oklch(24% 0.03 245), `--sh-muted` oklch(45% 0.025 240), `--sh-on-sea-soft` oklch(87% 0.03 220), `--sh-rule` oklch(87% 0.02 85).
- Type: Bodoni Moda (optical size 72, weight 500) for the wordmark (40px, 28 to 32px on phones) and the phone menu links (`clamp(2rem, 1.4rem + 3vw, 2.75rem)`). Red Hat Text (400 to 600) for the UI at 15px.
- Links get a 2px underline in the current colour that scales from the centre on hover and focus and stays under the current page (Rooms). Book a stay is a pill: ivory outline over the hero, solid ink once scrolled, sand in the phone menu.

## Interaction

- A passive scroll listener, throttled with `requestAnimationFrame`, sets `data-scrolled` once `scrollY` passes 80px.
- Scrolled, the shade fades away. Wide: `.sh-inner` gets `translateY(-16px) scale(0.88)`; `.sh-bg` fades in while scaling from `scaleY(0.35)` to `scaleY(0.6923)` from the top edge, so the bar is 72px. 420ms `cubic-bezier(0.2, 0.7, 0.2, 1)`; colours cross in 320ms.
- Scrolled, phone: the bar scales to 60px; the wordmark and Menu shift up 6px and scale (0.88, 0.92). The inner wrapper is not transformed on phones, because a transformed ancestor would trap the fixed menu.
- Menu sets `data-menu`, `aria-expanded="true"` and the label Close. The sea layer fades in (360ms) and its items rise 16px, 45ms apart. Focus moves to the first link and is trapped between Close and the menu; page scroll is locked. Esc or Close returns focus; choosing a link or crossing 960px closes it.

## Accessibility and fallbacks

- Skip link to `#main` first. The closed phone menu is `inert`; on wide screens it never is.
- Focus: 2px outline in the current colour, 4px offset, instant. Targets are at least 44px.
- Reduced motion: no transitions; every state applies at once.
- Without JavaScript: the header is absolute, so it scrolls away with the hero and never sits over light content. A `<noscript>` style hides Menu; on phones the links wrap under the wordmark.
- Ivory on the deep sea passes 13:1, ink on ivory 15:1, ink on sand 11:1.

## Content

Brand, link labels, email and the hero line are placeholders. To make it yours, type over the names, move `aria-current="page"` to the page you are on, and swap the `<img>` of the hero for your own photograph; the shade in the bar keeps the links readable on a light one.

## Dependencies

Google Fonts: Bodoni Moda (optical size 6 to 96, weight 400 to 600), Red Hat Text (400 to 600). No libraries.

## Integrating into an existing codebase

- React or Next.js: a `useScrolled(80)` hook with a passive listener sets `data-scrolled`. Keep `menuOpen` in state, set `inert` on the closed phone panel, trap Tab and handle Esc only while open, reset `overflow` in cleanup and close on route change.
- Vue: the same as a composable. Plain HTML: paste as is.
- Map the `--sh-*` tokens onto yours and keep every selector under `.sh`.

## Acceptance checks

- [ ] Over the hero the nav is transparent with ivory text and an outlined Book a stay.
- [ ] Past 80px it shrinks by transform only, gains the ivory bar and turns ink.
- [ ] Scrolling back to the top restores the transparent state.
- [ ] The links are readable over a pale sky.
- [ ] With `data-solid` the bar is ivory at once and covers nothing.
- [ ] At 390px Menu opens a full-screen sea menu with Book a stay; focus is trapped and Esc closes it.
- [ ] Reduced motion applies every state instantly.
- [ ] With scripting off, every link is reachable and the header scrolls away.
- [ ] No horizontal scroll from 320px to 1920px.
