# Petrol Pump key figures

Build a section with three key figures in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The numbers stand on the rolling counters of an old petrol pump. Draw the counters in one raw WebGL 2 shader over a photo of worn paint.

## Creative direction

A bicycle workshop in a former petrol station. Mint green paint with rust, chrome, cream wheels, one red wheel. Honest and a little proud.

## Copy

"No petrol sold here since we took over". 48,210 punctures mended. 1,936 bikes saved from the skip. 27 years on the same corner. One short sentence below each.

## Typography

Antonio 700 in capitals for the heading (up to 80px), the labels and the digits. Public Sans for the text, 20px.

## Layout

The heading at the top. Three counters below each other, each about a fifth of the screen high, with the label on the right. On phones the label stands below.

## The counters

- Six wheels in each window. A wheel is a real cylinder: digits get flatter and darker towards the top and bottom, and the neighbours of the current digit peek in.
- Slightly dirty paper, dark slots between the wheels, a round chrome frame, a shadow from its upper edge, two streaks of light on the glass.
- Four screws hold the plate.

## Motion

- Count from zero, fast at first, then slower and slower. Rows start shortly after one another.
- A wheel only moves while the one to its right goes from nine to zero.
- Blur fast wheels in the direction they turn.
- The streaks on the glass follow the pointer. A button runs everything again.

## Accessibility

A description list with the real numbers. With `prefers-reduced-motion`, show the final numbers at once.

## Performance

At most 2.6 million pixels, one draw call, no drawing once the wheels stand still. Stop when off screen or hidden. Release everything on unmount.

## Props

`title`, `readings` (`value`, `wheels`, `label`, `text`), `again`, `metal`, `wheels`, `seconds`, `className`, `style`.

## Done when

- You want to press the button a second time.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
