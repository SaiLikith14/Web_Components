# Cabin Tour

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `CabinTour`. It must work with no props at all.

## What it is

A wide photo with numbered points. Press a point and the text below says what you are looking at.

## Layout and style

A very dark green page with a large serif heading and one wide photo. Three round numbers sit on it, the chosen one white with a soft ring. Below it the name of the part on the left and one line on the right.

Colours in use: #f6f3ea, #252f27, #ba834e, #1b231f, #f8f4eb, #fff, #161a18. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

Each point is a button. The text below changes at once and is read out by screen readers.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
