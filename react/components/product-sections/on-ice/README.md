# On Ice

Four products, each shown as a flower frozen in a clear block of ice. Scroll and the ice melts from the top, a puddle spreads, and the flower stands free. Then the next block slides in. The name stands behind the ice, so you see it bend through the block.

**Good for:** perfume, skin care, drinks, food, or any launch with two to five products.

## Use it

Copy `OnIce.tsx` and `OnIce.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { OnIce } from './OnIce';

<OnIce
  title="Four scents, kept cold"
  action={{ label: 'Order samples', href: '/samples' }}
  items={[
    { name: 'Rose', text: 'An apology that worked.', price: '£68', src: '/rose.jpg', alt: 'A coral rose', crop: [0.52, 0.36, 0.21] },
    { name: 'Lily', text: 'Clean sheets in somebody else’s house.', price: '£64', src: '/lily.jpg', alt: 'A white lily', crop: [0.48, 0.32, 0.19] },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` | sample | The line at the top left. |
| `action` | `{ label, href }` | sample | The button. |
| `items` | `FrozenItem[]` | four samples | Two to five things. |
| `items[].crop` | `[x, y, radius]` | | Middle of the thing and half its size. All three are parts of the photo's width, also the vertical one. |
| `cracks` | `string` | sample | A photo of cracks in ice. |
| `colors` | `[wall, type]` | pale blue, dark blue | The colours. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Photos on a plain black background are cut out by themselves. A transparent background works too.
- Keep names to about 6 letters. They are drawn very large.
- The names at the top are buttons that scroll to their product.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see a half melted block and choose another with the buttons, and so will you when you test.
- Without JavaScript or WebGL 2, the products stand in a grid.
- The typefaces are Syne and Manrope (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server, by [mathewjohn242](https://unsplash.com/@mathewjohn242), [pavelrmata](https://unsplash.com/@pavelrmata), [rishal1123](https://unsplash.com/@rishal1123) (lily and hibiscus) and [msmatyi](https://unsplash.com/@msmatyi) (the cracks). The ice is drawn. The scents are samples.
