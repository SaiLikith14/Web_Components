# Doorbells FAQ

Build a section with frequently asked questions in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The questions are the name cards on a brass doorbell panel. Use photos for the brass and the wall, CSS for everything on the panel, and a small canvas for the holes of the intercom.

## Creative direction

A guest house at dusk. Dark terracotta plaster, a polished brass panel, warm light from a window.

## Copy

"Somebody is always home". Five short questions such as "Can I arrive late?" with friendly answers of one or two sentences. A link "Ask something else".

## Typography

Federo for the heading (up to 96px), the name cards and the answers (up to 50px). Alegreya Sans for the rest, 22px.

## Layout

The panel on the left, the heading, the light and the link on the right. On phones they stand below each other, and the panel and the answer fit on one screen.

## The panel

- Real brass, bevelled edges, four slotted screws, each turned differently.
- Rows of drilled holes for the intercom.
- Name cards behind glass with a sunk frame, and next to each a round push button in a turned ring.

## Motion

- The button goes in when pressed, its card lights up, and the holes open and close in rings around a warm glow for two and a half seconds.
- The light on the wall flickers twice and stays on. It has the shape of an arched window with bars and soft edges, and the plaster stays visible in it.
- A gleam on the brass follows the pointer.

## Accessibility

Real buttons with a pressed state and a visible focus ring. The answer is a polite live region. With `prefers-reduced-motion`, no flicker and no trembling.

## Performance

Draw the holes only while the voice speaks. Release everything on unmount.

## Props

`title`, `bells` (`question`, `answer`), `start`, `quiet`, `action`, `wall`, `brass`, `className`, `style`.

## Done when

- You ring all five bells, although you had only one question.
- It works from 320px to 1920px, and the console is clean.
