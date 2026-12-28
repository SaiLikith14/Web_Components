# Keyboard Keys footer

Build a footer for Ostinato, a fictional community music school, where the site map is a piano: the white keys are pages, the black keys are social links. Keys press down under the pointer, the keyboard focus or a fingertip. Above them stand the name, the address, phone, email and “Book a trial lesson”. A quiet “Piano sound” button lets the keys play their notes; it is off until pressed. It should feel like lifting the lid on a practice piano.

## Composition

- Container capped at 1200px and centred.
- Top row: name and one sentence, the contact details, the button. Stacked on phones, two columns from 640px, three from 1000px.
- From 1000px the piano lies flat: white keys side by side, black keys over the gaps, all in one dark keybed with a thin felt strip along the top.
- Below 1000px the piano stands on its side: white keys are full-width rows and black keys reach in from the edge, so every label stays level and readable.
- Base row: copyright, a status line, and “Piano sound” at the right.

## Art direction

- Plum field, a deeper plum keybed, ivory and ebony keys, felt red for the strip and for the sound button when on.
- Outfit throughout, 700 for the name, 500 for the key labels.
- Each key is a face over a darker lip that does not move. Square tops, softly rounded ends.

## Interaction

- Press: hover, focus and touch drop the face onto its lip in 90ms, like real key travel.
- The script gives every key its place, its note and its computer key from its position, so keys can be added or removed: three to ten white ones and always fewer black ones.
- “Piano sound” starts Web Audio inside the press. While it is on, hover, focus and touch play the key, the letters A S D F G H J and W E T Y U play along, and small letters appear on the keys.
- Shortcuts leave text fields and key combinations alone.

## Accessibility and fallbacks

- Two labelled `<nav>` elements, “Ostinato” and “Social”; every key is a real link.
- Focus is an instant inset outline. Keys are at least 44px in both directions.
- The status line is `aria-live="polite"` and says when sound is on or off.
- Reduced motion: keys darken and do not move.
- Without JavaScript the links work and still press; the sound button does not show.

## Content

- Your own words: type them over the key labels, copy a line to add a key, and change the name, the sentence, the contact details and the button. Labels of up to about 14 letters fit; longer ones wrap. There is no photo.
- Name, address, phone and link targets are samples.

## Dependencies

Google Fonts: Outfit (400 to 700). Web Audio is built in. No libraries.

## Integrating into an existing codebase

- Plain HTML: paste the footer, the CSS and the script; delete the sample page.
- React or Next.js: keep `soundOn` in state and the `AudioContext` in a ref made on the first press; add the key listener only while sound is on and remove it on cleanup.
- Vue: the same with `ref()` and `watch(soundOn)`.
- Map the plum onto your palette and keep the ivory and ebony contrast. Keep selectors under `.kk`.

## Acceptance checks

- At 1440px the keys line up like a real octave.
- At 390px the piano stands on its side and every label reads level.
- One white key more or less keeps the black keys over the gaps.
- Nothing sounds until “Piano sound” is pressed.
- With sound on, A to J and W E T Y U play the right keys.
- Reduced motion swaps the press for a change of colour.
