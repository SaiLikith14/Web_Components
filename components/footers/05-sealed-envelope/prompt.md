# Sealed Envelope footer

Build a newsletter footer for Postscript, a fictional weekly letter about small shops. A paper card holds the pitch and an email field; beside it an open tomato-red envelope waits with a letter peeking out. On subscribe the letter slides in, the flap folds shut and a postmark lands with today’s date. It should feel like dropping something in a post box, while the form stays plain and fast.

## Composition

- Container capped at 1200px and centred.
- Desktop (960px and up): two columns, 5 to 6, centred on each other. Left the card, right the envelope, up to 480px wide.
- Tablet and mobile: one column with the envelope above the card, so the animation stays in view.
- Base row under a 2px ink rule: site links, social links, email and postal address, copyright. It wraps as needed.
- The envelope is a stack of layers in a 16:10 box with perspective: back, open flap, letter, front pocket cut with `clip-path`, closed flap, address label, stamp, postmark.

## Art direction

- Sky-blue field, tomato envelope in three steps (front, lit flap, deep inside), off-white paper, near-navy ink.
- Gabarito throughout, sentence case.
- The card has a 2px ink border, a 12px radius and a hard ink shadow; the envelope casts a hard shadow in a deeper sky blue. The stamp is paper with a dotted edge that reads as perforation around a small shop awning.

## Interaction

- Typing shows the address on the envelope label (“To” plus the email, or “you”).
- An empty or wrong address gives an inline error under the field and keeps the focus there; the error clears once the address is right.
- A valid address runs in order: the letter slides into the pocket, the open flap folds edge-on, the closed flap swings down, the postmark drops with a small overshoot. A flap that is edge-on is `visibility: hidden`, so no sliver shows.
- The card then says “Sealed and postmarked 21 December 2026. Demo: nothing was sent.” with a “Write another” button, which takes the focus and reverses everything.

## Accessibility and fallbacks

- The envelope is `aria-hidden`; the meaning is in the form and its `role="status"` message. The error is tied with `aria-describedby`.
- Instant 3px focus rings; targets are 44px or taller.
- Reduced motion: the sealed state appears at once.
- Without JavaScript the form, the links and the envelope show, and the form posts to its `action`.

## Content

- Your own words: type them over the name, the heading, the sentence, the button, “Dear reader,”, the links, the email and the address. There is no photo; swap the awning in `.se__stamp-face` for your own small mark.
- Name, address and link targets are samples.

## Dependencies

Google Fonts: Gabarito (400 to 800). No libraries.

## Integrating into an existing codebase

- Plain HTML: paste the footer, delete the sample page, and send the address to your newsletter service in the submit handler before `is-sealed` is set.
- React or Next.js: hold `sealed`, `email` and `error` in state and toggle `is-sealed` from it; show the error state when the request fails.
- Vue: the same with `ref()`.
- Keep the three tomato steps distinct so the layers read, and keep the layer order.

## Acceptance checks

- A wrong email shows the inline error and sets `aria-invalid`.
- A valid one runs letter, flap, postmark in that order, with today’s date.
- “Write another” opens the envelope again and empties the field.
- No red line shows above the letter before it is sealed.
- At 390px the envelope sits above the card and nothing overflows.
