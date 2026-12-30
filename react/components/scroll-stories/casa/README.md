# Casa

A house that opens on scroll. The camera moves towards the outside wall, a window grows in the middle, and you end up in the living room with a view of the sea and room for a text.

**Good for:** architects, interior designers, estate agents, holiday homes, hotels.

## Use it

Copy `Casa.tsx` and `Casa.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { Casa } from './Casa';

<Casa />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `string` | The giant name on the first photo. |
| `kicker` | `string` | Small text above the name. |
| `brand` | `string` | Name in the top left corner. |
| `label` | `string` | Small text in the top right corner. |
| `heading` | `string` | The large line on the page at the end. A line break in it is kept. |
| `text` | `string` | The text below that line. |
| `outside` | `string` | Address of the first photo. |
| `outsideAlt` | `string` | Describes the first photo. |
| `inside` | `string` | Address of the second photo. |
| `insideAlt` | `string` | Describes the second photo. |

## Good to know

- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
