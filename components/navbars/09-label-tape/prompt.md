# Label Tape navbar

Build a navbar for Second Spin, a used record shop, that looks like the corkboard behind the counter. The bar is a strip of cork in a dark wooden frame. On the left, the wordmark sits beside a small vinyl record. On the right, each link is a strip of embossed label-maker tape with notched ends: raised white letters on black plastic, stuck on at its own slight angle. Only the current page is red. Pressing a strip lays it flat against the board. Handmade and a little crooked, never messy.

## Composition

- `<header class="lt">` spans the page; `.lt-wrap` is capped at 1280px, a flex row with the wordmark then the `<nav>`.
- Desktop (1024px and up): the tapes stand on the right of the wordmark. Long names or extra links wrap to a second row, like strips stuck on where there was room.
- Tablet (640 to 1023px): the wordmark on one line and the tapes below it.
- Mobile (under 640px): the wordmark and a "Menu" tape. It opens the tapes as a vertical stack under the bar, every other tape indented 32px.
- Tilts of -3, 2, -1.5, 3 and -2.5 degrees with 1 to 3px vertical offsets, set as `--lt-tilt` and `--lt-y`. They repeat every five tapes, so any number works.

## Art direction

- Cork: `--lt-cork: oklch(64% 0.085 65)` speckled by four tiled radial-gradient dots in `--lt-cork-dark` and `--lt-cork-light` at different tile sizes (7×9, 11×7, 17×13, 5×6px), so no grid shows. An 8px bottom border in `--lt-frame: oklch(36% 0.05 50)`.
- Tapes: `--lt-tape-black: oklch(23% 0.012 260)`, and `--lt-tape-red: oklch(52% 0.2 27)` for the current page and nothing else. Letters `--lt-letter: oklch(97% 0.008 90)`.
- Emboss: a -1px highlight and a 1px shade as text-shadow, plus an inset 2px top highlight and 3px bottom shade on the strip, all translucent tokens.
- Shape: `clip-path: polygon(0 0, 100% 0, calc(100% - 10px) 50%, 100% 100%, 0 100%, 10px 50%)`, held in `--lt-notch`.
- Rubik only: tapes 800 at 17px (20px in the stack), wordmark 800 at 22 to 28px.
- The record is inline SVG (body, grooves, a glint arc, red label, cork-coloured hole) coloured by classes that read the tokens.

## Interaction

- Each tape is an anchor holding a clipped `.lt-strip`. Its shadow is a `::before` with the same clip-path, offset 3px by 5px, because a clip-path would cut off a box-shadow.
- Hover and focus-visible rotate the tape to 0 degrees (the offset stays) and move the shadow to 1px by 1px at 0.55 opacity: 220ms, `cubic-bezier(0.2, 0.7, 0.2, 1)`. Active pushes 1px further.
- Hovering the wordmark spins the record 200 degrees over 700ms.
- Menu tape: `aria-expanded` toggles, and the label becomes "Close". Stack tapes stick on one by one (fade and slide from -24px and -6 degrees, 320ms, 50ms stagger).
- The stack closes on Esc (focus returns to Menu), a tap outside, tabbing out of the header, choosing a link, or widening past 640px.

## Accessibility and fallbacks

- Skip link to `#main` first. Links in `<nav aria-label="Main">`; "New in" has `aria-current="page"`.
- Focus-visible: a 3px letter-white outline 4px outside the tape, which clears the cork at 3:1.
- Tapes are at least 44px tall; white on both tapes and ink on cork clear 4.5:1.
- Reduced motion: no easing, spin or stick-on animation.
- No JavaScript: no Menu tape; all tapes stay visible at every width. Hidden states are scoped under `.lt[data-js]`.

## Content

"Second Spin", "New in" (current), "Genres", "Sell to us", "Events", "Visit", "Menu", "Close", "Skip to content". All placeholders. To make it yours, type over the names, add or delete an `<li>`, and move `aria-current="page"`; the red tape follows it.

## Dependencies

Google Fonts: Rubik (`family=Rubik:wght@500;700;800`). No libraries.

## Integrating into an existing codebase

- React or Next.js: `<LabelTapeNav items={[{ label, href }]} />`; the tilts come from the CSS. Open state in `useState`; keydown and pointerdown listeners in an effect with cleanup; close on route change.
- Vue: `ref`, `onMounted` and `onBeforeUnmount`.
- Plain HTML: paste the header, the CSS and the script.
- Map the tape colours and cork onto your palette, keeping one colour for the current page only.
- Keep selectors under `.lt`; swap `--lt-notch` for rounded or angled cuts if you like.

## Acceptance checks

- [ ] At 1440px five tapes sit on one row at different angles; "New in" is red.
- [ ] Hover or Tab lays a tape flat and tightens its shadow; no label wraps.
- [ ] At 768px the tapes sit on their own line, all visible.
- [ ] At 390px Menu opens a stack; Esc closes it and focuses Menu; a tap outside closes it.
- [ ] With JavaScript off, every link is visible at 390px.
- [ ] With reduced motion nothing rotates or slides, and focus outlines still appear.
- [ ] No colour or font family appears outside the token block.
