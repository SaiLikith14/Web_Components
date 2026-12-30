# Silver Service section

Build a scroll section for a caterer in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Five dishes appear, one after another, from under the same silver cover. Write the drawing in raw WebGL 2.

## Creative direction

The small theatre of a good waiter. Strong blue linen (`#2140c4`) seen from straight above, cream type (`#fff4de`), one plate and one polished silver cover. The food brings the other colours.

## Layout

- The plate lies right of the middle and takes most of the height. The name of the service stands large on the left with one sentence below it.
- Top left: the question. Bottom left: the names of all services. Bottom right: one button.
- On phones the plate lies in the upper half and the text stands below it.

## Typography

Calistoga for the names, very large. Outfit for the rest, 19px or more.

## The scroll

The section stays in place. The cover starts closed, then lifts towards the upper right, grows as it comes closer, and lets its shadow slide away and soften. The name swings in. Further down, the cover comes back, lands with a tiny rattle, and lifts to show the next dish.

## Materials

- The cover is a real mirror: work out its shape as a dome with a rim, a groove and a knob, and reflect a photo of a bright dining room in it. The edge picks up the blue of the cloth. The reflection moves with the pointer.
- The cloth has a fine weave, soft waves, and the creases of being folded.
- The plates are photos taken from above, cut out as circles, with a contact shadow.
- Hot dishes steam.

## Accessibility

Real headings and a list. The names at the bottom are real buttons. With `prefers-reduced-motion`, show an open dish and let the buttons change it. Without WebGL 2, show all dishes in a grid.

## Performance

One full-screen triangle, at most 2.4 million pixels. Stop when off screen or hidden. Keep scroll values out of React state. Release everything on unmount.

## Props

`title`, `action`, `courses` (`name`, `text`, `src`, `srcSet`, `alt`, `plate`, `hot`), `room`, `colors`, `length`, `className`, `style`.

## Done when

- The silver looks like silver, even when nothing moves.
- Nobody sees the dish change.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
