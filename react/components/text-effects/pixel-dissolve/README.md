# Pixel Dissolve

Small tiles blow off the word from the side as you sweep across it, and come back when you return.

**Good for:** games, digital art, tech, festivals.

## Use it

Copy `PixelDissolve.tsx` into your project. It needs React 19 and nothing else to install.

```tsx
import { PixelDissolve } from './PixelDissolve';

<PixelDissolve text="HELLO" color="#ef87ed" background="#20172a" />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `text` | `string` | The word. Short words work best. |
| `color` | `string` | Colour of the letters. |
| `background` | `string` | Colour behind them. |
| `speed` | `number` | Speed of the motion. 1 is normal. |
| `intensity` | `number` | Strength of the effect. 1 is normal. |
| `paused` | `boolean` | Stops the motion. |
| `font` | `string` | A CSS font family that is already loaded on the page. |
| `poster` | `boolean` | Fills the whole frame like the sample poster, with sample lettering around the word. |

## Good to know

- The word is drawn on a canvas and has a label for screen readers. If it is your page title, also put it in a real heading.
- With reduced motion it stays still and only answers to the pointer.
- It uses Arial unless you give it a font.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
