# Heroes: rules on top of the general spec

Folder: `components/hero-sections/<NN>-<slug>/`. The general spec applies, except where this section says otherwise. **Where they disagree, this section wins.**

## The quality bar

The bar is the set of finished heroes in `chatgpt-heroes/` (renders in `test/screens/*1200.png` and `*390.png`, sources in `heroes/`). The owner likes that quality. Match it or beat it. Study it for craft, and do not copy its compositions, code, brands or art.

What makes those heroes work:

1. **One object owns the screen.** A richly drawn thing (a watch, a radio, a hotel) takes 50 to 70% of the frame and is also the control. It is never a small illustration beside a text column.
2. **Material and light.** Every surface has a base tone, a lit edge, a shade side, an ambient shadow under it and a small highlight. One light direction for the whole scene. Wood has grain, metal has banded reflections, paper has fibre and a soft curl, glass has a rim and a specular streak.
3. **Density of detail.** Screws, stitching, ticks, labels, wear, tiny props. Someone zooming in should keep finding things. A finished scene usually needs 150 or more drawn elements or a properly shaded canvas. A dozen flat shapes is a wireframe, not a hero.
4. **A committed field.** The background is a full-bleed scene or a saturated colour with depth, never plain white or a flat grey card.
5. **Very little text.** A 2 to 5 word headline set huge, one short sentence, one main action, and quiet utility controls. Nothing else.
6. **A real result.** The interaction leaves the visitor with something: a saved PNG, a downloaded file, a copied text, a finished composition, a readable outcome.

## Layout

- `<main>` holds one `<section class="<prefix>" aria-labelledby="<prefix>-title">` that fills the viewport. A slim top row inside the hero holds the brand mark (inline SVG plus wordmark) and at most one small utility control. No separate navbar, no footer, no demo note strip.
- At 1024px wide and up the hero fits exactly in one screen (`min-height: 100svh` with the content fitting) at 1280x800 and 1440x900, with no page scroll. The h1, the sentence, the main action and the whole object are in view. At 1024x768 and shorter windows it may scroll, but nothing may overlap or be cut off.
- On phones the h1, the main action and the start of the object are on the first screen. The object stays large (full width, or cropped on purpose) and stays usable by touch. The page may scroll. Compose the phone layout; do not just shrink the desktop.
- At 1920 the scene fills the width while the text and controls keep to a sensible measure.
- Mark the main action with `data-primary` and the interactive root with `data-js` from the script.

## Art

- No raster files and no libraries. Draw with inline SVG, CSS, Canvas 2D or WebGL (raw, no three.js). SVG filters (`feTurbulence` for grain, `feGaussianBlur` for soft shadows) are welcome on static art, but never on an element that animates every frame.
- Build scenes from reusable parts (`<symbol>` and `<use>`, or generator functions) so detail is cheap. Seed any randomness so the art is the same on every load.
- **Colour.** Interface colours and the main art colours are tokens in `:root`. Canvas and WebGL art may keep its shading ramp in one `ART` object at the top of the script, with a comment. SVG gradient stops use `stop-color: var(--...)` through CSS classes or a `style` attribute.
- Canvas is drawn at `devicePixelRatio` (cap 2), redraws on resize, stops its loop when nothing is moving or the tab is hidden, and never blocks scrolling.
- A canvas or decorative SVG has a text equivalent: `role="img"` with a label, or `aria-hidden` when the visible text already says it.

## Interaction

- The object itself is the control. It must respond to pointer, touch and keyboard, and there is always a plain button or labelled range that does the same thing.
- The hero must look finished **before** anyone touches it. The first frame is the thumbnail. Show the best state, not an empty one.
- Give a small hint of what to do in plain words ("Drag the sun", "Hold to brew").
- Motion has weight: springs or eased curves, slight overshoot where the thing is physical. Reduced motion jumps to the end state.
- Drags use `touch-action` so the page can still scroll. Sound only ever starts from an explicit press and has a visible stop.
- Results of the interaction are announced in one polite live region, debounced.

## Relaxed for heroes

