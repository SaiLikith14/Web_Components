# Folded Questions FAQ

Build an FAQ section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. It is an accordion in the first sense of the word: every answer is a sheet of paper folded in strips, and it unfolds.

## Creative direction

A page from an old telephone directory: strong yellow paper `#ffd21f` with faint fibres, one black ink `#17130a`, thick rules, photos as coarse dot prints. No second colour, no boxes, no shadows other than those of the folds.

## Layout

Full width. A very large, very narrow heavy title on the left and three lines of text at the bottom right. Then one row per question between 3px rules, with a large plus sign at the right. An open answer has text on the left, the first paragraph larger, and a photo on the right. The last block says what to do when the answer is missing, with one black button. One column under 760px.

## Typography

Roboto Serif only, using its width and weight axes. Title at width 62, weight 800, 11vw. A closed question is narrow and light (width 62, weight 380). An open one is wide and heavy (width 102, weight 800). The change follows the unfolding exactly. On phones only the weight changes, so that lines do not break anew.

## The fold

- Measure the flat answer and show it in four strips of equal height, each with a copy of the whole answer moved to its part. Hide the real one meanwhile. When the sheet lies flat, remove the strips and show the real answer again.
- Strips lean back and forward in turn, at one common angle from nearly 90 degrees to 0, with perspective. The height of the answer is the sum of the foreshortened strips, so the rows below move with the paper. The sheet narrows towards the back and shows black at the sides.
- Strips that lean away get darker, the others slightly lighter, both by the sine of the angle.
- Drive it with one spring per answer that can be reversed at any moment, with a small rebound when the paper is flat. Leave faint creases in the flat sheet.

## The print

A photo in greyscale under a 5.6px screen of soft dots turned by 33 degrees, blended with hard light, then strong contrast on the group, then multiplied with the paper.

## Accessibility

Headings with real buttons, `aria-expanded`, `aria-controls` and labelled regions. Closed answers use `hidden="until-found"`, so page search can open them. Copies are `inert` and hidden from screen readers. Targets at least 76px high. With `prefers-reduced-motion` answers open at once. Without JavaScript everything is open.

## Props

`title`, `lead`, `questions` (`question`, `answer`, `image`, `link`), `defaultOpen`, `multiple`, `onOpenChange`, `end`, `paper`, `ink`, `folds`, `className`, `style`.

## Done when

- No jump is visible when the strips are swapped for the real answer.
- Opening another question while one is still moving works.
- Links in answers can be used, and are out of the tab order when closed.
- It holds from 320px to 1920px, and the console is clean.
