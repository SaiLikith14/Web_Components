# Signature footer

Build a personal sign-off footer for Mara Ellison, an independent product designer. It reads like the close of a letter: a large serif line "Let's make something useful", her email with a copy button, a postscript with her Dublin time and a sample availability note, a short link row, and a handwritten signature in deep ink blue that writes itself once as the footer scrolls into view. Warm and unhurried, on pale sage paper.

## Composition

- Container capped at 1200px and centred. Padding 64px 20px 24px on mobile, 96px 40px 32px on tablet, 128px 48px 32px on desktop.
- Order: the big line (left-aligned, max 13ch so it breaks into two or three lines); a body row; a base row under a 1px rule.
- Body row: one column on mobile (details, then signature). From 768px a grid `minmax(0, 6fr) minmax(0, 5fr)` (7fr to 5fr from 1200px), bottom-aligned, gap 48px: details left, signature right-aligned.
- Details: the email link and a Copy email button on one wrapping row; a live status line; then two short sentences: "Working from Dublin, where it's 14:05." and "Sample: booking from March."
- Signature: an SVG up to 420px wide (viewBox 0 0 360 140) with a caption "Mara Ellison, independent product designer" below, inside a `<figure>`.
- Base row: nav (Work, About, Writing, LinkedIn, GitHub) left, copyright right, wrapping.

## Art direction

- Tokens: `--sg-paper: oklch(0.95 0.022 145)` pale sage; `--sg-ink: oklch(0.24 0.02 160)`; `--sg-ink-soft: oklch(0.42 0.02 160)` for secondary text; `--sg-sign: oklch(0.36 0.12 262)` deep ink blue for the signature, hover, focus and status; `--sg-rule: oklch(0.8 0.025 150)` hairline.
- Big line: Literata 400 with optical sizing, `clamp(2.75rem, 8vw, 6rem)`, line-height 1.02, letter-spacing -0.02em.
- Text: Figtree. Email `clamp(1.25rem, 2.6vw, 1.625rem)` weight 500 with a 1px underline offset 6px; body 17px, line-height 1.6; links and small text 15px.
- The Copy email button is a 44px pill with a 1px ink border; hover fills it with ink.
- The signature is a single path: a cursive "Mara" with a flourish that loops back as an underline, stroke 2.6, round caps and joins, `fill: none`, `stroke: currentColor`.

## Interaction

- Signature: the path has `pathLength="1"` and `stroke-dasharray: 1`. With script, the footer gets `data-js` and the path waits at `stroke-dashoffset: 1`. An IntersectionObserver (threshold 0.6) adds `is-drawn` once, transitioning the offset to 0 over 2600ms with `cubic-bezier(0.45, 0.05, 0.25, 1)`, then disconnects.
- Clock: `Intl.DateTimeFormat('en-IE', { timeZone: 'Europe/Dublin' })`, 24-hour, refreshed on each minute boundary.
- Copy email: uses `navigator.clipboard.writeText` in secure contexts, with a hidden-textarea fallback. Success sets the button to "Copied" and the status to "Email address copied."; failure shows the address in the status. Both reset after 2.4s.
- Links: hover turns them ink blue with an underline; active dims to 70%. Focus-visible: a 2px ink-blue outline, 3px offset, instant.

## Accessibility and fallbacks

- The signature SVG is `role="img"` with `aria-label="Mara Ellison's signature"`; the caption names her in text too.
- The status line is `aria-live="polite"`.
- The links are in `<nav aria-label="Mara Ellison">`. All targets are at least 44px tall.
- Reduced motion: the signature is shown fully drawn and the button does not scale.
- No JavaScript: the signature is fully drawn (the hidden state only exists under `data-js`), the mailto link works, the Copy button stays hidden, and the note reads "Working from Dublin."
- Ink on sage exceeds 12:1, soft ink and ink blue exceed 4.5:1.

## Content

"Let's make something useful", `hello@maraellison.example`, "Copy email", "Working from Dublin, where it's [time].", "Sample: booking from March.", the caption, five links and "© 2026 Mara Ellison". Name, email, city, time zone, availability and the signature path are placeholders; the availability line must stay labelled as sample until it is real.

## Dependencies

Google Fonts: Literata (opsz 7 to 72, weights 400 and 500) and Figtree (400 to 600). No libraries.

## Integrating into an existing codebase

- React or Next.js: a `<SignatureFooter />`; set up the observer, clock timeout and copy handler in `useEffect` with cleanup; keep the drawn state in state or a class on a ref. Render the clock wrapper hidden on the server to avoid a hydration mismatch. Load both fonts with `next/font/google`.
- Vue: the same in `onMounted` and `onBeforeUnmount`.
- Replace the path with the owner's own signature: trace it once as a single stroke and keep `pathLength="1"`.
- Map the tokens onto your palette, keeping one ink colour for the signature. Keep selectors under `.sg`; delete the sample `<main>`.

## Acceptance checks

- [ ] Scrolling the footer into view draws the signature once, start to finish, and it never redraws.
- [ ] With reduced motion or JavaScript off, the signature is fully drawn on load.
- [ ] Copy email puts the address on the clipboard and the status reads "Email address copied."
- [ ] The Dublin time is correct and changes on the minute.
- [ ] "Sample: booking from March." is visible.
- [ ] At 390px the big line wraps cleanly and nothing overflows.
- [ ] At 1440px details sit left, the signature right.
