# Clean Break project story

Build a scroll story for selected work in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Every project is a pane of glass that breaks and gives way to the next, drawn with WebGL 2.

## Creative direction

Buildings in flat, loud colours, photographed in hard sun. Names in huge white or ink letters across the whole pane. Small white notes for the words. No other decoration.

## Layout

- The pane fills the window. The name is printed on the photo, as wide as the pane, a little above the middle.
- The title is a small white label at the top left, the note with text and link stands at the bottom left.

## Typography

Host Grotesk, ExtraBold for the names, Medium and Bold for the notes.

## The glass

- Photo and name are one print, so the word breaks with the glass.
- Cut the pane along lines that run out from the hit, crossed by uneven rings: small splinters near it, long sharp ones far away. Give each one thickness, a pale green edge and a dark back.
- First the cracks run outward. Then the splinters leave, those near the hit first, turn, come towards the viewer and fall.
- The next project waits behind, darker and slightly larger, and settles as the glass clears.

## Interaction

Scrolling drives the break in both directions. A click strikes the glass at that point and moves on. A soft reflection follows the pointer. On load the first pane puts itself together from its splinters.

## Accessibility

A list with real headings, texts and links. Focus brings a project into view. With `prefers-reduced-motion` or without WebGL, show the photos as a plain list.

## Done when

- The first crack makes people scroll back to see it again.
- Every name can be read while its pane is whole.
- It holds from 320px to 1920px with a clean console.
