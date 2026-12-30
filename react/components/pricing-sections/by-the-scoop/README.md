# By the Scoop

A price list as an ice cream. Each price drops one more scoop on a real cone. It falls, squashes, and makes the scoops below it wobble. The prices stand next to the scoops they belong to.

**Good for:** an ice cream shop, or any product with two or three prices that build on each other.

## Use it

Copy `ByTheScoop.tsx` and `ByTheScoop.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { ByTheScoop } from './ByTheScoop';

<ByTheScoop
  title="Pay by the scoop"
  text="Same cone, same smile. You only choose how high."
  action={{ label: 'See today’s flavours', href: '/flavours' }}
  plans={[
    { name: 'One scoop', price: '£3', text: 'For adults, in public.', scoop: { color: '#f794ac', swirl: '#e04571' } },
    { name: 'Two scoops', price: '£5', text: 'For when it’s sunny.', scoop: { color: '#fbeecb', bits: '#3a1c10' } },
    { name: 'Three scoops', price: '£6.50', text: 'For a good reason. Or none.', scoop: { color: '#c9d99c' } },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `text` | `ReactNode` | sample | The heading and one sentence. |
| `action` | `{ label, href }` | sample | The button. |
| `plans` | `ScoopPlan[]` | three samples | Two or three prices, from small to large. |
| `plans[].scoop` | `{ color, swirl, bits }` | | Its colour, a second colour that runs through it, and the colour of the chips. Only `color` is needed. |
| `cone` | `ConePhoto` | sample | Another cone. The comments in the file explain the numbers. |
| `color` | `string` | dark blue | Colour of the type. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Keep prices to about 6 characters and names to about 14.
- The prices are buttons that scroll to their scoop.
- On phones the small sentence of each price is hidden to keep the text large.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the full cone and change it with the prices, and so will you when you test.
- Without JavaScript or WebGL 2, the prices stand next to the empty cone.
- The typefaces are Titan One and Quicksand (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

The cone is from Unsplash, under the Unsplash licence, loaded from its server, by [picoftasty](https://unsplash.com/@picoftasty). The ice cream is drawn. The shop is a sample.
