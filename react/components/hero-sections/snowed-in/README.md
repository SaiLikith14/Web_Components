# Snowed In

A cabin at night, warm light in the windows, and snow that never stops. It piles up on every edge of the heading. Brush over the letters and it falls off in lumps. Now and then some slides off by itself.

**Good for:** a cabin, a hotel, a winter sale, a ski school, or any site that wants a quiet, cosy opening.

## Use it

Copy `SnowedIn.tsx` and `SnowedIn.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { SnowedIn } from './SnowedIn';

<SnowedIn
  title="Snowed in"
  text="No road, no signal, no visitors. Breakfast is at nine."
  action={{ label: 'See free weeks', href: '/weeks' }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The heading that the snow falls on. |
| `text` | `ReactNode` | sample | One or two short sentences at the top. |
| `action` | `{ label, href }` | sample | The button. |
| `photo` | `{ src, srcSet, alt, focus }` | sample | A night scene with snow in the foreground. `focus` is the point that stays in view, from 0 to 1. |
| `letters` | `string` | orange red | Colour of the letters. |
| `snow` | `number` | `1` | How hard it snows, from 0 to 2. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Keep the title to about 10 letters. Fat letters with flat tops hold the most snow.
- The heading stays real text, so it can be found and read aloud.
- Another typeface works too: set `--si-display`, and the snow finds the new edges by itself.
- On touch screens, a finger that moves over the letters brushes the snow off.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the snow lying still, and so will you when you test.
- Without JavaScript or WebGL 2, the heading stands on the photo without snow.
- The typefaces are Ultra and Source Sans 3 (Apache License and SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server, by [seancdavis](https://unsplash.com/@seancdavis). The cabin offer is a sample.
