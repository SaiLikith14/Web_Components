# Marble Voices section

Build a scrolling testimonial section for a museum at night in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The marble busts say what they think of the visitors. Write the drawing in raw WebGL 2.

## Creative direction

A dark room. Real photos of marble busts, huge, each lit by two coloured lights from the sides, such as pink and turquoise. The quotes are dry and short. No cards, no quotation marks as decoration, no lines.

## Layout

- The section is taller than the screen and its stage stays in place while the page scrolls.
- The head of each bust takes about 74% of the height. Busts stand left and right in turns, with the quote on the free side.
- Under the quote: the name and the room.
- Along the bottom: a short heading on the left and one light button on the right.
- On phones the bust stands on top, the quote below it on quiet ground.

## Typography

Rozha One for the quotes, about 5vw, line height 1.02. Libre Franklin for the rest, 18px or more.

## The dust

- About 180,000 grains. Each belongs to one spot of a head, measured from the middle of that head.
- While the page scrolls, spots of the bust let go one after another, in patches. Their grains rise, swirl in a wind, cross the room and settle on the same spot of the next head.
- The photo itself disappears and appears exactly where grains leave and arrive, so at rest you see the full photo.
- Grains take the light of where they come from, then of where they go.
- At the start the first bust gathers from dust on the floor.
- The words of a quote rise one after another once the bust is there, and leave before it goes.

## At rest

The two lights move with the pointer and sway a little. The bust turns very slightly. Single specks of dust hang in the light.

## Accessibility

A list of figures with real quotes, names and text alternatives. With `prefers-reduced-motion`, without JavaScript and without WebGL, show the portraits and quotes in a plain grid.

## Performance

At most 2.6 million pixels. Place the grains in the vertex shader. Draw them only while they fly. Upload one photo a frame. Stop when off screen or hidden. Keep pointer and scroll values out of React state. Release everything on unmount.

## Props

`title`, `action`, `voices` (`quote`, `name`, `role`, `src`, `srcSet`, `alt`, `head`, `side`, `lights`), `length`, `className`, `style`.

## Done when

- It looks like stone turning to dust, not like a particle effect.
- Every quote is easy to read, from 320px to 1920px.
- It runs at 60 frames a second and the console is clean.
