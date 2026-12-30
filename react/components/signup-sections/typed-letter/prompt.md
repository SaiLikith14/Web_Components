# Typed Letter sign-up

Build a newsletter section in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A typewriter in a real photo comes to life and types what the visitor writes in the form.

## Creative direction

A light green portable typewriter from the seventies in front of a cream wall, straight from the front. Warm, a little old, and in a good mood. The page behind it takes the colours of the wall, so the photo has no edge.

## Layout

- Left: a heading in two lines, one sentence, the address field with its button, and a small note.
- Right: the machine, almost as high as the screen, with room for the paper to grow.
- On phones the words stand on top and the machine below, at full width.

## Typography

Arvo 700 for the heading, up to 92px. Special Elite on the paper and in the field.

## The machine

- One photo, cut into layers with CSS: the wall, the carriage with its lever, the paper, the case, the keys. Clean wall covers the place where the carriage was.
- Every character is struck in the middle of the machine. The carriage moves one step to the left each time, and at the end of a line it runs back while the paper goes up.
- The right key goes down for every letter, with the shift key where it is needed. A steel arm flashes up.
- Characters sit a little uneven, some paler than others. The letter is black, the address is red.

## Behaviour

- The letter is typed when the section comes into view.
- Then the paper follows the field: typing, deleting, pasting. The keys in the photo can be clicked, too.
- Sending: the button waits for the promise, then the machine types its thanks.

## Accessibility

A real form with a label, a real email field and a status line that is read aloud. The machine is hidden from screen readers. With `prefers-reduced-motion`, text appears without movement.

## Performance

No canvas. Animate mostly translate and opacity. Remove pressed keys at once, clear all timers on unmount.

## Props

`title`, `text`, `letter`, `thanks`, `label`, `button`, `note`, `failed`, `onSubscribe`, `className`, `style`.

## Done when

- People type their address a second time, only to see it again.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
