# Magnetic Letters

Each letter leans out of the line towards the pointer and snaps back behind it.

**Good for:** studios, portfolios, playful brands.

## Use it

Copy `MagneticLetters.tsx` into your project. It needs React 19 and nothing else to install.

```tsx
import { MagneticLetters } from './MagneticLetters';

<MagneticLetters text="HELLO" color="#262319" background="#ffad7c" />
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
