# Chrome

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `Chrome`. It must work with no props at all.

## What it is

An opening screen with a knot of polished metal that turns in the dark. Rainbow light runs over it, and it follows the pointer.

## Layout and style

A near-black page with a soft grey glow behind the object. A giant white name on the left with a small registered mark, one line of monospace text above it and one line below. The knot takes the right half. On phones it sits above the name.

Colours in use: #2b2b39, #101016, #09090c, #ccc. Type: DM Sans from Google Fonts.

## Motion and interaction

The knot is a trefoil tube of 288 rings with 64 sides, drawn in raw WebGL. Its shader reflects a made-up studio with bright panels and adds a thin film of rainbow colour. It turns slowly and leans towards the pointer.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
