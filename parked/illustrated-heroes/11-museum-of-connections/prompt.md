# Museum of Connections hero

Build a full-screen hero for The Ordinary Museum, a fictional museum of everyday things. Eight objects lie on ivory graph paper, lit from the upper left, each with a small catalogue tag. A sheet of tracing paper is taped down with two dashed outlines on it. Put any two objects there and one red pencil stroke circles both and joins them, with a short note on what they share. It should feel like a curator's desk on a quiet morning.

## Composition

- `<main>` holds one `<section class="mu" aria-labelledby="mu-title">`, full viewport, capped at 1600px; the graph paper runs edge to edge.
- Everything is sized from one unit, `--mu-s: min(15.8vi, 25svh, 256px)`, the side of an object's square.
- Desktop: brand mark top left; h1 on two lines, one sentence and two buttons in the left 36 percent; the tracing paper (2.52 by 2.2 units, tilted 1.3 degrees) in the middle; the clay cup and pocket mirror down the right edge; six objects along the bottom. No scroll at 1280x800 or 1440x900.
- Under 820px: centred words, then the sheet across the full width, then the objects as a four-column shelf. Objects grow back to full size when they land on the sheet.

## Art direction

- Tokens (`--mu-*`): paper oklch(96.2% 0.018 95), grid oklch(76% 0.055 205), ink oklch(25% 0.012 260), pencil red oklch(55% 0.205 27), tag oklch(91% 0.055 84), and lit, base and dark steps for brass, coral, clay, thread blue, pod, silver, enamel and wood.
- Gloock for the h1, pair name and brand; Karla 500 to 700 for the rest.
- Field: a 16px grid and a heavier 80px grid in CSS gradients, a light paper grain from `feTurbulence`, warm light from the upper left.
- Each object is inline SVG in a 220 unit box: silhouette paths, then a drawing built from gradients plus generated line work. Key: cut bow, collars, engraved shank. Shell: 15 ribs, each with a lit and a shaded side, crossed by growth bands. Cup: throwing rings, dripping glaze, speckle. Thread: nine crossing bands of parallel strands. Compass: knurled bezel, 72 ticks, a rose and a needle. Pod: 18 seeds in their holes. Mirror: engine-turned enamel lid and a reflecting glass. Spoon: grain and hollow contours.
- Shadows are crisp, not blurred: the silhouette again, offset 8 by 11 units, in blue-grey at 34 percent.
- Tracing paper: a translucent gradient, three folds (dark line plus light line), a curled corner and masking tape. A red pencil rests across its lower edge.

## Interaction

- First frame: shell and thread are already placed, with their note.
- Hover or focus lifts an object: the drawing moves up and left, its shadow moves away and pales.
- Drag onto either half of the sheet to place it. A taken outline sends its object home; dragging from one outline to the other swaps them. Dropping outside sends it home.
- Tap, Enter or Space toggles: it fills the first free outline, or replaces the older object when both are full.
- The pencil line draws in 1.5s with an ease-in-out curve; the note fades up at 1.1s. The compass needle swings when moved.
- "Surprise me" picks a new random pair. "Copy the note" copies the pair, the sentence and the museum's name, confirms on the button, and is disabled until two objects are placed.
- An object's home keeps a dashed pencil outline while it is away.

## Accessibility and fallbacks

- Objects are real buttons with `aria-pressed`, named by their tags. Every drag has the same result by tap or key.
- One polite live region reads the pair and its note, debounced by 250ms.
- `touch-action: pan-y` keeps the page scrolling over the shelf.
- Reduced motion: objects, line and note change at once.
- Without scripting the headline, sentence and eight object tags remain.

## Content

Museum, objects and notes are fictional samples. All 28 pairs are written in the `NOTES` map, keyed by both ids in list order. Each note is about form, material or use. Replace objects by editing `ITEMS`, and write a note for every new pair.

## Dependencies

Google Fonts: Gloock (400) and Karla (400 to 700). No libraries, no raster files.

## Integrating into an existing codebase

- React or Next.js: keep the two outlines in state, render objects from an array, and measure positions in a layout effect; disconnect the observer on unmount.
- Vue: the same with `ref` and `onMounted`.
- Plain HTML: paste the section, style and script.
- Map paper, ink and red to your tokens; keep object colours as they are. Every selector sits under `.mu`.

## Acceptance checks

- [ ] At 1280x800 the words, sheet and all eight homes are visible with no scroll.
- [ ] Dragging the cup onto the left outline replaces the object there and redraws the line.
- [ ] Every one of the 28 pairs shows its own note.
- [ ] Tab plus Enter can place and remove any object.
- [ ] The copied text matches the note on screen.
- [ ] Resizing keeps placed objects inside their outlines.
- [ ] Reduced motion shows the finished line at once.
- [ ] No sideways scroll from 320px to 1920px.
