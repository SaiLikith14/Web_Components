# Morning Mist hero

Build a scroll-driven hero in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A castle is hidden in morning fog, and scrolling uncovers it. Use one photo and one raw WebGL 2 shader.

## Creative direction

The first minutes of a day in a valley. Cold blue grey, then warm lamps, then sand and rose. Quiet, slow, big.

## Copy

"At six, the valley is gone." Then "By seven, somebody lights the lamps." Then the name "Castle Morrow" with "Twelve rooms above the fog. Breakfast when it lifts." and the button "Stay a night".

## Typography

Bellefair for the name (up to 336px, across the whole width) and the sentences. Alata for text and button, 22px.

## Layout

The photo fills the screen and stays in place. Sentences in the middle, the name in the upper half behind the towers, text and button at the bottom. On phones the sky above the photo is made of fog.

## The picture

- Split the photo in two layers along the upper edge of the castle. The name stands between them, and the tower covers part of its letters.
- Two layers of drifting fog from warped noise, one behind the castle and one in front. The one in front is thicker near the ground.
- Find the lamps by their warm colour and keep them dark at the start.

## Motion

- Scrolling makes the fog thinner until it tears open. The castle comes a little closer.
- The lamps go on one by one with a short flicker, then the light turns from blue to warm and the name rises.
- The fog always moves with the wind. The pointer wipes it away for a moment.

## Accessibility

A real `h1`. The button can be focused only when it is visible. With `prefers-reduced-motion`, the fog does not move and the lamps do not flicker.

## Performance

At most 1.9 million pixels, 60 frames a second. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `lines`, `action`, `photo` (`src`, `focus`, `outline`), `fog`, `length`, `className`, `style`.

## Done when

- The first screen makes people want to see what is behind the fog.
- It works from 320px to 1920px, and the console is clean.
