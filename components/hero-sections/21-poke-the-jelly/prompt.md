# Poke the Jelly

Build a hero for Setting Point, a fictional shop that sends fresh fruit jelly by post. One real-time 3D jelly stands on a plate in front of a giant headline. It is see-through, it bends the letters behind it, and it wobbles when touched. It should make people grin and poke it again. Another business can put a photo of its own product in the place of the jelly, and it wobbles in the same way.

## Composition

A one-word headline fills the width of the screen, with the jelly in front of its middle. A longer headline takes two or three lines and stays above the jelly, so no word is hidden. The jelly stands on a white plate in the centre, about six tenths of the screen high. The brand sits top left. The sentence and the order button sit bottom left, and the four flavours are listed bottom right. On phones the word is above, the jelly fills the middle, and the words, flavours and button follow under the plate.

## Art direction

One flat field of colour for each flavour, with the word in a dark version of the same hue. Modak for the word, because it is as fat and soft as the product. Quicksand at 700 for everything else. The jelly gets its look from light: colour that deepens where it is thick, two window reflections, whole cherries inside, and a glow of its own colour on the plate.

## Interaction

The jelly drops onto the plate when the page opens. A press pushes a dent where the pointer is and sets the whole body swinging; holding and dragging pulls it over, and letting go springs it back. Moving the pointer fast across it gives it a shove. Changing the flavour recolours the page at once with a small bounce.

## Accessibility and fallbacks

The headline is real text behind the canvas, and the canvas is hidden from screen readers. A "Poke it" button does the same as a press. Flavours are radio buttons. The drawing loop sleeps when the jelly is at rest, off screen or in a hidden tab. Reduced motion shows the jelly standing still and skips the drop and the wobble. Without WebGL the word, sentence and buttons remain.

## Content

To use your own words, type plain text over the heading in the HTML: the script splits it into even lines and shrinks it only when it has to, and hand-made lines can be kept by wrapping each one in a span. To show another product, take the <img class="jl-own"> line out of its comment and put in a picture, best with a clear background; the jelly and plate then disappear, and the picture stands there and wobbles on the same springs. Sample headline: "Wobble". Sentence: "Real fruit jelly, set overnight and posted on ice." Button: "Order a jelly, $24". Flavours: Cherry, Lime, Blood orange, Blackcurrant. The flavours are four colour sets for the page and can be renamed. Say that prices are samples.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Modak and Quicksand come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `jl` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- A headline of seven words is split into lines, fits the screen and is not covered by the jelly.
- The letters behind the jelly are visibly bent by it, and line up with the real letters at its edge.
- A poke on the left pushes it right, and it comes to rest in about two seconds.
- The jelly never leaves the plate or clips through it.
- Changing the flavour changes the field, the word, the jelly and the fruit.
- The loop stops when nothing moves.
- The word, sentence and button are visible at 1280 by 800.
