# Steam Story

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `SteamStory`. It must work with no props at all.

## What it is

One photo stays on the screen while you scroll and comes slowly closer. The first line fades away and a second one takes its place.

## Layout and style

A dark full-screen photo of steam over hot stones, with one large white serif line in the middle. The second line is in italics.

Colours in use: #f6f3ea, #252f27, #ba834e, #191916. Type: DM Sans from Google Fonts, with Georgia for the large lines.

## Motion and interaction

The section is 250svh tall with a sticky screen inside. The scroll position sets --t from 0 to 1. It grows the photo by 22 percent, and the two lines cross over in the middle. With reduced motion the lines simply swap.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
