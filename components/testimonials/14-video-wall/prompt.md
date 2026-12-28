# Video Wall testimonial section

Build the testimonial section for Reel Kitchen, a fictional cooking class platform. On dark cinema charcoal, six video thumbnails form an uneven wall. Each is a real food photograph in low, warm light (fresh pasta, a chopping board, a loaf, tomatoes in a pan, a curry, dumplings) with the clip length, one sentence from the transcript and the student's name. Opening a frame plays the customer's own video in a dialog, beside their full words. Gyms, course sellers, charities and builders can use it with their own photos and films.

## Composition

- `<section class="vw" aria-labelledby="vw-title">`, capped at 1240px.
- Header: `7fr` and `4fr`. The h2 "First dinners, filmed in their own kitchens" (Outfit 600, 40 to 72px, capped at `12cqi`) is on the left, with a one-line lede and one orange button ("Try a cooking class") on the right. The sample label and photo credits close the section.
- The wall is a `<ul>` grid. At 960px and up: 4 columns, rows of at least 232px, a 16px gap and `grid-auto-flow: dense`. A 2 by 2 feature, one tall and two wide tiles fill a 4 by 3 block. Under 960px: 2 columns. Under 600px: one column, no spans.
- Each tile is a `<figure>`: the photo fills it, with a length pill and a round 48px open button at the top right; the `<blockquote>` and `<figcaption>` at the bottom.
- Dialog at 960px and up: a wide 16:9 video slot (`7fr`) beside the name, words and caption (`4fr`); without a video link the slot shows the photo at 4:5 (`5fr` and `6fr`), with a count and close button above and Previous clip and Next clip below. Under 960px it stacks and the slot is 16:9.

## Art direction

- Tokens with the `vw` prefix: night oklch(18% 0.008 60), panel oklch(23% 0.01 60), text oklch(95% 0.012 80), muted oklch(76% 0.015 70), line oklch(38% 0.012 60), ink oklch(19% 0.01 60), orange oklch(72% 0.17 52) for the main button, focus and hover, and a scrim.
- A gradient of the night colour rises from the bottom of each tile (94% at the foot, 80% at 45% of the height, clear at 85%), so the words pass 4.5:1 on any photo. Choose photos that are dark at the edges and show food and hands, never faces. Credit each photographer on the page.
- Outfit: quotes 500 at 20px (24 to 38px on the feature), captions 15px.
- 12px radius on tiles and slots, 16px on the dialog.

## Interaction

- The open button's `::after` stretches over the whole tile, so the whole frame is clickable with one real button. Hover inverts the button and nudges the icon. Never transform the button: that would shrink the stretched area.
- A tile shows the first sentence. The second part of the quote (`.vw-more`) is hidden on tiles and shown in the dialog.
- `showModal()` opens with a 260ms rise and fade. Previous and next wrap around and copy the quote and caption from the tile.
- Close with the button, Esc or a backdrop click. Focus returns to the open button of the clip shown last. Left and Right step through clips inside the dialog.
- Each tile has `data-video`. A file link becomes a native `<video controls>`; a YouTube or Vimeo link becomes their player. It loads only when pressed and is removed on close, so the sound stops. While `data-video` is empty the slot shows the tile's photo with "Sample photo. The customer’s video plays here."

## Accessibility and fallbacks

- Open buttons are named like "Play the clip from Sam Whitlow" and have `aria-haspopup="dialog"`. Every photo has a description, and the length carries hidden "Length" text.
- The dialog is labelled by its title. A polite live region announces "Clip 3 of 6: Ruth Abernathy".
- Focus rings are 3px and instant, drawn around the whole tile.
- Reduced motion: no dialog animation or icon scaling.
- Without scripting the open buttons are hidden through `[data-js]`, and every quote is readable in full on the wall.

## Content

The students, roles, companies, quotes and clip lengths are fictional samples. Keep the visible label "Sample clips for a fictional brand." Publish only real, attributable videos and words you have permission to use, and keep or adapt the label until then. Never show stock faces. Keep the words between 15 and 40.

To make it yours: type over the heading, button, quotes, names and lengths, and change each photo's `src` and `alt`. Paste a video into `data-video` on the tile, such as `videos/dani.mp4` or a YouTube or Vimeo link. Add captions to your films. A photo of the customer can replace the food photo.

## Dependencies

Google Fonts: Outfit (400, 500, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: render tiles from `{ poster, name, role, length, quote, more, videoSrc }`, keep the open index in state, and drive a native `<dialog>` through a ref. Put captions on every video.
- Plain HTML: paste the file. Copy a `<li>`, pick a span class (`is-feature`, `is-tall` or `is-wide`) and check that the grid still fills.
- Map the `--vw-*` tokens to your palette and keep selectors under `.vw`.

## Acceptance checks

- [ ] At 1440px the six tiles fill a 4 by 3 block with no gaps, and at 768px a 2-column block.
- [ ] Clicking anywhere on a tile opens that student's words.
- [ ] With a file or a YouTube or Vimeo link in `data-video`, the film plays in the dialog and stops on close.
- [ ] Previous and next wrap around and the count updates.
- [ ] Esc, the close button and a backdrop click close the dialog, and focus returns to the right tile.
- [ ] Every text and background pairing passes 4.5:1.
- [ ] With scripting off all six quotes are readable.
- [ ] No horizontal scroll from 320px to 1920px.
