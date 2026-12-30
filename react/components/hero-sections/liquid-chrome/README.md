# Liquid Chrome

A hero with a ring of molten metal in front of a very large headline. The ring turns slowly, reaches for the pointer, breaks into drops while you press, and pours itself back.

**Good for:** jewellers, watchmakers, metal workshops, perfume, car detailing, music releases.

## Use it

Copy `LiquidChrome.tsx` and `LiquidChrome.css` into the same folder of your project. It needs React 18 or newer and nothing else to install. Tailwind is not needed and does not get in the way.

```tsx
import { LiquidChrome } from './LiquidChrome';

<LiquidChrome
  headline={['Silver', 'that never', 'sat still']}
  cta={{ label: 'Shop the rings', href: '/rings' }}
  ground="#ff4a1c"
/>
```

In Next.js it works as it is: the file is marked `'use client'`.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `headline` | `string[]` | three lines | One entry per line. The type sizes itself to the longest line. |
| `children` | `ReactNode` | a short text | The words beside the button. |
| `cta` | `{ label, href }` | Shop the rings | The main button. |
| `ground` | CSS colour | `#ff4a1c` | The background. The metal reflects it. |
| `ink` | CSS colour | `#160804` | Type and controls. Keep a contrast of 4.5 to 1 with the ground. |
| `finishes` | `{ name, color }[]` | Silver, Gold, Blackened | Metals to choose from. One entry hides the choice. |
| `defaultFinish` | `number` | `0` | The finish it starts with. |
| `onFinishChange` | `(finish, index) => void` | none | Runs when the visitor picks another finish. |
| `splitLabels` | `[string, string]` | Break the ring, Pour it back | The button that breaks and joins the ring. |
| `speed` | `number` | `1` | Turning and rippling. `0` holds it still until it is touched. |
| `pull` | `number` | `1` | How strongly the metal reaches for the pointer, 0 to 2. |
| `weight` | `number` | `1` | Thickness of the ring, 0.5 to 1.6. |
| `ripple` | `number` | `1` | Depth of the ripples, 0 to 2. |
| `className`, `style` | | | Added to the section. |

Your own typeface: delete the `@import` line in the CSS and set `--lc-display` and `--lc-text` on `.lc` or any parent.

## Good to know

- One WebGL 2 canvas. The loop stops when the hero is off screen or the tab is hidden, and draws fewer pixels on a slow device.
- With reduced motion the ring is a still picture. The finish and the button still work.
- Without WebGL a flat metal ring takes its place, and the headline, text and button stay as they are.
- The typeface is Anybody (SIL Open Font License), loaded from Google Fonts.
