# Full Deck hero

Build a hero for a weekend travel club in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Thirteen photo cards lie in a ribbon on a green table, and people pick one. Write the drawing in raw WebGL 2.

## Creative direction

A card table under one warm lamp. Deep green felt (`#12704a`), the heading printed on it in pale gold (`#f5e3a8`) like on a casino table, white cards with full photos, red backs (`#c5201c`). The names are dry and honest: "Bunk beds, good soup".

## Layout

- The heading runs along a curve near the top.
- The cards lie in a ribbon on the same curve, each one covering most of the last, with its number in the corner.
- The chosen card lies large in front of the ribbon and never covers the heading.
- Bottom left: name, one line, price. Bottom right: "Let the deck decide" and "Book this one".

## Typography

Bevan for the heading, the names and the corners. Plus Jakarta Sans for the rest, 19px or more.

## The cards

- Real objects: they bend a little, throw a soft shadow that grows as they rise, darken the neighbour they lie on, and catch the lamp when they turn.
- The backs have a classic lattice with a round flower.

## Motion

- On arrival the deck slides in and is spread in one sweep.
- Pointing at a card pushes it up. Choosing it makes it fly to the front.
- "Let the deck decide" turns all cards over in a wave, pulls one out, turns it round, and turns the others back. The name only changes when the card shows.
- At rest, a small swell runs through the ribbon now and then.

## Accessibility

A real heading, and a group of radio buttons for the cards. With `prefers-reduced-motion`, choosing works without movement.

## Performance

At most 2.6 million pixels. Upload one photo a frame. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `cards` (`name`, `text`, `corner`, `src`, `alt`), `action`, `surprise`, `colors`, `onPick`, `className`, `style`.

## Done when

- People press "Let the deck decide" more than once.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
