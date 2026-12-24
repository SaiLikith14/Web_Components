# Jersey Press hero

Build a full-screen hero for Northpaw Kits, a fictional custom kit printer. One huge football shirt, seen from the back, hangs over a floodlit pitch. The visitor types a name and number and sees them on the cloth, then a heat press drops on the shirt and lifts to reveal glossy vinyl. It should feel like a product shot that you can edit.

## Composition

- `<section class="jp" aria-labelledby="jp-title">` fills `100svh`. A slim top row holds the brand mark and one quiet "Save shirt" button.
- From 1024px: a 340px column on the left (h1 "Make it yours.", one sentence, name and number fields, four kit choices, "Press the print"). The shirt is absolutely placed right of centre at `min(108svh, 64vw, 1180px)` square, so it fills the height. The text measure caps at 1560px.
- Below 1024px everything stacks: h1 on one line, sentence, shirt, form. At 390x844 the shirt, all fields and the button fit on the first screen.

## Art direction

- Tokens (`--jp-*`): pitch oklch(38% 0.095 152), deep pitch oklch(24% 0.06 156), chalk oklch(97% 0.012 120), ink oklch(21% 0.045 268), coral oklch(68% 0.19 33), sky oklch(79% 0.09 233), saffron oklch(82% 0.16 80), plus a six-step steel ramp for the press. Canvas shading colours sit in one `ART` object.
- Type: Saira Extra Condensed 800 for the h1 (96 to 208px), the shirt and the inputs. Saira 400 to 700 for the interface.
- **Cloth.** Work in a 1000 by 1000 art space. Build a height field on a 560 grid: an inflated body from the blurred silhouette, about 30 hand-placed folds (quadratic curves with a width and height at each end, steeper on one side), and low noise. Take normals, light them from the upper left, add a soft sheen and darken the valleys. Fold positions follow real tension: from the shoulder tips, out of the armpits, across the sleeves and down to the hem.
- **Kit.** Draw each design flat on a canvas: ribbed collar, piping, meshed side panels, cuffs, twin-needle stitching, a paw at the nape, a woven hem tag. Sample it through the fold gradient so the lines bend, multiply by the light, then add a fine knit.
- **Vinyl.** A separate layer with an outline. Pressed: strip-light reflections bent by the folds and a raised lip. Not pressed: matte, under a faint transfer sheet with corner marks.
- **Pitch.** Diagonal mowing stripes made of thousands of short strokes that lean opposite ways, worn chalk lines, light from the upper left, night at the edges. The shirt casts two blurred shadows down and to the right.
- **Press.** SVG: a brushed steel frame, a coral enamel lid, screws, vents, a ribbed handle and a countdown display.

## Interaction

- Typing or changing the number redraws the print in the next frame, in its matte state.
- Kits: coral with contour lines, ink with falling dashes, sky with dissolving checks, saffron with sunrise rays. Changing kit gives the shirt a small swing.
- "Press the print": the press slides down (620ms), closes (190ms), holds 1500ms with a countdown and steam, opens (240ms) and leaves (560ms) while a glint crosses the vinyl. The button reads "Pressing" and ignores repeat presses.
- Dragging the shirt swings it on a damped spring from its hook. Clicking the name or number on the shirt focuses that field.
- "Save shirt" exports a 1600 by 1600 PNG with pitch, shadow and hook.

## Accessibility and fallbacks

- Real labels, a radio group for kits, and a form, so Enter in a field also presses the print. Focus rings are 3px saffron and instant.
- The canvas is `role="img"` with a label naming the kit, name and number. A debounced polite live region reports changes.
- `touch-action: pan-y` on the shirt keeps page scrolling.
- Reduced motion: no swing, no press animation. The print goes straight to vinyl.
- Without scripting the headline, sentence and fields remain. The shirt needs the script.

## Content

Headline, sentence, labels and the sample print (Juniper, 14) are placeholders. Northpaw Kits and all four designs are invented. Do not swap in a real club's kit without permission.

## Dependencies

Google Fonts: Saira Extra Condensed (700, 800) and Saira (400 to 700). No libraries, no image files.

## Integrating into an existing codebase

- React or Next.js: put the markup in a client component, run the script in an effect with a ref to the root, and clear the resize listener and animation frame on unmount.
- Vue: the same in `onMounted` and `onBeforeUnmount`.
- Plain HTML: paste the file. Everything is scoped under `.jp`.
- Map the interface tokens to yours. Leave the `ART` ramp alone unless you also adjust the lighting.
- To send the design to a shop, read `state` (kit, name, number) on submit.

## Acceptance checks

- [ ] At 1280x800 and 1440x900 the hero fits with no scroll.
- [ ] Typed text appears on the cloth and bends with the folds.
- [ ] The number field accepts digits only, two at most.
- [ ] The press covers the print, counts down and lifts to glossy vinyl.
- [ ] With both fields empty the press asks for text instead of running.
- [ ] Kits can be changed with arrow keys.
- [ ] The saved PNG shows the same shirt.
- [ ] Reduced motion shows the pressed print at once.
- [ ] No sideways scroll from 320px to 1920px.
