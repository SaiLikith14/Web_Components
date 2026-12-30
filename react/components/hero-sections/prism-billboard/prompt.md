# Prism Billboard hero

Build a hero for a wild park in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The screen is a roadside billboard made of three-sided slats that turn from one picture to the next. Write the drawing in raw WebGL 2.

## Creative direction

Loud and simple, like a good poster. One animal, one word, one colour: a tiger and STRIPES in yellow, a flamingo and PINK in white, a lorikeet and LOUD in lemon.

## Layout

- The board fills the screen from edge to edge. The word is part of the print and as wide as the board.
- Below it a dark steel strip with the heading, one sentence, three buttons for the pictures, pause, and one yellow button.
- On phones the strip has four rows.

## Typography

Bungee for the words and the heading. Saira for the rest, 17px or more.

## The slats

- Real prisms: a triangle seen from above, three printed sides, turning around their own middle. Find for every pixel which side of which slat it sees.
- Thin steel edges, dark gaps, slightly different light on each.
- Light comes from one side. A side that turns gets darker, and flashes once when it meets the sun.

## Motion

- At the start all slats stand between two pictures, then they close from left to right.
- Every five and a half seconds a wave turns them by a third, with a small mechanical bounce at the end.
- Slats near the pointer turn towards it. A click starts the wave there.

## Accessibility

A real `h1`, text alternatives for the pictures, buttons that say which picture is shown, and a pause button. With `prefers-reduced-motion`, no clock and no turning.

## Performance

At most 2.4 million pixels, one draw call, and no drawing at all while nothing moves. Release everything on unmount.

## Props

`title`, `text`, `action`, `pictures` (`word`, `src`, `alt`, `focus`, `color`), `seconds`, `slat`, `className`, `style`.

## Done when

- You wait for the third picture.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
