# Morning Mist

A hero for a place worth waiting for. At first there is only fog, with the tip of a tower in it. The visitor scrolls, the fog drifts and tears open, and a castle stands there. Its lamps go on one after another, the sun comes up, and the name rises large out of the mist, behind the towers. The pointer can wipe the fog away too.

**Good for:** a hotel, a castle, a vineyard, a village, a film, or any place with a view.

## Use it

Copy `MorningMist.tsx` and `MorningMist.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { MorningMist } from './MorningMist';

<MorningMist
  title="Castle Morrow"
  lines={['At six, the valley is gone.', 'By seven, somebody lights the lamps.']}
  text="Twelve rooms above the fog. Breakfast when it lifts."
  action={{ label: 'Stay a night', href: '/rooms' }}
/>
```

No parent may have `overflow: hidden`, or the picture will not stay in place while scrolling. Use `overflow: clip` instead.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | Name of the place, up to about 14 letters. It becomes smaller to fit. |
| `lines` | `string[]` | two samples | One or two short sentences in the fog. |
| `text`, `action` | `string`, `{ label, href }` | samples | Appear at the bottom together with the name. |
| `photo` | `{ src, focus, outline }` | sample | See below. |
| `fog` | `[night, day]` | grey blue, warm sand | Colours of the fog before and after sunrise. |
| `length` | `number` | `2.4` | How far the section scrolls, in screen heights. |
| `className`, `style` | | | Added to the section. |

## Your own photo

- Take a wide photo (2:1 is best) with a building or a hill in front of a light, plain background. Real mist in it helps.
- `focus` is the place from left to right, 0 to 1, that phones show in the middle.
- `outline` is a list of points along the upper edge of everything that stands in front of the name, from left to right, each as `[x, y]` from 0 to 1. Thirty points are enough. Without care here the name seems to cut through the towers.
- Lamps are found by their warm colour. In a photo without warm light, nothing goes on.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.

## Good to know

- The name is a real `h1`. Without JavaScript or WebGL 2 it stands on the photo with text and button.
- The button can be reached only when it is visible, after scrolling. Put your most important link in the menu too.
- Windows and macOS have a switch that turns animation off. For visitors who use it the fog stands still and only gets thinner while they scroll, and so it will for you when you test.
- The typefaces are Bellefair and Alata (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server: [johnygoerend](https://unsplash.com/@johnygoerend). The hotel is made up and has nothing to do with the castle in the photo.
