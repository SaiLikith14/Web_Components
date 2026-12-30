# Usage Calculator

A pricing section for products that are billed by use. Visitors draw their year on chart paper with a red pen, the bill rolls on number drums, and the section says honestly which plan is cheaper for them.

**Good for:** email and messaging services, APIs, hosting, storage, energy, delivery, anything with busy and quiet months.

## Use it

Copy `UsageCalculator.tsx` and `UsageCalculator.css` into the same folder of your project. Nothing else to install besides React.

```tsx
import { UsageCalculator } from './UsageCalculator';

<UsageCalculator
  unit="thousand messages"
  short="k"
  max={120}
  tiers={[
    { upTo: 10, price: 0 },
    { upTo: 60, price: 0.9 },
    { upTo: Infinity, price: 0.5 },
  ]}
  fixed={{ name: 'Flat plan', monthly: 39, included: 70, extra: 0.4 }}
  href="/signup"
  fixedHref="/signup?plan=flat"
/>
```

The prices in the file are samples. Put in your own before you publish.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `lead` | `string` | Draw your year | Heading and the text beside it. |
| `unit`, `short` | `string` | `thousand messages`, `k` | What is counted, in full for screen readers and short next to numbers. |
| `max` | `number` | `120` | Top of the chart, in units a month. |
| `tiers` | `Tier[]` | three | `upTo` and `price` per unit. Each unit is charged at the price of the tier it falls in. The last tier ends at `Infinity`. |
| `meteredName` | `string` | `Pay as you go` | Name of the plan billed by use. |
| `fixed` | `FixedPlan` or `null` | Flat plan | `name`, `monthly`, `included`, `extra`. `null` hides the comparison. |
| `shapes` | `Shape[]` | four | Ready-made years: `label` and twelve `values`. The first one shows at the start. |
| `currency`, `locale` | `string` | `USD`, `en-US` | Money, numbers and month names follow these. |
| `href`, `fixedHref` | `string` | `#` | Where the button leads for each plan. |
| `note` | `string` | Sample prices, before tax. | Line under the button. |
| `onChange` | function | | Gets `{ values, total, cheaper }` after every change. |
| `paper`, `ink`, `pen` | CSS colour | `#eef1f4`, `#0a2fb8`, `#de2410` | The three colours. White text sits on `ink` and `pen`. |
| `className`, `style` | | | Added to the section. |

Your own typeface: delete the `@import` line and set `--uc-font`.

## Good to know

- Mouse: drag anywhere on the paper. Touch: slide sideways or tap to draw; moving up or down scrolls the page.
- Keyboard: every month is a real slider. Tab to it, then use the arrow keys, Home or End.
- The big number is rounded to whole money. The table shows exact amounts.
- Tiers are counted fresh every month. If yours are counted over a whole year, change `perTier` and `sums`.
- The line moves only while something changes. With reduced motion it jumps to its place.
- The typeface is Hanken Grotesk (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
