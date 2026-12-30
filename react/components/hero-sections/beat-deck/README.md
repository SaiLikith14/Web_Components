# Beat Deck

An opening screen with a drum machine you can play. Tap the pads to write a loop, change the tempo, start with a ready groove, and hear it.

**Good for:** music apps, instrument makers, studios, event sites, product launches.

## Use it

Copy `BeatDeck.tsx` and `BeatDeck.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { BeatDeck } from './BeatDeck';

<BeatDeck />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `brand` | `string` | Name in the top left corner. |
| `tagline` | `string` | Small text in the top right corner. |
| `heading` | `string` | The large headline. A line break in it is kept. |
| `text` | `string` | The text below the headline. |
| `model` | `string` | Name printed on the machine. |
| `initialBpm` | `number` | Tempo at the start, 70 to 160. |
| `onPatternChange` | `(rows: number[]) => void` | Called with the four rows, as bits, after each change. |

## Good to know

- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
