# Velocity

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `Velocity`. It must work with no props at all.

## What it is

A sports campaign that runs on scroll. The name shoots off to the left, the camera moves in on the face, and five strips slide up into a photo of the runner in full stride.

## Layout and style

Full-screen photo of a runner with chrome glasses on pure red, with a giant slanted white name across the bottom. It ends in a black and white photo of the whole runner with a large vermilion line on the left. Small header and footer, and a thin progress line at the very bottom.

Colours in use: #141414, #fff, #fffdf5, #fe4122, #000. Type: DM Sans from Google Fonts.

## Motion and interaction

The section is 325svh tall with a sticky screen inside. One function turns the scroll position into --p (0 to 1) and three eased phases: --a from 0 to 0.37 moves the name out and --b from 0.23 to 0.72 lifts five vertical strips from below, odd ones from further away. --c from 0.64 to 1 brings the last text in. The first photo grows by 66 percent all the way. Scrolling back plays it backwards.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
