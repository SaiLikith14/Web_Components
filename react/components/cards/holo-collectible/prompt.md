# Holo Collectible card

Build a collectible card in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. It must feel like a real foil card in the hand: the window has actual depth, the foil splits light by physics rather than by a moving gradient, and the card has weight when you spin it.

## Creative direction

An invented insect, kept like a specimen behind glass. The card stock is nearly black, the shell of the beetle has one deep signature colour that runs into a second one at its edges, and the foil frame carries the rainbow. The background inside the window stays quiet, so the creature is always the brightest thing on the card.

## Layout

- Ratio 5 to 7, width of the parent up to 460px, all sizes in container units.
- A foil edge about 4% wide with wavy engraved lines. Inside it, dark stock.
- The window takes the upper 70%, with a thin foil line around it.
- Under it: the name on the left, the number on the right, then up to three facts in one row.
- The back: the same foil edge, a faint engraved rosette on dark stock, the name large at the top and the story at the bottom.

## Typography

Name in Bodoni Moda italic 500 at 9.4% of the card width, optical size held at 20 so that the hairlines survive. It shrinks for names over 17 letters. Everything else in Instrument Sans 500 and 600.

## Colour

Stock `#0b0c0d`, text `#f4f3ee`. The demo stands on celadon `#c3cdb6` with dark green ink `#1d241b`. Beetles: green to gold, copper to rose, crimson to violet.

## Rendering

- One WebGL 2 canvas between the two faces of a CSS 3D card. Real HTML text lies one pixel above it.
- The shader treats the card as a plane and moves the eye around it, computed from the current rotation. Rays through the window reach a back wall or side walls, so the parallax is true.
- The beetle is a distance field, mirrored left to right: wing cases with a seam and fine ribs, chest, head with eyes, forked horn, six jointed legs, antennae. March from in front of the card, so that the horn can cover the frame. Only parts in front of the card may do that.
- Shell: thin-film colour from the viewing angle, multiplied into a studio reflection, with a small hard highlight. Legs and horn are darker metal.
- Foil: a diffraction grating. For every point take the groove direction, the light and the eye, turn the path difference into wavelengths for five orders, and add up a small spectrum.
- Back wall: 180 fine rays with alternating groove angles, at low strength and lower saturation, with the shadow of the beetle on it.
- Varnish: two narrow, faint bands of light that slide over the whole card.

## Interaction

- Mouse: the card leans up to 24 degrees with a spring.
- Drag, also by touch: it follows the finger, keeps its speed on release, spins on and settles on the nearest side. A drag never counts as a press.
- Press, Enter or Space: turns over.
- When it first comes into view it sways for three seconds to show what it does.
- The shadow on the table narrows and shifts as the card turns.

## Accessibility

An `article` with a real heading and a definition list. One button covers the card, with a name and `aria-pressed`. The hidden side is hidden from screen readers. The canvas has a text alternative. `prefers-reduced-motion`: no tilt, no sway, the turn is immediate. `touch-action: pan-y`, so the page still scrolls. A visible focus outline outside the card.

## Performance

Keep angles and speeds outside React state. Stop the loop as soon as nothing moves, when the card is out of view or the tab is hidden. Create the canvas in the effect and release its context in the cleanup.

## Props

`name`, `number`, `facts`, `children`, `creature` (`hue`, `horn`, `girth`, `spots`), `image`, `alt`, `foil`, `depth`, `tilt`, `stock`, `onFlip`, `className`, `style`.

## Integration

Scope all CSS under one class. Mark the file `'use client'` for Next.js. Use `image` for your own artwork; bright parts of the picture pick up the foil.

## Done when

- The beetle visibly moves against the back wall when the card leans, and the horn overlaps the frame.
- Spinning, pressing and the keyboard all leave the card flat on one side.
- Text on both sides is sharp and readable, also with a long name.
- Three cards on one page use no processor time while nobody touches them.
