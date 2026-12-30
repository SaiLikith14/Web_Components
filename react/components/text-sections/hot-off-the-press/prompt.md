# Hot off the Press journal

Build a section for the latest articles in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The articles come off a printing press, drawn with WebGL 2, while the visitor scrolls.

## Creative direction

Heavy cold steel against soft salmon newsprint. Black ink, real photos in a visible newspaper screen, and nothing else.

## Layout

- The cylinder fills the full width at the top, about a quarter of the height. The paper takes the rest and bends away at the bottom edge.
- The first page is the title, as wide as the window, with a double rule and one sentence.
- Then one page per article: photo on one side, headline, one or two sentences and a small note on the other. The sides alternate. On a phone the photo is on top.
- One black button at the bottom right leads to all articles.

## Typography

UnifrakturCook for the title only. Frank Ruhl Libre for everything else, very heavy in the headlines.

## The press

- Lay out the pages with CSS, then draw every word and photo at its place into a texture.
- The cylinder carries the next page as raised type: right side left, upside down, black with ink, with the light catching the edges. Its front moves up while the paper moves down.
- The paper has fibres, small dark specks, a faint trace of the reverse side, four colour dots and a dashed cut between pages.
- Fresh ink shines below the cylinder and dries on the way down.
- When it runs fast, the print blurs.

## Interaction

On arrival the press runs up from blank paper. Scrolling prints the next page, which slows down when it can be read. At rest the paper flutters and the cylinder rocks a little. The light follows the pointer.

## Accessibility

Real headings, texts and links lie over the drawing, so they can be selected, clicked and reached with Tab. With `prefers-reduced-motion` or without WebGL, show a plain list.

## Done when

- The type on the cylinder is the same page that comes out below.
- Every article can be read without effort.
- It holds from 320px to 1920px with a clean console.
