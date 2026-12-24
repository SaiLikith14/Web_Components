# Map Pins testimonial section

Build the testimonial section for Waypoint, a fictional scheduling app for field teams: an invented coastline with gridlines, a lake, a river and a compass, carrying six numbered town pins. Choosing a pin or a town drops that crew's words into the panel beside the map, one specific moment each. Real places with real days, without a single proof number.

## Composition

- `<section class="mp" aria-labelledby="mp-title">` on paper white, content capped at 1200px.
- Head: the h2 "Notes from the field, pinned where they were written" and a one-line lede, capped at 720px.
- 900px and up: a grid of `7fr` and `5fr`. The map spans both rows on the left, a 20px-radius figure with a 1px ink border. On the right, the quote panel sits on top and the town list at the bottom.
- The quote panel: a 2px ink rule, an h3 with a small coral pin-shaped number and the town name, the quote, then the figcaption with a 44px ink initials monogram, the name and the role at the company.
- The town list: a muted "Towns on the map" label and six 48px buttons in two columns, each with a pin-shaped number and the town.
- The sample label sits below everything.
- Under 900px: one column in the order map, quote, towns. Under 600px: only the selected pin keeps its map label, set larger so it stays legible when the map scales down.

## Art direction

- Tokens with the `mp` prefix: paper oklch(98.4% 0.006 85), land oklch(96.5% 0.016 88), sea oklch(63% 0.085 228), sea gridline oklch(71% 0.07 228), contour oklch(86% 0.025 88), ink oklch(24% 0.035 245), muted oklch(43% 0.03 245), rule oklch(88% 0.015 240), hover oklch(94% 0.02 228), coral oklch(68% 0.16 30), coral soft oklch(91% 0.05 30).
- Rubik 400, 500 and 600. The h2 is 32 to 52px, 600, tight tracking, capped with `12cqi`. Quotes are 20 to 26px, 400, 1.4 leading.
- The map is flat: dashed gridlines on the sea, land with a 1.5px ink coastline, dashed contours, a lake and a river in sea blue. Pins are teardrops with an ink outline; idle pins are paper, the selected pin is coral and 25% larger. Coral is never used for text.

## Interaction

- Click a pin or a town button to select it. The town list is a tablist: Left, Right, Up and Down cycle through the six towns and wrap, Home and End jump to the ends, and only the selected town is in the tab order.
- On a change, the pin grows (`scale`, 240ms, ease-out, origin at the tip), a coral ring pulses once from the tip (scale 0.6 to 3, fading out over 900ms), and the new quote slides in 24px from the right while fading in (340ms).
- Hover tints idle pins and town buttons; buttons press down 1px.

## Accessibility and fallbacks

- The SVG is `aria-hidden`; the town list is the accessible control, with `role="tablist"`, `aria-selected` and `aria-controls`. The script gives each quote panel `role="tabpanel"` and `aria-labelledby`.
- Pins are a pointer shortcut; on phones they are small, so the 48px town buttons are the touch target.
- Every quote is a `figure` with a `blockquote` and a `figcaption`.
- Focus rings are 3px ink and instant.
- Reduced motion: no growth, no pulse, no slide.
- Without JavaScript all six quotes stack under the map, each headed by its town, and the town list is hidden (gated by `[data-js]`).

## Content

The towns, crews, names, roles and companies are fictional samples on an invented map, as the visible label says. Replace them only with real, attributable quotes that customers have agreed to share, and keep or adapt the label until then. If you redraw the map for real places, place pins only where you have a permissioned customer.

## Dependencies

Google Fonts: Rubik (400, 500, 600). No libraries.

## Integrating into an existing codebase

- React or Next.js: render pins, tabs and panels from one array of `{ town, x, y, quote, name, role }` and hold the index in state; restart the pulse by re-adding its class.
- Vue: a `ref` index and `v-for` over the same array.
- Plain HTML: paste the section; to move a pin, edit its `translate()`; to add a town, add a pin, a tab and a panel together.
- Map the `--mp-*` tokens to your own tokens and keep selectors under `.mp`.

## Acceptance checks

- [ ] Clicking pin 4 selects Ellisport in the list and shows its quote.
- [ ] Arrow keys cycle the towns, wrap at the ends, and the pins follow.
- [ ] The selected pin grows and pulses once.
- [ ] At 390px the map, quote and town list stack and only the selected label shows on the map.
- [ ] With scripting off all six quotes are readable under the map.
- [ ] Reduced motion switches instantly.
- [ ] No horizontal scroll from 320px to 1920px.
- [ ] The sample label is visible and no aggregate proof appears.
