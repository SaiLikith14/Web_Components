# Ritual Gallery

A heading that stays in place on the left while three numbered photos with short texts pass by on the right.

**Good for:** hotels, spas, workshops, recipes, services in steps.

## Use it

Copy `RitualGallery.tsx` and `RitualGallery.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { RitualGallery } from './RitualGallery';

<RitualGallery />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `kicker` | `string` | Small text above the heading. |
| `title` | `string` | The heading. |
| `items` | `[title: string, text: string, photo: string][]` | The steps: title, text and photo. |

## Good to know

- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
