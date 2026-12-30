# Canal Hours feature section

Build a full-screen scroll section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. One photograph of old canal houses in evening sun goes through a whole day. Draw it in raw WebGL 2.

## Creative direction

A long, patient camera on a fixed tripod. The street does not move, its light does. The photograph fills the screen. Over it stand only a giant thin clock in the sky, one short line, and one or two sentences. White type; lamp yellow appears only in the windows and on the button.

## Layout

- Photo to every edge, anchored at the bottom so that the canal is the ground for the text.
- Clock at the top right, light weight, 22.5vw, tabular digits.
- At the bottom left the line for this hour, 7.4vw. At the bottom right a short text, and at the end a button.
- On phones the clock is at the top left and 41vw, and the view walks along the street with the scroll.

## Typography

Jost: Light for the clock, Regular for lines, SemiBold for the button.

## The day

Four moments: 07:00, 17:24, 20:18, 23:12. The scroll rests at each, and between them the clock runs through every minute.

- Morning: cool light, mist drifting over the water.
- Afternoon: clouds pass over the bricks. Then gold.
- Evening: a hard shadow climbs from the quay to the roofs, a house at a time. The sky turns from orange at the roofs to violet above.
- Night: walls sink to dark blue but keep their brick. Stars, and a moon that rises beside the tower with a path on the water.
- Windows: about 150, each with its own time to switch on, own lamp colour and own side of the room for the lamp. One in ten flickers blue like a television. Each has a glow on the bricks and a long broken reflection in the canal.

On load it is still night: the lamps go off, the sky turns pale, and the clock stops at seven.

## How

Mark the roofline and the grid of windows as numbers. Rasterise the sky as a mask. Paint lit windows into a small canvas, only when one changes, and read it at a blurred level for glow and reflection. Grade the photo per hour in the shader. Ripple the water by sampling with noise that gets finer towards the quay.

## Interaction

The window nearest to the pointer lights up, at any hour. Lines change word by word behind a mask, upwards when going forward and back again when going back.

## Accessibility

Every moment is a real heading with its text in the page. With `prefers-reduced-motion`, without JavaScript and without WebGL, show the photo and below it all moments with their hours. The clock is hidden from screen readers.

## Performance

At most 2.8 million pixels, one draw call, asleep when off screen or hidden. No scroll values in React state. Release the context on unmount.

## Done when

- It could be a time-lapse film, in both directions.
- The clock and all lines are readable at every hour.
- It holds from 320px to 1920px with a clean console.
