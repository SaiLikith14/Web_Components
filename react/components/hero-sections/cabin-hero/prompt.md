# Cabin Hero

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `CabinHero`. It must work with no props at all.

## What it is

A quiet opening screen with one dark photo of a glowing cabin by a lake, a large serif line and one button.

## Layout and style

A full-screen photo with a soft shade on the left. A very large white serif line, a thin outlined round button, and two small lines at the bottom corners. On phones the text sits in the lower half.

Colours in use: #f6f3ea, #252f27, #18201b, #ba834e, #141a15, #fff. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

It stands still on purpose. The button fills with white on hover.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
