# Snowed In hero

Build a hero for a remote cabin in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Snow falls and piles up on the letters of the heading. Write the drawing in raw WebGL 2.

## Creative direction

A cold blue night around one warm house. Fat orange red letters (`#f0502a`) stand in the snow in the foreground like a wooden sign. The text is dry: "No road, no signal, no visitors. Breakfast is at nine."

## Layout

- The photo fills the screen, with the cabin above the middle.
- The heading runs across the full width at the bottom, its feet sunk in the snow.
- Top left: one sentence. Top right: one button.
- On phones the heading takes two lines.

## Typography

Ultra at 14vw. Source Sans 3, 22px or more.

## The snow

- Draw the heading in a canvas where the page has it, and find every upper edge, also inside the letters.
- Snow grows on each edge as a soft dome that hangs over the front a little. Steep edges hold less, sheltered ones too.
- Brushing with the pointer takes it off and throws lumps that fall in front of the letters. Then it slowly grows back.
- Every few seconds some slides off by itself. Fast scrolling shakes more loose.
- The letters have depth, frost near the ground, warm light on their upper edges, and a shadow away from the cabin.
- Four curtains of flakes, two behind the letters and two in front. A fast pointer makes wind.

## At rest

The light in the windows flickers like a fire.

## Accessibility

A real `h1`, a text alternative for the photo and a real link. With `prefers-reduced-motion`, show the snow lying still.

## Performance

At most 2.4 million pixels. Four rows of heights, one column per pixel. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `text`, `action`, `photo` (`src`, `srcSet`, `alt`, `focus`), `letters`, `snow`, `className`, `style`.

## Done when

- People clean the whole heading and then wait for the snow to come back.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
