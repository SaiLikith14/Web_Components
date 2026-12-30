# Portrait Notes

Two short quotes, each next to a tall portrait of the person who said it, on alternating sides.

**Good for:** fashion, beauty, coaches, studios, any brand with good customer photos.

## Use it

Copy `PortraitNotes.tsx` and `PortraitNotes.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { PortraitNotes } from './PortraitNotes';

<PortraitNotes />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `notes` | `[quote: string, person: string, photo: string][]` | The quotes: text, name and portrait. |

## Good to know

- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
