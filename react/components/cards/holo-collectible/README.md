# Holo Collectible

A trading card with a foil edge and a real space behind its window. Tilt it and the beetle inside shifts against the back wall, its horn stands in front of the frame, and the foil sends out another colour. Drag to spin the card, press to read the back.

**Good for:** collectible drops, trading card games, museum and club memberships, event passes, music releases, product editions.

## Use it

Copy `HoloCollectible.tsx` and `HoloCollectible.css` into the same folder of your project. It needs React 18 or newer and nothing else to install.

```tsx
import { HoloCollectible } from './HoloCollectible';

<HoloCollectible
  name="Vesper Horn"
  number="07 / 12"
  facts={[{ label: 'Length', value: '58 mm' }]}
  creature={{ hue: 0.9, horn: 1.15 }}
>
  What the back of the card says.
</HoloCollectible>
```

With your own picture instead of a beetle: `image="/cards/dragon.jpg"`. A picture from another domain must be served with CORS headers. A portrait close to 9 by 10 fits best.

The card fills the width of its parent, up to 460px, at 5 to 7.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `name` | `string` | `Vesper Horn` | The title. Long names get smaller to fit. |
| `number` | `string` | `07 / 12` | Small text opposite the name. Pass an empty text to hide it. |
| `facts` | `{ label, value }[]` | three | Up to three short facts. |
| `children` | `ReactNode` | a short text | The back of the card. |
| `creature` | `{ hue, horn, girth, spots }` | | The beetle: colour 0 to 1, horn 0 to 1.4, width 0.8 to 1.2, gold marks 0 to 1. |
| `image` | `string` | none | Your picture in the window. |
| `alt` | `string` | the name | Describes the picture for screen readers. |
| `foil` | `number` | `1` | Strength of the rainbow, 0 to 2. |
| `depth` | `number` | `0.7` | How deep the window is, 0.2 to 1.4. |
| `tilt` | `number` | `24` | Largest tilt under the pointer, in degrees. |
| `stock` | CSS colour | `#0b0c0d` | Colour of the card stock. Keep it dark, or set `--hc-ink`. |
| `onFlip` | `(showsBack) => void` | none | Runs when another side faces up. |
| `className`, `style` | | | Added to the card. |

Your own typefaces: delete the `@import` line and set `--hc-display` and `--hc-text`.

## Good to know

- Each card has its own small WebGL 2 canvas, which draws only while the card moves. Browsers allow about 16 at a time: on a page with many cards, render the ones in view.
- Keyboard: Tab to a card, Enter or Space turns it. With reduced motion it turns at once and does not tilt.
- Without WebGL a printed card with a plain foil edge takes its place.
- Typefaces: Bodoni Moda and Instrument Sans (SIL Open Font License), from Google Fonts.
- `demo.tsx` and `demo.css` show a set of three. You do not need them.
