# Neon Rain text section

Build a scroll section around one short sentence in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The sentence is a neon sign on a brick wall that comes on letter by letter, above a wet street. Write the scene in raw WebGL 2.

## Creative direction

Four in the morning, a small kitchen that is still open. Nearly black bricks, one warm red line, one mint green line, rain.

## Copy

"Come in, it's raining". Below, on the street: "Hot soup, buttered toast and dry socks until four in the morning." Button: "Find the door".

## Typography

Tilt Neon for the sign, as large as it fits. Gantari 500 and 700 for the text, 22px.

## The scene

- The wall fills the upper two thirds, the street the rest, seen at a low angle.
- Tubes: dark glass when off, a nearly white core with a coloured rim when lit, a small shadow on the wall.
- The light falls on the photo of the bricks, close and strong around each letter, wide and soft further away.
- The street is a real photo of asphalt. Dry parts catch long rough streaks of light. Puddles mirror the wall and the sign, bent by slow waves and by rings from the drops.
- Fine rain in three depths that takes the colour of the light behind it.

## Motion

- The first word comes on by itself, the others with the scroll. Each letter flickers for less than a second, then holds.
- One letter near the end is a little broken and dims now and then.
- The pointer makes a letter lose contact for a moment.
- A small button stops the rain.

## Accessibility

A real `h2` and a real link. With `prefers-reduced-motion`, show a still picture with the whole sign lit.

## Performance

At most 1.7 million pixels. Blur the light in small buffers. Stop when off screen or hidden. Release everything on unmount.

## Props

`lines` (`text`, `color`), `text`, `action`, `rainLabels`, `wall`, `street`, `length`, `className`, `style`.

## Done when

- You can nearly hear the sign hum.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
