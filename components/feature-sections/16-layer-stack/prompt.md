# Layer Stack

Build a feature section for Slab, a fictional mattress. The product is four layers and the features are what each one does. A slider pulls the mattress apart into its layers, and each layer can be pressed to read about it. It should feel like taking a sandwich apart to see what is inside.

## Composition

Two columns. The left one, five parts of twelve, holds the headline and the list of four layers from top to bottom, with a sentence under the chosen one. The right one, seven parts, holds the stack, drawn at an angle, with the slider under it. On phones the order is headline, stack, slider, list.

## Art direction

Pale sky blue field and near-black type. The layers are flat colours: white, yellow, coral and navy, each with two darker sides so they read as slabs. Fredoka at 600 for the headline and layer names. The stack is a diagram, so it has no shadows, textures or bed around it.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#aaddf2` bg (page background, fills)
- `#09152c` ink (text, fills)
- `#639aba` line (lines)
- `#f8fafd` top
- `#dce2e7` top 2
- `#c3ccd3` top 3
- `#f9d544` give
- `#e4b826` give 2
- `#d0a016` give 3
- `#fd765d` spring
- `#e05c47` spring 2
- `#c4493a` spring 3
- `#1c3e81` base
- `#0e2c67` base 2
- `#071e4c` base 3
- `#09152c` focus (focus ring)

**Type and sizes**

- Largest words ("Four layers. No mystery.") at 1440px wide: Fredoka, 72.2px, weight 600, line height 0.96, letter spacing -0.035em. At 390px wide: 52.7px.
- Body text: Fredoka, 18px, weight 400, line height 1.45, letter spacing 0, in `#09152c`.

## Interaction

The slider goes from closed to open and moves the layers apart directly under the finger. Pressing a layer, in the stack or in the list, slides it out to the side in 500ms and opens its sentence. Pressing it again slides it back. The section starts half open, so it is clear that it comes apart.

## Accessibility and fallbacks

The list is made of buttons with aria-expanded, and does everything the stack does, so the stack is hidden from screen readers. The slider is a native range input with a spoken value. Reduced motion moves the layers at once. With scripting off, the open stack and all four sentences are shown.

## Content

Headline: "Four layers. No mystery." Layers: "Cover", "Give", "Springs", "Base", each with one plain sentence. The product is fictional, so make no claims about health or sleep.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Fredoka comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ls` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Layers never pass through each other at any slider position.
- The list order matches the stack from top to bottom.
- Only one layer is out at a time.
- The stack never touches the text or the screen edge.
- The slider works with arrow keys.
