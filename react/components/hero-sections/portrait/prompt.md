# Portrait

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `Portrait`. It must work with no props at all.

## What it is

An opening screen like a fashion magazine cover. One portrait fills it with the name across the top, and when you scroll the name lifts off while the face comes closer.

## Layout and style

A full-screen portrait on grey. The brand name in giant white serif capitals at the top, one italic line and a white round button at the bottom middle, two small lines in the lower left corner.

Colours in use: #faf9f6, #20201f, #3985e2, #1d1d1c, #8c8b86, #fff9ee. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

Only CSS: a view timeline moves the photo down by 22 percent and grows it to 135 percent while the section leaves, and the name rises and fades. Browsers without view timelines show it still.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
