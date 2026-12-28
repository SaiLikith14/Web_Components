# Side Spine navbar

Build the navigation for Fold Studio, a motion design studio, as a black spine fixed to the left edge instead of a bar across the top. A Menu button sits at its head, the five links stand under it, the wordmark runs up the spine and a green Contact block closes the foot. The current page is a paper-coloured tab that joins the page. Menu slides a dark panel out from behind the spine with the same links set very large, the studio's live local time and the new-projects email. The panel's top-right corner is folded over in electric green, the studio's mark. Quiet at rest, decisive when it opens.

## Composition

- Root: `<header class="sp">` with a skip link, the spine (`.sp-spine`), the panel (`#sp-panel`: `<nav aria-label="Main">` plus a meta block) and a backdrop.
- 768px and up: the spine is fixed left, 96px wide (`--sp-spine`), full height. Top to bottom: Menu (icon over label), the links (`.sp-rail`), the wordmark (`writing-mode: vertical-rl` plus `rotate(180deg)` so it reads bottom to top) and the solid green Contact block.
- The links are written once, in the panel. The script copies them into the spine. When the window is too low, the wordmark gives way first (`data-short`, only the mark stays), then the links go back into the menu (`data-tight`). Contact always stays.
- The panel is fixed from the spine's right edge, beside it, full height, scrolling inside. It holds the list of links, then a meta block under a rule: studio time, email, three social links.
- The room for the spine and for the phone bar is body padding in the nav's own CSS, so your page needs no change.
- Below 768px: the spine becomes a 64px top bar (`--sp-bar`), grid `minmax(0, 1fr) auto auto`: wordmark, Contact, Menu. Contact hides below 400px (the email is in the panel). The panel fills the screen under the bar and drops from it. `scroll-padding-top: 80px` on `html` keeps anchors clear.

## Art direction

- Tokens: `--sp-field` oklch(15% 0.006 150), `--sp-panel` oklch(19.5% 0.01 150), `--sp-text` oklch(95.5% 0.008 120), `--sp-muted` oklch(74% 0.012 140), `--sp-rule` oklch(32% 0.012 150), `--sp-green` oklch(87% 0.22 142), `--sp-green-deep` oklch(62% 0.17 142) for the fold's underside, `--sp-on-green` oklch(17% 0.03 145), `--sp-backdrop` oklch(12% 0.01 150 / 0.55).
- Type: Syne only (400 to 800). Wordmark 800; panel links 700 at `clamp(2.25rem, 1.4rem + 3.6vw, 4.25rem)`, -0.02em; UI 15px 600.
- Green is only for Contact, the current page in the panel, hover, focus rings and the fold: two 40px `clip-path` triangles at the panel's top-right, one in the field colour, one green. The mark repeats it as a small folded square in SVG.
- Square corners, 1px rules, no shadows.

## Interaction

- Menu sets `data-open` on the root and `aria-expanded="true"`; the label reads Close and the two icon lines cross (320ms). The panel slides by `translateX` (`translateY` on phones) over 520ms `cubic-bezier(0.77, 0, 0.18, 1)`; links fade in from 24px left, 50ms apart after 180ms. The backdrop fades to 55%.
- Focus moves to the first link and is trapped between Menu and the panel. Esc, Menu or a backdrop click closes it and returns focus to the button. Choosing a link closes it and follows the anchor. Page scroll is locked while open.
- Hover or focus turns a link green and nudges its label 8px right. The current page (Work, `aria-current="page"`) stays green in the panel and is a paper-coloured tab on the spine.
- Studio time: `Intl.DateTimeFormat` with `Europe/Copenhagen`, refreshed every 20 seconds.

## Accessibility and fallbacks

- A skip link to `#main` comes first and slides into view on focus.
- The closed panel is `inert`: out of the tab order and hidden from assistive technology.
- Focus: 2px green outline, 2px offset, instant. Targets are at least 44px.
- Reduced motion: no slide, stagger or icon morph.
- Without JavaScript: a `<noscript>` style hides Menu and the panel renders as a normal block beside the spine, so every link stays reachable.
- Off-white on the panel is 16:1; green on the field 14:1.

## Content

Brand, link labels, Copenhagen, the email and the socials are placeholders. The time is live, not sample data. To make it yours, type over the names in the panel list, add or delete an `<li>`, and move `aria-current="page"`; the spine copies whatever the list says.

## Dependencies

Google Fonts: Syne (400 to 800). No libraries.

## Integrating into an existing codebase

- React or Next.js: render the header once in the root layout. Keep `open` in state and mirror it to `data-open`, `aria-expanded` and the panel's `inert`. Attach the Esc and Tab listener only while open and restore `overflow` in cleanup. Close on route change.
- Vue: a ref and a watcher. Plain HTML: paste as is.
- Map the `--sp-*` tokens onto yours and keep every selector under `.sp`.

## Acceptance checks

- [ ] From 768px the spine is fixed left with every link on it, and the current page is a paper tab.
- [ ] With one link more and longer names nothing is cut, also on a low window.
- [ ] Menu opens the panel by click, tap, Enter and Space; Esc and the backdrop close it.
- [ ] Focus lands on the first link, stays in the panel and returns to Menu on close.
- [ ] The page does not scroll while the panel is open.
- [ ] Below 768px the spine is a top bar and the panel drops from it.
- [ ] The time shows the current hour in Copenhagen.
- [ ] With scripting off, every link is visible.
- [ ] No horizontal scroll from 320px to 1920px.
