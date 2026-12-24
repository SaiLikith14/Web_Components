# Departures Board footer

Build a footer for Interline, a fictional travel magazine, set as a split-flap departures board. Each section is a row: Destination (the page), Gate (section number), Status. The current page reads "Boarding", others "On time", and Subscribe "Final call" on inverted tiles. Pointing at a row makes its characters clatter through random letters before settling. A flap clock shows the visitor's local time. Like a station board at night: near-black, warm yellow, mechanical.

## Composition

- Container capped at 1200px, centred, padding `48px clamp(16px, 5vw, 64px) 32px`.
- Top row: the "Interline" masthead and a one-line tag on the left, "Your local time" with a five-tile clock on the right, above a 2px rule.
- Board: a header row (Destination, Gate, Status) and six link rows. Flaps have 12, 2 and 10 tiles; column widths derive from that (`12 * --db-w + 11 gaps`), so columns align even without tiles.
- Desktop and tablet (720px and up): each row is a three-column grid with `justify-content: space-between`, so the board spans the container. Tiles are 28 by 44px at 1100px and up, 20 by 32px below.
- Mobile: each row folds into two lines, destination on top, gate and status beneath. Tiles are 22 by 34px (19 by 30px under 360px).
- Base row: plain text social links (Instagram, Pinterest, RSS) and the legal line, above a 2px rule.

## Art direction

- `--db-field` oklch(0.17 0.006 80), near-black; `--db-row-hover` oklch(0.21 0.008 80).
- Tiles: top half `--db-flap-top` oklch(0.27 0.006 80), bottom half `--db-flap` oklch(0.24 0.006 80), a 2px seam `--db-seam` oklch(0.11 0.004 80) across the middle, 3px radius, 2px gaps.
- Characters `--db-yellow` oklch(0.87 0.15 90); secondary text `--db-dim` oklch(0.74 0.03 85). "Final call" inverts: yellow tiles, near-black characters.
- Chivo Mono 500 for every board character (16 to 24px), since mono is the material. Chivo 800 for the masthead (`clamp(40px, 6vw, 72px)`, tracking -0.03em), 400 at 16px for text, 15px for column heads, 14px for legal. Sentence case throughout.
- The current row has a 3px yellow left bar; hovered rows get it plus a lifted background.

## Interaction

- On load the script splits each flap into tiles (one span per character, padded) and keeps the text in a visually hidden span.
- Hover (`pointerenter`) or focus spins a row: each tile in the word shows 3 to 6 random letters 64ms apart, then its own; tiles start 32ms apart, columns 90ms apart. Each change replays a 110ms flip (scaleY from 0.15 with opacity). A token cancels an older spin.
- When the board first scrolls 40% into view, all rows spin once, 140ms apart (IntersectionObserver).
- The clock re-checks every 5 seconds and flips only the tiles that changed.
- Rows press down 1px on active.

## Accessibility and fallbacks

- Rows are links in `<nav aria-label="Sections">`; tiles are `aria-hidden`, so each link reads "Features, gate 01, Boarding". The current page has `aria-current="page"`.
- Focus ring: 2px yellow, inset, instant. Rows are 56px tall (64px on desktop); social links 44px.
- Reduced motion: no spinning, no flip animation, no arrival sweep; characters are set directly.
- No JS: the flaps show as plain yellow mono text in the same aligned columns; every link works; the clock shows "--:--".
- Contrast: yellow on tiles and on the field is above 8:1; dim text above 7:1.

## Content

Masthead, tag, section names, gate numbers and socials are placeholders. Destinations must fit 12 characters and statuses 10, or raise the `data-flap` counts and the matching widths. Statuses are wayfinding, not live data.

## Dependencies

Google Fonts: Chivo Mono (500) and Chivo (400, 600, 800).

## Integrating into an existing codebase

- Plain HTML: paste the `<footer class="db">` markup, the CSS from `:root` down (skip `html, body` and `.demo-page`) and the script.
- React or Next.js: a `Flap` component taking `text` and `size` that renders the hidden label and tiles and exposes `spin()` via a ref; clear timers on unmount. Derive Boarding from the current route. Vue: the same with `defineExpose`.
- Map `--db-*` onto your tokens; keep the tile size variables on `.db` so breakpoints stay in CSS. Keep selectors under `.db`.

## Acceptance checks

- [ ] At 390, 768 and 1440px the columns line up with their heads and nothing overflows.
- [ ] Hovering Destinations spins only that row and it settles on the right text.
- [ ] Tabbing to a row spins it and shows a yellow focus ring.
- [ ] A screen reader reads each row as one link with gate and status.
- [ ] The clock shows local time and flips when the minute changes.
- [ ] Reduced motion: no spinning anywhere.
- [ ] With scripting off, the board is readable and every link works.
