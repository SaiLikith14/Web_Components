# Long Receipt

A bar chart on a till receipt. A small printer at the bottom of the screen prints row after row while you scroll, the paper grows and curls at the top, and the sum beside it climbs. Point at a row and a yellow highlighter marks it, with its own number and a short remark.

**Good for:** a budget app, a yearly review, a pricing story, a report about money, or any list of five to twelve numbers that add up.

## Use it

Copy `LongReceipt.tsx` and `LongReceipt.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { LongReceipt } from './LongReceipt';

<LongReceipt
  title="Just one coffee"
  text="One a day, to take away. This is the whole year."
  shop="Corner Coffee"
  currency="EUR"
  locale="en-IE"
  items={[
    { label: 'Jan', name: 'January', value: 96.2, note: 'New year, same order.' },
    { label: 'Feb', name: 'February', value: 84 },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The heading. |
| `text` | `ReactNode` | sample | One or two short sentences below the sum. |
| `items` | `{ label, value, name, note }[]` | twelve samples | Five to twelve rows. `label` is printed, `name` and `note` show when a row is chosen. |
| `shop`, `total`, `thanks` | `string` | samples | The other words on the receipt. |
| `currency`, `locale` | `string` | `EUR`, `en-IE` | How the numbers are written. |
| `photo` | `{ src, srcSet, alt, position }` | sample | The table. `position` is a CSS object-position. |
| `highlight` | `string` | yellow | Colour of the highlighter. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- The bars start at zero and share one scale, and every row has its number, so the chart is honest and can be read without a legend.
- The values must be zero or more.
- All numbers are also in a real table for screen readers and search engines.
- On touch screens, tap a row.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the finished receipt, and so will you when you test.
- Without JavaScript or WebGL 2, the table is shown.
- The typefaces are Chivo and Chivo Mono (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server, by [timschmidbauer](https://unsplash.com/@timschmidbauer). The printer and the paper are drawn. The café, the prices and the remarks are made up.
