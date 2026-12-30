# Lens Ring

A camera lens as large as the screen, with a picture in the glass. As you scroll, the engraved ring turns to the next name, nine steel blades close, and open again on the next picture, which screws itself into place. The page takes on a new colour each time. With a mouse you can also take hold of the ring and turn it.

**Good for:** a photographer, an architect, a travel story, a portfolio, or any three to eight pictures that each deserve a moment alone.

## Use it

Copy `LensRing.tsx` and `LensRing.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { LensRing } from './LensRing';

<LensRing
  title="Three ways to go upstairs"
  pictures={[
    { name: 'Ember', text: 'Glowing steps around a cool blue drum.', src: '/ember.jpg', alt: 'Orange spiral stairs', href: '/ember', color: '#c23a12' },
    { name: 'Conch', text: 'Plaster and oak, curled up like a shell.', src: '/conch.jpg', alt: 'Cream spiral stairs', href: '/conch', color: '#e9d3a8', ink: '#22170a' },
    { name: 'Keyhole', text: 'White curves with a garden at the bottom.', src: '/keyhole.jpg', alt: 'White spiral stairs', href: '/keyhole', color: '#2c6b3a' },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The heading at the top. |
| `pictures` | `{ name, text, src, alt, href, focus, zoom, color, ink }[]` | six samples | Three to eight. `focus` is the point in the middle of the lens, from 0 to 1. `color` is the page, `ink` the text on it (white if left out). |
| `linkLabel` | `string` | `See the staircase` | The link below each text. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Names of up to ten letters fit on the ring. Use shorter ones with eight pictures.
- Round and centred subjects look best: stairs, plates, flowers, tunnels, domes.
- Choose `color` and `ink` so that the text stays easy to read.
- On touch screens a swipe scrolls as usual, and the ring follows.
- The dots are real buttons, so the lens also works with the keyboard.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it get a lens that stands still and changes at once with the dots or the ring, and so will you when you test.
- Without JavaScript or WebGL 2, the pictures and texts stand in a list.
- The typeface is Encode Sans Expanded (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: [himal_r](https://unsplash.com/@himal_r) (Ember), [pkmfaris](https://unsplash.com/@pkmfaris) (Honeycomb), [aesroma](https://unsplash.com/@aesroma) (Conch), [danfreemanphoto](https://unsplash.com/@danfreemanphoto) (Keyhole), [elcarito](https://unsplash.com/@elcarito) (Husk) and [luddelorentz](https://unsplash.com/@luddelorentz) (Snail). The names are made up.
