# Prism Billboard

The kind of billboard you see beside a road: a wall of three-sided slats that turn and show another picture. Here it is the whole opening of a page. The slats turn in a wave, catch the sun for a moment, and close again. They part under the pointer, and a click sends the wave off from that place.

**Good for:** a zoo, a festival, a museum, a sports brand, or any campaign with three strong pictures.

## Use it

Copy `PrismBillboard.tsx` and `PrismBillboard.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { PrismBillboard } from './PrismBillboard';

<PrismBillboard
  title="Come and stare"
  text="The wild park is open every day, even in the rain."
  action={{ label: 'Plan your visit', href: '/visit' }}
  pictures={[
    { word: 'Stripes', src: '/tiger.jpg', alt: 'A tiger', focus: [0.5, 0.4], color: '#ffd21f' },
    { word: 'Pink', src: '/flamingo.jpg', alt: 'A flamingo', focus: [0.4, 0.4] },
    { word: 'Loud', src: '/parrot.jpg', alt: 'A parrot', focus: [0.5, 0.4], color: '#fff34a' },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The heading below the board. |
| `text` | `ReactNode` | sample | One short sentence beside it. |
| `action` | `{ label, href }` | sample | The button. |
| `pictures` | three times `{ word, src, alt, focus, color }` | samples | Exactly three. `focus` is the point that stays in view, from 0 to 1. |
| `seconds` | `number` | `5.5` | Time until the next picture. `0` turns the clock off. |
| `slat` | `number` | `62` | Width of one slat on a wide screen, in pixels. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Words of three to eight letters look best. They fill the width of the board.
- Visitors can stop the clock with the pause button and choose a picture by its word.
- Between two pictures nothing is drawn, so the board costs almost no power while it rests.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. For visitors who use it the pictures change at once and only on request, and so they will for you when you test.
- Without JavaScript or WebGL 2, the first picture is shown.
- The typefaces are Bungee and Saira (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: [thesaboo](https://unsplash.com/@thesaboo) (tiger), [merlijnrene](https://unsplash.com/@merlijnrene) (flamingo) and [davidclode](https://unsplash.com/@davidclode) (lorikeet). The wild park is made up.
