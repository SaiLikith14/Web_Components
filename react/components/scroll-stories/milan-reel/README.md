# Milan Reel

A row of large photos that moves sideways as you scroll down, each with its time and place, like stills from one day.

**Good for:** fashion, travel, photographers, event reports, magazines.

## Use it

Copy `MilanReel.tsx` and `MilanReel.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { MilanReel } from './MilanReel';

<MilanReel />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `string` | The heading. |
| `stills` | `[caption: string, photo: string][]` | The photos in order, each with its caption. |

## Good to know

- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
