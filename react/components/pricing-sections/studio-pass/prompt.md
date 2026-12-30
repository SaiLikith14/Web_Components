# Studio Pass

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `StudioPass`. It must work with no props at all.

## What it is

One membership with a switch between monthly and yearly, next to a giant star that turns as you scroll.

## Layout and style

A bright orange page. A very heavy two-line headline, two round switches, the price and a black button on the left. A giant cream asterisk fills the right side and is cut by the edge.

Colours in use: #faf9f6, #20201f, #3985e2, #f95129, #171717, #fce9ce. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

The switch changes the price at once, and screen readers hear it. The star turns by 170 degrees while the section passes, with a CSS view timeline.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
