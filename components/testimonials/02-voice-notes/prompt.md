# Voice Notes testimonials section

Build a testimonials section for Murmur, a podcast hosting app, where each quote is a voice-note bubble. Every quote is written out in full, so it can be read before anyone presses anything. Under it a row holds a Play button, a sound wave and the length. Play speaks the note: a real recording if there is one, otherwise the visitor's own computer voice, and the section says so. While it plays, a plum fill moves across the wave and the words light up in turn. Language tutors, coaches, clinics and radio shows can use it as it is.

## Composition

- `<section class="vn" aria-labelledby="vn-title">` on pale lilac paper, content capped at 1160px and centred.
- 960px and up: two columns, `minmax(0, 4fr)` and `minmax(0, 7fr)`, 80px apart. Left, sticky at 40px from the top: the h2 "Voice notes from people who host with Murmur", a one-line lede, one filled button ("Start your own show") and the sample label. Right: an `<ol>` of five notes, each at most 580px wide, alternating left and right like a conversation.
- Each note is a `<figure>`: the bubble (the `<blockquote>`, then a row with the Play pill, the wave at 40px tall and the length), followed by a `<figcaption>` with a 52px round picture or initials, the name and the role with a fictional company. Left-hand notes have the bubble tail at bottom left and the caption on the left; right-hand notes mirror both.
- Under 960px: one column, intro first and not sticky, notes up to 600px. Under 600px: notes full width, 16px bubble padding.

## Art direction

- Tokens, `vn` prefix: paper oklch(95.5% 0.025 310), paper-deep oklch(91.5% 0.04 312), white oklch(99.6% 0.004 310), ink oklch(26% 0.07 330), muted oklch(44% 0.07 330), wave oklch(84% 0.05 315), plum oklch(41% 0.14 335), plum-deep oklch(32% 0.12 335), on-plum oklch(98.5% 0.01 330), word oklch(89% 0.07 320). No gradients.
- Figtree 400 to 800. Heading 36 to 60px, weight 800, tight tracking, capped with `min(clamp(...), 15cqi)` on a container-query intro so the longest word always fits. Quotes 21px at 600 (19px on phones), line height 1.4.
- Bubbles: radius 28px with one 6px tail corner and a soft plum-tinted shadow. Waveform: 40 rounded SVG bars in `currentColor`, base in wave lilac, fill in plum. Play is a quiet pill in deep paper with a play or stop glyph; the one filled plum button is "Start your own show". Avatars rotate between outlined plum, filled plum and paper-deep.

## Interaction

- Play starts one note and stops any other; the label becomes "Stop" and the glyph a square. Pressing again, or Esc, stops it and puts the wave back.
- The sound comes from the note's own `<audio>` element if it has one. Without one, a voice installed on the visitor's computer reads the quote (`speechSynthesis`, local voices only). With neither, the wave and words run silently for the written length.
- The plum layer is revealed with `clip-path` from a `requestAnimationFrame` loop, the clock reads "0:04 of 0:11", words not yet said go muted and the current word gets a lilac highlight.

## Accessibility and fallbacks

- Native buttons, 44px tall, with an instant 3px plum focus ring.
- The waveform is `aria-hidden`; the length is read as "Length 0:11". Each button names its speaker ("Play the note from Ana Ferreira").
- Reduced motion: the fill and words jump from word to word with no easing.
- Without JavaScript every quote is there with its wave, and the Play buttons are hidden (`.vn:not([data-js]) .vn-play`).
- Muted text passes 4.5:1 on white and on lilac.

## Content

Every quote, name, show and company here is a sample for a fictional brand. Use only real, attributable quotes from hosts who gave permission, and keep the visible label ("Sample quotes for a fictional brand.") or adapt it until you have them. Murmur, the heading and the lengths are samples.

To make it yours: type over the heading, button, quotes, names and lengths. For a real recording, put `<audio src="ana.mp3" preload="none"></audio>` just before `</figure>` in that note. For a customer photo, put `<img src="ana.jpg" alt="">` in place of the initials; it is cropped to the circle. Remove the sentence about the computer voice once every note has a recording.

## Dependencies

Google Fonts: Figtree (400, 500, 600, 700, 800). No libraries.

## Integrating into an existing codebase

- React or Next.js: render notes from an array; hold `playing` in state and run the playback in an effect keyed on it that stops the sound and cancels its animation frame on cleanup.
- Vue: a `ref` for `playing` and a `watch` for the playback.
- Plain HTML: paste the file and edit the notes; the waveform can be any 40 bar heights.
- Map the `--vn-*` tokens to your design tokens and keep every selector under `.vn`.

## Acceptance checks

- [ ] All five quotes are readable before any press.
- [ ] Play speaks one note and stops any other; Esc stops it and keeps focus on its button.
- [ ] A note with an `<audio>` element plays that file, and the fill follows it to the end.
- [ ] Words light in order, and all are ink again when it stops.
- [ ] An `<img>` in the initials' place fills the circle.
- [ ] With scripting off all five quotes are readable and no buttons show.
- [ ] No horizontal scroll from 320px to 1920px.
