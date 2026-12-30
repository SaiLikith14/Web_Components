# Night Drive

You sit behind the wheel on a forest road at night. One lamp lights the scene, and scrolling switches it from low beam to high beam to fog light. Each time the road looks different: a flat carpet that ends at the horizon, a long throw that reaches the trees, or a low wide band under the fog. Posts flash up as you pass, and the beam follows the pointer.

**Good for:** headlamps, bike lights, torches, cameras, cars, or anything that has to prove itself in the dark.

## Use it

Copy `NightDrive.tsx` and `NightDrive.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { NightDrive } from './NightDrive';

<NightDrive
  title="See the bend before it comes"
  action={{ label: 'Get the lamp', href: '/lamp' }}
  beams={[
    { kind: 'low', name: 'Town', reach: 45, text: 'A flat, even carpet of light.' },
    { kind: 'high', name: 'Forest', reach: 180, text: 'The long throw for empty roads.' },
    { kind: 'fog', name: 'Fog', reach: 15, text: 'Low and very wide.' },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The heading. |
| `beams` | `{ kind, name, reach, text }[]` | three samples | `kind` is `low`, `high` or `fog` and sets the light. `reach` is the large number. |
| `unit` | `string` | `m` | Stands behind the number. |
| `action` | `{ label, href }` | sample | The button. |
| `light` | `string` | `#fff1d6` | Colour of the light. Try `#ffd48a` for an old bulb. |
| `road` | `string` | sample | Photo of a straight road by day. It is turned into night in the browser. |
| `horizon` | `[x, y]` | `[0.49, 0.64]` | The point in the photo where the road ends, from 0 to 1. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- `reach` only changes the number. The picture of each `kind` is always the same, so use honest figures.
- For your own photo, take one with an overcast sky and a road that runs straight away from you.
- "Pull over" stops all movement, "Drive on" starts it again.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see a still road and change the light with the buttons, and so will you when you test.
- Without JavaScript or WebGL 2, the heading and all three texts stand on the darkened photo.
- The typefaces are Oxanium and Sarabun (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server: [andrew_svk](https://unsplash.com/@andrew_svk) (road). The lamp and its figures are made up.
