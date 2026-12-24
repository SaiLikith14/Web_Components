# Postcard Rack testimonials section

Build a testimonials section for Sunday Market, a fictional makers' market. The quotes live on the backs of postcards in a spinning souvenir rack. The rack turns in 3D to bring one of four cards forward; each front is a market photograph inside a white postcard edge with a greeting set in Shrikhand, and flipping it shows a message, a stamp, a postmark and the sender's name.

## Composition

- `<section class="pr" aria-labelledby="pr-title">` on sky blue, capped at 1200px.
- From 900px, two columns (`5fr` and `7fr`). Left: h2 "Postcards from our Sunday regulars", a one-line lede, the sample label, then Turn left and Turn right buttons and four numbered card buttons. Right: the rack, a tomato sign, a wire cage and pole behind the card, and an oval base. Below 900px the columns stack.
- The rack is `role="region"` with `aria-roledescription="carousel"`. It holds four faces (`role="group"`, `aria-roledescription="slide"`, "1 of 4"), each a `<figure>` with a front and a back.
- Back, landscape: the `<blockquote>` on the left three fifths, a vertical rule, then stamp, postmark and `<figcaption>` address lines ("From Hattie Brennan", role and business) on the right, with Turn back at the bottom right. On phones the card turns portrait (2:3): address and stamp on top, message, then the button, and the postmark is dropped.

## Art direction

- Tokens with the `pr` prefix: sky oklch(84% 0.075 228), yellow oklch(89% 0.15 92), tomato oklch(57% 0.2 30), ink oklch(23% 0.035 255), muted oklch(36% 0.03 255), card stock oklch(98% 0.008 90), rule oklch(82% 0.02 230), wire oklch(42% 0.03 250).
- Shrikhand for the fronts (32 to 52px, white, from the stage's container width), the sign and the stamp letters. Work Sans 400 to 700 for everything else; the h2 is 36 to 60px at 700.
- Four fronts, each a photo inset by 12px on card stock: glazed bowls, a vegetable stall under umbrellas, crates with chalk price signs, floury loaves. A gradient of the ink colour falls from the top (72%, then 50% at 42% of the height, clear at 78%) so the greeting stays readable. Credit each photographer on the page.

## Interaction

- The rack is `transform-style: preserve-3d`: faces sit at `rotateY(i × 90deg) translateZ(w / 2)` and the rack turns with `translateZ(-w / 2) rotateY(angle)`, 720ms ease-out. Only the current face, plus the incoming one during a turn, is visible.
- Turn left and right, the number buttons (shortest way round, `aria-current` on the current one) and Left and Right arrow keys inside the rack.
- Drag sideways to turn: the rack follows the pointer at 0.3 degrees per pixel and snaps to the nearest face; a drag over 60px always turns at least one face. A tap without movement stays a click. `touch-action: pan-y` keeps page scrolling.
- The front carries a full-card Turn over button with a visible chip; it flips the card 180 degrees in 600ms and moves focus to Turn back. Turning the rack flips the old card back.
- Changes are announced politely ("Postcard 2 of 4: Wish you were here").

## Accessibility and fallbacks

- Faces that are not in front are `inert`. On the current card, the hidden side's button is out of the tab order.
- Buttons are the alternative to dragging. Focus rings are 3px ink and instant; targets are at least 44px.
- Reduced motion: no spin and no flip animation; faces and sides swap instantly.
- Without scripting the rack, sign and controls are hidden (gated by `[data-js]`) and the four backs show in a plain grid.

## Content

All four messages, senders, roles and businesses are fictional samples, as are Sunday Market and Ropewalk Yard. The visible label reads "Sample quotes for a fictional brand." Publish only real, attributable quotes with permission, and keep or adapt the label until then.

## Dependencies

Google Fonts: Shrikhand (400) and Work Sans (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: hold `index`, `angle` and `flipped` in state, write `--pr-angle` through `style`, and render faces from an array.
- Vue: the same with `ref` and `:style`.
- Plain HTML: paste the file and edit the faces.
- Map the `--pr-*` tokens to yours, keep selectors under `.pr`, and keep the face count at four, or change the 90 degree step to 360 divided by the count.

## Acceptance checks

- [ ] Turn right brings the next card forward; four turns return to the first.
- [ ] Number 3 turns the shortest way to card 3.
- [ ] Arrow keys turn the rack while focus is inside it.
- [ ] Dragging turns the rack on desktop and phone; vertical swipes still scroll.
- [ ] Turn over shows the back and focuses Turn back.
- [ ] Reduced motion swaps cards with no spin.
- [ ] Scripting off: all four quotes are readable.
- [ ] No horizontal scroll from 320px to 1920px.
