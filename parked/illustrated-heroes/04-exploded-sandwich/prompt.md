# Exploded Sandwich hero

Build a full-screen hero for Stacks, a fictional sandwich counter. A pop-art sandwich floats apart in ten layers with thick ink outlines, halftone shade and hard white gloss, against hot pink with a sunburst. The visitor plucks layers out, drops them back, squashes the stack and copies the order. It should feel like a comic panel you can eat.

## Composition

- `<main>` holds one `<section class="es" aria-labelledby="es-title">`, full viewport, capped at 1560px while the pink field runs edge to edge.
- Desktop: a top row (burger mark, "Stacks", and a "Put it all back" button), then three columns: words, sandwich, menu card (`1fr / 1.42fr / 296px`). The sandwich runs almost the full height. Nothing scrolls at 1280x800 or 1440x900.
- Words: a three-line h1 tilted 3 degrees, one sentence, "Squash it" (primary) and "Copy my order".
- Card: a scalloped cream menu tilted 1.6 degrees, ten rows (tick, name, dotted leader, price), a heavy rule, layer count and total.
- Under 960px everything stacks: h1 centred, sentence, both buttons, the sandwich across the full width, then the card with 46px rows.

## Art direction

- Tokens (`--es-*`): pink oklch(66% 0.235 2), ink oklch(19% 0.03 340), cream oklch(96.5% 0.035 92), mustard oklch(85% 0.17 88), tomato oklch(61% 0.225 28), leaf oklch(74% 0.19 134), and a base, lit and dark step for each food.
- Bowlby One for the h1, brand, total and primary button; Outfit 500 to 700 for the rest. The h1 is cream and mustard with a round ink outline and an extrusion, both made from rings of hard text shadows.
- Each layer is its own `<svg>` (viewBox `-360 -200 720 320`), seen from slightly above, so every ellipse is about eight times wider than tall. Light comes from the upper left.
- Order of drawing per layer: ink-stroked wall, flat base colour, lit band, halftone shade, white gloss strokes, ink outline again (5.5 units).
- Halftone is a real screen: a function walks a 45 degree grid and writes circles whose radius grows with a shade function of x and y, clipped to the shape. No blur, no gradients.
- Layers: domed lid with about 45 sesame seeds, frilled lettuce with ribs, three tomato slices with gel and pips, onion hoops, sagging cheddar, three wavy rashers, egg with a glossy yolk, crinkle-cut pickles, rolled ham, a bun heel with dripping mustard.
- Field: conic sunburst centred on the sandwich, large halftone dots in two corners, a halftone floor shadow, loose seeds, drops and crumbs.

## Interaction

- Idle: layers float with small alternating tilts and bob 7px.
- Hover or focus on a row or a layer lifts that layer and tints its row.
- Tap a layer or its row: it flies out sideways and fades; layers above drop and settle on springs (stiffness 210, damping 13.5) with a visible bounce. Tap the row again and the stack parts for it.
- Squash: gaps close to each layer's settled height, layers widen 7 percent and flatten 10 percent, and a "Squish!" burst pops above. The button becomes "Un-squash".
- The total and count are computed from the layers present. "Copy my order" writes a plain-text list to the clipboard and confirms on the button for 1.8 seconds.
- With no layers left, the squash button is disabled.

## Accessibility and fallbacks

- The drawing is `aria-hidden`; the ten rows are real buttons with `aria-pressed` and do everything the art does. Tab, Enter and Space cover the whole hero.
- One polite live region reports each change with the new total, debounced by 250ms.
- Focus rings are ink with a white halo. Touch targets are 44px or taller on phones.
- Reduced motion: no bob, springs jump to their end state, the burst appears at once.
- Without scripting the headline, sentence and list of layers remain readable; the art and prices need the script.

## Content

Brand, layers and prices are samples; the card says "Sample prices, made-up counter". Edit the `LAYERS` array (name, cents, spacing, tilt, drawing function) to change the menu.

## Dependencies

Google Fonts: Bowlby One (400) and Outfit (400 to 700). No libraries, no raster files.

## Integrating into an existing codebase

- React or Next.js: move the script into a client component's effect, keep a ref on the section and return a cleanup that cancels the frame and the observers. Hold `on` and `squashed` in state if other parts need the order.
- Vue: the same in `onMounted` and `onBeforeUnmount`.
- Plain HTML: paste the section, style and script.
- Map `--es-pink`, `--es-ink`, `--es-cream` and `--es-mustard` to your brand; keep the food colours. Every selector sits under `.es`.

## Acceptance checks

- [ ] At 1280x800 the headline, both buttons, all ten layers and the card are visible with no scroll.
- [ ] Tapping the tomato removes it, the layers above drop with a bounce, and the total falls by its price.
- [ ] Tapping its row puts it back in the same place.
- [ ] Squash closes every gap and shows the burst; Un-squash opens the stack again.
- [ ] The copied text lists only the layers present, with the right total.
- [ ] All of it works from the keyboard.
- [ ] Reduced motion shows end states with no travel.
- [ ] No sideways scroll from 320px to 1920px.
