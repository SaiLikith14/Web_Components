# Cabin Hero

A quiet opening screen with one dark photo of a glowing cabin by a lake, a large serif line and one button.

**Good for:** cabins, saunas, small hotels, retreats, architects.

## Use it

Copy `CabinHero.tsx` and `CabinHero.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { CabinHero } from './CabinHero';

<CabinHero />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `string` | The large line. |
| `action` | `string` | Text of the button. |
| `href` | `string` | Where the button goes. |
| `left` | `string` | Small text at the bottom left. |
| `right` | `string` | Small text at the bottom right. |
| `image` | `string` | Address of the photo. |
| `alt` | `string` | Describes the photo. |

## Good to know

- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
