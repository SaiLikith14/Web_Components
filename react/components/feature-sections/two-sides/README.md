# Two Sides

One section, two choices. The left half burns and the right half is frozen, and the edge between them is real-looking fire. The side the visitor goes to opens up and shows more: the flames run forward and melt the ice, or frost creeps over the fire.

**Good for:** two menus, two products, two programmes, day and night, hot and cold, for him and for her: any choice between two opposites.

## Use it

Copy `TwoSides.tsx` and `TwoSides.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { TwoSides } from './TwoSides';

<TwoSides
  title="Two kitchens under one roof"
  fire={{
    word: 'Fire', text: 'Oak, smoke and patience.', src: '/grill.jpg', alt: 'A steak over open flames', ink: '#ffe9cf',
    items: [{ name: 'Tomahawk, burnt butter', detail: 'for two' }],
    action: { label: 'See the fire menu', href: '/fire' },
  }}
  ice={{
    word: 'Ice', text: 'Opened to order and served cold.', src: '/oysters.jpg', alt: 'Oysters on ice', ink: '#0b2536',
    items: [{ name: 'Oysters, green apple', detail: 'six' }],
    action: { label: 'See the ice menu', href: '/ice' },
  }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | Small heading above both sides. |
| `fire`, `ice` | `Side` | sample | The two sides. See below. |
| `open` | `number` | `0.7` | How far a side opens, 0.5 to 0.8. On tall screens it stops at 0.65. |
| `heat` | `number` | `1` | Height of the flames. |
| `className`, `style` | | | Added to the section. |

A **side** has `word` (up to about 6 letters), `action`, `src` and `alt`, and optional `text`, `items` (up to three lines, shown when the side is open), `srcSet`, `focus` (the subject of the photo, 0 to 1, which stays in the middle of its side), `zoom` and `ink`.

## Good to know

- Choose a dark photo with a light `ink` for the fire, and a bright photo with a dark `ink` for the ice.
- On tall screens the ice lies above and the fire burns upwards from below.
- It opens with the mouse, with a tap and with the Tab key. Both links are always in reach.
- It never stands still: flames, sparks, steam, glittering ice and cold breath. After a few quiet seconds the edge wanders a little by itself.
- The section is at least 620 pixels high.
- Photos from another server must allow cross-origin use (CORS). Unsplash does. Others are shown as normal images with a straight edge.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the still version, and so will you when you test.
- With reduced motion, without JavaScript or without WebGL 2, both sides stand next to each other with all their text.
- The typefaces are Chonburi and Mulish (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: the steak by [emersonvieira](https://unsplash.com/@emersonvieira), the oysters by [edoardo_cuoghi_98](https://unsplash.com/@edoardo_cuoghi_98). The restaurant and its dishes are samples.
