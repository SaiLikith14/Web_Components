# Loud Bird opening

Build the opening screen of a radio station in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The word LOUD fills the wall, a real parrot stands in front of it and calls, and the sound shakes the letters. Write the drawing in raw WebGL 2.

## Creative direction

A flat candy pink wall (`#ff8fc0`), cream letters (`#fff4e4`), and a rainbow lorikeet in full colour, huge, coming in from the lower left. The bird covers part of the letters and throws a soft shadow on them. When the letters shake, a red and a yellow echo show behind them. No gradients on the type, no cards.

## Layout

- The word spans the width of the screen at the top. The bird fills the left and the lower half, and its beak ends a little right of the middle.
- Lower right: one sentence, a dark button and a small line about who is on air.
- On tall screens: the word, then the text, then the bird below, looking right.

## Typography

Bowlby One for the word, as wide as the screen allows. Golos Text at 21px for the sentence and 16px or more for the rest.

## The bird

- Start from a photo with a plain black backdrop. Cut the backdrop away in the browser: flood in from the edges, then clear its colour out of the soft rim.
- The beak opens: turn the part below the beak line around its hinge as one piece, and show a dark throat that opens to the wall at the tip.
- The head turns to the pointer by bending the photo over a dome. Feathers tremble, more during a call.

## The sound

- Each call sends a ring out from the beak. A ring pushes the letters outwards and pulls them back, and leaves a pale trace on the wall. The two echoes are pushed further than the word.
- The bird calls in groups of three or four, by itself every few seconds, and at once on a click or a tap.
- Scrolling makes the word grow, brings the bird closer and makes the rings stronger.

## Accessibility

The word is the page's `h1`. The photo has a text alternative. With `prefers-reduced-motion`, draw one still picture of a call. Without WebGL, show the word and the photo on black.

## Performance

One full-screen pass, at most 3 million pixels. Cut the bird once. Stop when off screen or hidden. Keep pointer and scroll values out of React state. Release everything on unmount.

## Props

`word`, `text`, `action`, `note`, `photo` (`src`, `srcSet`, `alt`), `mouth`, `hinge`, `head`, `tolerance`, `colors`, `volume`, `className`, `style`.

## Done when

- The bird has no black fringe and looks as if it stood in the room.
- The open beak looks real.
- All small text is readable from 320px to 1920px, also during a call.
- It runs at 60 frames a second and the console is clean.
