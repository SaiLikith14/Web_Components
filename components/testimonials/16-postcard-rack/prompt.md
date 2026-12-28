# Postcard Rack testimonials section

Build a testimonials section for Sunday Market, a fictional makers' market. The quotes are the message sides of postcards in a spinning souvenir rack. The card in front shows its message large, with a stamp, a postmark and the sender's name, so one quote is readable before anyone presses anything. The rack turns in 3D to bring the next card forward, the four pictures wait in a pocket below and pick a card, and any card flips to show its photograph with a greeting set in Shrikhand. One red button invites people to visit. Gift shops, seaside towns, camps and tour guides can fill the same rack.

## Composition

- `<section class="pr" aria-labelledby="pr-title">` on sky blue, capped at 1200px.
- From 900px, two columns (`5fr` and `7fr`). Left: h2 "Postcards from our Sunday regulars", a one-line lede, the red "Come along on Sunday" button and the sample label with the photo credits. Right: the rack: a tomato sign, a wire frame on a pole and an oval base. In the frame, the turning card (up to 576px wide, 3:2) and below it a row: a previous button, the four small pictures, a next button. The section fills the screen height and is centred. Below 900px the columns stack.
- The rack is `role="region"` with `aria-roledescription="carousel"`. It holds the faces (`role="group"`, `aria-roledescription="slide"`, "1 of 4"), each a `<figure>` with a front and a back.
- Back, landscape: the `<blockquote>` on the left three fifths, a vertical rule, then stamp, postmark and `<figcaption>` address lines ("From Hattie Brennan", role and business) on the right, with "See the picture" at the bottom left. On phones the card turns portrait (4:5): address and stamp on top, message, then the button; the postmark is dropped, and under 440px the two arrow buttons too (the pictures and swiping remain).

## Art direction

- Tokens with the `pr` prefix: sky oklch(84% 0.075 228), yellow oklch(89% 0.15 92), tomato oklch(57% 0.2 30), ink oklch(23% 0.035 255), muted oklch(36% 0.03 255), card stock oklch(98% 0.008 90), rule oklch(82% 0.02 230), wire oklch(42% 0.03 250).
- Shrikhand for the fronts (32 to 52px, white, from the stage's container width), the sign and the stamp letters. Work Sans 400 to 700 for everything else; the h2 is 40 to 68px at 700 and the message 20 to 28px at 600, sized from the rack's width.
- The stamp (88 by 104px, dotted edge) holds the sender's initials, or a customer photo cropped to fill it.
- Four fronts, each a photo inset by 12px on card stock: glazed bowls, a vegetable stall under umbrellas, crates with chalk price signs, floury loaves. A gradient of the ink colour falls from the top (72%, then 50% at 42% of the height, clear at 78%) so the greeting stays readable. Credit each photographer on the page.

## Interaction

- The rack is `transform-style: preserve-3d`: faces sit at `rotateY(i × step) translateZ(r)` and the rack turns with `translateZ(-r) rotateY(angle)`, 720ms ease-out. The step is 360 divided by the number of cards. Only the current face, plus the ones passed during a turn, is visible.
- The arrow buttons, the pictures in the pocket (shortest way round, `aria-current` on the current one, lifted 8px on a red edge) and Left and Right arrow keys inside the rack. The script makes the small pictures from the cards' own photos.
- Drag sideways to turn: the rack follows the pointer at 0.3 degrees per pixel and snaps to the nearest face; a drag over 60px always turns at least one face. A tap without movement stays a click. `touch-action: pan-y` keeps page scrolling.
- "See the picture" flips the card 180 degrees in 600ms and moves focus to "Read the message". Turning the rack always brings the next card message side first.
- After a turn the sender and message are announced politely.

## Accessibility and fallbacks

- Faces that are not in front are `inert`. On the current card, the hidden side is `aria-hidden` and its button is out of the tab order.
- Buttons are the alternative to dragging. Focus rings are 3px ink and instant; targets are at least 44px.
- Reduced motion: no spin and no flip animation; faces and sides swap instantly.
- Without scripting the sign, frame and controls are hidden (gated by `[data-js]`) and all four cards show in a plain grid, picture above message.

## Content

All four messages, senders, roles and businesses are fictional samples, as are Sunday Market and Ropewalk Yard. The visible label reads "Sample quotes for a fictional brand." Publish only real, attributable quotes with permission, and keep or adapt the label until then.

To make it yours: type over the heading, button, sign and each card (message, name, role, greeting), and change the `src` and `alt` of each photo. To show a customer, put `<img src="photo.jpg" alt="">` in the stamp in place of the two letters. Copy a whole `.pr-face` for another card and give it the next `--pr-i` and label; three or more cards work.

## Dependencies

Google Fonts: Shrikhand (400) and Work Sans (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: hold `index`, `angle` and `picture` in state, write `--pr-angle` through `style`, and render faces from an array.
- Vue: the same with `ref` and `:style`.
- Plain HTML: paste the file and edit the faces.
- Map the `--pr-*` tokens to yours and keep selectors under `.pr`.

## Acceptance checks

- [ ] The first message is readable before any press.
- [ ] The next button brings the next card forward; four turns return to the first.
- [ ] The third picture turns the shortest way to card 3.
- [ ] Arrow keys turn the rack while focus is inside it.
- [ ] Dragging turns the rack on desktop and phone; vertical swipes still scroll.
- [ ] "See the picture" shows the photo and focuses "Read the message".
- [ ] Reduced motion swaps cards with no spin.
- [ ] Scripting off: all four quotes are readable.
- [ ] No horizontal scroll from 320px to 1920px.
