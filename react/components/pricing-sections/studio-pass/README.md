# Studio Pass

One membership with a switch between monthly and yearly, next to a giant star that turns as you scroll.

**Good for:** memberships, courses, gyms, apps with a single plan.

## Use it

Copy `StudioPass.tsx` and `StudioPass.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { StudioPass } from './StudioPass';

<StudioPass />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `label` | `string` | Small text at the top. |
| `title` | `string` | The headline. A line break in it is kept. |
| `monthly` | `number` | Price for a month. |
| `yearly` | `number` | Price for a year. |
| `currency` | `string` | Sign in front of the price. |
| `action` | `string` | Text of the button. |
| `href` | `string` | Where the button goes. |

## Good to know

- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
