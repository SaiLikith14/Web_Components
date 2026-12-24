# Keyboard Keys footer

Build a footer for Ostinato, a community music school, where the site map is one piano octave: seven ivory keys for pages, five black keys for socials. Keys press down under the pointer, keyboard focus or a fingertip. Above sit the wordmark, address, "Book a trial lesson" and a "Sound on" toggle; with sound on, keys play their notes. It should feel like lifting the lid on a practice piano.

## Composition

- Container capped at 1200px, centred; padding 48px 16px 24px (mobile), 64px 32px 32px (tablet), 80px 48px 32px (desktop).
- Top row: stacked on mobile (wordmark and tagline, address, buttons). From 768px a grid `minmax(0, 1.3fr) minmax(0, 1fr) auto` (1.4fr from 1100px), bottom-aligned; buttons stack at tablet, sit side by side on desktop.
- Keyboard: a 12px-radius keybed with a thin felt strip on top. Seven white keys in `repeat(7, minmax(0, 1fr))`, 4px gaps: Lessons, Teachers, Timetable, Fees, Concerts, Visit, Contact (C to B). Five black keys, absolutely positioned over the gaps after C, D, F, G and A, 60% of a white key wide and 55 to 60% of the keybed tall: Instagram, YouTube, SoundCloud, Facebook, Bandcamp. Place them with `calc()` from the white key width and a `--kk-at` index.
- Keybed 280px tall (300px on desktop). Base row: copyright left, live status line right.

## Art direction

- Tokens: `--kk-plum: oklch(0.26 0.07 332)` field; `--kk-plum-deep: oklch(0.19 0.055 332)` keybed; `--kk-felt: oklch(0.46 0.14 18)`; `--kk-ivory: oklch(0.96 0.022 88)`; `--kk-ebony: oklch(0.2 0.012 320)`; `--kk-ink: oklch(0.22 0.03 325)` on ivory; `--kk-text: oklch(0.95 0.02 88)` on plum. Each key colour also has a darker lip token and a reduced-motion press token (see the file).
- Outfit: wordmark `clamp(2.25rem, 5vw, 3.5rem)` 700; body 16 to 17px; key labels 14px, 15px, 17px across sizes, weight 500; black labels 13 to 14px.
- Where keys are narrow, labels run sideways up the key (`writing-mode: vertical-rl`, rotated 180deg): whites below 768px, blacks below 1100px.
- Each key is a face over a static lip: the slot's `::before` is the lip, the link is the face, 8px shorter. Square tops, rounded bottoms (8px white, 6px black). Buttons are 48px pills.

## Interaction

- Press: hover, focus-visible, `:active` and an `is-down` class drop the face 6px onto its lip (`translateY`, 90ms, `cubic-bezier(0.3, 0.7, 0.4, 1)`), like real key travel. Touch adds `is-down` on `pointerdown` and removes it on up, cancel or leave.
- Sound on: a `<button aria-pressed>`, off by default. On creates or resumes an `AudioContext` inside the click; off suspends it. Pressed, the pill fills felt red and the speaker gains sound waves. Without Web Audio the button disables itself.
- With sound on, hover, keyboard focus and touch play each key's pitch (C4 to B4 on whites, C#4 to A#4 on blacks): a triangle oscillator plus a quiet sine an octave up, 12ms attack, 0.9s decay, at most every 140ms.
- While sound is on, A S D F G H J play and focus the whites and W E T Y U the blacks, with a 160ms press flash; letter hints appear on the keys. Ignore modifiers, repeats and form fields.

## Accessibility and fallbacks

- Two navs: "Ostinato" for whites, "Social" for blacks; every key is a real link.
- Focus: an inset 3px outline, plum on ivory and ivory on ebony, instant. Keys are far taller than 44px.
- The status line is `aria-live="polite"` and announces sound on or off and the shortcut keys.
- Reduced motion: keys do not move; hover, focus and press darken the key instead.
- No JavaScript: links work and keys still press; the toggle does nothing.
- Ink on ivory, ivory on ebony and on plum exceed 7:1.

## Content

"Ostinato", "A community music school for every age and every ear.", "The Old Chapel, 14 Quarry Road, Bristol BS5 6QT", "Book a trial lesson", "Sound on", twelve key labels, "© 2026 Ostinato Music School", "Sound stays off until you turn it on." All placeholders.

## Dependencies

Google Fonts: Outfit (400 to 700). Web Audio is built in. No libraries.

## Integrating into an existing codebase

- React or Next.js: `<KeyboardFooter />` with `soundOn` in state and the `AudioContext` in a ref created on the first toggle click; add the document `keydown` listener in `useEffect` only while sound is on, removed on cleanup. Load Outfit with `next/font/google`.
- Vue: the same with `ref()` and `watch(soundOn)`.
- Map the tokens onto your palette, keeping the ivory and ebony contrast. Keep selectors under `.kk`; delete the sample `<main>`.

## Acceptance checks

- [ ] At 1440px the twelve keys line up like a real octave.
- [ ] At 390px all keys fit and sideways labels read.
- [ ] Hover, Tab and touch press a key onto its lip.
- [ ] Silence until Sound on is pressed.
- [ ] With sound on, A to J and W E T Y U play and focus keys.
- [ ] The status line announces sound on and off.
- [ ] Reduced motion swaps the press for a colour change.
