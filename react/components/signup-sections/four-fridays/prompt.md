# Four Fridays flower subscription

Build a full-screen subscription sign-up in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The flowers are drawn with WebGL 2 from real photos.

## Creative direction

A florist's dark plum wall with one window of light. Yellow tulip, red rose, white lily, violet aster, each with a long stem and a soft shadow on the wall. Cream words, one sun yellow for what is chosen and for the button.

## Layout

- Words and form on the left, a little over a third of the width. The flowers grow from the bottom edge on the right.
- On phones: heading, flowers, then the form.

## Typography

Rozha One for the heading. Hanken Grotesk for everything else, at 18px or more.

## The flowers

- Use photos of single flowers on black. Turn the black transparent in the shader and keep only the head.
- Draw the stem and two leaves in the shader, joined to the photo exactly where its own stem begins.
- Each stem is a spring: it shoots up, overshoots a little and settles, and its lean follows the breeze.
- Draw all shadows first, soft and offset, then all flowers.

## Interaction

The chosen plan decides which flowers stand. Changing it sends some down and others up, one after another. A pointer that brushes past bends the stems by its speed. After sending, all flowers bow once.

## Accessibility

A fieldset with radio buttons, a labelled email field, and a status line that is read out. With `prefers-reduced-motion` or without WebGL, show plain photos.

## Done when

- The join between the drawn stem and the photo cannot be seen.
- No flower is cut off at the edges when it stands still.
- It holds from 320px to 1920px with a clean console.
