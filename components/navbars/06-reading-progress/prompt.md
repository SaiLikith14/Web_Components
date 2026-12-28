# Reading Progress navbar

Build the article bar for Longform Weekly, an online magazine. A quiet, edge-aligned bar: the serif wordmark, the main links and Share. Beside the wordmark is an empty place: once you pass the title, it names the heading you are reading. A thin vermilion line along the bottom edge fills as you read. The bar slides away as you read down and returns when you scroll up, leaving the progress line pinned to the top of the screen. A well-set magazine page that stays out of the way.

## Composition

- Container 1280px max; gutters 16px, 24px from 640px, 40px from 960px. Bar 64px tall, plus a 4px base holding the 3px progress line.
- 960px and up, one flex row: the identity block (flex 1) with the wordmark and, past the title, a 1px vertical rule and the running head; the links (Latest, Essays, Science, Archive); Share with icon and label.
- 640px to 959px: the same identity block, with the links in a Menu dropdown on the right.
- Under 640px: wordmark, then Share (icon only) and Menu. The running head shares the wordmark's grid cell: past the title, the wordmark fades out and the current heading fades in.
- Menu dropdown: right-anchored, `min(320px, 100% - 32px)`, hairline border, soft shadow, 48px rows.

## Art direction

- `--rp-paper` oklch(99% 0.002 250), `--rp-paper-2` oklch(95.5% 0.006 250), `--rp-ink` oklch(22% 0.035 262), `--rp-ink-soft` oklch(44% 0.025 262), `--rp-rule` oklch(90% 0.01 262), `--rp-vermilion` oklch(61% 0.2 33), `--rp-shadow` oklch(22% 0.035 262 / 0.12).
- Source Serif 4 for the wordmark (700, 20px), the running heading (italic, 17px, ellipsis) and the article. Source Sans 3 (400, 600) for links and buttons at 15px.
- Vermilion only fills the progress line and underlines the current link (a left rule in the dropdown). The light progress track is the bar's bottom border.

## Interaction

- Progress: `scaleX(p)` on a full-width fill from the left, p being how far `[data-rp-article]` has scrolled through the viewport, clamped 0 to 1, updated per animation frame. The track is a `role="progressbar"` whose value changes only on whole percentages.
- Hide and show: the header is sticky. Scrolling down more than 8px past the bar's height sets `data-hidden`, translating it by `calc(-100% + 3px)` over 280ms so only the line stays. Scrolling up 8px brings it back. It never hides while the menu is open or a keyboard focus ring is inside, and focus brings it back.
- Running head: IntersectionObservers on the `h1` and the three `h2`s. Before the title has passed the place stays empty, so nothing is said twice. Each callback checks whether the title has passed and which heading is last above the top quarter of the screen. New text fades in with a 6px rise over 220ms.
- Share: `navigator.share` where available; otherwise copy the URL and show a "Link copied" toast for 2.4s through `aria-live="polite"`.
- Menu: `aria-expanded` and `aria-controls`; drops in over 200ms. Esc closes and returns focus; outside taps and link choices close it.

## Accessibility and fallbacks

- Skip link to `#main` ("Skip to article") first; `scroll-padding-top: 80px`.
- Links in `<nav aria-label="Main">`; Science carries `aria-current="page"`.
- Focus: 2px ink outline, instant. Targets 44px or taller. On phones the faded wordmark is `inert`.
- Reduced motion: the bar never hides and nothing fades; progress still updates.
- No JavaScript: the bar stays pinned with visible links; Share and Menu are not rendered.

## Content

Wordmark, links and the sample article are placeholders. The script reads the title and headings from your article. To make it yours, type over the names, move `aria-current="page"`, and mark your article with `data-rp-article`. It suits recipes, guides and long help pages as well as a magazine.

## Dependencies

Google Fonts: Source Serif 4 (variable opsz and weight, italic 400) and Source Sans 3 (400, 600). No libraries.

## Integrating into an existing codebase

- React or Next.js: use the bar in the article layout and pass a ref to the article. Keep the scroll handler and observers in one `useEffect`, disconnected on unmount and route change. Toggle data attributes directly rather than re-rendering on scroll.
- Vue: the same with `onMounted` and template refs.
- Plain HTML: paste it and add `data-rp-article` to your `<article>`.
- Map `--rp-*` onto your tokens and keep selectors under `.rp` (the link reset is `.rp :where(a)`).

## Acceptance checks

- [ ] The vermilion line fills from 0 to 100% across the article.
- [ ] Scrolling down hides the bar but leaves the line; scrolling up restores it.
- [ ] Past the title the running head shows the title, then each heading, and reverses on the way up.
- [ ] On phones the running head replaces the wordmark after the title.
- [ ] Share opens the system sheet or copies the link and says so.
- [ ] Menu works under 960px; Esc closes it and returns focus.
- [ ] With reduced motion the bar never hides.
- [ ] No horizontal scroll from 320px to 1920px.
