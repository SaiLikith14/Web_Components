# Spiral Stairs scroll story

Build a scroll story in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The visitor goes down an endless spiral staircase inside a lighthouse. Make it from a single photo, taken from the top, in one raw WebGL 2 shader.

## Creative direction

Old stone, a black rail, white balusters. Warm light at the top, cold blue light further down. A little dizzying, never sickening.

## Copy

"257 steps down to the star". Four short parts at certain steps, such as "Step 104: Oil came up by hand". At the bottom "You are down" with the button "Plan your climb".

## Typography

Staatliches for headings (up to 160px) and the counter. Mada for the text, 22px.

## Layout

The picture fills the screen and stays in place. The middle of the spiral is right of the centre. Texts stand at the bottom left on a dark gradient, the yellow step counter below them. On phones the spiral is in the upper half.

## The staircase

- Find out by how much the photo must be scaled and turned to fit onto itself. Repeat it inwards and outwards with soft seams.
- Five floors down, stop repeating and show the true middle of the photo with the star on the floor. Load that part in a higher resolution.
- Choose the texture level by hand, so that small and large parts stay sharp.

## Motion

- Scrolling moves down the stairs: the picture grows and turns at the same time. Fast scrolling adds a slight blur in that direction.
- A beam of light turns slowly over the stone and gets weaker with the depth.
- When the section opens, it arrives with a short move downwards.
- At the bottom the star stands upright.

## Accessibility

Real headings and paragraphs, and only the visible part can be focused. With `prefers-reduced-motion`, no turning, no beam and no blur.

## Performance

At most 2.4 million pixels, 60 frames a second. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `landings` (`step`, `title`, `text`), `steps`, `end`, `unit`, `length`, `className`, `style`.

## Done when

- Nobody finds the place where the photo repeats.
- It works from 320px to 1920px, and the console is clean.
