# Sealed Envelope footer

Build a newsletter footer for Postscript, a weekly letter about small shops. A paper letter card holds the pitch and an email field; beside it an open tomato-red envelope waits with a letter peeking out. On subscribe, the letter slides in, the flap folds shut and a postmark lands with today's date. It should feel tactile, like dropping something in a post box, while the form stays plain and fast.

## Composition

- Container capped at 1200px, centred. Padding 48px 16px 24px (mobile), 64px 32px (tablet), 80px 48px 32px (desktop).
- Desktop (960px+): grid `minmax(0, 5fr) minmax(0, 6fr)`, gap 64px, centred vertically. Left: the letter card. Right: the envelope, up to 480px wide.
- Tablet and mobile: one column with the envelope above the card (max 420px, 340px on mobile), so the animation stays in view on submit.
- Base row under a 2px ink rule: site nav (Archive, About, Shops we love, Contact), social nav (Instagram, Bluesky), copyright; wraps as needed.
- The envelope is stacked layers in a 16:10 box with `perspective: 900px`: back panel, open flap (a triangle above the box), letter, front pocket (`clip-path` with a V opening), closed flap, address label, perforated stamp, postmark. A `margin-top: 32%` on the envelope box leaves room for the open flap.

## Art direction

- Tokens: `--se-sky: oklch(0.86 0.07 232)` field; `--se-sky-deep: oklch(0.76 0.09 234)` envelope shadow and letter rules; `--se-tomato: oklch(0.64 0.2 32)` front; `--se-tomato-lit: oklch(0.69 0.19 35)` closed flap; `--se-tomato-deep: oklch(0.5 0.18 29)` inside, stamp, error, hover; `--se-paper: oklch(0.985 0.008 85)`; `--se-ink: oklch(0.27 0.07 262)` near-navy; `--se-ink-soft: oklch(0.4 0.06 258)`.
- Gabarito: wordmark 24px/800, heading `clamp(1.75rem, 4vw, 2.75rem)`/700, body 17px, labels and links 15px/600, sentence case.
- Card: paper, 2px ink border, 12px radius, hard 6px ink offset shadow. Inputs and buttons 48px tall, 8px radius. The envelope casts an 8px hard shadow in sky-deep.
- The stamp is paper with a 4px dotted border in the envelope red, which reads as perforations, around a small awning icon; the postmark is a double ring with wavy cancellation lines.

## Interaction

- Typing mirrors the address onto the envelope label ("To" plus the email, or "you").
- Empty or malformed email: inline error under the field ("That address looks incomplete. Try name@example.com."), `aria-invalid="true"`, focus stays in the field; the error clears once the value is valid.
- Valid submit adds `is-sealed`: the letter slides into the pocket (600ms, `cubic-bezier(0.55, 0, 0.25, 1)`); at 560ms the open flap folds edge-on (`rotateX(-89deg)`, 200ms); at 760ms the closed flap swings from `rotateX(89deg)` to 0 (280ms); at 1100ms the postmark drops from `scale(1.35)` with a small overshoot. The date comes from `Intl.DateTimeFormat('en-GB')`.
- The card swaps the form for "Sealed and postmarked 21 December 2026. Demo: nothing was sent." and a Write another button, which takes focus. Write another reverses the sequence, resets the form and focuses the field.
- Buttons lift 2px on hover (deep tomato fill) and press 1px on active.

## Accessibility and fallbacks

- The envelope is `aria-hidden`; meaning lives in the form and the `role="status"` message.
- The error is tied by `aria-describedby` and announced via `aria-live="polite"`.
- Focus rings: 3px deep tomato, 2px offset, instant. Targets are 44px or taller.
- Reduced motion: no transitions; the sealed state appears at once.
- No JavaScript: form, links and envelope are visible; the postmark reads "Sunday post". It only hides once the script sets `data-js` on the footer.
- Ink on sky and on paper exceed 7:1; paper on ink and on deep tomato pass 4.5:1.

## Content

"Postscript", "Small shops, one letter a week.", "Every Sunday: one shop, the people behind the counter and what they make by hand.", "Your email", "Subscribe", the links and "© 2026 Postscript". Copy, link targets and the form action are placeholders.

## Dependencies

Google Fonts: Gabarito (400 to 800). No libraries.

## Integrating into an existing codebase

- React or Next.js: hold `sealed`, `email` and `error` in state, toggle `is-sealed` from state, and call your newsletter API before sealing (show the error state on failure). Load Gabarito with `next/font/google`.
- Vue: the same state with `ref()` and `:class="{ 'is-sealed': sealed }"`.
- Plain HTML: point the form `action` at your provider; the script stays an enhancement.
- Map the tokens onto your palette but keep the three tomato steps distinct so the layers read.
- Keep selectors under `.se` and the layer order intact; delete the sample `<main>`.

## Acceptance checks

- [ ] An invalid email shows the inline error and sets `aria-invalid`.
- [ ] A valid email runs letter in, flap shut, postmark with today's date, in order.
- [ ] The status says "Demo: nothing was sent" and focus moves to Write another.
- [ ] Write another reopens the envelope and empties the field.
- [ ] Typing updates the envelope label live.
- [ ] Reduced motion shows the sealed state instantly.
- [ ] At 390px the envelope sits above the card and nothing overflows.
