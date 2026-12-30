# Type Press

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `TypePress`. It must work with no props at all.

## What it is

An opening screen with one word printed six times. Move over the print and the letters swell where you are, as if a press rolled over them. Visitors can type their own word.

## Layout and style

Warm vermilion paper with black ink, a thin rule under the header, the headline and three controls on the left and the word stacked in six lines on the right, always the same total height. On phones the print comes first and the controls below it.

Colours in use: . Type: Arial.

## Motion and interaction

The six row heights follow a bell curve around the pressed point: 0.22 + exp(-2 * (row - focus)^2), scaled so that they always add up to the full print. The pointer moves the point, and so does a slider. A field takes a word of up to nine letters, and a button swaps paper and ink.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
