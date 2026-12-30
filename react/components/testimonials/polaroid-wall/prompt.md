# Polaroid Wall testimonials

Build a testimonials section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Customer photos hang on a painted wall as instant prints. They must behave like real card on a real pin, and still be easy to read and use.

## Creative direction

Late afternoon in a small travel office. A rough olive wall `#59642f`, sun through a window with six panes, white prints with handwriting, brass drawing pins. The photos bring the colour. The heading is painted on the wall in cream `#f7f0d8`.

## Material

- Wall: a repeating tile of fractal noise lit from the upper left (SVG `feTurbulence` and `feDiffuseLighting`), multiplied with the paint colour. Over it a slanted, slightly blurred window of six panes in soft light. Keep the text in the shaded part.
- Print: 1 to 1.2, white edge, square photo, handwriting below. A separate blurred shadow that always falls to the lower right, however the print turns, and moves away when the print is lifted.
- Pin: a small brass ball with a highlight and its own shadow.

## Layout

Fills one screen. The heading, two lines of text, a cream button and an underlined text button stand top left. The prints fill the rest: try several numbers of rows, give each row prints in proportion to its free length beside the heading, and keep the arrangement with the largest prints. Shift and tilt each a little, the same way on every visit. Under 760px the heading comes first and the prints follow in two columns.

## Typography

Young Serif for the heading (5.4vw, tight) and the quotes, Nanum Pen Script for the captions.

## Physics

- A print is a rigid card that hangs from one point. Its centre of mass is pulled down, so a pin left of the middle makes it hang tilted. Moving the point sideways makes it swing.
- Grabbing moves the hanging point to the finger without a jump. The point follows the pointer on a stiff spring, the print lifts by 5% and the pin comes out.
- On release the print carries on with the speed of the hand, stays inside the wall, and is pinned at its top edge near where it was held. When the pin goes in, prints nearby get a small shake.
- Four small steps per frame. Stop when all prints rest.

## Reading a story

A press without dragging opens a modal `dialog`: the print flies from its place and grows to about 560px, with the quote large beside it, name and trip below, and a button "Pin it back". Closing flies it back to the same place and tilt. A second text button lines all prints up, or scatters them again.

## Accessibility

A list of real buttons with useful names. Arrow keys move a print, Enter opens it, Escape closes it and the focus returns. Touch: sideways picks up a print, up and down scrolls. With `prefers-reduced-motion` prints move without swinging and the dialog opens at once. Without JavaScript the prints stand in rows.

## Props

`title`, `lead`, `prints` (`src`, `alt`, `caption`, `quote`, `name`, `detail`, `focus`), `action`, `wall`, `chalk`, `gravity`, `tidyLabel`, `scatterLabel`, `closeLabel`, `className`, `style`.

## Done when

- No print covers the heading at the start, from 320px to 1920px.
- Dragging, throwing and dropping never jump.
- Everything works by keyboard alone, nothing runs at rest, and the console is clean.
