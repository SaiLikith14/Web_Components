# Afterglow

An opening screen with a mountain view that you scrub through the day. The sun crosses the sky, the ridges change colour, and at night the stars and the moon come out.

**Good for:** mountain hotels, cabins, travel, outdoor brands, wellness retreats.

## Use it

Copy `Afterglow.tsx` and `Afterglow.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { Afterglow } from './Afterglow';

<Afterglow />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `brand` | `string` | Name in the top left corner. |
| `tagline` | `string` | Small text in the top right corner. |
| `title` | `string` | The large name. |
| `text` | `string` | The line below it. |
| `sliderLabel` | `string` | Text beside the slider. |
| `initialHour` | `number` | Time of day at the start, 6 to 22. |
| `onTimeChange` | `(hour: number) => void` | Called when the visitor moves the slider. |

## Good to know

- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
