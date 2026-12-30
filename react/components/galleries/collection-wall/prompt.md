# Collection Wall section

Build a scrolling wall of portraits in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A rescue shelter shows twelve dogs. A tennis ball bounces across the wall, and all the dogs turn their heads to follow it. Write the drawing in raw WebGL 2.

## Creative direction

Studio portraits on plain, strong backdrops: mustard, teal, red, blush, black, orange, white, green, pink, sky. The tiles touch each other, so the backdrops become blocks of colour. No gaps, no rounded corners, no shadows on tiles. Behind them a pale lilac page (`#ece6ff`) with very dark plum type (`#2b1020`).

## Layout

- The section is taller than the screen and its stage stays in place while the page scrolls.
- First the heading in two huge lines, a sentence and one button. The columns look in from below at different heights.
- Four columns on wide screens, three on tablets, two on phones. Tiles have different heights.
- While you scroll, each column travels its own distance, so each has its own speed. They cover the heading and all end flush with the bottom of the screen.
- Each tile has the name in big type on the backdrop above the head, one short sentence, and the photo to the edges. Scale and place each photo from the position of its face so that heads have a similar size and never cover the text. Stretch the plain backdrop upwards where the photo is too short.

## Typography

Bagel Fat One for the heading (up to 10.4vw, line height 0.92) and the names (a quarter of the tile's width). Nunito Sans at 600 and 800 for the rest.

## The heads

- Bend each photo in a shader: a dome over the face shifts towards the ball, a smaller dome on the nose shifts further, and the whole head rolls a little around the neck. The backdrop and the body stay still.
- Every head follows on its own spring, some quick and some lazy.
- The one under the pointer tilts its head to the side, comes closer and shows a "Meet Moose" label.
- Bodies breathe.

## The ball

A shaded sphere with yellow felt, a white seam and a soft shadow on the wall. It really rolls. It falls, bounces for ever and changes shape when it hits an edge. It comes to the mouse on a spring and falls again when the mouse rests. A tap throws it, and scrolling kicks it.

## Accessibility

A real heading, a list, and one link with a sub-heading for each tile. Keyboard focus brings a tile into view. With `prefers-reduced-motion`, without JavaScript and without WebGL, show a normal grid with each name above its photo.

## Performance

One canvas, at most 3 million pixels. Upload one photo a frame, draw only tiles on the screen, stop when off screen or hidden. Keep pointer and scroll values out of React state. Release everything on unmount.

## Props

`title`, `text`, `action`, `items` (`name`, `detail`, `href`, `src`, `srcSet`, `alt`, `ground`, `ink`, `face`, `nose`), `meet`, `length`, `turn`, `className`, `style`.

## Done when

- The heads look as if they turn, not as if they slide.
- No head covers a name or a sentence, from 320px to 1920px.
- It runs at 60 frames a second.
- The console is clean.
