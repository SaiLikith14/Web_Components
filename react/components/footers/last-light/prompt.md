# Last Light footer

Build a full-screen footer in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. It ends the page on one photograph of a lighthouse at dusk, drawn in raw WebGL 2.

## Creative direction

The last picture of a film. Deep blue sea and sky, one warm light. The hotel's name stands on the horizon like a row of buildings, half lost in the dark until the beam finds it.

## Layout

- The photo fills the screen. Its horizon falls at 35% of the height, the tower left of the middle.
- The name stands with its feet on the horizon, from the tower to the right margin.
- Over the dark rocks: a line and a button at the left, two groups of links at the right. Below them a small line and the light switch.
- On phones the tower moves to the left edge and the links go below the button.

## Typography

League Gothic in capitals for the name, up to 40% of the height. Albert Sans for everything else.

## Light

- Entering the screen turns dusk into night. Stars come out and the lamp flickers on.
- Each letter rises straight out of the water, one after another, and is mirrored in the waves.
- The beam is seen in drifting mist. It lights letters, sparkles on the sea and shows the rocks. Letters stay warm for about a second after it has passed.
- Clouds drift and water moves. Stone stands still.

## Interaction

Left alone, the beam turns as a real one does, with a flash when it faces the viewer. A pointer takes hold of it. The focused link gets the beam with the keyboard. A real button puts the light out and on again.

## Accessibility

A `<footer>` with real headings, lists and links. All text is readable without the beam. With `prefers-reduced-motion`, without JavaScript and without WebGL, show the photo and the name without movement.

## Performance

At most 2.6 million pixels, one draw call, asleep when off screen or hidden. No pointer values in React state. Release the context on unmount.

## Done when

- The name is readable at every moment once it has risen.
- The light seems to come from the lamp in the photo.
- It holds from 320px to 1920px with a clean console.
