# Neon Rain

A dark brick wall, a wet street, and a sign that is still off. As you scroll, the letters flicker on one after another. Each one lights up the bricks around it and mirrors in the puddles below, where raindrops break the picture. Move the pointer over a letter and it loses contact for a moment.

**Good for:** a bar, a late kitchen, a club, a hotel, a cinema, or one short sentence that should be remembered.

## Use it

Copy `NeonRain.tsx` and `NeonRain.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { NeonRain } from './NeonRain';

<NeonRain
  lines={[
    { text: 'Come in,', color: '#ff3a1c' },
    { text: 'it’s raining', color: '#2ff0b0' },
  ]}
  text="Hot soup, buttered toast and dry socks until four in the morning."
  action={{ label: 'Find the door', href: '/visit' }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `lines` | `{ text, color }[]` | two samples | One to three lines, up to 48 letters together. `color` is the light, as `#rrggbb`. |
| `text` | `ReactNode` | sample | One short sentence on the street. |
| `action` | `{ label, href }` | sample | The button. |
| `rainLabels` | `[stop, start]` | `Stop the rain`, `Let it rain` | Labels of the small button. |
| `wall` | `string` | sample | Photo of a brick wall, dark ones work best. |
| `street` | `string` | sample | Photo of asphalt, taken from above. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Short words look best. The sign is set as large as it fits, and wraps by itself on phones.
- The sentence is a real `h2`, for screen readers and search engines.
- The first word comes on by itself, the rest follows the scroll. Scroll back up and the letters go off again.
- The small button stops the rain and holds the drops in the puddles still.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the whole sign lit in a still picture, and so will you when you test.
- Without JavaScript or WebGL 2, the sentence glows on the brick photo.
- The typefaces are Tilt Neon and Gantari (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: [nordwood](https://unsplash.com/@nordwood) (wall) and [kevinmueller](https://unsplash.com/@kevinmueller) (asphalt).
