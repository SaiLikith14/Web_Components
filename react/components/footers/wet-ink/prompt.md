# Wet Ink footer

Build a footer for a screen printing studio in React and TypeScript, as one `.tsx` file and one `.css` file with no other dependency. While you scroll, a squeegee prints a parrot in four colours. Write the drawing in raw WebGL 2.

## Creative direction

Off-white paper (`#f4f2ee`), four real inks: yellow, pink, blue, black. A worn wooden squeegee with splashes of the ink in use. The result looks like a poster you want to take home, small mistakes included.

## Layout

- The print fills the page with a margin like a real sheet, and register marks left and right.
- The name of the studio runs across the lower part, in red with a rim of bare paper.
- Below it on the paper: a large mail address and one sentence on the left, links and the year on the right.

## Typography

Climate Crisis for the name, as wide as the sheet. Reddit Sans for the rest, 17px or more, the address at 40px.

## The print

- Split the photo into four plates. Each one is a grid of dots at its own angle, and a dot is larger where more ink belongs.
- Inks are see-through: yellow and pink make red, blue over yellow makes green.
- The plates sit a pixel or two off. Ink runs dry in thin streaks towards the end of a pull.
- Fresh ink shines behind the squeegee and turns matt.

## The scroll

The footer stays in place. Four pulls: down, up, down, up. The squeegee has a grip, a rubber blade, a roll of ink in front of it and a shadow.

## The pointer

A steel magnifying glass follows it over the print. The dots in it are drawn large and sharp, not blown up.

## Accessibility

A real footer, heading and links. With `prefers-reduced-motion`, show the finished print.

## Performance

At most 2.4 million pixels. Stop when off screen or hidden. Release everything on unmount.

## Props

`name`, `photo` (`src`, `srcSet`, `alt`, `focus`), `email`, `text`, `links`, `note`, `paper`, `dots`, `length`, `className`, `style`.

## Done when

- Every single pull would make a good poster.
- The name can be read at once.
- It works from 320px to 1920px, runs at 60 frames a second, and the console is clean.
