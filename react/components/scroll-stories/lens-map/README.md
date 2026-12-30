# Lens Map

One sentence in the middle of a drawing made of 45 thin ellipses, which turns and opens towards you as you scroll past.

**Good for:** opticians, science, technology, consultants, any page that needs a pause.

## Use it

Copy `LensMap.tsx` and `LensMap.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { LensMap } from './LensMap';

<LensMap />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `string` | The sentence. |

## Good to know

- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
