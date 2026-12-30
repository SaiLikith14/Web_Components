# Type Press

An opening screen with one word printed six times. Move over the print and the letters swell where you are, as if a press rolled over them. Visitors can type their own word.

**Good for:** type foundries, design studios, print shops, magazines, festivals.

## Use it

Copy `TypePress.tsx` and `TypePress.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { TypePress } from './TypePress';

<TypePress />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `word` | `string` | The printed word at the start, up to nine letters. |
| `brand` | `string` | Name in the top left corner. |
| `tagline` | `string` | Small text in the top right corner. |
| `heading` | `string` | The headline. A line break in it is kept. |
| `text` | `string` | The text below the headline. |
| `paper` | `string` | Colour of the paper. |
| `ink` | `string` | Colour of the ink. |
| `onWordChange` | `(word: string) => void` | Called when the visitor types. |

## Good to know

- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
