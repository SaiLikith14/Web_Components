# Signature footer

Build a personal sign-off footer for Mara Ellison, a fictional product designer. It reads like the close of a letter: a large serif line, “Let’s make something useful”, an email with a copy button, two short notes with the local time and availability, and the name written as a signature in deep ink blue, which writes itself once as the footer comes into view. Warm and unhurried, on pale sage paper.

## Composition

- Container capped at 1200px and centred.
- Order: the big line; a body row; a base row under a hairline.
- Body row from 768px: two columns, bottom-aligned. Left: the email with “Copy email”, a status line, then the notes. Right: the signature over an underline stroke, with a small caption.
- On phones the signature follows the notes.
- Base row: links left, copyright right, wrapping.

## Art direction

- Pale sage paper, dark green-black ink, and one deep ink blue for the signature, hover and focus.
- Literata for the big line, large and light with tight tracking; Figtree for the text.
- The signature is live type in a script face, Mrs Saint Delafield (`--sg-font-sign`), so any name works. The underline is a small SVG stroke.
- “Copy email” is an outlined pill; it fills with ink on hover.

## Interaction

- The script sizes the signature so the name fills its box, short or long.
- When the signature block scrolls into view it is uncovered from left to right with `clip-path`, as if written, and the underline follows. Once only.
- The time comes from `Intl.DateTimeFormat` with the zone in `data-zone`, refreshed on the minute.
- “Copy email” copies the address written in the link, reads “Copied” for a moment and announces it; if copying is blocked, the status shows the address.

## Accessibility and fallbacks

- The signature is real text, so it is read out as the name. The status line is `aria-live="polite"`; the links sit in a labelled `<nav>`.
- Instant 2px focus outlines; targets at least 44px tall.
- Reduced motion: the signature is there from the start.
- Without JavaScript the signature shows, the mail link works, the copy button is hidden and the note reads “Working from Dublin.”

## Content

- Your own words: type your name in `.sg__sig`, and change the big line, the email, the city with its `data-zone`, the availability, the caption and the links.
- Your own signature: replace the name inside .sg__sig with a scan: `<img src="signature.png" alt="Your Name">`, a transparent PNG or an SVG. There is no other photo.
- The name and the address are samples; keep the word “Sample” before the availability until it is true.

## Dependencies

Google Fonts: Literata, Figtree and Mrs Saint Delafield. No libraries.

## Integrating into an existing codebase

- Plain HTML: paste the footer, the CSS and the script; delete the sample page.
- React or Next.js: set up the observer, the clock and the copy handler in `useEffect` with cleanup; fit the signature after the fonts are ready.
- Vue: the same in `onMounted` and `onBeforeUnmount`.
- Map the tokens onto yours and keep one ink colour for the signature. Keep selectors under `.sg`.

## Acceptance checks

- Scrolling the footer into view writes the signature once.
- A short name and “Kaffeerösterei Crème Brûlée” both fill the box without being cut, accents included.
- “Copy email” copies the address in the link and says so.
- The time is right for the zone in `data-zone`.
- At 390px the big line wraps cleanly and nothing overflows.
- With reduced motion or without JavaScript the signature is visible at once.
