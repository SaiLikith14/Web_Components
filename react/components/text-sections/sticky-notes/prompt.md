# Sticky Notes section

Build a text section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Sticky notes cover the whole view, and the wind blows them away while you scroll. Write the notes in raw WebGL 2, on a transparent canvas over a real photo and real text.

## Creative direction

From noise to quiet. First a wall of loud paper in yellow, pink, blue, green and orange. Then a green hill under a wide blue sky that everyone knows from an old computer screen.

## Copy

- Across the notes: "So much to do".
- Behind them: "It can all wait", and "The hills have no deadline. Go outside, the notes will be here on Monday."
- Small notes with small worries: "Who is Greg?", "Update the update". The one that stays: "Call mum".

## Typography

Permanent Marker for everything on the notes. Wix Madefor Display, 800, up to 13vw, for the sentence in the sky.

## The notes

- Enough of them, in rows with some disorder, that nothing of the photo shows.
- The big sentence is written over the notes as they hang, so each one carries its piece away.
- Each note is glued at the top. It bends in the wind, peels from the bottom, curls, lets go, turns, and flies past the camera to the right.
- Its shadow gets softer and weaker as it lifts. The back is a little darker.

## Motion

- When the section comes into view, the notes land one after another within about a second and a half.
- The scroll sends them off, mostly from left to right, the top ones first. Scrolling back brings them home.
- They lift under the pointer, and a light wind runs over them at rest.

## Accessibility

One real `h2` with both sentences. The canvas is hidden from screen readers. With `prefers-reduced-motion`, show the view, both sentences and the last note.

## Performance

One draw call for all notes and shadows, at most 2.6 million pixels. Stop when off screen or hidden. Release everything on unmount.

## Props

`before`, `after`, `text`, `notes`, `last`, `photo` (`src`, `srcSet`, `alt`, `position`), `colors`, `length`, `className`, `style`.

## Done when

- The last note makes someone pick up the phone.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