The object is drawn art, so these general rules bend: text printed **on** an object (a jersey number, a tape label, a dial) may use whatever case and spacing the real object would have, and an illustration may use as many colours as it needs. The interface around the object still follows the general rules: no eyebrows, no tracked capitals, no purple-blue gradients, no card in a card, no glow blobs behind text, no arrows glued to link text, no decorative dots.

Brands, people and places are fictional, and never close to a real one. Prices, times, data and stock are labelled "sample" somewhere visible but quiet. Artwork must be original: no real team kits, film stills, characters, logos or product designs.

## Working method: look at your own work

Each hero goes through at least three rounds of render, look, improve. Use the tools in `tools/`:

```
node tools/shot.mjs <index.html> <out.png> --w 1280 --h 800 [--do steps.mjs]
node tools/check.mjs components/hero-sections/<NN>-<slug> --hero
```

`shot.mjs` runs with full motion. `--do` drives the page, so you can capture the interaction part way through and at the end. Open the PNGs and judge them next to two of the reference renders. Ask: is the object big enough, is it lit from one direction, does it look like the material, is there anything a designer would call flat, empty, misaligned or clip-art, does text ever touch the art badly? Fix the weakest thing, then render again.

`prompt.md` for a hero may run to 900 words. The Art direction section describes how the object is built (layers, light, materials), because that is what makes it reproducible.

# Heroes: the 20 concepts

All 20 come from the owner's own `Hero Section Ideas.md`. They are the ones not built yet. Headlines may be tightened, but keep the idea.

### 01 · Ceramic Glaze (`cg`)
Brand: Ember & Slip, a pottery studio. Genre: atmospheric.
A tall handmade vase on a stone plinth, lit from the upper left like a studio photograph, in a dim warm-grey room. Six fired-clay test tiles sit in a low arc in front of it. Headline: "Fired by hand."
Interaction: brush glaze onto the bare clay by dragging across the vase; it goes on where you brush, runs slightly downward and pools darker in the throwing grooves. Choose a glaze from the test tiles. "Coat the whole piece" does it in one press. "Save this finish" exports a PNG.
Render the vase as a properly shaded surface of revolution (WebGL or per-pixel canvas): soft key light, rim light, contact shadow, groove normals, glossy glaze over matte clay.
Type: Fraunces and Figtree. Palette: warm grey room, raw terracotta, glazes in celadon, iron black, cobalt, oxblood, ash white, honey.

### 02 · Carry On (`co`)
Brand: Hopper, a luggage maker. Genre: playful.
An open cabin suitcase seen from directly above on a lemon-yellow floor, filling most of the screen, with a ribbed shell, zips, straps and a mesh pocket. Illustrated essentials lie around it. A big baggage tag holds the headline and a capacity meter. Headline: "Will it all fit?"
Interaction: drag or tap items to pack them; they settle into slots with a little squash. The meter counts litres. Try to close the lid: it shuts with a zip run if it fits, or bounces open and points at the bulkiest item if it doesn't. "Pack it for me" lays out a valid set. "Find my size" gives the smallest case that holds the current load. "Copy packing list".
Type: Bricolage Grotesque. Palette: lemon floor, tomato shell, navy lining, cream tag.

### 03 · Jersey Press (`jp`)
Brand: Northpaw Kits, a custom kit printer. Genre: playful.
A huge football shirt, back view, hangs over a floodlit pitch with diagonal mowing stripes. Fabric folds, ribbed collar, side panels, stitching, a woven hem tag. Headline: "Make it yours."
Interaction: type a name and number and they appear on the fabric, warped slightly with the folds. Pick one of four original kit designs. "Press the print" lowers a heat press with a wisp of steam and lifts it to reveal glossy vinyl. Save the shirt as a PNG.
Type: Saira Extra Condensed for the shirt and the headline, Saira for the UI. Palette: deep pitch green, chalk white, and kits in coral, ink, sky and saffron.

### 04 · Exploded Sandwich (`es`)
Brand: Stacks, a sandwich counter. Genre: playful.
A pop-art sandwich floats apart vertically, ten layers with thick ink outlines, halftone shading and glossy highlights, against hot pink with a sunburst. A scalloped menu card lists the layers. Headline: "Stack it your way."
Interaction: tap a layer (or its row on the menu) to pluck it out; the rest drop and settle with a bounce. Add it back and they part to make room. "Squash" compresses the whole thing for a bite, and the total updates. "Copy my order".
Type: Bowlby One and Outfit. Palette: hot pink, mustard, tomato, lettuce, ink black, cream.

