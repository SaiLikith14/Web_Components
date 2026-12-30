# Chrome

An opening screen with a knot of polished metal that turns in the dark. Rainbow light runs over it, and it follows the pointer.

**Good for:** tech brands, design studios, music, jewellery, product launches.

## Use it

Copy `Chrome.tsx` and `Chrome.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { Chrome } from './Chrome';

<Chrome />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `string` | The large name. |
| `label` | `string` | Small text above the name. |
| `text` | `string` | Small text below the name. |
| `palette` | `number` | Colour set: 0 rainbow, 1 ice, 2 gold. |
| `light` | `number` | Amount of colour on the metal, 0 to 1. |
| `detail` | `number` | Thickness of the tube, 0 to 1. |
| `speed` | `number` | Turning speed. 1 is normal. |
| `paused` | `boolean` | Stops the turning. |

## Good to know

- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
