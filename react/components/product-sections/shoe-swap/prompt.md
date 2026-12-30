# Shoe Swap section

Build a scrolling product section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. One plain white sneaker changes into five materials: denim, roses, gold leather, tiger plush and foil. Write the drawing in raw WebGL 2.

## Creative direction

Pop and direct: one flat, bright wall colour for each version, near-black type, one huge shoe. Use a real photo of a white sneaker without any brand, and real photos of the materials. No cards and no gradients on the type.

## Layout

- The section is taller than the screen and its stage stays in place while the page scrolls.
- The shoe fills about 64% of the width, toe down, just above a floor with a soft shadow.
- Top left: a short heading. Top right: one black button.
- Bottom left: the name of the material, very large, with one sentence and the price below it.
- Bottom right: five round buttons filled with the materials.
- On phones the shoe takes the full width and the round buttons stand below the text.

## Typography

Krona One for the heading and the names, up to 10vw, tight. Be Vietnam Pro for the rest, 18px or more.

## The material

- Cut the shoe out of its photo with a list of points. Keep the sole and the laces out of the material; the sole has its own colour.
- Lay the material along the shoe. Bend it with the roundness of the shoe and with the seams.
- Shade it with the light and shadow of the photo, so every stitch stays visible.
- Shiny materials get highlights that move with the pointer. Fur and flowers stick out over the outline.

## Motion

- A slanted front runs across the whole screen: wall, name and shoe change exactly along it. On the shoe its edge is torn, following the new material.
- Meanwhile the shoe hops, tilts and lands, and its shadow gets softer and smaller.
- Each version rests for a while before the next front starts.
- At the start the shoe drops in and bounces.

## Accessibility

A list with real headings, texts and prices. The round buttons have names, a pressed state and visible focus. With `prefers-reduced-motion`, draw still pictures and let the buttons change the version at once.

## Performance

One full-screen pass, at most 2.6 million pixels. Upload one photo a frame. Stop when off screen or hidden. Keep pointer and scroll values out of React state. Release everything on unmount.

## Props

`title`, `action`, `shoe` (`src`, `alt`, `outline`, `sole`, `keep`), `versions` (`name`, `text`, `price`, `src`, `wall`, `sole`, `size`, `shine`, `fluff`), `length`, `className`, `style`.

## Done when

- Each version looks like a photo of a real shoe in that material.
- There are no specks along the front.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
