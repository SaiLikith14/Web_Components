# Velocity

A sports campaign that runs on scroll. The name shoots off to the left, the camera moves in on the face, and five strips slide up into a photo of the runner in full stride.

**Good for:** sportswear, running events, gyms, car brands, product launches.

## Use it

Copy `Velocity.tsx` and `Velocity.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { Velocity } from './Velocity';

<Velocity />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `string` | The giant name on the first photo. |
| `issue` | `string` | Small text on the first photo. A line break in it is kept. |
| `closing` | `string` | The large line at the end. A line break in it is kept. |
| `caption` | `string` | Small text at the end. A line break in it is kept. |
| `label` | `string` | Small text in the top right corner. |
| `cover` | `string` | Address of the first photo. |
| `coverAlt` | `string` | Describes the first photo. |
| `action` | `string` | Address of the second photo. |

## Good to know

- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
