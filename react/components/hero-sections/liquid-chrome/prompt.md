# Liquid Chrome hero

Build a full-height hero section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A ring of molten chrome hangs in front of a huge headline. It turns slowly, reaches for the pointer, breaks into mercury drops while the visitor presses, and pours itself back into a ring. It should look like a product photograph on a seamless paper backdrop that happens to be alive.

## Creative direction

One saturated colour fills the whole section, the type is almost black, and the only other thing on the page is metal. The metal has no colour of its own: it reflects the backdrop, so the ring and the page belong together. Nothing glows, nothing is blurred except the shadow, and there are no extra decorations.

## Layout

- Desktop: the headline stands on the left, centred vertically, in three short lines. The longest line ends about 60% across. The ring fills the right half at about 84% of the window height and only just touches the end of the longest line. A row at the bottom holds a short text and the main button on the left, the finish choice and the break button on the right.
- Up to 900px wide: headline at the top across the full width, the ring under it overlapping the last line a little, then text, button and controls.
- Up to 600px: the main button takes the full width and the controls wrap.
- An empty square element in the grid marks where the ring goes. The script reads its place, so CSS alone controls the composition.

## Typography

Anybody, weight 900, width 62%, capitals, line height 0.8, tracking -0.012em. Size from the longest line, without measuring: `min(147cqi / characters, 84svh / lines, 24rem)`. The small text is the same family at width 88%, 18px, weight 500; controls weight 700.

## Colour

Ground `#ff4a1c`, ink `#160804`. Metals: silver `#f6f7fa`, gold `#ffd27a`, blackened `#6d7079`. All are props.

## The metal

- WebGL 2, one triangle over the section, ray marched in the fragment shader with a transparent background.
- Seven nodes in a closed ring. Each link adds the glow of a line segment (a Gaussian across, the difference of two soft steps along). The distance is `sqrt(-log(sum)) / s - radius`. Because the links add up, the tube has no creases, which matters: a mirror shows every kink.
- As the ring breaks, each link shortens and turns into a round Gaussian, so every node becomes a drop.
- A small layered sine ripple moves over the surface.
- The reflection is a studio made of formulas: the ground colour below, a hard black horizon, a bright band above it, a dark ceiling, and four vertical strip lights. March the reflected ray a second time, so that the ring mirrors itself.
- Tint the reflections with the finish and let the rim go white (Fresnel, power 5). Compress the highlights, then apply gamma.
- Smooth the outline from the closest distance along each ray. Cast a soft shadow down and to the right onto the page, over the letters as well.

## Interaction

- Every node is a spring with its own stiffness, so the ring wobbles. Nodes near the pointer lean towards it and a drop of metal joins the pointer.
- Press and hold on the open area: the ring breaks. Release: it pours back. The button "Break the ring" does the same and changes to "Pour it back".
- The metal lets go of the pointer while it is over the controls.
- The finish is a radio group. The colour of the metal fades to the new one in about half a second.

## Accessibility

Real `h1`, link, `fieldset` with radio buttons, and a button. The canvas is hidden from screen readers. Press targets are at least 44px, focus is a 3px ink outline. With `prefers-reduced-motion` draw one still frame and redraw only on a change. Without WebGL 2, or when the context is lost, show a flat ring from a conic gradient.

## Performance

Keep the simulation in refs, never in React state. Create the canvas inside the effect and release its context in the cleanup, so StrictMode and page changes leave nothing behind. Stop the loop when the section is out of view or the tab is hidden. Lower the resolution by 20% steps when frames take longer than 24ms. Skip rays that miss the sphere around the ring.

## Props

`headline`, `children`, `cta`, `ground`, `ink`, `finishes`, `defaultFinish`, `onFinishChange`, `splitLabels`, `speed`, `pull`, `weight`, `ripple`, `className`, `style`. All optional, all typed and commented.

## Integration

Scope every CSS rule under one class. Mark the file `'use client'` for Next.js. Replace the headline, text, link and finishes with your own; match the ground to your brand and the reflections follow.

## Done when

- The longest headline line can be read at rest at 1440px, and nothing overflows from 320px to 1920px.
- The reflections flow round the ring without a visible seam.
- Breaking and joining works by press, by button and by keyboard.
- Reduced motion, no WebGL and a second mount all leave a finished page and a clean console.
