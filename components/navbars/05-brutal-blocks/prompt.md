# Brutal Blocks navbar

Build a brutalist navbar for RAW, an independent zine press. The nav is one row of big slabs split by thick ink rules: a solid black wordmark block, then one oversized cell per link (Zines, Shop, Open calls, Events, About), with the current page in hot pink. Hovering or focusing a cell inverts it and snaps it up off a hard pink shadow, like type lifting off the press bed. On phones the same slabs become a full-screen wall of giant words. Loud, flat, physical: no radius, no blur, no gradients.

## Composition

- `<header class="bb">` is sticky at the top, with a 4px ink rule above and below the row. The row is capped at 1600px and centred; above 1608px it gets 4px side rules too.
- Desktop (1100px and up): a grid of `minmax(max-content, 15%)` for the wordmark (at least 200px wide) and `1fr` for the `<nav>`. The list is a five-column grid with uneven tracks (`1fr 0.9fr 1.3fr 1fr 1fr`) so "Open calls" gets the widest slab. Cells are 120px tall, with a small index number top left and the label bottom left.
- Tablet (600 to 1099px): three cells, wordmark, tagline ("Independent zine press") and Menu, 88px tall.
- Mobile (under 600px): wordmark and Menu only, 72px tall.
- Below 1100px, Menu opens the same list as a fixed full-screen overlay under the bar: five rows sharing the height (88px minimum), huge label left, number right.

## Art direction

- Tokens: `--bb-paper: oklch(98.5% 0.005 350)`, `--bb-ink: oklch(15% 0.006 350)`, `--bb-pink: oklch(69% 0.24 352)`, plus `--bb-grey` and `--bb-muted` for the sample page. Neutrals carry a trace of the pink hue.
- Darker Grotesque only: weight 900 for the wordmark and labels, 700 for numbers and the tagline. Wordmark 56, 72 and 96px at line-height 0.8. Desktop labels `clamp(2rem, 0.5rem + 2.2vw, 3.5rem)`; overlay labels `clamp(3.5rem, 17vw, 8.5rem)`.
- Every rule is 4px solid ink. The wordmark block is always inverted, so the row opens with a full stop.

## Interaction

- Two layers per link: the anchor is filled with the shadow colour (pink, or ink on the current cell) and a `.bb-face` span covers it. Hover and focus-visible invert the face (ink with paper text; the current cell stays pink) and move it `translate(-4px, -4px)`, revealing the shadow on the bottom and right. No transition: it snaps. Active drops it back.
- Focus-visible adds a 4px outline inset 12px inside the face, so keyboard focus differs from hover.
- Menu: three 4px bars plus "Menu". Open, the bars cross into an X in two steps, the label reads "Close", the overlay fades in with a two-step opacity, and rows slide in from -32px with a 40ms stagger (240ms, `cubic-bezier(0.16, 1, 0.3, 1)`). Focus goes to the first link.
- Close with the Close cell, Esc, a link, or widening past 1100px. Focus returns to Menu, except after choosing a link.

## Accessibility and fallbacks

- A skip link to `#main` comes first and slides in on focus. `html` gets `scroll-padding-top` (104px, 144px on desktop) for the sticky bar.
- Links sit in `<nav aria-label="Main">` with `aria-current="page"` on Zines. Menu has `aria-expanded` and `aria-controls`.
- While open, Tab cycles the wordmark, Close and the five links, and page scroll is locked.
- Targets are at least 72px tall; ink on paper and on pink both pass 4.5:1.
- Reduced motion: no slide, fade or bar morph.
- No JavaScript: Menu never shows, and below 1100px the links sit as a visible bordered grid under the bar. All overlay styles are scoped under `.bb[data-js]`.

## Content

"RAW", "Independent zine press", the five labels with numbers 01 to 05, "Menu", "Close", "Skip to content". All placeholders.

## Dependencies

Google Fonts: Darker Grotesque (`family=Darker+Grotesque:wght@500..900`). No libraries.

## Integrating into an existing codebase

- React or Next.js: `<BrutalBlocksNav items current />`. Keep `isOpen` in state, set `data-js` on mount, lock scroll in an effect with cleanup, close on route change. Load the font with `next/font/google`.
- Vue: `ref(false)`, a `watch` for the scroll lock, listeners removed in `onBeforeUnmount`.
- Plain HTML: paste the header, the scoped CSS and the script.
- Map `--bb-paper`, `--bb-ink` and `--bb-pink` onto your tokens; keep two neutrals and one loud accent or the inversion loses its punch.
- Keep every selector under `.bb` and delete the block between the "sample page" comments in the CSS and the HTML.

## Acceptance checks

- [ ] At 1440px the wordmark and five slabs share one row with equal 4px rules; no label wraps.
- [ ] Hover or Tab inverts a slab and shows a 4px shadow bottom and right, instantly.
- [ ] The current slab is pink with an ink shadow.
- [ ] At 390px Menu opens a full-screen list; Tab stays inside; Esc closes and focuses Menu.
- [ ] The page does not scroll behind the open menu; widening past 1100px closes it.
- [ ] With JavaScript off, every link is visible at every width.
- [ ] With reduced motion, the menu opens without sliding or fading.
- [ ] No colour or font family appears outside the token block.
