# Liquid Glass

Build this in React and TypeScript with strict types, as one `.tsx` file and one `.css` file, with no dependency except React. Export it as `LiquidGlass`. It must work with no props at all.

## What it is

A music player made of thick glass over a moving ribbon of light. The glass really bends and blurs the colours behind it, and the player plays.

## Layout and style

A dark violet page with a wide glowing ribbon in blue, pink and coral. In the middle a rounded glass card with a cover, a title, an artist, a waveform and three buttons, the play button white.

Colours in use: #120946, #5747ff, #eb578e, #110822, #100d28, #241454, #fff6ad, #ff7045, #ac28ef. Type: DM Sans from Google Fonts.

## Motion and interaction

One fragment shader draws the ribbon and the glass card in the same picture: inside a rounded rectangle it samples the ribbon again, bent at the edge, blurred with nine samples, with a bright rim and a slight colour split. The card is measured with ResizeObserver. The ribbon moves with time and pointer. Play starts a soft loop made in Web Audio, previous and next change the song.

## Accessibility

Real headings, links and buttons, a visible focus ring, press targets of at least 44 pixels and a description on every photo that says something. With `prefers-reduced-motion` nothing moves on its own and all text stays readable.

## Done when

- It is clean from 320 to 1920 pixels wide, with no sideways scrolling and no cut text.
- Every listener, observer and audio or WebGL context is released on unmount.
- The two files work alone in an empty strict project.
