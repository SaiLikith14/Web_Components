# Curtain Reveal footer

Build a cinematic footer for Vessel Films, a documentary production company. The page content scrolls up like a lifting curtain, uncovering a dark footer waiting underneath: letterbox bars top and bottom, a huge condensed line "Tell us the story", an email link, the studio cities and a short link row. It should feel like the last frame of a film, with the headline drifting up into place as the curtain clears it.

## Composition

- Full-width dark band; inside, a frame capped at 1360px and centred, padded 48px 20px 32px (mobile), 64px 40px 40px (tablet), 80px 48px 48px (desktop).
- Letterbox bars: solid strips at the top and bottom edge, 16px, 24px and 32px tall at the three sizes.
- Frame order: the headline full width; a 1px rule; a body row; a base row.
- Body row: one column on mobile; from 768px `minmax(0, 7fr) minmax(0, 5fr)`, bottom-aligned. Left: "Commissions and co-productions" over the email link. Right: "Studios" over London, Lagos, Montréal.
- Base row: nav (Films, Process, Press, Vimeo, Instagram) left, copyright right, wrapping.
- The reveal: the footer is `position: sticky; bottom: 0; z-index: 0`; the content above is `position: relative; z-index: 1` with an opaque background and a soft bottom shadow, so scrolling slides it up off the stuck footer. No margin calculation needed.
- The sample page above holds one line and a tall photograph, so there is something to scroll. It is marked with "sample page" comments.

## Art direction

- Tokens: `--cr-night: oklch(0.17 0.012 60)` footer; `--cr-bar: oklch(0.11 0.008 60)` letterbox bars; `--cr-text: oklch(0.94 0.015 80)` warm white; `--cr-text-soft: oklch(0.76 0.015 75)`; `--cr-brass: oklch(0.76 0.075 80)` hover and focus only; `--cr-rule: oklch(0.34 0.012 60)`; demo curtain `--cr-curtain: oklch(0.95 0.01 80)` with `--cr-curtain-ink: oklch(0.4 0.015 60)`; shadow `--cr-shade: oklch(0.08 0.01 60 / 0.55)`.
- Headline: Big Shoulders Display 800, `clamp(3.25rem, 15vw, 11rem)` (11.5vw from 1200px), line-height 0.86, sentence case.
- Text: Manrope. Email `clamp(1.25rem, 3vw, 2rem)` weight 500; labels and links 15px; cities 17px.
- Texture: a static film grain from an inline SVG `feTurbulence` filter, desaturated, at 7% opacity behind the content. Never animated.

## Interaction

- Scroll: the curtain lifts; the footer is revealed from its bottom edge upward. A small script measures how much of the footer is uncovered and moves the headline from 40px below its place to rest (`translate3d`, updated in `requestAnimationFrame`), so it rises as the curtain clears.
- Links: hover and focus turn the text brass and draw a 1px underline from the left (`scaleX`, 320ms, `cubic-bezier(0.2, 0.7, 0.2, 1)`). The email link keeps a faint underline at rest. Active dims to 70%.
- Focus-visible: 2px brass outline, 4px offset, instant.

## Accessibility and fallbacks

- Below 768px wide or 640px tall, the footer is a normal static block. The script also sets `cr--static` when the footer is taller than the viewport minus 24px, re-checked on resize.
- Reduced motion: the reveal still follows the user's own scroll, but the headline does not move and underline transitions are off.
- No JavaScript: the sticky reveal still works (it is pure CSS); only the headline rise is skipped.
- The bars and grain are `aria-hidden`. The links sit in `<nav aria-label="Vessel Films">`; the cities list is labelled by "Studios". All targets are 44px tall.
- Warm white and soft text on the night background exceed 7:1; brass exceeds 4.5:1.

## Content

"Tell us the story", "Commissions and co-productions", `story@vesselfilms.example`, "Studios": London, Lagos, Montréal, the five links and "© 2026 Vessel Films Ltd". All of it is placeholder copy.

## Dependencies

Google Fonts: Big Shoulders Display (700, 800) and Manrope (400 to 600). No libraries.

## Integrating into an existing codebase

- The curtain is your layout: give the content wrapper right before the footer `position: relative; z-index: 1`, an opaque background and the shadow. No ancestor of the footer may have `overflow: hidden`, which breaks sticky.
- React or Next.js: render `<CurtainFooter />` last in the layout, with the scroll listener in `useEffect` (with cleanup) and a ref to the headline. Load the fonts with `next/font/google`.
- Vue: the same in `onMounted` and `onBeforeUnmount`.
- Map the tokens to your own dark palette; keep brass as the only accent and only for interaction.
- Keep selectors under `.cr`; replace the sample `<main>` styles with your own content wrapper.

## Acceptance checks

- [ ] At 1440 by 900, scrolling to the end lifts the page to reveal the footer beneath, with a shadow on the curtain's edge.
- [ ] The headline rises 40px into place as it is uncovered and sits still at the end.
- [ ] At 390px the footer is static and nothing overflows.
- [ ] A short window (under 640px) or a footer taller than the viewport makes the footer static.
- [ ] Links turn brass with a drawn underline on hover and on keyboard focus.
- [ ] Reduced motion keeps the headline still.
- [ ] With JavaScript off, the reveal still works and all content shows.
