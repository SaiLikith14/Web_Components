# Kitchen Scales

Prices by weight. Every service is a brass weight in the list, the expensive ones bigger than the cheap ones. Choose one, and it flies over to an old kitchen scale and lands on the tray. The tray gives way, and the needle swings past the total, back, and settles. Take a weight off, and it flies home.

**Good for:** a small studio, a caterer, a photographer, a repair shop, or any offer that visitors put together themselves.

## Use it

Copy `KitchenScales.tsx` and `KitchenScales.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { KitchenScales } from './KitchenScales';

<KitchenScales
  title="Priced by weight"
  items={[
    { label: 'Logo', price: 400, text: 'Three ideas, one winner' },
    { label: 'Website', price: 900, text: 'Up to eight pages' },
    { label: 'Photos', price: 300, text: 'Half a day at your place' },
  ]}
  start={[1]}
  currency="GBP"
  action={{ label: 'Wrap it up', href: '/contact' }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `text` | `string`, `ReactNode` | samples | The heading and the line below. |
| `items` | `{ label, price, text }[]` | five samples | Three to six things to choose from. `price` is a whole number. |
| `start` | `number[]` | `[1, 2]` | Items on the scale at the start, counted from 0. |
| `currency`, `locale` | `string` | `GBP`, `en-GB` | Style of the prices. |
| `total` | `string` | `all in` | Text beside the total. |
| `action` | `{ label, href }` | sample | The button. |
| `onChange` | `(chosen, total) => void` | none | Called after every change, for example to fill in a form. |
| `wall`, `counter` | `string` | samples | The two background photos. |
| `className`, `style` | | | Added to the section. |

## Good to know

- The dial adjusts to your prices, so that everything together stays within one turn. For large amounts a number on the dial stands for a hundred, and the dial says so.
- **Say whether prices include tax**, for example in `text` or `total`.
- The dial, the numbers and the needle are drawn. The case, the tray and the weights are cut out of photos, so the outlines at the top of the file belong to these photos.
- On phones the total stays at the bottom of the screen while choosing.
- Every item is a real button with a pressed state, and the total is read aloud after a change.
- Windows and macOS have a switch that turns animation off. For visitors who use it the weights are simply there and the needle jumps to its place, and so it will for you when you test.
- The typefaces are Besley and Radio Canada (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: [axt06280](https://unsplash.com/@axt06280) (scale), [umarben](https://unsplash.com/@umarben) (weight), [thomas2006](https://unsplash.com/@thomas2006) (wall) and [thejmoore](https://unsplash.com/@thejmoore) (counter).
