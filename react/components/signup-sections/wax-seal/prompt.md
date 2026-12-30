# Wax Seal sign-up

Build a newsletter sign-up section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The visitor seals a real envelope with wax. Use one photo of an envelope and one raw WebGL 2 shader for table, wax and stamp.

## Creative direction

A pink envelope lies slightly turned on a deep green table, in light from the top left. Glossy red wax, a brass stamp with a turned wooden handle, seen from above.

## Copy

"One real letter a month". "Stories from the workshop, written slowly. No offers, no countdowns." Label "Your email address", button "Seal it", then "Signed and sealed" and "Your first letter leaves on Friday."

## Typography

Rufina Bold for headline and buttons, up to 100px. Carme for text, 20px.

## Layout

Words and form on the left, the envelope large on the right. On phones: headline, envelope, form, all within about one screen.

## Motion

- A first drop of wax is there from the start. It grows with every letter typed.
- On submit the stamp lifts, flies over, presses, waits, lifts and returns. Its shadow follows its height.
- The press squeezes the wax outward and leaves a rim, a ring of beads and the first letter of the address in relief. The flap lies flat and its long shadow disappears.

## Accessibility

A real form with label and email field. Errors use `role="alert"` and focus returns to the field. After success the focus goes to the thank-you text. With `prefers-reduced-motion`, the seal appears without the flight.

## Performance

Draw only while something moves. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `onSubmit`, `words`, `note`, `wax`, `table`, `className`, `style`.

## Done when

- The wax looks wet before the stamp and hard after it.
- It works from 320px to 1920px, and the console is clean.
