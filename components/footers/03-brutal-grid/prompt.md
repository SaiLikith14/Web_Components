# Brutal Grid footer

Build a brutalist footer for KILN, a risograph print shop in Leeds. The footer is one raw plate of cells split by thick, equal-weight ink rules: a huge expanded wordmark, six link cells, the address, a live shop clock and a giant "Back to top" cell. It should feel loud and physical: no radius, no shadows, no gradients. Every cell is a target and flips to solid ink the instant the pointer or keyboard focus lands on it.

## Composition

- Container capped at 1360px and centred; side and bottom padding 16px (mobile), 24px (tablet), 32px (desktop).
- The rules come from the grid: 4px ink border, ink background, 4px gap, paper-coloured cells.
- Desktop (1200px+), six columns. Rows 1 and 2: wordmark cell on columns 1 to 3; the link `<nav>` on columns 4 to 6 as a subgrid holding Shop, Services, Files guide, Visit, Instagram, Newsletter (3 by 2). Row 3: address on columns 1 to 2, clock on 3 to 6. Row 4: Back to top across all six, about 216px tall.
- Tablet (640 to 1199px), three columns: wordmark, links (3 by 2), address (1 column) beside clock (2 columns), Back to top.
- Mobile, two columns: wordmark, links (2 by 3), then address, clock and Back to top full width. Below 360px, one column.
- Link cells: a short note and a small diagonal arrow on the top row, the label bottom left.

## Art direction

- `--bg-paper: oklch(0.93 0.2 121)` acid yellow-green; `--bg-ink: oklch(0.19 0.025 115)` near-black; `--bg-ink-soft: oklch(0.34 0.04 118)` for the sample line above the footer. Nothing else.
- Archivo variable (`wdth` 62 to 125, `wght`) via `--bg-font`. Each cell is a size container (`container-type: inline-size`) so big type scales with its cell:
  - "KILN": weight 900, `font-stretch: 125%`, `clamp(3.5rem, 26cqi, 15rem)`, line-height 0.8.
  - Clock: weight 800, stretch 125%, tabular numbers, `clamp(2rem, 13cqi, 6.5rem)`.
  - Back to top: weight 900, stretch 125% from tablet up, `clamp(2rem, 9cqi, 7.5rem)`, one line.
  - Link labels: weight 800, `clamp(1.125rem, 13cqi, 1.875rem)`, never wrapping. Notes: 14px, weight 500, sentence case.
- Texture: a halftone dot screen (radial-gradient dots, 10px pitch) on the right half of the wordmark cell, masked in from the left like an under-inked riso pass.

## Interaction

- Hover and focus-visible: instant inversion (ink background, acid text), no colour transition. The arrow nudges 4px up-right (transform, 160ms, `cubic-bezier(0.2, 0.7, 0.2, 1)`); on Back to top it lifts 8px.
- Focus-visible adds a 4px acid outline inset 12px, so focus reads differently from hover. Active presses the cell down 2px.
- Clock: `Intl.DateTimeFormat` in `Europe/London`, 24-hour with seconds, refreshed on each whole second by a self-correcting timeout. Not a live region.
- Back to top: a real `href="#top"` link; script upgrades it to `scrollTo({ behavior: 'smooth' })` (`'auto'` with reduced motion) and moves focus to the top of the page.

## Accessibility and fallbacks

- One `<footer>`; links in `<nav aria-label="KILN site">` with a `role="list"` list; the address in `<address>`.
- Every cell is at least 128px tall. Focus styles appear instantly.
- Ink on acid and acid on ink both exceed 7:1.
- Reduced motion: no arrow movement, no press, instant scroll.
- No JavaScript: links work, Back to top jumps via `#top`, the clock reads "UK time".

## Content

"KILN", "Risograph and print shop on Mill Lane, Leeds.", six links with notes (Paper, zines, prints; Riso, screen, binding; Set up two-colour files; Counter and studio; Prints off the drum; One letter a month), "Unit 4, 22 Mill Lane, Leeds LS9 8AB", "© 2026 KILN Print Co.", "Shop time, Leeds", "Back to top". Brand, address, link targets and time zone are placeholders.

## Dependencies

Google Fonts: Archivo (`family=Archivo:wdth,wght@62..125,400..900`). No libraries.

## Integrating into an existing codebase

- React or Next.js: a `<BrutalGridFooter />` component; run the clock in `useEffect` and clear the timeout on unmount; render "UK time" on the server to avoid a hydration mismatch. Load Archivo with `next/font/google` and both axes.
- Vue: the clock in `onMounted`, cleanup in `onBeforeUnmount`.
- Plain HTML: paste the footer, the scoped CSS and the script.
- Map `--bg-paper`, `--bg-ink` and `--bg-font` onto your tokens but keep it two-colour: the effect is pure inversion.
- Keep selectors under `.bg` (rename the prefix if it clashes); delete the sample `<main>` and body rules.

## Acceptance checks

- [ ] At 1440px the wordmark, links, clock and Back to top share one six-column grid with identical 4px rules.
- [ ] At 390px links sit two per row and no label wraps or overflows.
- [ ] Hover or Tab inverts a cell instantly; focus also shows the inset outline.
- [ ] The clock ticks every second in Leeds time.
- [ ] Back to top scrolls smoothly (instantly with reduced motion) and focus lands at the top.
- [ ] With JavaScript off, every link works and nothing is hidden.
- [ ] No colour or font family appears outside the token block.
