# Window Seat opening screen

Build a full-screen hero in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Draw it in raw WebGL 2 from two real photographs: a bay with one small red house under a misty mountain, and the view from a dark kitchen through a window with red striped curtains.

## Creative direction

Quiet, northern, weathered. The photographs carry the page. One colour of our own: the barn red of the house, used for giant words. A white painted window frame is the only object. No cards, no badges, no gradients behind text.

## Layout

- The outside photo fills the screen, anchored at the bottom so that the water takes the lowest quarter.
- "Far" at the top right in the sky, 22vw, standing behind the ridge of the mountain so that the slope covers its foot. "from everything" lies across the water, 14.4vw. Together they are one h1.
- A short text in white over the dark slope at the left. A window, 17vw wide, a little left of the middle, with the label "Look inside".
- On phones: "Far" in front of the mountain, the two water words on two lines, the window at the right.

## Typography

Familjen Grotesk Bold, tracking -0.055em for the giant words.

## Motion

- On load there is only pale mist. It thins from the middle, the camera settles back, "Far" rises from behind the mountain and the water words calm down from broken ripples.
- At rest: clouds pour over the ridge and veil the word, light wanders over the rock, the sea swells and glints, the water words bend with it, smoke rises from the chimney, a light flickers in the house, rain runs down the small window. The pointer moves near and far layers by different amounts.
- On scroll the window grows from its place to the whole screen, its frame passing out of view, while the bay comes closer, "Far" lifts away and the water words break up. When it is nearly full the lamp flickers on and warms the room. Then the closing line rises.

## How

Rasterise a mask from two lists of points, the skyline and the shore. Let the browser lay out the words, copy them to a canvas texture at the same place, and bend that texture in the shader. Smooth the scroll progress over about 150 ms. Do not take scrolling over.

## Accessibility

Real h1, h2, links and photo descriptions in the page. Tabbing to the button inside scrolls there, tabbing back returns. With `prefers-reduced-motion`, without JavaScript and without WebGL, show the two photographs below each other with all their text.

## Performance

At most 3.2 million pixels, one draw call, asleep when off screen or hidden. No scroll values in React state. Release the WebGL context on unmount.

## Done when

- The first word clearly stands behind the mountain and both parts read at once.
- The way in is one movement, forwards and backwards.
- It holds from 320px to 1920px with a clean console.
