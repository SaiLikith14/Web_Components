# Silk

An opening screen covered in moving silk. Heavy folds slide across the page with a soft shine, behind one large name in italics.

**Good for:** perfume, fashion, cosmetics, wine, weddings, hotels.

## Use it

Copy `Silk.tsx` and `Silk.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { Silk } from './Silk';

<Silk />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `string` | The large name. |
| `label` | `string` | Small text above the name. |
| `text` | `string` | Line below the name. |
| `palette` | `number` | Colour set: 0 red, 1 blue, 2 champagne. |
| `light` | `number` | Strength of the shine, 0 to 1. |
| `detail` | `number` | Number of folds, 0 to 1. |
| `speed` | `number` | Speed of the folds. 1 is normal. |
| `paused` | `boolean` | Stops the motion. |

## Good to know

- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
