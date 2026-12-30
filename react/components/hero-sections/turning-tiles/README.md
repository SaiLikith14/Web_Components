# Turning Tiles

A wall of hand painted tiles, put up in the wrong order. Then every tile lifts off, turns, and drops into place, until a rooster and your heading stand there in blue. Move the mouse and the tiles below it turn away and back. Click, and a wave runs through the whole wall.

**Good for:** a tile maker, a kitchen studio, a pottery, a restaurant, or any brand with something made by hand.

## Use it

Copy `TurningTiles.tsx` and `TurningTiles.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { TurningTiles } from './TurningTiles';

<TurningTiles
  title="Fired twice"
  text="Hand painted tiles. They will outlive your kitchen."
  action={{ label: 'Order a sample tile', href: '/samples' }}
  photo={{ src: '/rooster.jpg', alt: 'A rooster', white: 0.4 }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | Two or three short words, one on each line. |
| `text` | `ReactNode` | sample | One or two short sentences. |
| `action` | `{ label, href }` | sample | The button. |
| `photo` | `{ src, alt, crop, white }` | sample | One dark thing on a brighter, plain background. `crop` is left, top, width and height from 0 to 1. Everything brighter than `white` stays unpainted. |
| `colors` | `[glaze, paint, border]` | white, blue, yellow | The colours. |
| `rows` | `number` | `7` | How many tiles stand on top of each other on a wide screen, from 4 to 14. |
| `className`, `style` | | | Added to the section. |

## Good to know

- The painting is made from the photo in the browser: four washes of blue and darker outlines. Try a few values for `white` between 0.3 and 0.7.
- The heading stays real text, so it can be found and read aloud.
- On touch screens, a tap sends the wave.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the finished wall, and so will you when you test.
- Without JavaScript or WebGL 2, the heading stands beside the plain photo.
- The typefaces are Yeseva One and Urbanist (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server, by [luciopatoneph](https://unsplash.com/@luciopatoneph). The tiles, the glaze and the border are drawn.
