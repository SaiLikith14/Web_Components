# Chat Thread testimonials section

Build a testimonials section for Pantry, a grocery delivery app, set as one evening of the delivery chat. Customers write in after their bags arrive, in white bubbles beside initials avatars, and someone on the Pantry team answers in short deep green bubbles. When the thread scrolls into view, each next message arrives after its own typing indicator, once, so the quotes read like a conversation happening rather than a wall of praise.

## Composition

- `<section class="ct" aria-labelledby="ct-title">` on light grey, content capped at 1120px.
- 960px and up: two columns, `minmax(0, 5fr)` and `minmax(0, 7fr)`, 80px apart. Left, sticky at 40px: the h2 "Messages after the doorbell", a lede, the sample label, the "Show all messages" outline button and a visually hidden status region. Right: a day divider ("Thursday evening" between two hairlines) and an `<ol>` of eight messages.
- Customer message: a two-column grid, a 44px initials avatar aligned to the bottom, then a `<figure>` with the `<figcaption>` on top (name in bold, role and fictional company in muted), the `<blockquote>` as the bubble, and the time underneath. Team reply: right-aligned, the sender ("Ines, Pantry team") above a deep green bubble, time underneath.
- Under 960px: one column, the thread up to 640px. Under 600px: 36px avatars, replies indented 32px from the left, the Show all button full width.

## Art direction

- Tokens, `ct` prefix: paper oklch(95.5% 0.006 150), white oklch(99.7% 0.002 150), ink oklch(22% 0.02 160), muted oklch(44% 0.02 160), rule oklch(86% 0.01 150), green oklch(38% 0.08 158), green-deep oklch(30% 0.07 158), on-green oklch(98.5% 0.01 150), sprout oklch(89% 0.06 150), oat oklch(91% 0.035 85), shadow oklch(22% 0.02 160 / 0.1).
- Manrope 400 to 800. Heading 36 to 64px, weight 800, capped with `16cqi` on a container-query intro. Bubble text 17px, replies 16px.
- Bubbles: radius 24px with a 6px tail corner, customer bubbles white with a 1px shadow, team bubbles solid green with no shadow. Avatars alternate sprout and oat.

## Interaction

- With scripting, every message after the first gets the `is-pending` class (`visibility: hidden` on its contents, so layout never jumps) and an `aria-hidden` typing bubble of three dots on its own side.
- An IntersectionObserver (threshold 0.2) starts the sequence once: after 500ms the next message shows its typing dots for 700ms plus 28ms per word (at most 1800ms), then arrives with a 320ms fade and rise; 420ms later the next one starts.
- "Show all messages" stops the sequence, reveals everything, moves focus to the thread and becomes a disabled "All 8 messages shown", announced politely. The same disabled state appears when the sequence finishes by itself.
- Dots bob with a staggered 1s opacity and translate loop.

## Accessibility and fallbacks

- The thread is an `<ol>` with an `aria-label`; each customer message is a `<figure>` with `<blockquote>` and `<figcaption>`. Avatars and typing dots are `aria-hidden`.
- The button is 48px tall with a 3px green focus ring at 3px offset.
- Reduced motion, or no IntersectionObserver: all messages show at once, no dots and no button.
- Without JavaScript all messages show and the button is hidden by `.ct:not([data-js])`.
- Muted text passes 4.5:1 on grey and white; white on the team green passes too.

## Content

Every customer, staff name, company and message is a sample for a fictional brand. Use only real, attributable quotes from customers who gave permission, keep their words unedited apart from trimming, and keep the visible label ("Sample conversation for a fictional brand...") or adapt it until you have them. Team replies should be written by your team, not invented praise. Pantry, the heading, the times and the day divider are placeholders.

## Dependencies

Google Fonts: Manrope (400, 500, 600, 700, 800). No libraries.

## Integrating into an existing codebase

- React or Next.js: render from an array of `{ from: 'customer' | 'team', text, name, role, initials, time }`. Keep `revealed` (a count) in state, start the timer chain from an IntersectionObserver in an effect, and clear timers on unmount. Render pending items with `visibility: hidden` rather than leaving them out, so the height is stable.
- Vue: the same with a `ref` count and `onMounted` and `onBeforeUnmount`.
- Plain HTML: paste the file and edit the list items.
- Map the `--ct-*` tokens to your own and keep selectors under `.ct`.

## Acceptance checks

- [ ] Scrolling the thread into view plays the sequence once, one typing indicator at a time.
- [ ] The thread's height does not change while messages arrive.
- [ ] Show all reveals every message, moves focus to the thread and announces "All 8 messages shown."
- [ ] With reduced motion everything is visible at once and no button shows.
- [ ] With scripting off all messages are visible and the button is hidden.
- [ ] Each customer message is a figure with blockquote and figcaption.
- [ ] The sample label is visible.
- [ ] No horizontal scroll from 320px to 1920px.
