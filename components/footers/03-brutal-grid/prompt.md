# Brutal Grid footer

Build a brutalist footer for KILN, a fictional risograph print shop in Leeds. The footer is one raw plate of cells split by thick, equal ink rules: a huge expanded name, a cell for each link, the address, a live shop clock, a small way back to the top and one giant cell, “Visit the shop”. Loud and physical: no radius, no shadow. Every cell flips to solid ink the instant the pointer or the keyboard lands on it.

## Composition

- Container capped at 1360px and centred. The rules come from the grid itself: 4px ink border, ink background, 4px gaps, paper-coloured cells.
- Desktop (1200px and up), six columns: the name on columns 1 to 3 over two rows, the links on 4 to 6. Next row: address, email and phone, then the clock, then “Back to top”. Last row: “Visit the shop” across the full width.
- Tablet: three columns; the name, the links, the address beside the clock, “Back to top”, “Visit the shop”.
- Mobile: two columns of links, everything else full width.
- The link cells sit in a wrapping row where the last line stretches, so five, six or seven links never leave a hole. Each has a short note and a small diagonal arrow at the top and its label at the bottom.

## Art direction

- Two colours only: acid yellow-green paper and near-black ink.
- Archivo variable, expanded to 125% and heavy for the name, the clock and the big cell. Each cell is a size container, so its type scales with the cell. Notes 14px, sentence case.
- Texture: a halftone dot screen in the lower right corner of the name cell, fading out before it reaches the words, like an under-inked riso pass.

## Interaction

- Hover and focus: instant inversion, no colour transition. The arrow nudges up and right; on “Back to top” it lifts. Focus adds an inset outline so it reads differently from hover. A pressed cell drops 2px.
- Clock: `Intl.DateTimeFormat` with the zone written in `data-zone`, 24-hour with seconds, corrected on each whole second. Not a live region.
- “Back to top” is a real `#top` link; the script scrolls smoothly and moves focus to the top.
- A long name shrinks until its longest word fits its cell.

## Accessibility and fallbacks

- One `<footer>`; links in a labelled `<nav>`; the address in `<address>`. Every target is at least 44px tall.
- Ink on acid and acid on ink are far above 7:1.
- Reduced motion: no arrow movement, no press, instant scroll.
- Without JavaScript every link works and the clock cell reads “UK time”.

## Content

- Your own words: type them over the name, the notes, the labels, the address and “Visit the shop”. Set `data-zone` on the `<time>` to the time zone of your place. The footer has no photo.
- The shop, the address, the numbers and the link targets are samples.

## Dependencies

Google Fonts: Archivo (width 62 to 125, weight 400 to 900). No libraries.

## Integrating into an existing codebase

- Plain HTML: paste the footer, the scoped CSS and the script; delete the sample page and the body rules.
- React or Next.js: run the clock in `useEffect` and clear the timeout on unmount; render “UK time” on the server to avoid a mismatch.
- Vue: the clock in `onMounted`, cleanup in `onBeforeUnmount`.
- Map paper, ink and the font onto your tokens but keep it two-colour: the effect is pure inversion.

## Acceptance checks

- At 1440px every rule is the same 4px and no cell is empty.
- At 390px links sit two per row and nothing overflows.
- With five and with seven links the last line stretches to fill.
- Hover or Tab inverts a cell instantly; focus also shows the inset outline.
- The clock ticks in the zone of `data-zone`.
- With JavaScript off, every link works.
