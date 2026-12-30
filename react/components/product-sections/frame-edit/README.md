# Frame Edit

Two products side by side. Hover or tap one and the product photo melts into a photo of someone wearing it.

**Good for:** eyewear, jewellery, watches, hats, small shops.

## Use it

Copy `FrameEdit.tsx` and `FrameEdit.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { FrameEdit } from './FrameEdit';

<FrameEdit />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `string` | The heading. |
| `items` | `[name: string, kind: string, product: string, worn: string][]` | The products: name, kind, product photo and photo of someone wearing it. |

## Good to know

- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
