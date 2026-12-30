# Window Seat

An opening screen for a place far away. Mist clears from a bay with one red house under a mountain. The first word stands in the sky behind the ridge, the rest floats on the sea and moves with the swell. A small window hangs in the view. Scroll, and it opens until you sit at the kitchen table, with rain on the glass and a lamp that has just been switched on.

**Good for:** cabins and small hotels, holiday homes, property, travel, restaurants with a view.

## Use it

Copy `WindowSeat.tsx` and `WindowSeat.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { WindowSeat } from './WindowSeat';

<WindowSeat
  words={['Far', 'from everything']}
  brand={{ label: 'Ytterst', href: '/' }}
  arrival={{ title: 'Come in. The kettle is on.', action: { label: 'See free weeks', href: '/weeks' } }}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `outside` | the bay | `src`, `srcSet`, `alt`, and points on the photo from 0 to 1: `ridge` (skyline), `shore` (edge of the water), `chimney`, plus `focus` for narrow screens. |
| `inside` | the kitchen | `src`, `srcSet`, `alt`, `pane` (the glass: left, top, right, bottom) and `lamp`. |
| `words` | Far, from everything | One short word for the sky, then the words on the water. |
| `text`, `peek` | sample | The small text, and the label under the window. |
| `brand`, `shortcut` | sample | The two links at the top, or `null`. |
| `arrival` | sample | `title`, `text` and `action` in the room. |
| `pace` | `2` | Screens of scrolling for the way in, 1 to 4. |
| `ink` | `#b30d18` | Colour of the giant words and the button. |

## Your own photos

Open the outside photo in any image program and note 10 to 20 points along the skyline and along the water, each divided by the width and height of the photo. Without `ridge` the word stands in front of the photo, and without `shore` nothing ripples. The inside photo should show a window with a dark room around it. Photos from another server must allow cross-origin use (CORS); Unsplash does.

## Good to know

- It follows the normal scroll bar. A click on the small window scrolls inside.
- On narrow screens the first word stands in front of the mountain, so that it stays readable.
- With reduced motion, without JavaScript and without WebGL 2, the two photos stand below each other with all their text.
- The typeface is Familjen Grotesk (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photos from Unsplash, under the Unsplash licence: the bay by [alxstaubin](https://unsplash.com/@alxstaubin), the window by [kovah](https://unsplash.com/@kovah). The brand, texts and price are samples.
