# Night Drive product section

Build a product section for a headlamp in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The visitor drives along a forest road at night, and scrolling switches the lamp between low beam, high beam and fog light. Write the scene in one raw WebGL 2 shader.

## Creative direction

Quiet and a little tense. Blue-black mountains, wet-looking asphalt, warm white light. Everything you can read about the lamp you can also see on the road.

## Copy

"See the bend before it comes". Three settings: Town, 45 m. Forest, 180 m. Fog, 15 m. One or two sentences each.

## Typography

Oxanium 700 for the heading (up to 112px) and the range (up to 176px). Sarabun for the text, 21px.

## The scene

- A daytime photo of a straight road becomes night in the shader: less colour, more blue, very dark.
- Estimate the distance of each point from its place in the photo: the road from its height, trees from how far they are to the side, mountains and sky as very far.
- Low beam ends in a clear line that rises to the right. High beam is a round spot with a long throw. Fog light is low and wide, and grey fog swallows the rest.
- White posts with reflectors, white on the left and orange on the right, that flash when light hits them. Dust in the beam.
- At the bottom a black leather dashboard with a seam. The range, the text and the switches stand on it.

## Motion

- The lamp flickers on when the section opens.
- The road comes towards you all the time, faster in high beam, slowly in fog.
- The number counts to the next range.
- The beam follows the pointer a little.

## Accessibility

A real heading, a list with all three settings, real buttons with a pressed state, and one that stops the drive. With `prefers-reduced-motion`, a still road, no long scroll, and the light changes at once.

## Performance

At most 1.7 million pixels, one draw call. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `beams` (`kind`, `name`, `reach`, `text`), `unit`, `action`, `light`, `road`, `horizon`, `length`, `className`, `style`.

## Done when

- You slow down in the fog.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
