# Fortune Cookies FAQ

Build a FAQ section for a small restaurant in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Every question has a fortune cookie, and the answer is on the slip inside.

## Creative direction

Flat lucky red (`#c9231c`), cream letters, and real cookies that look good enough to eat. Dry, friendly answers: "Half of the menu, and it is the half the cooks eat themselves."

## Layout

- A very large heading, one short sentence at its right end.
- Below it the questions, one under the other, each with a whole cookie at its left.
- Open: the question moves to the left edge. Below it, one half of the cookie lies at the left end, the other at the right end, and the white slip spans the space between them.
- On phones the slip takes the full width and the two halves lie on its upper corners.

## Typography

Lalezar for the heading (up to 184px) and the questions (up to 64px). Mukta for the answers, 24px, 19px on phones.

## The cookie

- Take a photo of a broken cookie on a plain ground. Remove the ground in the browser and cut it into a left half, a right half and the inner wall of the right half.
- Put together, the halves overlap and make a whole cookie. A corner of the slip sticks out.

## Motion

- When the section comes into view, the cookies tumble in one after another and bounce once. Then the first one breaks by itself.
- A click: a short shake, the crack, the right half flies in an arc while the slip unrolls behind it, and about eighteen crumbs jump, fall and fade.
- A cookie wobbles under the pointer, now and then on its own, and leans while the page scrolls.

## Accessibility

Real headings with buttons, `aria-expanded` and `aria-controls`. Closed answers cannot be reached by keyboard. With `prefers-reduced-motion`, nothing flies.

## Performance

Cut the photo only once. Animate only translate, rotate, opacity and clip-path, apart from the height of the row. Remove the crumbs afterwards.

## Props

`title`, `text`, `items` (`question`, `answer`), `first`, `colors`, `className`, `style`.

## Done when

- People open all of them, although they needed only one answer.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
