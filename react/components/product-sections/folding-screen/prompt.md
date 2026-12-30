# Folding Screen product range

Build a full-screen product section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Six chairs are shown on the six leaves of a tall folding room screen, in real 3D made with CSS transforms.

## Creative direction

A furniture showroom with one strong colour at a time. The screen is a real object: a dark wooden frame, hinges that hold, light from one side, a polished floor.

## Layout

- The screen stands on the floor in the lower two thirds and runs off both sides.
- The title stands behind it on the wall, in very large white letters, and slides slowly the other way.
- Name, price, one line and the link are printed on the leaf itself, above the product.
- On phones one leaf nearly fills the width.

## Typography

Darker Grotesque in Black for the title and the names, SemiBold for the rest.

## The screen

- Calculate it as a chain: each leaf begins at the hinge where the last one ended, and leans the other way.
- The leaf in front is flat to the viewer. The others fold to about 63 degrees.
- Shade each leaf by its angle to the light, darken it near the hinges, and let a soft gleam run over it when it turns.
- Reflect every leaf in the floor.
- The room blends to the colour of the product in front.

## Interaction

Scrolling swings the leaves, and fast scrolling makes them flap a little. A mouse can pull the screen along, with a throw. Pointing at a folded leaf opens it a little. A click brings it to the front, and the next click follows its link. The view turns slightly with the pointer. On load the folded screen opens with a small overshoot.

## Accessibility

A real list of links in reading order. Focus brings a leaf to the front. With `prefers-reduced-motion` or without JavaScript, show a row that scrolls sideways.

## Performance

Only transforms and a few variables change on each frame, straight on the elements and not through React state. Asleep when off screen or hidden.

## Done when

- Leaves never come apart at the hinges.
- Every chair looks like the poster of a shop you want to visit.
- It holds from 320px to 1920px with a clean console.
