# Collection Wall

A wall of portraits without gaps, in columns that rise at different speeds while you scroll. A tennis ball bounces through it, and every head really turns to follow. The ball comes to your pointer, and the one you point at tilts its head and comes closer.

**Good for:** a rescue shelter, a team page, speakers, players, artists, characters: any group of faces.

## Use it

Copy `CollectionWall.tsx` and `CollectionWall.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { CollectionWall } from './CollectionWall';

<CollectionWall
  title="Who is coming home with you?"
  text="Twelve dogs are looking for their person."
  action={{ label: 'Plan a visit', href: '/visit' }}
  items={[
    {
      name: 'Moose', detail: 'Five months. Growing into those ears.', href: '/dogs/moose',
      src: '/moose.jpg', alt: 'A grey puppy with wide eyes', ground: '#62b4c6', ink: '#2b1020',
      face: [0.47, 0.5, 0.33], nose: [0.47, 0.63],
    },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `text` | `ReactNode` | sample | The heading and the sentence under it. |
| `action` | `{ label, href }` | sample | The button next to the sentence. |
| `items` | `WallItem[]` | twelve dogs | The tiles, row by row. See below. |
| `meet` | `string` | `'Meet'` | Stands before the name on the label that appears when you point at a tile. `''` leaves the label out. |
| `length` | `number` | `1` | Length of the scroll, 0.5 to 4. |
| `turn` | `number` | `1` | How far the heads turn, 0 to 1.4. |
| `className`, `style` | | | Added to the section. |

An **item** has a `name` (up to about 7 letters), `href`, `src` and `alt`, and optional `detail` and `srcSet`. `ground` is the colour of the backdrop in the photo and `ink` the colour of the type on it. `face` says where the head is: the middle, x and y from 0 to 1, and half its width as a part of the photo's width. `nose` is the tip of the nose, which moves most.

## Good to know

- Choose photos with a plain backdrop and some of it above the head. The names stand on that backdrop, and the turning head moves over it.
- Twelve items fill the wall evenly in two, three and four columns. Other numbers work when there are at least two for each column.
- All columns end flush with the bottom of the screen, so the next section can follow directly.
- On touch screens the ball bounces by itself, and a tap throws it.
- Every tile is a normal link with a heading. A tile that gets keyboard focus is brought to the middle of the screen.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the still version, and so will you when you test.
- With reduced motion, without JavaScript or without WebGL 2, it is a normal grid with each name above its photo.
- The typefaces are Bagel Fat One and Nunito Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server, by [ngilfanov](https://unsplash.com/@ngilfanov), [louisesmithma](https://unsplash.com/@louisesmithma), [alexandredaoust](https://unsplash.com/@alexandredaoust), [victor_vector](https://unsplash.com/@victor_vector), [nspm](https://unsplash.com/@nspm) (Yuki and Rusty), [alvannee](https://unsplash.com/@alvannee), [woooooooooof](https://unsplash.com/@woooooooooof), [_karsten](https://unsplash.com/@_karsten), [y_duchesne](https://unsplash.com/@y_duchesne), [ciabattespugnose](https://unsplash.com/@ciabattespugnose) and [lum3n](https://unsplash.com/@lum3n). The shelter, the names and the stories are samples.
