# Lens Map

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `LensMap`. It must work with no props at all.

## What it is

One sentence in the middle of a drawing made of 45 thin ellipses, which turns and opens towards you as you scroll past.

## Layout and style

A near-black warm page, a cream serif sentence of a few words in the middle and the fine line drawing around it.

Colours in use: #faf9f6, #20201f, #3985e2, #221f1d, #fff6e6. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

Only CSS: a view timeline turns the drawing by 140 degrees and grows it from 45 to 160 percent while the section passes. 45 SVG ellipses, each turned 4 degrees further.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
