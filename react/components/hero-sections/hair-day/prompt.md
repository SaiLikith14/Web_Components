# Hair Day hero

Build a hero for a barber shop in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A shaggy highland cow stands in the middle, and visitors comb its fringe with the pointer. Write the drawing in raw WebGL 2.

## Creative direction

One joke, told with a straight face. A flat lavender wall (`#c9b7ff`), very fat dark brown type (`#3b1108`), and a real photo of an orange highland cow. Nothing else.

## Layout

- The heading runs across the top in one line. The cow stands in the middle and is cut by the lower edge.
- Lower left: one sentence. Lower right: one round button.
- On phones the heading takes three lines, the sentence stands below it, and the button sits at the bottom.

## Typography

Chango at 10vw, tight. Work Sans at 20px or more.

## The hair

- Cut the cow out of the photo by colour, down to single hairs, and take the grey of the sky out of them.
- Grow about 8,000 thin hairs on the forehead, from the crown down. Each hair takes its colours from the photo along its own path, so at rest you see the photo itself.
- The pointer is a white comb. It drags the hair along. Combed hair stays in place for a while, then slowly falls back.
- While the button is held, the comb is a hair dryer: hair flies away from it.
- Where hair is combed away, you see darker fur and two glossy eyes that follow the pointer and blink.
- Neighbouring hair moves along. Short fur gives way a little too.

## At rest

A breeze passes through the fringe, one ear twitches now and then, and scrolling the page throws the hair up or down.

## Accessibility

A real `h1`, a text alternative for the photo, and a real link. The comb is decoration. With `prefers-reduced-motion`, draw one still picture.

## Performance

At most 2.6 million pixels. Bend the hairs in the vertex shader from a small field of 56 by 64 springs. Stop when off screen or hidden. Keep pointer values out of React state. Release everything on unmount.

## Props

`title`, `text`, `action`, `photo` (`src`, `srcSet`, `alt`, `span`, `hair`, `eyes`, `solid`), `colors`, `className`, `style`.

## Done when

- People comb it for longer than they planned.
- The cut-out shows no grey edge on the coloured wall.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
