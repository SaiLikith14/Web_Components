# Long Zoom scroll story

Build a full-screen scroll story in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Six real photographs become a single camera move: from the whole Earth down to a cup of coffee. Write the drawing in raw WebGL 2.

## Creative direction

A film opening, not a slide show. The first picture is the Earth on black. The last is a cup on black, seen from above, with the same size in the same place. Everything between is one fall: cloud over mountains, planted rows around a hill, red cherries on a branch, roasted beans. The photographs carry all the colour. The type is warm white. No boxes, no panels, no progress dots.

## Layout

- A sticky stage of one screen in a section about eight screens high. The normal scroll bar drives it.
- Per scene two short lines in very large type: the first at the top left, the second at the bottom right, so the middle stays free for the dive. One sentence at the bottom left.
- At the bottom right a counter: 29,000 km, 11 km, 300 m, 60 cm, 2 cm, 0 m. Interpolate it on a logarithmic scale and choose the unit that reads best.
- Brand and one link at the top throughout. The last scene adds a button and a note.

## Typography

Gilda Display, 9.4vw, line height 0.94, tight tracking. Albert Sans at 20px for sentences.

## The fall

- Photo n fills the screen at time n and grows sixfold until time n + 1. The next photo grows from a sixth to full size meanwhile, centred. The point of interest of the outer photo drifts to the middle as it grows. Both turn very slightly.
- The next photo appears through a torn, cloudy hole: a radial mask in its own coordinates, roughened with fractal noise, that opens wide only as it reaches full size. Never show a straight edge.
- While the outer photo is enlarged beyond its sharpness, let it sink into a mist of its own average colour, from a high mip level.
- Radial blur in seven samples, by scroll speed, with noise to hide the steps.
- Between scenes ease the scroll position so that each scene rests for a moment, and smooth it over about 150 ms.
- Words hang in the same space: they arrive slightly small, and grow and move outwards as you pass.
- Light the Earth from the upper left and add a thin atmosphere. Let steam rise from the cup.
- Finish with a soft vignette, darker corners behind the text, and fine grain.

## Always alive

On load the Earth flies in from a point among streaking stars, and the letters rise one by one. At rest nothing freezes: the globe turns, clouds stream and drift, cloud shadows cross the hill, leaves stir, embers flicker and smoke rises over the beans, the coffee turns in its cup. The pointer shifts the view slightly. Between scenes letters scatter past the viewer and dust streaks outwards with scroll speed.

## Accessibility

Real headings, text and links in the page; all of it stays readable for screen readers; tabbing to a link scrolls to its scene. With `prefers-reduced-motion` and without JavaScript, show the scenes one below the other as full photographs with their text. Without WebGL, use CSS opacity and scale on the same images.

## Performance

At most 3.4 million pixels. Two textures at a time, uploaded as photos arrive, with responsive sources. Stop when off screen or hidden. Keep scroll values out of React state.

## Props

`scenes` (`src`, `srcSet`, `alt`, `words`, `text`, `distance`, `focus`, `disc`, `air`, `life`), `brand`, `shortcut`, `action`, `hint`, `pace`, `depth`, `locale`, `ink`, `className`, `style`.

## Done when

- The whole way down looks like one move, in both directions and at any scroll speed.
- The cup lands exactly where the Earth was.
- All type is readable on every photo, from 320px to 1920px.
- The console is clean.
