# Cable Car

A savings calculator with a view. The thick cable is the curve: flat for years, then steeper and steeper. A red cabin hangs from it, and you can take hold of it and pull it through the years. The white rope below is what you paid in, so the growing gap between the two is the interest. Choose another monthly amount and the whole cable rises.

**Good for:** a bank, a savings app, a pension, a membership, or any figure that grows slowly at first.

## Use it

Copy `CableCar.tsx` and `CableCar.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { CableCar } from './CableCar';

<CableCar
  title="Slow at first, then what a view"
  monthly={[50, 150, 300]}
  rate={5}
  years={30}
  currency="GBP"
  action={{ label: 'Open an account', href: '/account' }}
  note="An example with 5% interest a year, added monthly. Real returns go up and down."
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The heading. |
| `monthly` | `number[]` | `[50, 150, 300]` | Two to four amounts to choose from. |
| `start` | `number` | `1` | The amount chosen at the start, counted from 0. |
| `rate` | `number` | `5` | Interest in percent a year. |
| `years` | `number` | `30` | How far the cable goes. |
| `currency`, `locale` | `string` | `GBP`, `en-GB` | Style of the numbers. |
| `action` | `{ label, href }` | sample | The button. |
| `note` | `ReactNode` | sample | Say here where the rate comes from. |
| `mountains` | `string` | sample | Wide photo with dark blue sky at the top. |
| `words` | `{ monthly, year, paid, slider }` | English | The other texts. |
| `className`, `style` | | | Added to the section. |

## The sum

Interest is added every month at a twelfth of `rate`, after each payment. The total is rounded to the nearest hundred. Fees, tax and inflation are not included. **Set `rate` and `note` to your own offer, and check with your legal team what you must tell visitors.**

## Good to know

- The slider below does the same as the cabin, so it also works with the keyboard. The amount is read aloud.
- The cabin is part of a photo, cut out with `clip-path`. Another cabin needs new points in `CABIN`.
- The photos can come from any server.
- Windows and macOS have a switch that turns animation off. For visitors who use it the cabin goes to its place at once and does not swing, and so it will for you when you test.
- Without JavaScript, the amount for the first setting stands above the mountains.
- The typefaces are Josefin Sans and Catamaran (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: [pixtresa](https://unsplash.com/@pixtresa) (mountains) and [aniket940518](https://unsplash.com/@aniket940518) (cabin).