### 05 · Privacy Stencil (`pv`)
Brand: Blackbar, a screenshot redaction tool. Genre: modern-minimal.
A chat screenshot printed on glossy paper lies at a slight angle on a charcoal cutting mat with a printed grid and ruler edges. A fat orange marker, a craft knife and masking tape sit around it. Headline: "Share it safely."
Interaction: drag the marker over a name and a real ink stroke follows, with dry edges. Every other appearance of that name is then struck out in sequence, and a counter says how many were covered. Tapping a word does the same. "Hide everything private" covers names, a phone number and an address. "Save safe copy" exports a PNG in which the words are gone, not just covered.
Type: Schibsted Grotesk. Palette: charcoal mat, white paper, safety orange, a pale blue chat bubble.

### 06 · Queue Control (`qc`)
Brand: Conveyor, a job-queue service. Genre: modern-minimal.
An isometric miniature parcel depot fills the screen: loading bay, belts with rollers, sorting arm, four processing machines with lights, a van, tiny workers, crates. Headline: "Keep it moving."
Interaction: parcels travel the belts all the time. "Send a burst" floods the intake and the belt backs up. Open or close processing lanes and watch the queue drain. A small depot sign shows parcels waiting and the simulated wait, both computed from the simulation. A labelled traffic range sets the arrival rate.
Canvas 2D isometric drawing with proper three-tone faces and soft shadows; sort by depth.
Type: Red Hat Display and Red Hat Text. Palette: dusty lavender ground, cream buildings, coral and teal machines, cardboard parcels.

### 07 · Money Calendar (`mc`)
Brand: Evenkeel, a budgeting app. Genre: editorial.
A big wall calendar hangs from a brass nail on a sage wall, with a paper texture, a curled corner, a wire binding and the sun falling across it from a window. Each day has a small balance bar, and bills are peelable stickers (rent, power, phone, gym). Headline: "See the tight day."
Interaction: drag a bill sticker to another day. Every later balance redraws and the red ring moves to the new lowest day, with a plain sentence saying the date and the amount. Keyboard: pick up a sticker, move it with arrows, drop it. "Find a better day" moves one bill to raise the lowest balance. "Copy the plan".
All numbers are computed from sample data. Use the current month.
Type: Young Serif and Albert Sans. Palette: sage wall, warm white paper, brass, tomato ring, stickers in butter, sky, rose and mint.

### 08 · The Sunday Fold (`sf`)
Brand: The Slow Sunday, a weekend newspaper. Genre: editorial.
A folded broadsheet printed in one blue ink lies on a breakfast table seen from above: coffee cup with steam, a buttered-toast plate, a spoon, morning light. The front page has a woodcut illustration you can admire. Headline is the paper's own front-page headline: "One good story."
Interaction: peel the dog-eared corner. The page curls along a true fold line with a lit underside and shadow, following the drag, and opens to the lead story beneath, with a subscription slip tucked in the fold. "Open the paper" and "Close" do the same.
Type: Playfair Display and Libre Franklin. Palette: linen tablecloth in soft grey-blue, newsprint, single process blue, coffee brown, butter.

### 09 · Uncut Edition (`ue`)
Brand: The Lantern Room, a repertory cinema. Genre: atmospheric.
A 35mm film strip runs vertically through a machined projector gate, with sprocket holes, edge codes and light spilling through the frame. A dusty beam crosses the dark to a screen that shows the current frame large. Five original illustrated film scenes. Headline: "Tonight, on film."
Interaction: drag the strip or use the frame buttons. It feeds sprocket by sprocket and clicks into place. The gate frame then blooms on the screen with its title and sample showtimes. Choosing a time makes a ticket you can save. A soft flicker, off under reduced motion.
Type: Limelight for the title only, Sora for the UI. Palette: warm black, tungsten light, steel, and a distinct colour world for each film.

