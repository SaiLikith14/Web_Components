# Night Road steps section

Build a scroll-driven section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A van drives along a real road at night and stops at every step of a process. Use one long-exposure photo of a road with light trails and one raw WebGL 2 shader.

## Creative direction

Vineyards under a blue night sky. Everything is quiet and dark until the headlights come. Warm light against cold blue.

## Copy

"Picked tonight, yours by morning". Steps: 21:00 Picked, 22:30 Packed, 02:00 Driven, 06:40 Delivered, each with one or two short sentences.

## Typography

Fahkwang Medium for headline (up to 116px) and step titles. Niramit for the rest, 19px, times in warm yellow.

## Layout

The photo fills the screen and stays in place. Headline in the sky, steps in a row along the bottom, each with a line that fills with light. Small signs with the time stand on the road. On phones the picture travels with the van and one step is shown at a time.

## The picture

- Mark the road with about 35 points and compute, for every place in the photo, the nearest point of the road and the distance to it.
- Ahead of the van, take the light out of the road and its edges. Behind it, show the photo as it is, with light running along the trails.
- Headlights are two small lamps, a pool of light in front and a cone that brightens what is really in the photo there.

## Motion

- Scrolling drives the van. It slows down at each stop and waits.
- Stars twinkle and light flows along the road even at rest.
- At the last stop the sky becomes warm at the horizon.

## Accessibility

A real heading and an ordered list. With `prefers-reduced-motion`, the road is lit, all steps are visible and the section has normal height.

## Performance

At most 2.4 million pixels, 60 frames a second. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `steps`, `photo` (`src`, `road`, `stops`), `length`, `className`, `style`.

## Done when

- It looks as if the photo itself is being driven through.
- It works from 320px to 1920px, and the console is clean.
