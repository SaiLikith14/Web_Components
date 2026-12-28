# Floor Dial footer

Build a footer for The Atrium, a fictional art deco hotel, headed by a lift indicator: a brass half-circle dial with one mark for each page, fine sunburst rays and a tapered needle. The links are floors with round brass keys; pointing at one swings the needle there with a small overshoot. A 1930s lift lobby: oxblood, brass, ivory, everything on one axis.

## Composition

- Container capped at 1120px and centred, with a double brass rule along the top edge.
- Order: the dial, a readout naming the floor, the hotel name, one line, the solid “Reserve a room” button, the floors, then three blocks: “Find us” with the address, “Reservations” with phone and email, “Going up” with a quiet “Back to top”. The legal line closes it.
- From 700px the floors share one wrapping centred row, a 56px key above each name. On phones they become one lift column, key left, name right.

## Art direction

- Oxblood field, brass for lines, keys, needle and headings, ivory text. Square buttons, no shadows.
- Marcellus for the name, the marks and the headings; Josefin Sans for text.
- The dial has two frame arcs, a double baseline, small ticks as a dashed arc and rays as a wide dashed circle cut to the upper half.

## Interaction

- The script reads the list of floors and draws one tick and one letter for each, spread evenly over 144 degrees. Three floors or eight work the same way.
- Hover or focus on a floor turns the needle to its mark over 850ms with a small overshoot; that mark brightens and the readout names the floor. Leaving the list returns the needle to the first floor.
- Keys fill with brass and press in slightly.
- “Back to top” sends the needle to the last floor and scrolls up.

## Accessibility and fallbacks

- Floors sit in `<nav aria-label="Floors">`. Keys, dial and readout are `aria-hidden`, so the links read “Lobby”, “Rooms” and so on. The needle only mirrors the links; touch and keyboard lose nothing.
- Instant 2px focus rings; targets 44px and taller.
- Reduced motion: the needle jumps and scrolling is instant.
- Without JavaScript the links, the button, the address and the phone all work; the dial shows without letters.

## Content

- Your own words: each floor is one `<li>` with a short key (a letter or a number) and a name; add or remove lines freely. It need not be a hotel: a clinic, a shop or a school can use the same keys. Type over the name, the line, the button, the address and the phone. There is no photo.
- Name, address, phone and link targets are samples.

## Dependencies

Google Fonts: Marcellus and Josefin Sans (400, 600).

## Integrating into an existing codebase

- Plain HTML: paste the footer, the CSS from `:root` down and the script; delete the sample page. The clip-path id `fd-upper` must be unique on the page.
- React or Next.js: map the marks and the links from one array and keep the pointed floor in state; the angle is `-72 + 144 * i / (n - 1)`.
- Vue: the same with a `ref`.
- Map the brass and the oxblood onto your tokens; keep every selector under `.fd`.

## Acceptance checks

- Pointing at Spa swings the needle to its mark and the readout says “Spa”.
- Tab moves the needle with the focus; leaving returns it to the first floor.
- Adding a sixth floor adds a sixth mark with no other edit.
- At 390px the floors form one column, and nothing overflows at 320px.
- With reduced motion the needle jumps.
- With JavaScript off every link works.
