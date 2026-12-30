# Arch Walk hero

Build a scroll hero for a jeweller in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The camera follows a gold ring through a row of coloured arches. Draw everything in raw WebGL 2 without any 3D model.

## Creative direction

Mediterranean houses in the afternoon: rough plaster in coral, apricot, yellow, pink, violet and blue, hard sunlight from the left, a pale polished floor. In the middle one precious thing.

## Copy

Start: "Hammered by hand, once", "Nine hundred small blows, and no two rings alike." End, inside the ring: "Yours next?" and "Book a fitting".

## Typography

Marcellus, up to 132px, close together. Questrial for the text, 24px.

## The scene

- Seven walls, each a thick slab with a round-topped doorway. Work out every hit exactly instead of stepping, so it stays sharp and fast.
- One sun with hard shadows, soft blue light from the sky, colour from the walls on the floor and in the doorways.
- The floor mirrors the arches faintly, more towards the horizon.
- The ring is a wide band with hundreds of small dents. It reflects walls, floor, sky and itself, and throws its shadow.
- Smooth all edges in a second pass.

## Motion

- The ring turns slowly by itself, and faster while you scroll.
- The camera walks at the pace of the scroll. The ring stays a little ahead.
- After the last arch the ring stops, faces the camera and grows until it frames the view.

## Layout

Text left, ring right at the start. On phones the ring is above the text. At the end everything is centred.

## Accessibility

A real `h1`, `h2` and links. With `prefers-reduced-motion`, show the first view as a still picture with both texts.

## Performance

At most 1.5 million pixels, two draw calls. Stop when off screen or hidden. Release everything on unmount.

## Props

`opening`, `closing` (`title`, `text`, `action`), `walls`, `metal`, `sky`, `length`, `className`, `style`.

## Done when

- Stop anywhere, and the picture could hang in a gallery.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
