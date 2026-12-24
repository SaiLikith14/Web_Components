# Voice Notes testimonials section

Build a testimonials section for Murmur, a podcast hosting app, where each quote is a voice-note bubble with a waveform, a duration and a "Read transcript" button. There is no audio: opening a note shows its transcript while a simulated playback sweeps a plum fill across the waveform and lights the words in turn. The section says so plainly.

## Composition

- `<section class="vn" aria-labelledby="vn-title">` on pale lilac paper, content capped at 1160px and centred.
- 960px and up: two columns, `minmax(0, 4fr)` and `minmax(0, 7fr)`, 80px apart. Left, sticky at 40px from the top: the h2 "Voice notes from people who host with Murmur", a one-line lede, then two small notices under a 2px plum rule (the sample label, and "Transcripts only in this demo: there is no audio, and playback is simulated."). Right: an `<ol>` of five notes, each at most 540px wide, alternating left and right alignment like a conversation.
- Each note is a `<figure>`: the bubble (waveform 48px tall across the full width, then a row with the pill button on the left and the duration on the right, then the transcript `<blockquote>`), followed by a `<figcaption>` with a 44px initials avatar, the name and the role with a fictional company. Left-hand notes have the bubble tail at bottom left and the caption on the left; right-hand notes mirror both.
- Under 960px: one column, intro first and not sticky, notes up to 600px. Under 600px: notes full width, 16px bubble padding.

## Art direction

- Tokens, `vn` prefix: paper oklch(95.5% 0.025 310), paper-deep oklch(91.5% 0.04 312), white oklch(99.6% 0.004 310), ink oklch(26% 0.07 330), muted oklch(44% 0.07 330), wave oklch(84% 0.05 315), plum oklch(41% 0.14 335), plum-deep oklch(32% 0.12 335), on-plum oklch(98.5% 0.01 330), word oklch(89% 0.07 320). No gradients.
- Figtree 400 to 800. Heading 36 to 60px, weight 800, tight tracking, capped with `min(clamp(...), 15cqi)` on a container-query intro so the longest word always fits. Transcript 18px, line height 1.6.
- Bubbles: radius 28px with one 6px tail corner and a soft plum-tinted shadow. Waveform: 40 rounded SVG bars in `currentColor`, base in wave lilac, fill in plum. The button is a plum pill with a play or pause glyph. Avatars rotate between outlined plum, filled plum and paper-deep.

## Interaction

- "Read transcript" (`aria-expanded`, `aria-controls`) opens the note: the transcript fades in (220ms), "Simulated playback" appears beside the clock, the label becomes "Hide transcript" and the glyph becomes pause.
- Playback runs for the note's `data-vn-seconds` with `requestAnimationFrame`: the plum layer is revealed with `clip-path: inset(0 X% 0 0)`, the clock reads "0:04 of 0:11", words already said switch from muted to ink and the current word gets a lilac highlight. At the end every word is ink and the clock shows the length.
- Only one note is open at a time; opening another closes and resets the first. Clicking again or pressing Esc closes it, and Esc returns focus to its button.

## Accessibility and fallbacks

- Native buttons, 44px tall, with an instant 3px plum focus ring.
- The waveform is `aria-hidden`; the length is read as "Length 0:11".
- Reduced motion: no fade, no sweep; the transcript opens fully read and the waveform is filled at once.
- Without JavaScript every transcript is visible under its waveform and the buttons are hidden (`.vn:not([data-js]) .vn-play`). The script sets `data-js` before it hides anything.
- Muted text passes 4.5:1 on white and on lilac.

## Content

Every quote, name, show and company here is a sample for a fictional brand. Use only real, attributable quotes from hosts who gave permission, and keep the visible label ("Sample voice notes for a fictional brand...") or adapt it until you have them. With real audio, drive the fill from the audio element's `timeupdate`. Murmur, the heading and durations are placeholders.

## Dependencies

Google Fonts: Figtree (400, 500, 600, 700, 800). No libraries.

## Integrating into an existing codebase

- React or Next.js: render notes from an array; hold `openId` in state and run the playback in an effect keyed on it that cancels its animation frame on cleanup.
- Vue: a `ref` for `openId` and a `watch` for the playback.
- Plain HTML: paste the file and edit the notes; the waveform can be any 40 bar heights.
- Map the `--vn-*` tokens to your design tokens and keep every selector under `.vn`.

## Acceptance checks

- [ ] "Read transcript" opens one note and closes any other.
- [ ] The plum fill reaches the end of the waveform exactly when the clock reaches the note's length.
- [ ] Words light in order and all are ink at the end.
- [ ] Esc closes the open note and focus returns to its button.
- [ ] With reduced motion the transcript appears fully read at once.
- [ ] With scripting off all five transcripts are readable and no buttons show.
- [ ] The sample label and "Transcripts only in this demo" line are visible.
- [ ] No horizontal scroll from 320px to 1920px.
