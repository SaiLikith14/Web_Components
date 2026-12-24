# Ceramic Glaze hero

Build a full-screen hero for Ember & Slip, a fictional pottery studio. A tall hand-thrown vase stands on a round stone plinth in a dim, warm-grey room, lit from the upper left like a studio photograph. Visitors brush glaze onto the clay: it goes on where they drag, creeps downward and pools darker in the throwing rings. It opens dipped two thirds in celadon.

## Composition

- `<main>` holds one `<section class="cg" aria-labelledby="cg-title">` that fills the viewport (`100svh`). One canvas covers the whole section behind the interface, so the room runs edge to edge.
- From 900px: 39/61 columns. Left, vertically centred: h1 "Fired by hand." on two lines, one sentence, then Coat the whole piece and Save this finish. Right: the vase, about 560px tall at 1280x800, with the plinth cropped by the bottom edge. The top row holds the brand and Back to bare clay.
- Below 900px: brand row, one-line h1, sentence, vase, six tiles across the full width, then both buttons over the dark side of the plinth.
- A `.cg-stage` element reserves the space for the object. The script reads its rectangle and sets the camera's scale and centre from it, so the 3D scene follows the CSS layout.

## Art direction

- Tokens (`cg`): room oklch(23% 0.012 60), cream oklch(94% 0.022 80), ember oklch(74% 0.13 52), plus clay and stone tones for the drawn stand-in. Shading ramps for the scene live in one `ART` object.
- Fraunces 400 (64 to 120px, tight tracking) for the headline and wordmark, Figtree for everything else.
- Raw WebGL 2, two stages:
  1. Bake, only on resize or when a tile slides. Ray-march the scene and store normal, depth, soft key shadow (four samples across an area light), rim shadow, hemisphere occlusion and material id in two half-float targets. The vase is a surface of revolution: compute the exact distance to its profile (outer wall, rounded lip, hollow inside) on the CPU and upload it as a small texture.
  2. Light, on every change. Clay is matte with grain, pale and dark grog and a velvet edge. Glaze is a colour ramp by thickness (thin breaks brown, body, deep pool) under a Fresnel reflection of a large softbox at upper left and a cool strip at right. Throwing rings are a shallow spiral that bends the normal and changes glaze depth. Celadon gets fine crackle.
- Around it: honed stone with pits, veins and a tooled side, six curved test tiles with drips and punched holes, a bowl holding the chosen glaze, a brush, stray glaze drops, and two shelves of pots behind, rendered small and blurred as a lens would.
- Finish with a filmic tone curve, a vignette and fine grain.

## Interaction

- Glaze lives in a 288 by 360 sheet over angle and height, one thickness layer per glaze. Brushing adds thickness with bristle streaks along the stroke. While wet, it levels sideways and moves down wherever thickness exceeds what the ring can hold.
- The pointer becomes a drawn brush whose tip takes the glaze colour.
- Tiles are real buttons placed over the drawn tiles. The chosen tile slides forward in 420ms and its name gains an ember underline.
- Coat the whole piece pours glaze from the lip in 1.7s and leaves a bare foot ring. Save this finish downloads a 1200x1500 PNG captioned with the glaze names. Back to bare clay strips the pot.
- The loop runs only while something moves, and lowers its resolution if frames stay slow.

## Accessibility and fallbacks

- The vase is focusable: arrow keys move the brush, holding Space lays glaze. Coat the whole piece is the one-press alternative.
- A polite live region reports the computed result, for example "Celadon and Cobalt on 75% of the clay in view."
- `touch-action: pan-y` on the vase: sideways strokes paint, vertical swipes scroll.
- Reduced motion: glaze appears settled, tiles jump, nothing animates.
- Without scripting or WebGL 2, an SVG vase takes the same place. Controls that cannot work are hidden or disabled.
- Text is cream on dark stone or a dark wall, at 4.5:1 or better.

## Content

The brand is fictional; replace the name, mark and glaze list with your own.

## Dependencies

Google Fonts: Fraunces and Figtree. No libraries and no image files.

## Integrating into an existing codebase

- React or Next.js: put the script body in a `useEffect` of a client component, scope queries to a ref, and on unmount cancel the frame, disconnect the observer and lose the WebGL context.
- Vue: use `onMounted` and `onBeforeUnmount`.
- Map `--cg-*` to your tokens and keep selectors under `.cg`. To change a glaze, edit its `thin`, `body` and `deep` values in `ART.glazes`.
- To change the pot, edit the `KEYS` profile points; the height constant is repeated in the shader.

## Acceptance checks

- [ ] First frame shows a glazed vase, six tiles and both actions with no scroll at 1280x800.
- [ ] Dragging lays glaze under the brush, and thick glaze runs downward.
- [ ] Coat covers the piece except the foot ring.
- [ ] Save downloads a PNG of the current finish.
- [ ] Arrow keys and Space paint without a pointer.
- [ ] Reduced motion shows end states at once.
- [ ] With WebGL off, the drawn vase appears and nothing errors.
