# Flap Board

A whole wall of station flaps. On one side the last flights of the evening, on the other side a photo of the place, cut into flaps as well. Scroll, and the letters rattle to the next row while the photo turns over, flap by flap. Move the mouse over the photo and the next place shows up behind single flaps.

**Good for:** destinations, dates of a tour, opening hours, services, or any list of three to six short names with photos.

## Use it

Copy `FlapBoard.tsx` and `FlapBoard.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { FlapBoard } from './FlapBoard';

<FlapBoard
  title="Last flights"
  action={{ label: 'Pack a bag', href: '/book' }}
  rows={[
    { time: '21:40', name: 'Paris', detail: 'Gate 3 £59', src: '/paris.jpg', alt: 'A red café on a corner' },
    { time: '22:05', name: 'Naples', detail: 'Gate 11 £74', src: '/naples.jpg', alt: 'Houses above a blue bay' },
    { time: '23:45', name: 'Tokyo', detail: 'Gate 5 £620', src: '/tokyo.jpg', alt: 'A crossing at night', focus: [0.4, 0.5] },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The top row, 13 characters at most. |
| `rows` | `BoardRow[]` | six samples | Three to six rows. |
| `rows[].time` | `string` | | Five characters at most. |
| `rows[].name` | `string` | | Seven characters at most. |
| `rows[].detail` | `string` | | The lowest row while this one is chosen, 13 characters at most. |
| `rows[].focus` | `[x, y]` | middle | The point of the photo that stays in view, from 0 to 1. |
| `action` | `{ label, href }` | sample | The button. |
| `colors` | `[flap, letters, chosen]` | black, white, yellow | The colours. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Longer texts are cut off, because a board has only so many flaps.
- The flaps know A to Z, 0 to 9, the letters Ä Ö Ü É È Ç Ñ Ø Å and common signs. Other characters stay empty.
- Every row is a real button: click it, or reach it with the keyboard, and the page scrolls to it.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it change the board with the buttons, without flipping, and so will you when you test.
- Without JavaScript or WebGL 2, the photos stand above a plain list.
- The typefaces are Barlow Condensed and Overpass (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server, by [fredelangloisphoto](https://unsplash.com/@fredelangloisphoto), [thomasbormans](https://unsplash.com/@thomasbormans), [kropachev](https://unsplash.com/@kropachev), [manca_cadez](https://unsplash.com/@manca_cadez), [wesleyphotography](https://unsplash.com/@wesleyphotography) and [linglivestolaugh](https://unsplash.com/@linglivestolaugh). Flights and prices are samples, and some photos were taken elsewhere. The signs in the photos belong to their owners.
