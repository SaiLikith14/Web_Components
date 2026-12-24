# Pixel Menu navbar

Build an 8-bit menu bar for Lowpoly Games, an indie game studio. A black bar with a white-and-magenta pixel edge holds a pixel-art logo, five items in Press Start 2P (Games, Devlog, Press kit, Jobs, Contact) and a Sound toggle. A separate pixel arrow cursor, its own element and not part of any label, hops to whichever item you point at or tab to, in four hard steps like a game menu. On phones the menu opens as a game dialog box. Solid black, magenta, cyan and white only.

## Composition

- `<header class="px">`: black, with a 4px white bottom border and a 4px magenta band under it. `.px-bar` is a grid capped at 1200px.
- Desktop (1100px and up): `1fr auto 1fr` with areas `brand nav sound`: menu centred, Sound at the right edge.
- Below 1100px: areas `brand sound toggle`. Under 640px Sound shrinks to its speaker icon (its accessible name stays "Sound"), and a "Menu" button opens the dialog.
- Items reserve 32px of left padding for the cursor, which is absolutely positioned in `.px-panel` and moved with `translate(var(--px-x), var(--px-y))`.
- Dialog: fixed in the centre, `min(360px, 100% - 32px)` wide, with a head row ("Select a page" and Close over a 4px dashed rule) above the stacked items.

## Art direction

- Tokens: `--px-black: oklch(14% 0.012 300)`, `--px-magenta: oklch(65% 0.27 340)`, `--px-cyan: oklch(87% 0.14 200)`, `--px-white: oklch(97% 0.006 300)`, `--px-muted: oklch(78% 0.02 300)`, plus block and scrim tones. No gradients or blur.
- Press Start 2P (`--px-font-pixel`) for the wordmark, items and Menu: items 14px in the dialog and from 1100px, 16px from 1280px (12px in the no-script phone row). VT323 (`--px-font-term`) at 20 to 24px for "games", Sound and the dialog head.
- "Lowpoly" has a hard 2px magenta text-shadow. The logo is an 8×8 pixel triangle in cyan, magenta and white, drawn with `shape-rendering: crispEdges`.
- Dialog frame: a white 4px border, a 4px black gap and a 4px magenta ring (stacked `box-shadow` spreads).
- Current page: magenta text over a 4px magenta pixel bar. Pointed or focused: cyan.

## Interaction

- Pointer enter or focus on an item moves the cursor there: `transition: transform 160ms steps(4, end)`. Leaving sends it back to the focused item or the current page. While pointer or focus is inside, it bobs 4px in two steps (640ms).
- Arrow Right/Down and Left/Up move focus through the items (wrapping); Home and End jump to the ends.
- Sound: `aria-pressed`, off by default, showing ": off" or ": on" and speaker waves. When on, each cursor move plays a 60ms square-wave blip pitched by item (520Hz plus 110Hz per step). The `AudioContext` is created only after that click.
- Dialog (below 1100px): Menu opens it with a three-step scale from 0.7 and a stepped scrim. Focus goes to the current item, Tab cycles Close and the items, scroll is locked, and the panel gets `role="dialog"` with `aria-modal`. Esc, Close, the scrim or an item closes it; focus returns to Menu.

## Accessibility and fallbacks

- Skip link to `#main` first. Items sit in `<nav aria-label="Main">`; Games has `aria-current="page"`. The cursor is `aria-hidden`.
- Focus-visible: a 4px cyan outline inset 4px on items; cyan or magenta outlines on buttons. Targets are at least 44px tall.
- White, cyan and magenta on black all exceed 4.5:1.
- The cursor is placed from `offsetLeft` and `offsetTop`, so the dialog's scale never skews it, and re-placed on resize, breakpoint change and `document.fonts.ready`.
- Reduced motion: the cursor jumps, nothing bobs, the dialog appears at once.
- No JavaScript: no cursor, Sound or Menu; the items show as a row (wrapping on phones). Hidden states are scoped under `.px[data-js]`.

## Content

"Lowpoly", "games", the five items, "Sound", ": off" or ": on", "Menu", "Select a page", "Close", "Skip to content". All placeholders.

## Dependencies

Google Fonts: Press Start 2P and VT323 (`family=Press+Start+2P&family=VT323`). No libraries.

## Integrating into an existing codebase

- React or Next.js: `<PixelMenu items current />` with `pointed`, `isOpen` and `soundOn` in state; place the cursor in a layout effect from item refs; create the `AudioContext` lazily in a ref.
- Vue: template refs, a `watch` on the pointed index, `document.fonts.ready` in `onMounted`.
- Plain HTML: paste the header, the CSS and the script.
- Map the four colours to your tokens but keep them solid.
- Keep selectors under `.px`; the cursor only needs a positioned parent and two custom properties.

## Acceptance checks

- [ ] At 1440px the cursor rests beside Games and hops in visible steps to any hovered item.
- [ ] Tab and arrow keys move along the bar and the cursor follows.
- [ ] At 390px Menu opens a centred dialog; Tab stays inside; Esc closes it and focuses Menu.
- [ ] The page does not scroll behind the dialog; tapping the scrim closes it.
- [ ] With reduced motion, the cursor jumps without stepping or bobbing.
- [ ] With JavaScript off, all five links are visible at every width.
- [ ] No colour or font family appears outside the token block.