### 10 · The Listening Booth (`lb`)
Brand: Fourtrack, a stem splitter. Genre: atmospheric.
Four original illustrated musicians (singer, guitarist, bassist, drummer) stand on a small lit stage. Below them is a walnut mixing console with four channel strips, each lined up with its player: fader, solo, mute, VU meter with a moving needle. Headline: "Hear every part."
Interaction: press Play for a short loop synthesised with Web Audio, with one voice per player. Solo, mute or fade a channel and its player's spotlight follows; the players move in time. Meters read the real audio level. Nothing sounds until Play.
Type: Syne and Instrument Sans. Palette: deep plum stage, walnut, brass, cream labels, one spotlight hue per player.

### 11 · Museum of Connections (`mu`)
Brand: The Ordinary Museum. Genre: editorial.
Eight everyday artifacts, finely drawn and casting crisp shadows, lie on ivory graph paper with catalogue tags: a brass key, a scallop shell, a clay cup, a ball of thread, a compass, a seed pod, a pocket mirror, a wooden spoon. Two dashed outlines wait on a sheet of tracing paper. Headline: "Everything connects."
Interaction: place any two objects on the tracing paper. A pencil line draws itself between them and a short note says what they share (all 28 pairs are written, each about form, material or use, with no invented history). "Surprise me" picks a pair. "Copy the note".
Type: Gloock and Karla. Palette: ivory graph paper, graphite, object colours from brass to coral, one red pencil.

### 12 · Cut Your Own Trailer (`tr`)
Brand: Splice Yard, a trailer editing house. Genre: atmospheric.
A widescreen monitor shows an illustrated scene. Below it, on an editing bench, five storyboard cards sit in a magnetic rail with grease-pencil timecodes. Tools, tape and a splicing block lie around. Headline: "Every cut changes it."
Interaction: put three of the five shots in order by dragging or with arrow buttons, then press Play. The shots play in sequence as animated scenes with real cuts, and a caption names how that order reads (thriller, comedy, romance, mystery), worked out from the order. "Save the cut list" downloads a text file. Shots are original animated scenes: a door, a phone ringing, a running figure, a cake, a window at night.
Type: Oswald and Public Sans. Palette: teal dusk, tungsten orange, steel bench, off-white cards.

### 13 · The Skyline Test (`sk`)
Brand: Meridian Row, an apartment building. Genre: editorial.
A full-width architectural elevation of one handsome building, drawn in graphite and wash, with balconies, awnings, planters, brickwork, street trees and people for scale. A gold sun sits on an arc above it. Headline: "Follow the sun."
Interaction: drag the sun along its arc from 6:00 to 20:00. Sky, wash, window glints and the shadows of balconies, neighbours and trees all move with it, computed from the sun's position. Click a flat to see its hours of direct light in this model. Presets: morning, noon, evening. "View this home".
Type: Marcellus and Jost. Palette: graphite on pale paper, with sky washes from peach to clear blue to rose, and gold leaf for the sun.

### 14 · Below the Surface (`bs`)
Brand: Fathomline, an ocean research trust. Genre: atmospheric.
A vertical ocean cutaway from bright turquoise to near-black, with light shafts, drifting particles, a kelp edge, and a detailed yellow research capsule on a cable with a glowing porthole. A depth ruler runs down one side. Headline: "Meet the deep."
Interaction: lower the capsule by dragging it, with the depth stops or with a range. The ocean scrolls past, the light falls away, the capsule's lamp comes on, and well-drawn animals appear at a realistic depth for their kind (sea turtle, tuna, sperm whale, giant squid, anglerfish, dumbo octopus) with a scale bar against the capsule. Opening an animal gives one true, general fact. Never traps page scroll.
Type: Unbounded for the headline and depth, Mulish for the text. Palette: turquoise to ink, capsule yellow, bioluminescent cyan.

### 15 · Beat the Grid (`bg2`)
Brand: Pocket School, a drum school. Genre: playful.
A neon gig-poster scene: four giant ringed pads above a checkerboard floor in perspective, each pad a drawn drum head with rim, lugs and a lit edge. The headline doubles as the count-in: "One, two, ready, go."
Interaction: press Start for a short synthesised beat, then tap along with the big pad, Space or a click. Each hit lights its ring and prints early, on time or late in milliseconds, measured against the audio clock. After eight beats it gives a real average and suggests a practice tempo. Tempo range from 60 to 140.
Type: Dela Gothic One and Lexend. Palette: black, hot magenta, acid yellow, electric cyan and white, with flat poster colours and no soft glow blobs.

