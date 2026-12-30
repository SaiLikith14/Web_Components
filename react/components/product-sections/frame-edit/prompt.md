# Frame Edit

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `FrameEdit`. It must work with no props at all.

## What it is

Two products side by side. Hover or tap one and the product photo melts into a photo of someone wearing it.

## Layout and style

A white page with a large serif heading and two wide product photos on pale grey. Name and kind below on the left, a small hint on the right.

Colours in use: #faf9f6, #20201f, #3985e2, #f3f1ed. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

The second photo fades in over 0.45 seconds on hover. A tap or Enter does the same and stays until the next one. The photos rise a little as they enter the screen.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
