# Portrait

An opening screen like a fashion magazine cover. One portrait fills it with the name across the top, and when you scroll the name lifts off while the face comes closer.

**Good for:** fashion, eyewear, beauty, photographers, magazines.

## Use it

Copy `Portrait.tsx` and `Portrait.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { Portrait } from './Portrait';

<Portrait />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `string` | The giant name. |
| `line` | `string` | The italic line. |
| `action` | `string` | Text of the button. |
| `href` | `string` | Where the button goes. |
| `note` | `string` | Small text in the lower left corner. A line break in it is kept. |
| `image` | `string` | Address of the portrait. |
| `alt` | `string` | Describes the portrait. |

## Good to know

- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
