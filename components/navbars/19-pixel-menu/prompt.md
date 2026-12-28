# Pixel Menu navbar

Build an 8-bit menu bar for Lowpoly Games, an indie game studio. A black bar with a white-and-magenta pixel edge holds a pixel-art logo, five links in Press Start 2P (Games, Devlog, Press kit, Jobs, Contact) and a solid cyan Play button. A separate pixel arrow cursor, its own element and not part of any label, hops to whichever item you point at or tab to, in four hard steps like a game menu. On phones the menu opens as a game dialog box. Solid black, magenta, cyan and white only.

## Composition

- `<header class="px">`: black, with a 4px white bottom border and a 4px magenta band under it. `.px-bar` is a grid capped at 1200px.
- 1000px and up: one row, `brand nav play`, with the menu centred. The script measures the names; when they do not fit it sets `data-two-rows` and the links take a second row, which may wrap.
- 768px to 999px: the logo and Play on the first row, all links on the second.
- Under 768px: areas `brand play toggle`, and a "Menu" button opens the dialog.
- Items keep room on the left for the cursor, which is absolutely positioned in `.px-panel` and moved with `translate(var(--px-x), var(--px-y))`.
- Dialog: fixed in the centre, `min(360px, 100% - 32px)` wide, with a head row ("Select a page" and Close over a 4px dashed rule) above the stacked items.

## Art direction

- Tokens: `--px-black: oklch(14% 0.012 300)`, `--px-magenta: oklch(65% 0.27 340)`, `--px-cyan: oklch(87% 0.14 200)`, `--px-white: oklch(97% 0.006 300)`, `--px-muted: oklch(78% 0.02 300)`, plus block and scrim tones. No gradients or blur.
- Press Start 2P (`--px-font-pixel`) for the wordmark, items, Play and Menu, 12 to 16px. VT323 (`--px-font-term`) at 20 to 24px for "games" and the dialog head.
- "Lowpoly" has a hard 2px magenta text-shadow. The logo is an 8×8 pixel triangle in cyan, magenta and white, drawn with `shape-rendering: crispEdges`.
- Play is a flat cyan block with a hard 4px magenta drop; pressing it moves it into the drop.
- Dialog frame: a white 4px border, a 4px black gap and a 4px magenta ring (stacked `box-shadow` spreads).
- Current page: magenta text over a 4px magenta pixel bar. Pointed or focused: cyan.

## Interaction

- Pointer enter or focus on an item moves the cursor there: `transition: transform 160ms steps(4, end)`. Leaving sends it back to the focused item or the current page. While pointer or focus is inside, it bobs 4px in two steps (640ms).
- Arrow Right/Down and Left/Up move focus through the items (wrapping); Home and End jump to the ends.
- Dialog (below 768px): Menu opens it with a three-step scale from 0.7 and a stepped scrim. Focus goes to the current item, Tab cycles Close and the items, scroll is locked, and the panel gets `role="dialog"` with `aria-modal`. Esc, Close, the scrim or an item closes it; focus returns to Menu.

## Accessibility and fallbacks

- Skip link to `#main` first. Items sit in `<nav aria-label="Main">`; Games has `aria-current="page"`. The cursor is `aria-hidden`.
- Focus-visible: a 4px cyan outline inset 4px on items; cyan or magenta outlines on buttons. Targets are at least 44px tall.
- White, cyan and magenta on black all exceed 4.5:1.
- The cursor is placed from `offsetLeft` and `offsetTop`, so the dialog's scale never skews it, and re-placed on resize, breakpoint change and `document.fonts.ready`.
- Reduced motion: the cursor jumps, nothing bobs, the dialog appears at once.
- No JavaScript: no cursor or Menu; the items show as a row (wrapping on phones). Hidden states are scoped under `.px[data-js]`.

## Content

"Lowpoly", "games", the five items, "Play", "Menu", "Select a page", "Close", "Skip to content". All placeholders. To make it yours, type over the names, add or delete an `<li>`, set `aria-current="page"` on the page you are on, and point Play at the one thing you want visitors to do.

## Dependencies

Google Fonts: Press Start 2P and VT323 (`family=Press+Start+2P&family=VT323`). No libraries.

## Integrating into an existing codebase

- React or Next.js: `<PixelMenu items current action />` with `pointed` and `isOpen` in state; place the cursor and measure the row in a layout effect from item refs.
- Vue: template refs, a `watch` on the pointed index, `document.fonts.ready` in `onMounted`.
- Plain HTML: paste the header, the CSS and the script.
- Map the four colours to your tokens but keep them solid.
- Keep selectors under `.px`; the cursor only needs a positioned parent and two custom properties.

## Acceptance checks

- [ ] At 1440px the cursor rests beside Games and hops in visible steps to any hovered item.
- [ ] Tab and arrow keys move along the bar and the cursor follows.
- [ ] At 1024px every link shows, also with two long names and one more link.
- [ ] At 390px Menu opens a centred dialog; Tab stays inside; Esc closes it and focuses Menu.
- [ ] The page does not scroll behind the dialog; tapping the scrim closes it.
- [ ] With reduced motion, the cursor jumps without stepping or bobbing.
- [ ] With JavaScript off, all five links are visible at every width.
- [ ] No colour or font family appears outside the token block.
