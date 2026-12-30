# Afterglow

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `Afterglow`. It must work with no props at all.

## What it is

An opening screen with a mountain view that you scrub through the day. The sun crosses the sky, the ridges change colour, and at night the stars and the moon come out.

## Layout and style

A drawn landscape fills the screen: five ridges, a line of pines at the bottom, a sky that melts from violet to orange, and fine paper grain. A very large cream serif name in the lower middle with one line below it. A thin rule, a slider and a clock at the bottom.

Colours in use: #fffbed, #111f30, #fff5c8. Type: Arial, with Georgia for the large lines.

## Motion and interaction

A slider runs from 6:00 to 22:00 in steps of 15 minutes. It moves the sun along an arc and mixes sky, horizon and every ridge between day, evening and night. Nothing moves by itself.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
