# Poke the Jelly

Build a hero for Setting Point, a fictional shop that sends fresh fruit jelly by post. One real-time 3D jelly stands on a plate in front of a single giant word. It is see-through, it bends the letters behind it, and it wobbles when touched. It should make people grin and poke it again.

## Composition

The word "Wobble" fills the width of the screen, its middle hidden behind the jelly. The jelly stands on a white plate in the centre, about six tenths of the screen high. The brand sits top left. The sentence and the order button sit bottom left, and the four flavours are listed bottom right. On phones the word is above, the jelly fills the middle, and the words, flavours and button follow under the plate.

## Art direction

One flat field of colour for each flavour, with the word in a dark version of the same hue. Modak for the word, because it is as fat and soft as the product. Quicksand at 700 for everything else. The jelly gets its look from light: colour that deepens where it is thick, two window reflections, whole cherries inside, and a glow of its own colour on the plate.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#ffb3c1` bg (page background, fills, hover)
- `#68021d` ink (text, lines, fills)
- `#e4002b` jelly
- `#6b071d` fruit
- `#fcf8f4` plate
- `#fef7f2` on (text, hover)
- `#e3ea80` lime bg
- `#1d4819` lime ink
- `#6ec50b` lime jelly
- `#467922` lime fruit
- `#fbcb8e` orange bg
- `#742304` orange ink
- `#f96200` orange jelly
- `#a82704` orange fruit
- `#d2b8ea` currant bg
- `#3c1258` currant ink
- `#781791` currant jelly
- `#230d38` currant fruit
- `#68021d` focus (focus ring)

**Type and sizes**

- Largest words ("Wobble") at 1440px wide: Modak, 419.7px, weight 400, line height 0.8, letter spacing -0.02em. At 390px wide: 106.8px.
- Body text: Quicksand, 22px, weight 700, line height 1.2, letter spacing -0.02em, in `#68021d`.
- Main button "Order a jelly, $24": 56px tall, corners 28px, side padding 24px, 18px at weight 700, `#fef7f2` on `#68021d`.

## Interaction

The jelly drops onto the plate when the page opens. A press pushes a dent where the pointer is and sets the whole body swinging; holding and dragging pulls it over, and letting go springs it back. Moving the pointer fast across it gives it a shove. Changing the flavour recolours the page at once with a small bounce.

## Accessibility and fallbacks

The headline is real text behind the canvas, and the canvas is hidden from screen readers. A "Poke it" button does the same as a press. Flavours are radio buttons. The drawing loop sleeps when the jelly is at rest, off screen or in a hidden tab. Reduced motion shows the jelly standing still and skips the drop and the wobble. Without WebGL the word, sentence and buttons remain.

## Content

Word: "Wobble". Sentence: "Real fruit jelly, set overnight and posted on ice." Button: "Order a jelly, $24". Flavours: Cherry, Lime, Blood orange, Blackcurrant. Say that prices are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Modak and Quicksand come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `jl` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The letters behind the jelly are visibly bent by it, and line up with the real letters at its edge.
- A poke on the left pushes it right, and it comes to rest in about two seconds.
- The jelly never leaves the plate or clips through it.
- Changing the flavour changes the field, the word, the jelly and the fruit.
- The loop stops when nothing moves.
- The word, sentence and button are visible at 1280 by 800.
