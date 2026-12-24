# Timeline testimonial section

Build the testimonial section for Rootstock, a fictional farm management app. One customer tells her story over two years (Week 1, Month 3, Year 1, Year 2), each a short quote with a sample context line. A pinned wheat panel introduces her, and a forest-green line grows down the timeline as the reader scrolls. Narrative, slow and grounded.

## Composition

- `<section class="tm" aria-labelledby="tm-title">` on paper white, content capped at 1180px.
- 960px and up: a grid of `4fr` and `7fr` with a 96px gap. Left: the intro panel, sticky at 32px from the top: a 64px forest monogram, a faint wheat sprig drawing in the top-right corner, the h2 "Two years at Hesketh Lane, in Rhian's words", two sentences about her, and the sample label under a hairline. Right: the timeline.
- The timeline: a wrapper with 88px left padding, a 3px track running down the left at 30px, and an ordered list of four milestones, 96px apart. Each milestone has a 28px tick running from the line to its label, the period label in large serif, the context line ("Sample context: ...") and the quote figure with a short caption.
- Under 960px: one column; the panel is no longer sticky and is capped at 640px. Under 600px: the timeline padding drops to 48px, the track moves to 10px and milestones sit 72px apart.

## Art direction

- Tokens with the `tm` prefix: paper oklch(98.6% 0.008 95), wheat oklch(89% 0.065 88), wheat line oklch(80% 0.08 84), forest oklch(38% 0.075 150), forest deep oklch(29% 0.06 152), ink oklch(24% 0.035 150), muted oklch(41% 0.035 150), track oklch(88% 0.035 95), on-forest oklch(93% 0.06 90).
- Lora 400 and 500 for the h2, the period labels and the quotes. Mulish 400 to 700 for the interface text. Period labels are 32 to 52px in forest green, capped at `22cqi` of the milestone so they never break. Quotes are 20 to 26px with 1.45 leading and a 34em measure.
- Wheat is a surface, never text. Forest carries the line, the ticks, the labels and the monogram.

## Interaction

- The line: a filled bar inside the track scales from `scaleY(0)` to `scaleY(1)` with its origin at the top. Where `animation-timeline` is supported, the track declares `view-timeline-name: --tm-line` and the fill runs a linear keyframe over `animation-range: cover 50svh cover calc(100% - 50svh)`, so it is empty when the track's top reaches the middle of the screen and full when its bottom does. Elsewhere, the script computes the same progress on scroll (throttled with `requestAnimationFrame`) and writes it to `--tm-progress`.
- Milestones fade in once: an IntersectionObserver (bottom margin -15%, threshold 0.15) adds `is-in`, which takes the milestone from 0 to full opacity and up 24px over 640ms, and stretches its tick from 30% to full width after a 160ms delay. Each milestone is then unobserved.

## Accessibility and fallbacks

- The milestones are a real ordered list; each period label is an h3 and each quote a `figure` with a `blockquote` and a `figcaption`. The track and ticks are `aria-hidden`.
- Reduced motion: the line is full, every milestone is visible, and nothing moves.
- Without JavaScript every milestone is visible; the line is full, or drawn by CSS alone where scroll-driven animation is supported. Hidden-until-seen states are gated by `[data-js]`, so content never depends on the script.

## Content

Rhian Aldous, Hesketh Lane Farm, her family, the context lines and all four quotes are a fictional sample story, as the visible label says. Replace them only with a real customer's words, given with permission and attributed as they agree, and keep or adapt the label until then.

## Dependencies

Google Fonts: Lora (400, 500) and Mulish (400, 600, 700). No libraries.

## Integrating into an existing codebase

- React or Next.js: render the milestones from an array; run the IntersectionObserver and the scroll fallback in one effect that cleans up its listeners; keep the CSS scroll-driven rule as is.
- Vue: the same in `onMounted` and `onBeforeUnmount`.
- Plain HTML: paste the section; to add a milestone, copy a list item and keep the context line format.
- Map the `--tm-*` tokens to yours and keep selectors under `.tm`. If your page scrolls inside a container rather than the window, point the fallback at that container.

## Acceptance checks

- [ ] Scrolling down grows the line from the top and it is full by the end of the last quote.
- [ ] Scrolling back up shrinks the line again.
- [ ] Each milestone fades in once and stays.
- [ ] At 1440px the intro panel stays pinned while the timeline scrolls past.
- [ ] At 390px the layout is one column with no horizontal scroll.
- [ ] Reduced motion shows the full line and every milestone at once.
- [ ] With scripting off, all four quotes are readable.
- [ ] The sample label is visible and no aggregate proof appears.
