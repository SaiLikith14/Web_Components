# Ball Room hero

Build a full-screen hero in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. A real, empty palace hall fills with hundreds of glossy balls, drawn with WebGL 2.

## Creative direction

Something very serious meets something very silly. Turquoise walls, gilded ornaments and parquet from one photo. Balls in tomato, pink, cream, cobalt and yellow.

## Layout

- Title in two lines at the top, centred, with one line and one button below it, over a soft dark teal shade.
- The lower half belongs to the balls.

## Typography

Gravitas One for the big words. Kumbh Sans for the rest.

## The room

- Fold the photo into a box with its vanishing point and its far wall, and trace a ray through that box for every pixel. The camera can then move in real perspective.
- The balls reflect the same box, so the windows and the gold show up in them.
- Balls that lie under others are darker, and balls near the floor cast a soft shadow.

## Motion and interaction

- On load the balls pour from the ceiling, bounce and settle.
- Scrolling walks the camera into the hall. The balls make way, more come down, and new words appear at the end.
- A moving pointer pushes balls aside. A click throws a big one into the room.
- The view turns slightly with the pointer.

## Accessibility

A real heading and a real link. With `prefers-reduced-motion` or without WebGL, show the photo with the words.

## Done when

- People throw at least three balls before they read the button.
- Balls never sink into each other or shake when they rest.
- It holds from 320px to 1920px with a clean console.
