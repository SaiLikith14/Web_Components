# Milan Reel

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `MilanReel`. It must work with no props at all.

## What it is

A row of large photos that moves sideways as you scroll down, each with its time and place, like stills from one day.

## Layout and style

A warm grey page. A large serif title at the top, below it photos of 68 percent of the screen width in one row, with a small caption below each.

Colours in use: #faf9f6, #20201f, #3985e2, #e7e5dd. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

Only CSS: the section is 265svh tall, the screen inside is sticky, and a view timeline moves the row from its start to its end. Without view timelines or with reduced motion the row can be swiped by hand.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
