# Big Talk testimonials

Build a testimonials section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Every quote is an inflated vinyl speech balloon, drawn with WebGL 2, with its own small physics.

## Creative direction

A toy shop window. Glossy vinyl, strong colours, one soft mint ground, a studio light at the top left.

## Layout

- A giant heading across the top with one button below it.
- The balloons fill the rest from the bottom up. On a phone they pile up higher and are smaller.

## Typography

Coiny for the heading, Varela Round for everything else. Lines on a balloon have about the same length.

## The balloons

- A rounded body with a tail, welded flat at the edge, with small folds along the weld.
- Reflections of a soft light and a strip light, never over the words. Colour is deeper at the sides. Each throws a soft shadow.
- They fall, bounce softly, give way where they touch, and squash for a moment when they land.
- They right themselves slowly, so that every quote can be read.

## Interaction

Scrolling drops them one by one, and scrolling back lets them rise again. Drag to pick one up, let go to throw it.

## Accessibility

The quotes are a real list with names. With `prefers-reduced-motion` or without WebGL, show them as cards.

## Done when

- You want to poke one.
- Every quote in the pile can be read without turning your head.
- It holds from 320px to 1920px with a clean console.