### 16 · Domino Studio (`dm`)
Brand: Tilt, a design studio. Genre: playful.
A claymation landscape seen from above at an angle: soft hills, trees, a pond, little houses, with thumbprints in the clay. A run of glossy dominoes winds to a junction tile and then along three paths to three small clay monuments: branding, motion, web. Headline: "Start something."
Interaction: turn the junction (three positions), then push the first domino. The chain falls with proper overlap and timing along the chosen path and sets off the monument at the end, which opens that project set (sample projects). "Set them up again" stands them back up in a ripple. A direct category menu is always there.
Canvas 2D with a fixed oblique projection; dominoes are real tilting boxes with shaded faces and shadows.
Type: Gabarito. Palette: butter sky, sage and pistachio clay, coral, cobalt and cream dominoes.

### 17 · Blackout Poetry (`bp`)
Brand: Second Reading, a small press. Genre: editorial.
A page from an old paperback floats on a burgundy cloth-textured background, slightly curved at the spine, with foxing, a page number and a ribbon bookmark. A felt marker rests on it. The page text is an original paragraph of about 130 words. Headline: "Find the poem."
Interaction: pick words in reading order. "Black out the rest" draws wobbly marker strokes line by line and leaves the poem. It starts with a good poem already found, so the first frame is finished. "Another one" shows other hidden poems (at least four real ones that read well). Save as a PNG, and read it as plain text.
Type: Libre Caslon Text for the page, Libre Caslon Display for the headline, Work Sans for the UI. Palette: burgundy cloth, aged paper, marker black, a gold ribbon.

### 18 · Orbit Maker (`om`)
Brand: Perihelion, a planetarium. Genre: modern-minimal.
A Bauhaus astronomy poster: a huge banded planet off-centre on deep navy, built from hard-edged geometric shapes with printed grain, with three small moons leaving dotted trails. Fine measuring arcs, ticks and a small key. Headline: "Hold the moons."
Interaction: change the planet's mass with a dial drawn on the planet's edge (or a range). The orbits are really integrated: paths tighten, stretch, escape or crash. Presets for light, balanced and heavy, plus pause and reset. A plain sentence says how many moons are still in orbit. Drag a moon to throw it. "Save as poster" exports a PNG.
Type: Josefin Sans. Palette: deep navy, vermilion, ochre, bone, pale blue.

### 19 · Crooked Copies (`cc`)
Brand: Misfeed, a zine print shop. Genre: playful.
A chunky beige office photocopier fills the lower two thirds: raised lid, glass with a bright scan bar, a control panel with worn buttons, a paper tray, stickers and scuffs. An original punk gig flyer lies on the glass, and copies come out of the slot. Headline: "Ruin it nicely."
Interaction: press Copy and the scan bar crosses. Drag the flyer while it scans and the copy really records the movement, slice by slice (slit-scan), so type stretches and bends. Presets: Drag, Wobble, Twist. Contrast and paper colour. Save the copy as a PNG.
Type: Rubik Mono One and Rubik. Palette: office beige, toner black, a fluorescent orange wall, and paper in pink, lime and white.

### 20 · The Last Light (`ll`)
Brand: Paper Moon Theatre, a shadow puppet company. Genre: atmospheric.
A layered paper theatre: a deckled proscenium with cut-paper curtains and clouds, a glowing screen with a tiny skyline, and a row of silhouette puppets on sticks in front of a warm bare bulb. Headline: "Make a giant."
Interaction: drag a puppet toward the bulb and its shadow grows and softens on the screen, following real projection from the light. Drag it sideways to place it. Switch between four puppets (a girl with a lantern, a fox, a sailing boat, a dragon). "Save the scene" exports a PNG postcard. Every puppet also has distance and position ranges.
Type: Cormorant Garamond and Nunito Sans. Palette: warm amber light, paper creams, deep umber, a dusk teal behind the skyline.
