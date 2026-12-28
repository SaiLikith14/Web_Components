# Chat Thread testimonials section

Build a testimonials section for Pantry, a grocery delivery app, set as one evening of the delivery chat. Customers write in after their bags arrive, in white bubbles beside their photo or initials, and someone on the Pantry team answers in short deep green bubbles. The whole evening can be read at once; only the team's last reply is typed as the visitor reaches it. Salons, clinics, garages and home services can use the same thread.

## Composition

- `<section class="ct" aria-labelledby="ct-title">` on light grey, content capped at 1120px.
- 960px and up: two columns, `minmax(0, 5fr)` and `minmax(0, 7fr)`, 80px apart. Left, sticky at 40px: the h2 "Messages after the doorbell", a lede, one filled button ("Order your first bag") and the sample label. Right: a day divider ("Thursday evening" between two hairlines) and an `<ol>` of eight messages.
- Customer message: a two-column grid, a 56px round photo or initials aligned to the bottom, then a `<figure>` with the `<figcaption>` on top (name in bold, role and fictional company in muted), the `<blockquote>` as the bubble, and the time underneath. Team reply: right-aligned, the sender ("Ines, Pantry team") above a deep green bubble, time underneath.
- Under 960px: one column, the thread up to 640px. Under 600px: 44px avatars, replies indented 32px from the left.

## Art direction

- Tokens, `ct` prefix: paper oklch(95.5% 0.006 150), white oklch(99.7% 0.002 150), ink oklch(22% 0.02 160), muted oklch(44% 0.02 160), rule oklch(86% 0.01 150), green oklch(38% 0.08 158), green-deep oklch(30% 0.07 158), on-green oklch(98.5% 0.01 150), sprout oklch(89% 0.06 150), oat oklch(91% 0.035 85), shadow oklch(22% 0.02 160 / 0.1).
- Manrope 400 to 800. Heading 40 to 72px, weight 800, capped with `16cqi` on a container-query intro. Customer bubbles 19px at 500 (17px on phones), replies 16px.
- Bubbles: radius 24px with a 6px tail corner, customer bubbles white with a 1px shadow, team bubbles solid green with no shadow. Avatars alternate sprout and oat.

## Interaction

- All messages are in place from the start. When the last one is 60% in view (IntersectionObserver, once), its contents get `visibility: hidden`, so the layout never jumps, and an `aria-hidden` bubble of three dots shows for 1.5 seconds. Then the message arrives with a 320ms fade and rise.
- Dots bob with a staggered 1s opacity and translate loop. The button presses to 97%.

## Accessibility and fallbacks

- The thread is an `<ol>` with an `aria-label`; each customer message is a `<figure>` with `<blockquote>` and `<figcaption>`. Avatars and typing dots are `aria-hidden`.
- The button is 56px tall with a 3px green focus ring at 3px offset.
- Reduced motion, no IntersectionObserver or no JavaScript: the last message is simply there.
- Muted text passes 4.5:1 on grey and white; white on the team green passes too.

## Content

Every customer, staff name, company and message is a sample for a fictional brand. Use only real, attributable quotes from customers who gave permission, keep their words unedited apart from trimming, and keep the visible label ("Sample conversation for a fictional brand.") or adapt it until you have them. Team replies should be written by your team, not invented praise. Pantry, the heading, the times and the day divider are samples.

To make it yours: type over the heading, button and messages. `ct-in` is a customer, `ct-out` is your team; copy a whole `<li>` to add one. For a customer photo, put `<img src="photo.jpg" alt="">` in place of the initials; it is cropped to the circle.

## Dependencies

Google Fonts: Manrope (400, 500, 600, 700, 800). No libraries.

## Integrating into an existing codebase

- React or Next.js: render from an array of `{ from: 'customer' | 'team', text, name, role, initials, time }`. Keep the last item's state (`waiting`, `typing`, `there`) and start its one timer from an IntersectionObserver in an effect; clear it on unmount.
- Vue: the same with a `ref` and `onMounted` and `onBeforeUnmount`.
- Plain HTML: paste the file and edit the list items.
- Map the `--ct-*` tokens to your own and keep selectors under `.ct`.

## Acceptance checks

- [ ] On load every message in view can be read; nothing is blank.
- [ ] The last reply shows typing dots once, then arrives, and the thread's height does not change.
- [ ] With reduced motion or scripting off all messages are visible.
- [ ] An `<img>` in the initials' place fills the circle.
- [ ] Each customer message is a figure with blockquote and figcaption.
- [ ] The sample label is visible.
- [ ] No horizontal scroll from 320px to 1920px.
