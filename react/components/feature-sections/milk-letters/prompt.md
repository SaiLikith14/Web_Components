# Milk Letters fact section

Build a full-screen scroll section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. It explains a coffee in four words, and the words are written in milk on the coffee itself. Use one photograph of a mug from straight above on a plain yellow ground, and raw WebGL 2.

## Creative direction

One huge cup, one loud colour, one word. No cards, no icons. Everything that moves is liquid.

## Layout

- The ground of the photo is the ground of the page, from edge to edge.
- The cup stands right of the middle and is almost as high as the screen. Its handle may leave the screen.
- At the left the heading at the top, the text of this fact at the bottom, and a button under it.
- On phones the heading is above the cup and the text below it.

## Typography

Rammetto One for the heading and the milk, because its soft heavy letters look poured. Figtree for the texts.

## The liquid

- Simulate a flow in a round cup on the graphics card: velocity on a 160 grid, made free of divergence, and milk on a 640 grid that is carried by it.
- At rest the milk is drawn towards the shape of the word. While scrolling, a spoon stirs and the word is carried away.
- Milk mixes through caramel into the coffee, and the coffee gets lighter from fact to fact.
- Give it a thin foam, a rim of light, a small window reflected in the surface, and a breath of steam.

## The cup

Cut it out of the photo by its measures. It turns with the scroll, up to 60 degrees for each fact and never over the text, so the handle runs like the hand of a clock. Its shadow is drawn, and always falls to the lower left.

## Interaction

The pointer is a spoon. Stirred letters find their shape again within two seconds. On load the cup slides in, spinning.

## Accessibility

Each word is a real heading with its text. With `prefers-reduced-motion`, without JavaScript and without WebGL, show the photo beside a list of all facts.

## Performance

At most 2.6 million pixels, asleep when off screen or hidden. Release the context on unmount.

## Done when

- Every word is easy to read at rest and beautiful while it dissolves.
- The cup seems to stand on the page.
- It holds from 320px to 1920px with a clean console.
