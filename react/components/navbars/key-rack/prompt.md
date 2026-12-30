# Key Rack navigation

Build a site header in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. Every menu item has a real old key that hangs from a hook below the bar. Cut the keys out of a photo with an SVG filter, and swing them with a small pendulum simulation.

## Creative direction

The key board of a small hotel. Dark planks, brass hooks, rusty keys, a sunny yellow wall behind.

## Copy

"The Night Porter". Rooms, Kitchen, Garden, Prices, Getting here. Button "Book a room".

## Typography

Coustard 900, 18px in the bar.

## Layout

A bar of 84px that sticks to the top: name on the left, items in the middle, button on the right. The keys hang below the bar over the page, each of a different length. Below 960px a button opens a full page with three keys in a row and the names under them.

## The keys

- Take single keys from one photo of a wall full of keys. Keep what is dark, drop what is light, close small holes, add a soft shadow.
- The hook goes through the ring.
- The key of the current page is gone. Only the empty hook is left, and the name is underlined.

## Motion

- Each key swings around its hook with its own rhythm. The pointer pushes it in the direction it moves, and scrolling shakes all of them.
- When the visitor scrolls, the keys are pulled up behind the bar. They come down when the bar is touched, focused, or at the top of the page.
- When a key is taken, it comes towards the viewer and is gone. The one before returns.

## Accessibility

A `nav` with a list of links and `aria-current`. The menu button has `aria-expanded`, Escape closes the menu and returns the focus. With `prefers-reduced-motion`, nothing swings.

## Performance

Run the simulation only while a key moves. Use transforms only. Release everything on unmount.

## Props

`name`, `home`, `items`, `current`, `action`, `words`, `wood`, `onNavigate`, `className`, `style`.

## Done when

- You play with the keys before you read the page.
- It works from 320px to 1920px, and the console is clean.
