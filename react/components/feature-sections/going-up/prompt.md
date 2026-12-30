# Going Up services

Build a services section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. The services are floors, reached by two real lifts in one lobby photo, drawn with WebGL 2.

## Creative direction

A 1930s lobby with inlaid doors, marble and brass, dimly lit. Every room behind the doors is a surprise. Cream text, warm lamps, one dark panel.

## Layout

- The lobby shows two lifts with their arches, continued to both sides on wide windows. On a phone one lift fills the width.
- Inside a room the photo fills the window. The name stands huge at the bottom left, with one short text and one link.
- A panel along the bottom lists all floors as round buttons with names. The current one is lit.

## Typography

Federo for heading and names, Reem Kufi for everything else and for the numbers on the lifts.

## The lifts

- Cut the two leaves of each door out of the photo and slide them into the wall.
- Replace the numbers above the doors with your own, and let them roll as the lift passes the floors.
- When a lift arrives its two lamps light, then the doors open.
- The room is further away than the doors, so it grows much slower than the frame when you walk in. Its light falls on the frame and the floor.

## Interaction

Scrolling walks in, out, and across to the other lift. The lifts take turns. The buttons go to any floor. The view shifts slightly with the pointer.

## Accessibility

A list with real headings, texts and links, and real buttons. With `prefers-reduced-motion` or without WebGL, show the rooms as a plain list.

## Done when

- The doors look as if they had been filmed.
- Nobody notices where the photo of the room begins.
- It holds from 320px to 1920px with a clean console.
