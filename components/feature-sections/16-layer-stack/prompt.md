# Layer Stack

Build a feature section for Slab, a fictional builder of green roofs. The product is four layers and the features are what each one does. A slider pulls the roof apart into its layers, and each layer can be pressed to read about it. It should feel like taking a sandwich apart to see what is inside, with real materials on every slab.

## Composition

Two columns. The left one, five parts of twelve, holds the headline, the list of four layers from top to bottom, with a sentence under the chosen one, and the main button. The right one, seven parts, holds the stack, drawn at an angle, with the slider under it. On phones the order is headline, stack, slider, list, button.

## Art direction

Pale sky blue field and near-black type. Each layer is a slab covered with a photo of its own material: grass, soil, stones, timber. The two sides use the same photo, darker, so the slabs have weight. Fredoka at 600 for the headline and 500 for the layer names. The button is a solid near-black pill. The stack is a diagram, so it has no shadows or house around it.

## Interaction

The slider goes from closed to open and moves the layers apart directly under the finger. Pressing a layer, in the stack or in the list, slides it out to the side in 500ms and opens its sentence. Pressing it again slides it back. The section starts half open with the top layer lifted, so it is clear that it comes apart.

## Accessibility and fallbacks

The list is made of buttons with aria-expanded, and does everything the stack does, so the stack is hidden from screen readers. The slider is a native range input with a spoken value. Reduced motion moves the layers at once. With scripting off, the list shows all four photos and sentences, without the stack.

## Content

Headline: "Four layers. No mystery." Layers: "Grass", "Soil", "Stones", "Boards", each with one plain sentence. Button: "Ask for a roof visit". The company is fictional. To make it yours, type over the headline, the button and the list in the HTML. Each li holds the name, the sentence, one img and its thickness in data-thick, and the script builds the slab from that. Use close, flat photos of a surface, seen from above. Three to six layers work. A mattress, a floor, a wall, a cake, a jacket or a road can be taken apart this way.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Fredoka comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `ls` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Layers never pass through each other at any slider position.
- The list order matches the stack from top to bottom.
- Only one layer is out at a time.
- The stack never touches the text or the screen edge.
- Changing an img in the list changes the slab too.
- The slider works with arrow keys.
- The main button is in view without scrolling at 1280 by 800.
