# Portrait Notes

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `PortraitNotes`. It must work with no props at all.

## What it is

Two short quotes, each next to a tall portrait of the person who said it, on alternating sides.

## Layout and style

A white page. Tall portraits take one half, a large italic serif quote with the name takes the other, and the sides swap for each quote. On phones the photo comes first.

Colours in use: #faf9f6, #20201f, #3985e2. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

Only CSS: each row rises and clears as it enters the screen.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
