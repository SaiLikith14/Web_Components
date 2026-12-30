# Liquid Glass

A music player made of thick glass over a moving ribbon of light. The glass really bends and blurs the colours behind it, and the player plays.

**Good for:** music apps, podcasts, artists, app launches, audio brands.

## Use it

Copy `LiquidGlass.tsx` and `LiquidGlass.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { LiquidGlass } from './LiquidGlass';

<LiquidGlass />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `songs` | `string[]` | The song titles. There are three melodies, which repeat. |
| `artist` | `string` | Name below the title. |
| `palette` | `number` | Colour set: 0 violet, 1 lagoon, 2 ember. |
| `light` | `number` | Blur inside the glass, 0 to 1. |
| `detail` | `number` | How strongly the edge bends the light, 0 to 1. |
| `speed` | `number` | Speed of the ribbon. 1 is normal. |
| `paused` | `boolean` | Stops the motion. |

## Good to know

- The three melodies are made in code. Connect your own audio where `loop` is called.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
