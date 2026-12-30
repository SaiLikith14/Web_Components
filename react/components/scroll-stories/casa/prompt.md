# Casa

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `Casa`. It must work with no props at all.

## What it is

A house that opens on scroll. The camera moves towards the outside wall, a window grows in the middle, and you end up in the living room with a view of the sea and room for a text.

## Layout and style

Full-screen photo of a concrete house in evening sun with a giant white serif name at the bottom left. It ends on an ivory page: a tall serif line and a short text on the left, the living room photo on the right. On phones the photo is on top.

Colours in use: #141414, #fff, #eeeae1, #31291e, #bb8051. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

The section is 325svh tall with a sticky screen inside. One function turns the scroll position into three eased phases. --a (0 to 0.37) sinks the name out of sight. --b (0.23 to 0.72) opens a clip-path from the middle outwards while an ivory sheet rises behind it. --c (0.64 to 1) moves the photo to its side and brings the text in. Header and footer turn from white to dark. Scrolling back plays it backwards.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
