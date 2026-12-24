# Floor Dial footer

Build a footer for The Atrium, a fictional art deco hotel, headed by an elevator floor indicator: a brass semicircular dial with marks G, 1, 2, 3 and R, fine sunburst rays and a tapered needle. Links are floors (G Lobby, 1 Rooms, 2 Dining, 3 Spa, R Rooftop) with round brass keys. Pointing at a floor swings the needle there with a small overshoot; "Back to top" sends it to R and scrolls up. A 1930s lift lobby: oxblood, brass, ivory, symmetrical.

## Composition

- Container capped at 1120px and centred, padding `56px clamp(20px, 5vw, 64px) 32px`, with a 6px double brass rule along the top edge.
- Everything is centred. Order: dial (up to 520px wide, viewBox 400 by 228), a readout under the dial naming the floor ("Lobby"), the hotel name, a one-line tag, the floor links, a base row, legal.
- Desktop and tablet (700px and up): floors in five equal columns, each a 56px key above its name. The base row is three equal columns: "Find us" with the address, "Reservations" with phone and a solid "Reserve a room" button, "Going up" with an outline "Back to top" button.
- Mobile: floors become one elevator column (key left, name right, 56px rows, max 280px wide, centred); the base row stacks.

## Art direction

- `--fd-oxblood` oklch(0.31 0.095 22) field, `--fd-oxblood-deep` oklch(0.25 0.08 22) for text on brass and the hub eye.
- `--fd-brass` oklch(0.8 0.11 82) for lines, keys, needle and headings; `--fd-brass-dim` oklch(0.6 0.09 74) for the base rule only.
- `--fd-ivory` oklch(0.95 0.022 82) text, `--fd-ivory-muted` oklch(0.84 0.03 70) secondary.
- Marcellus for the dial marks (26 units), readout (22px), hotel name (`clamp(44px, 7vw, 88px)`), headings and keys. Josefin Sans 400 at 17px for text, 600 for buttons, 14px for legal.
- Dial: two frame arcs and a double baseline (1.5px), 3px major ticks, minor ticks as a dashed 10px arc, rays as a dashed 84px-wide circle clipped to the upper half at 22% opacity. Square buttons, no shadows.

## Interaction

- The footer carries `data-floor` (g, 1, 2, 3, r). CSS maps it to the needle angle: -72, -36, 0, 36, 72 degrees, `transform-origin: 200px 210px` with `transform-box: view-box`, over 850ms `cubic-bezier(0.34, 1.45, 0.64, 1)` for the overshoot. The matching mark rises from 50% to full opacity over 400ms, and the readout names the floor.
- Hover or focus on a floor link sets its floor; leaving the list (pointer out, focus out) returns to the resting floor, G.
- Keys fill brass on hover and focus and press to 94% scale.
- "Back to top" sets R, then `scrollTo({ top: 0, behavior: 'smooth' })`. Buttons nudge 1px on press.

## Accessibility and fallbacks

- One `<footer>`; floors in `<nav aria-label="Floors">`. Keys are `aria-hidden`, so links read "Lobby", "Rooms" and so on. The dial and readout are decorative and `aria-hidden`.
- The needle only mirrors hover and focus; the links are the real controls, so touch and keyboard lose nothing.
- Focus rings: 2px brass (ivory on buttons), offset, instant. Targets 48 to 56px.
- Reduced motion: the needle jumps, marks switch instantly, scrolling is instant.
- No JS: the needle rests on G, all links work, and Back to top is a plain `#top` link.
- Contrast: ivory on oxblood above 10:1, brass above 6:1.

## Content

Hotel name, tag, address, phone and floor names are placeholders. For more floors, spread the angles evenly between -72 and 72 degrees and place marks on radius 138 around the pivot (200, 210).

## Dependencies

Google Fonts: Marcellus and Josefin Sans (400, 600).

## Integrating into an existing codebase

- Plain HTML: paste the `<footer class="fd">` markup, the CSS from `:root` down (skip `html, body` and `.demo-page`) and the script.
- React or Next.js: keep the floor in state as `data-floor` on the footer, set it from `onPointerEnter` and `onFocus` on links, reset it from `onPointerLeave` and `onBlur` on the list. Angles stay in CSS. Vue: the same with a `ref`.
- Map `--fd-*` onto your tokens and keep every selector under `.fd`. The clip-path id `fd-upper` must be unique on the page.

## Acceptance checks

- [ ] Hovering Spa swings the needle to 3 with a slight overshoot and the readout says "Spa".
- [ ] Tabbing through the floors moves the needle with focus; tabbing out returns it to G.
- [ ] Back to top sends the needle to R and scrolls to the top.
- [ ] At 390px the floors form one column; at 768 and 1440px five columns.
- [ ] Nothing overflows at 320px.
- [ ] Reduced motion: the needle jumps and scrolling is instant.
- [ ] With scripting off, every link works and the needle rests on G.
