# Kitchen Scales pricing

Build a pricing section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Visitors put together an offer by placing brass weights on an old kitchen scale. Cut the scale and the weight out of photos with clip paths, and draw the dial and the needle as SVG.

## Creative direction

A grocer's shop around 1950. Tomato red wall, dark wooden counter, a cream and mint green scale with chipped paint, worn brass.

## Copy

"Priced by weight". "Put on what you need. Take off what you don't." Logo £400, Website £900, Photos £300, Words £200, Launch £500, each with a few words. Button "Wrap it up".

## Typography

Besley 800 for the heading (up to 104px), names, prices and the dial. Radio Canada for the text, 19px.

## Layout

Heading, list and total on the left, the scale on the right, standing on the counter. On phones the scale comes before the list, and the total stays at the bottom of the screen.

## The scale

- The size of a weight follows its price, and the price is engraved on it.
- 24 numbers on the dial, with ticks between them. One turn is a little more than all items together. A few rust stains, two screws, a needle with a decorated tail and a shadow.
- The tray is a part of its own, on two posts.

## Motion

- A chosen weight flies in an arc from the list to the tray. When it lands, the tray dips and bounces, and only then the needle starts.
- The needle is a spring with little damping: it swings past the total and comes to rest.
- The other weights move aside. A removed weight flies back to its place in the list.

## Accessibility

Buttons with a pressed state, and a status text with the total. The scale itself is hidden from screen readers. With `prefers-reduced-motion`, everything jumps to its place.

## Performance

Run the springs only while something moves. Use transforms only. Release everything on unmount.

## Props

`title`, `text`, `items` (`label`, `price`, `text`), `start`, `currency`, `locale`, `total`, `action`, `onChange`, `wall`, `counter`, `className`, `style`.

## Done when

- Visitors add something only to see the needle move.
- It works from 320px to 1920px, and the console is clean.
