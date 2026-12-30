# Grain by Grain

A comparison chart made of real sand. Two dunes grow step by step while the visitor scrolls: the higher one in the evening sun, the other in front of it in the shade. The crest is always "now". Wind carries grains off it, sand slides down the steep side, and the sun travels along behind it. Two numbers count with every step.

**Good for:** savings and pensions, energy and running costs, subscriptions, anything where a small difference grows over time.

## Use it

Copy `GrainByGrain.tsx` and `GrainByGrain.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { GrainByGrain } from './GrainByGrain';

<GrainByGrain
  title="Your heating bill, winter by winter"
  unit="Winter"
  dunes={[
    { label: 'Gas boiler', values: [0, 1900, 3900, 6000, 8200, 10500] },
    { label: 'Heat pump', values: [0, 900, 1800, 2750, 3700, 4700] },
  ]}
  format={(v) => `€${Math.round(v).toLocaleString('en-US')}`}
  note="Sample figures for a home of 120 square metres."
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `dunes` | savings | Two of `{ label, values }`, the higher one first. One value per step, the same number for both, three to about a hundred. Values may not be negative. |
| `format` | euro | Writes a value. |
| `unit` | `Year` | The name of a step. |
| `title`, `text`, `note` | sample | Texts. Say in `note` where the numbers come from. |
| `action` | sample | The button, or `null`. |
| `sand` | ripples | `src`, `srcSet` and `crest`, the height where the sand begins in the photo. |
| `pace` | `3` | Screens of scrolling, 1.5 to 5. |

## Good to know

- Both dunes use the same scale from zero, so their heights can be compared fairly.
- The slider and the scroll bar are one. Drag it, or use the arrow keys, and the page moves with it. Screen readers hear both values for every step.
- A mouse over the dunes shows the values of that step.
- With reduced motion, without JavaScript and without WebGL 2, a plain drawing of both lines stands with the final numbers.
- The typeface is Epilogue (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- The sand is by [marjantaghipour](https://unsplash.com/@marjantaghipour) on Unsplash, under the Unsplash licence. The brand and figures are samples, not advice.
