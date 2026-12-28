# Map Pins testimonial section

Build the testimonial section for Waypoint, a fictional scheduling app for field teams: a real coastline seen from above, carrying six numbered town pins. The first town's quote is open from the start; choosing a pin or a town puts that crew's words in the panel beside the map. Delivery firms, estate agents, restaurants with several branches and tour guides can use the same map.

## Composition

- `<section class="mp" aria-labelledby="mp-title">` on paper white, content capped at 1200px.
- Head: the h2 "Notes from the field, pinned where they were written" and a one-line lede on the left, capped at 760px, and one coral button ("Try it with your crew") at the bottom right.
- 900px and up: a grid of `7fr` and `5fr`. The map picture spans both rows on the left, at least 520px tall, with a 20px radius. On the right, the quote panel sits on top and the town list at the bottom.
- The quote panel: an h3 with a small coral pin-shaped number and the town name, the quote, then the figcaption with a 56px round customer photo or ink initials, the name and the role at the company.
- The town list: a muted "Towns on the map" label and six 48px buttons in two columns, each with a pin-shaped number and the town.
- The sample label sits below everything.
- Under 900px: one column in the order map, quote, towns. Under 600px only the selected pin keeps its label.

## Art direction

- Tokens with the `mp` prefix: paper oklch(98.4% 0.006 85), ink oklch(24% 0.035 245), muted oklch(43% 0.03 245), rule oklch(88% 0.015 240), hover oklch(94% 0.02 228), coral oklch(68% 0.16 30), coral soft oklch(91% 0.05 30), shadow oklch(24% 0.035 245 / 0.35).
- Rubik 400, 500 and 600. The h2 is 36 to 56px, 600, tight tracking, capped with `12cqi`. Quotes are 22 to 28px, 400, 1.32 leading.
- The map is one `<img>` filling its frame (`object-fit: cover`). Pins are 40px paper teardrops with a soft shadow and a small paper name tag, so they read on any picture; the selected pin is coral and 30% larger with an ink tag. Coral is never used for text.

## Interaction

- Click a pin or a town button to select it. The town list is a tablist: Left, Right, Up and Down cycle through the six towns and wrap, Home and End jump to the ends, and only the selected town is in the tab order.
- On a change, the pin grows (`scale`, 240ms, ease-out, from its tip), a coral ring pulses once from the tip (scale 0.6 to 3, fading out over 900ms), and the new quote slides in 24px from the right while fading in (340ms).
- Hover tints idle pins and town buttons; buttons press to 97%.

## Accessibility and fallbacks

- The picture has its own `alt` and the pins are `aria-hidden`; the town list is the accessible control, with `role="tablist"`, `aria-selected` and `aria-controls`. The script gives each quote panel `role="tabpanel"` and `aria-labelledby`.
- Pins are a pointer shortcut; on phones they are small, so the 48px town buttons are the touch target.
- Every quote is a `figure` with a `blockquote` and a `figcaption`.
- Focus rings are 3px ink and instant.
- Reduced motion: no growth, no pulse, no slide.
- Without JavaScript all six quotes stack beside or under the map, each headed by its town; the pins (made by the script) and the town list are absent (gated by `[data-js]`).

## Content

The towns, crews, names, roles and companies are fictional samples placed on a photo of a real coast, as the visible label says. Replace them only with real, attributable quotes that customers have agreed to share, and keep or adapt the label until then. Place pins only where you have a customer who agreed.

To make it yours: type over the heading, button and each quote block. Change the map's `src` to a map or aerial picture you may use, then set `--x` and `--y` on each quote block to say how far across and down its pin stands. Pins, numbers and town buttons are made from those blocks, so copying a block adds a town. For a customer photo, put `<img src="photo.jpg" alt="">` in place of the initials.

## Dependencies

Google Fonts: Rubik (400, 500, 600). No libraries.

## Integrating into an existing codebase

- React or Next.js: render pins, tabs and panels from one array of `{ town, x, y, quote, name, role }` and hold the index in state; restart the pulse by re-adding its class.
- Vue: a `ref` index and `v-for` over the same array.
- Plain HTML: paste the section; to move a pin, edit `--x` and `--y`; to add a town, copy a quote block and give it a new `id`.
- Map the `--mp-*` tokens to your own tokens and keep selectors under `.mp`.

## Acceptance checks

- [ ] Clicking pin 4 selects Ellisport in the list and shows its quote.
- [ ] Arrow keys cycle the towns, wrap at the ends, and the pins follow.
- [ ] The selected pin grows and pulses once.
- [ ] At 390px the map, quote and town list stack and only the selected label shows on the map.
- [ ] The first quote is readable before any press.
- [ ] An `<img>` in the initials' place fills the circle.
- [ ] With scripting off all six quotes are readable.
- [ ] Reduced motion switches instantly.
- [ ] No horizontal scroll from 320px to 1920px.
- [ ] The sample label is visible and no aggregate proof appears.
