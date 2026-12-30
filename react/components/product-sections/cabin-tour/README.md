# Cabin Tour

A wide photo with numbered points. Press a point and the text below says what you are looking at.

**Good for:** holiday homes, architects, cars, furniture, product tours.

## Use it

Copy `CabinTour.tsx` and `CabinTour.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { CabinTour } from './CabinTour';

<CabinTour />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `string` | The heading. |
| `image` | `string` | Address of the photo. |
| `alt` | `string` | Describes the photo. |
| `locations` | `{ x: number; y: number; label: string; copy: string }[]` | The points: place in percent from the left and the top, name and text. |

## Good to know

- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
