# Ritual Gallery

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `RitualGallery`. It must work with no props at all.

## What it is

A heading that stays in place on the left while three numbered photos with short texts pass by on the right.

## Layout and style

A warm white page. The large serif heading takes the left 45 percent, the photos the right 55, each with a thin rule, a number, a title and one line. On phones everything is in one column.

Colours in use: #f6f3ea, #252f27, #ba834e, #bbb8ad. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

The heading is sticky. Each photo rises and clears as it enters the screen, with a CSS view timeline.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
