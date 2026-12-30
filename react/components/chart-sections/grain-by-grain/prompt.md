# Grain by Grain comparison section

Build a full-screen comparison chart in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The two lines of the chart are the crests of two sand dunes. Draw them in raw WebGL 2 with one real photograph of rippled sand.

## Creative direction

A desert at the end of the day. Deep blue above, apricot at the horizon, one white sun. It should look like a landscape first and like a chart a second later. No grid, no box, no legend: the numbers and labels stand in the sky.

## Layout

- The dunes fill the lower part from edge to edge. The first step is at the left edge, the last at 86% of the width.
- In the sky at the left: a short title, the first number at 13.6vw with its label, and the second at 4.4vw with its label.
- At the bottom: a slider with the current step, one button, and a note on where the figures come from.
- On phones the chart takes the middle and the button goes below the slider.

## Typography

Epilogue Bold with tight tracking and tabular digits. Medium for the title.

## The dunes

- Up to the current step the crest follows the data, on one scale from zero for both. After it, sand falls away on a straight steep side.
- Lay the photo along the crest, so that its ripples follow the curve like contour lines.
- The higher dune stands behind in warm sun, with a bright rim. The other stands in front in shade. The border between the sunny and the steep side winds down from the crest in an S.
- The ripples creep, cloud shadows pass over the sunny side, sand slides on the steep side.
- Wind blows grains off both crests, stronger while the visitor scrolls. The sun sits just behind the higher crest and travels with it.

## Interaction

Scrolling moves the steps, smoothed over about 150 ms. The slider and the page are one: moving the slider scrolls the page. A pointer over the sand shows a line of light and both values at that step.

## Accessibility

The slider is a native range input whose spoken value holds the step and both values. With `prefers-reduced-motion`, without JavaScript and without WebGL, show a simple drawing of both lines and the final numbers.

## Performance

At most 2.6 million pixels, one draw call, asleep when off screen or hidden. Write numbers to the page directly, not through React state. Release the context on unmount.

## Done when

- The heights are true to the data at every step.
- A still picture could be taken for a photograph of a desert.
- It holds from 320px to 1920px with a clean console.
