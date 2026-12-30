# Fogged Glass text section

Build a scroll section for a late noodle bar in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A finger writes three sentences on a steamed-up window. Write the drawing in raw WebGL 2.

## Creative direction

Inside, warm and quiet. Outside, a wet street full of neon. The steam turns every sign into a soft patch of colour, and only the writing shows the street sharply.

"The last train left." "Nobody got up." "So we made more soup."

## Layout

The window fills the screen. There is nothing on it but the writing. At the end, on the clean glass: one sentence bottom left, one button bottom right.

## Typography

Reenie Beanie, thickened to the width of a finger, as large as fits, slightly tilted. Sora for the rest, 19px or more.

## The glass

- Steam: the photo, blurred like an open lens so bright lights win, lifted to a milky tone, with fine grain and tiny drops.
- Wiped parts show the sharp photo, darker than the lit steam, with a wet edge that bends the light, and a few drops that show the street upside down.
- Drops start under the letters, stop and go, and leave a thin clear track.

## The scroll

The section stays in place. A finger writes the sentence, a sleeve wipes the window in three strokes, the steam grows back, and the next sentence follows. The last wipe leaves the street clear.

## The pointer

It wipes the glass. The steam slowly comes back. The street shifts a little with the mouse.

## Accessibility

The sentences are a real heading. With `prefers-reduced-motion`, show all of them on one still window.

## Performance

At most 2 million pixels. Keep what was wiped in a texture of half size. Stop when off screen or hidden. Release everything on unmount.

## Props

`lines`, `text`, `action`, `photo` (`src`, `srcSet`, `alt`, `focus`), `length`, `className`, `style`.

## Done when

- People draw a face on it.
- Every sentence can be read at a glance.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
