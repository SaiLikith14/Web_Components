# Rising Close

A closing screen for a website. Real-looking bread dough rises over a photo of the bakery, with one giant line dusted on it in cocoa and the links below. The loaves in the photo swell too. Press the dough and it keeps the dent for a moment, then slowly fills again.

**Good for:** a bakery, a restaurant, a food brand, a cooking school: the last screen of a homepage, with address, links and contact.

## Use it

Copy `RisingClose.tsx` and `RisingClose.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { RisingClose } from './RisingClose';

<RisingClose
  title="See you at six"
  photo={{ src: '/bakery.jpg', alt: 'Rows of loaves rising' }}
  loaves={[[0.57, 0.79, 0.18], [0.22, 0.76, 0.16]]}
  columns={[
    { heading: 'Come by', text: 'Vismarkt 14, Ghent. Tuesday to Sunday, from six.' },
    { heading: 'Look around', links: [{ label: 'Our bread', href: '/bread' }] },
    { heading: 'Say hello', links: [{ label: 'hello@example.com', href: 'mailto:hello@example.com' }] },
  ]}
  legal="© 2026 Kornhuis"
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The line in cocoa, up to about 16 letters. It breaks into two lines on tall screens. |
| `columns` | `CloseColumn[]` | sample | Three short columns: a `heading` with `text`, `links` or both. |
| `legal` | `ReactNode` | sample | The last line. |
| `photo` | `{ src, srcSet, alt }` | sample | The photo that the dough rises over. |
| `loaves` | `[x, y, half][]` | sample | What swells in that photo: the middle, x and y from 0 to 1, and half the width as a part of the photo's width. Up to 16. `[]` for none. |
| `dough` | `string` | sample | A close picture of dough, which gives the panel its skin. |
| `length` | `number` | `1` | Length of the scroll, 0.5 to 4. |
| `className`, `style` | | | Added to the footer. |

## Good to know

- When you change `photo`, change `loaves` too, or pass `[]`.
- The title is a real heading and the links are real links. Only the cocoa letters are drawn.
- Any typeface works for the cocoa letters. Set `--rc-display`. Heavy ones look best.
- It never stands still: air bubbles rise in the dough, flour drifts through the bakery, and the loaves breathe.
- A link that gets keyboard focus brings the page to the end, where the dough has risen.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the still version, and so will you when you test.
- With reduced motion, without JavaScript or without WebGL 2, it is a normal footer: the photo, then a cream panel with a round top.
- The typefaces are Caprasimo and Rethink Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: the bakery by [geoffdlbl](https://unsplash.com/@geoffdlbl), the dough by [duminda](https://unsplash.com/@duminda). The bakery's name and address are samples.
