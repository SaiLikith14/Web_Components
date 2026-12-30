# Silk

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `Silk`. It must work with no props at all.

## What it is

An opening screen covered in moving silk. Heavy folds slide across the page with a soft shine, behind one large name in italics.

## Layout and style

Dark red silk fills the screen. In the middle a giant cream italic serif name, small spaced capitals above it and one italic line below.

Colours in use: #270c12, #c85946, #190611, #fff2df. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

One fragment shader draws the cloth: layered sine folds with a broad light, a narrow sheen and a faint thread. The folds drift slowly and shift with the pointer. Three colour sets: red, blue and champagne.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
