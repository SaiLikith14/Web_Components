# Pin Badges gallery

Build a photo wall in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Nine portraits of dogs are printed on tin badges, pinned on white fur. Write the drawing in raw WebGL 2.

## Creative direction

The lapel of somebody who loves dogs too much. Real white fur, nine glossy badges in loud studio colours, and very fat dark purple type (`#2b1230`) in the middle. Dry one-line introductions.

## Layout

- The heading stands in the middle with one line below it. The badges lie around it in different sizes, and some are cut by the edge.
- On phones the heading takes two lines, with the badges above and below.

## Typography

Rubik Black for the heading, very large and tight. DM Sans for the line below, 20px or more.

## The badges

- Domes with a rolled edge. A window with two panes shines in the lacquer and moves with the pointer and with the badge.
- The back is bare metal with a pin.
- They press the fur down, cast a soft shadow, and a few hairs lie on the edge.

## Motion

- On load the badges slide in from outside, one after another.
- Drag one and it pushes the others away. Drop it and it stays there. Throw it and it slides on.
- A click spins it once around. Touching it shows its name and one sentence below the heading.
- Scrolling the page shakes the wall. At rest the badges tilt a little.
- Badges never cover the text for long.

## Accessibility

A list of buttons with names. The line below the heading is a polite live region. With `prefers-reduced-motion`, nothing moves and the names still show.

## Performance

One full-screen triangle, at most 2.4 million pixels. Crop each photo once, one per frame. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `action`, `badges` (`src`, `alt`, `name`, `text`, `crop`), `ground`, `color`, `className`, `style`.

## Done when

- You want to pin one on your jacket.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
