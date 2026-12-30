# Shoe Swap

One white sneaker that you can have in anything: denim, roses, gold, tiger plush, foil. While you scroll, the new material and the new wall colour sweep across together, and the shoe hops. The materials catch the light when you move the pointer.

**Good for:** a product that comes in several colours or materials.

## Use it

Copy `ShoeSwap.tsx` and `ShoeSwap.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { ShoeSwap } from './ShoeSwap';

<ShoeSwap
  title="One shoe. Wear it in anything."
  action={{ label: 'Order a pair', href: '/order' }}
  versions={[
    { name: 'Denim', text: 'Cut from old jeans.', price: '€140', src: '/denim.jpg', wall: '#ff8a3c', sole: '#fff3dc' },
    { name: 'Foil', text: 'The one that people stop you for.', price: '€220', src: '/foil.jpg', wall: '#ffdc3d', shine: 1 },
  ]}
/>
```

## Your own product

It does not have to be a shoe. Use a photo of a **white or light** product.

- **Easiest:** a PNG or WebP with a transparent background: `shoe={{ src: '/bag.png', alt: 'A bag' }}`. The material covers all of it.
- **From any photo:** give `outline`, points around the product as `"x,y x,y"`, measured where the photo is 1000 wide.
- `sole` is a line from left to right. What is below it gets the colour `sole` of each version instead of the material.
- `keep` is an area that stays white, such as laces.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` | sample | The heading. |
| `action` | `{ label, href }` | sample | The button. |
| `shoe` | `ShoePhoto` | sample | The product: `src`, `alt`, and optional `outline`, `sole`, `keep`. |
| `versions` | `ShoeVersion[]` | sample | Three to six versions. |
| `length` | `number` | `1` | Length of the scroll, 0.5 to 4. |
| `className`, `style` | | | Added to the section. |

A **version** has `name`, `src` (a photo filled with the material), `wall`, and optional `text`, `price`, `sole`, `size` (1 is normal), `shine` (0 to 1) and `fluff` (0 to 1; it lets fur or flowers stick out over the edge).

## Good to know

- The type is dark, so choose bright walls.
- Names of up to seven letters look best.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- The round buttons show each material and move the page to it.
- Windows and macOS have a switch that turns animation off. Visitors who use it get a still version where the buttons change the material at once, and so will you when you test.
- Without JavaScript or WebGL 2, the photo, all names, texts and prices are shown.
- The typefaces are Krona One and Be Vietnam Pro (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server, by [pixelapse](https://unsplash.com/@pixelapse) (shoe), [breakfast2](https://unsplash.com/@breakfast2), [eddrobertson](https://unsplash.com/@eddrobertson), [kharp](https://unsplash.com/@kharp), [maltsev_](https://unsplash.com/@maltsev_) and [emilybernal](https://unsplash.com/@emilybernal). The product and the prices are samples.
