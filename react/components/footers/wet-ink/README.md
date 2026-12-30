# Wet Ink

A footer that gets printed while you scroll. A wooden squeegee pulls yellow ink down the page, then pink up, blue down and black up, and the dots add up to a parrot with your name across it. At the end, a magnifying glass follows the pointer and shows the dots up close.

**Good for:** a print shop, a design studio, an illustrator, a magazine, or any page that should end loudly.

## Use it

Copy `WetInk.tsx` and `WetInk.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { WetInk } from './WetInk';

<WetInk
  name="Pigment"
  email="hello@yourstudio.com"
  text="Open studio every Thursday, 4 to 9. Wear something old."
  links={[{ label: 'Prints', href: '/prints' }, { label: 'Workshops', href: '/workshops' }]}
  note="© 2027 Your studio"
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `name` | `string` | sample | One short word, printed across the page. |
| `photo` | `{ src, srcSet, alt, focus }` | sample | The picture. `focus` is the point that stays in view, from 0 to 1. |
| `email` | `string` | sample | A large mail link. |
| `text` | `ReactNode` | sample | One or two short sentences. |
| `links` | `{ label, href }[]` | three samples | A few links. |
| `note` | `ReactNode` | sample | The last small line. |
| `paper` | `string` | off-white | Colour of the paper. |
| `dots` | `number` | `8` | Distance between the dots, from 4 to 24 pixels. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the footer. |

## Good to know

- Any photo works. Bright colours on a light, blurred background print best.
- The four colours are made from the photo in the browser. You don't need to prepare anything.
- The mail address and the links can be used from the first moment, also while the print is still wet.
- On touch screens the magnifying glass shows while a finger moves over the print.
- No parent may have `overflow: hidden`, or the footer cannot stay in place while you scroll. Use `overflow: clip` instead.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the finished print, and so will you when you test.
- Without JavaScript or WebGL 2, the photo is shown as it is, with the name in red.
- The typefaces are Climate Crisis and Reddit Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server, by [davidclode](https://unsplash.com/@davidclode). The studio and its address are samples.
