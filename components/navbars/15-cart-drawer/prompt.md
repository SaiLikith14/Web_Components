# Cart Drawer navbar

Build the shop header for Grain, a neighbourhood bakery: a warm two-tier band ending in a scalloped edge, like the awning over a bakery window. Adding a product pops the bag count and announces it; the bag opens a right-side drawer with quantity steppers, a sample subtotal and a Checkout button that says plainly it is off in the demo.

## Composition

- Root: `<header class="cd">` with a skip link, a bar (`.cd-bar`), a status toast and `<dialog class="cd-drawer">`. The bar holds Menu, the wordmark, a menu container (`#cd-menu`: search form, `<nav aria-label="Main">`, hours line) and the bag.
- 860px and up: the bar is a grid capped at 1200px, `minmax(0, 1fr) minmax(220px, 340px) auto`, areas `"mark search bag" "nav nav hours"`. The menu container is `display: contents`, so its children join the grid. The second tier sits under a 1px rule: four links 32px apart on the left, hours on the right.
- Below 860px: `auto minmax(0, 1fr) auto` with Menu, the centred wordmark and the bag. The menu container becomes a panel under the bar: search, the links as 24px serif rows with rules, the hours.
- Under the header, a 10px scalloped edge: a `radial-gradient` of half-circles in the band colour, repeating every 20px.
- The drawer is a full-height right sheet, `min(440px, 100%)` wide (full width below 600px): head (title, Close), scrolling list, foot (subtotal, Checkout, demo note).

## Art direction

- Tokens: `--cd-flour` oklch(98.4% 0.007 85), `--cd-band` oklch(94.6% 0.02 78), `--cd-ink` oklch(27% 0.045 50), `--cd-crust` oklch(44% 0.085 55) for the wordmark, `--cd-muted` oklch(47% 0.035 55), `--cd-rule` oklch(85% 0.03 70), `--cd-berry` oklch(49% 0.17 8), `--cd-berry-deep` oklch(41% 0.15 8), `--cd-on-berry`, a scrim and a soft shadow.
- Type: Young Serif for the wordmark (40px, 32px on phones), phone menu links, drawer title and product names. Nunito Sans (400 to 800) for the rest: links 16px 700, hours and notes 15px.
- Berry marks the current page, the count badge, Checkout and focus rings. Pills (999px) for search, buttons and steppers; 1.5px borders.

## Interaction

- Add: the item joins the bag, the count pops (scale 1, 1.45, 1 over 420ms with overshoot) and a `role="status"` toast under the header reads "Raisin swirl added. 2 items in your bag." for 3.2 seconds.
- Bag: `showModal()`, then on the next frame `.is-open` slides the drawer in from `translateX(100%)` (380ms `cubic-bezier(0.32, 0.72, 0, 1)`) while the backdrop fades. Focus lands on Close.
- Steppers change the quantity and remove a row at zero. Line totals, the subtotal (Intl, GBP) and the badge update; focus stays on the same stepper, or the next row's. Empty state: "Your bag is empty."
- Close, Esc and a backdrop click slide it out, then close the dialog. Cleanup runs on the dialog's `close` event, so it works however it closes. Focus returns to the bag.
- Checkout is `disabled` and described by "Checkout is switched off in this demo." Search posts nowhere and says so.
- Phone menu: Menu toggles the panel with `aria-expanded`; Esc, a tap outside or a link closes it.

## Accessibility and fallbacks

- Skip link first. The modal dialog traps focus and makes the page inert; page scroll is locked.
- Steppers are named "Add one Country sourdough" and "Remove one Country sourdough"; the bag's name includes the count.
- Focus: 2px berry outline, 2px offset, instant. Targets are at least 44px.
- Reduced motion: no slide, fade, pop or underline animation.
- Without JavaScript: a `<noscript>` style hides Menu, bag and Add; the menu panel shows in flow, so search and links stay reachable.
- Ink on flour passes 14:1, muted text 5.8:1 on the band, white on berry 6.5:1.

## Content

Brand, products, prices, hours and toast copy are placeholders. Prices, subtotal and hours are labelled sample.

## Dependencies

Google Fonts: Young Serif, Nunito Sans (400 to 800). No libraries.

## Integrating into an existing codebase

- React or Next.js: lift the bag into a store or context so product pages call `add(id)`. Render the drawer from that state, open it through a dialog ref and keep the `close` listener for cleanup.
- Vue: a Pinia store and the same dialog handling. Plain HTML: paste as is and point the `data-cd-*` attributes at your products.
- Swap the demo search handler for your search route. Map the `--cd-*` tokens onto yours and keep every selector under `.cd`.

## Acceptance checks

- [ ] At 1440px the header shows two tiers and the scalloped edge; at 390px Menu, wordmark and bag share one row.
- [ ] Add pops the count and the toast announces the new total.
- [ ] The bag opens the drawer from the right, full width on phones, with focus on Close.
- [ ] Steppers change quantities, remove rows at zero and update the subtotal.
- [ ] Esc, Close and the backdrop close it; focus returns to the bag.
- [ ] Checkout is disabled and says why.
- [ ] Reduced motion removes the slide and the pop.
- [ ] No horizontal scroll from 320px to 1920px.
