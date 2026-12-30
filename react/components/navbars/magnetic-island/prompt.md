# Magnetic Island navigation

Build a floating navigation bar in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The bar is a drop of liquid with surface tension. It should feel physical and calm: it answers the pointer, but the words never move and are always easy to press.

## Creative direction

A cream drop floating over a photograph of the sea, with dark petrol text and one yellow drop that marks where you are. No glass effect, no gradient, no border. The shape does all the talking.

## Layout

- A bar 64px high, centred at the top of the window: name, four items, and 18px beside it a round bead with the bag.
- Items with links open a menu inside the same shape: the bar grows wider and downwards, and the bead is pushed aside. Links on the left with a short note under each, one picture on the right. Without a picture the links stand in columns.
- Under 760px of the bar's own width (container query): name and a Menu button in the bar, the bead beside it. The menu opens as one sheet in the same drop, with large items and their links under them.

## Typography and colour

Gabarito. Items 17px 600, name 22px 800, links 24px 700 with 16px notes. Skin `#fffdf5`, ink `#0d2b2e`, accent `#ffcf24`, all props. A soft shadow under the liquid.

## The liquid

- Draw the bar as one SVG path of 88 points on a rounded box. Every point is a spring that moves only along its outward direction and is tied to its two neighbours, so a disturbance runs along the edge as a wave.
- The pointer is a magnet with a reach of about 62px: outside the bar the nearest edge stretches towards it by up to 20px, inside the bar the edge above and below swells by 5px.
- Width and height of the box are springs as well, the width a little faster. Fast growth shakes the points slightly.
- Put the bar and the bead in a group with a goo filter (blur 7, then steepen the alpha). When the pointer comes near the gap, the bead moves 13px closer, so that a neck forms and the two become one. Leave the text outside the filter.
- The yellow drop has a separate spring for its left and right side. The side in front is stiffer, so the drop stretches as it runs and gets thinner with speed.
- When the count on the bead goes up, the bead swells and springs back, and the edge beside it shivers.

## Interaction

- Mouse: open after 130ms of rest, switch between menus after 60ms, close 260ms after leaving. A click after hovering keeps the menu open.
- Clip the links to the current size of the liquid, so they never show outside it. Fade them in after 90ms.
- Press outside or Escape closes. Escape returns the focus to the button.
- Touch: press to open, press again to close.

## Accessibility

A `header` with a `nav`, lists, real links and buttons with `aria-expanded` and `aria-controls`. The links of a menu come right after its button in the tab order, and closed menus are `inert`. `aria-current` on the current page. Press targets at least 48px. Focus outline in ink. With `prefers-reduced-motion` the shape never wobbles and the menu opens at once. Before the script runs, a plain CSS bar shows.

## Performance

Keep springs outside React state and write to the SVG directly. Advance the simulation in steps of 1/120 second and draw once per frame. Stop when every spring rests. Keep the filter region as small as the shape.

## Props

`brand`, `brandHref`, `items` (`label`, `href`, `links`, `picture`, `current`), `action` (`label`, `icon`, `href`, `onClick`, `badge`), `skin`, `ink`, `accent`, `magnet`, `bounce`, `menuLabel`, `className`, `style`.

## Integration

Scope all CSS under one class. Mark the file `'use client'` for Next.js. Replace links with your router's link component if you need client navigation, and close the menu on navigation.

## Done when

- The edge follows the pointer smoothly, and the bead joins with a visible neck.
- Opening, switching and closing never shows a link outside the liquid.
- Everything works by keyboard alone and by touch at 320px.
- Nothing runs while nobody touches it, and the console is clean.
