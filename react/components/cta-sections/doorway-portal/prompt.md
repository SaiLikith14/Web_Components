# Doorway Portal call to action

Build a full-screen call to action in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The word OUTSIDE fills a dark room, and its letter I is a real door that stands ajar on a sunlit meadow. The visitor can walk through it. Write the drawing in raw WebGL 2.

## Creative direction

Late in the day in an unlit room: cocoa plaster `#3d2417`, dark floorboards, letters painted on the wall in cream `#f6e9d2`. The only light comes through the door. Outside: tall backlit grass, poppies, two rows of hazy hills, a low sun in a sky from peach to blue-green. The contrast between the two places is the whole message.

## Layout

- The word runs from margin to margin in League Gothic at its narrowest width. Its letters stand on the line where the wall meets the floor.
- The door is a panelled door in the colour of the letters, exactly as high as they are, with a dark frame and a brass knob.
- On the floor: one line of text at the left, a plain link and a cream button at the right. The light falls between them.
- Under 760px, and on upright tablets, the word breaks into two lines, and the text and buttons stand below.
- On the other side: a title, one line, a dark green button and a link back, in the sky at the top left.

## The view

- The wall is a fixed window: move the eye with the pointer and use an off-centre projection, so that the wall and letters stay still while the world behind the door shifts.
- Measure the door from the layout and place the 3D door there. The letters stay real text.
- Draw outside first, only within the door opening: sky, then the door leaf, then about 30,000 blades of grass and 1,500 flowers, all placed from their instance number. Blades bend in gusts that travel over the field, and glow when they stand against the sun. A trodden path leads to the horizon.
- Then draw the wall and floor in one full-screen shader. For every point on the floor, follow the sunlight back through the door: it is lit if the ray passes the opening and the open leaf does not block it. Soften the edge with distance and let the grass flicker in it. Warm light glows around the opening.

## Interaction

- The door sways a little, opens further when the pointer comes near, and wide when the door or button is pointed at.
- Pressing walks through in about 2.7 seconds: the door swings open, the text fades, the eye moves forward with small steps, and the letters grow with the wall and pass by. Then the inside text appears. Walking back runs the same way in reverse.

## Accessibility

The word is a heading with the plain word for screen readers. Everything that is out of sight is `inert`, the focus moves to the title inside and returns to the button, and Escape goes back. A plain link gives the same offer without the walk. With `prefers-reduced-motion` nothing moves and the scene changes at once. Without WebGL the opening shows a gradient view and all buttons work.

## Performance

At most 1.6 device pixels and about 3 million pixels in total. Stop when off screen or hidden. If frames take longer than 30 ms, lower the resolution and the number of blades. Release the context on unmount.

## Props

`word`, `label`, `lead`, `enter`, `back`, `skip`, `inside`, `children`, `onEnter`, `room`, `paint`, `wind`, `className`, `style`.

## Done when

- The word reads as OUTSIDE at first sight, from 320px to 1920px.
- The door stays exactly in its place between the letters while the pointer moves and while the window is resized.
- There is no jump when passing through the door.
- Everything works by keyboard alone, and the console is clean.
