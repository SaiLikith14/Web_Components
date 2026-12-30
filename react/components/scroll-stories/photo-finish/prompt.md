# Photo Finish scroll story

Build a full-screen scroll story in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A giant question becomes two answers, and the two answers become one. Use four real photographs and raw WebGL 2.

## Creative direction

The language of athletics: painted lanes, slanted heavy numerals, the smeared strips of a finish line camera. Four strong pictures with their own colour each: a bright blue track, black shadows of runners on pink ground, a road at dusk, yellow shoes and red socks against a pale teal sky. White type, and yellow for the last word.

## The three moments

1. "How fast / are you?" fills the screen on the blue track, two lines, 33vw.
2. The screen is cut into nine horizontal lanes. Pink lanes come in from the left with "Faster", road lanes from the right with "further". Every lane starts at its own time and runs at its own speed, with a slanted front. They meet in the middle in a jagged edge. A white disc with "or" spins into place.
3. The lanes pull apart again, some early, some late, and uncover the runner in full stride. "Both." arrives lane by lane. A short text and a slanted yellow button follow.

On tall screens the two answers are above each other and still arrive from left and right.

## Typography

Sofia Sans Extra Condensed Black Italic for the giant words. Sofia Sans for text.

## Motion

- On load the track itself arrives in lanes out of the dark.
- A moving lane is a long exposure: average nine samples along it, wider with speed.
- At rest: the words never line up quite, a nudge runs down the lanes now and then, a cloud shadow crosses the track, the runners overtake each other, the road keeps coming towards the viewer, the ground rushes under the last runner.
- A pointer that crosses a lane pushes it. The lane springs back.

## How

Let the browser lay out the words, copy them into one canvas texture with one colour channel per moment, and let the shader cut photos and words together. Smooth the scroll progress over about 150 ms. Do not take scrolling over.

## Accessibility

Real heading, texts, link and photo descriptions in the page. Tabbing to the button scrolls to the end. With `prefers-reduced-motion`, without JavaScript and without WebGL, show the three pictures below each other with all their words.

## Performance

At most 2.8 million pixels, one draw call, one sample per pixel where nothing moves. Asleep when off screen or hidden. No scroll values in React state. Release the context on unmount.

## Done when

- Every resting moment reads at once, and every moment between them looks like a photograph.
- It plays backwards as well as forwards.
- It holds from 320px to 1920px with a clean console.
