# Visit Card

A card over a full-screen photo that asks for a visit. The visitor chooses what to see and gets a ready e-mail.

**Good for:** show homes, showrooms, cabins, venues, estate agents.

## Use it

Copy `VisitCard.tsx` and `VisitCard.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { VisitCard } from './VisitCard';

<VisitCard />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `kicker` | `string` | Small text at the top of the card. |
| `title` | `string` | The heading. |
| `label` | `string` | Label of the menu. |
| `options` | `string[]` | The choices. The first one is chosen at the start. |
| `action` | `string` | Text of the button. |
| `email` | `string` | Your e-mail address. |
| `subject` | `(option: string) => string` | Makes the subject of the e-mail. |
| `body` | `(option: string) => string` | Makes the text of the e-mail. |
| `image` | `string` | Address of the photo. |
| `alt` | `string` | Describes the photo. |

## Good to know

- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
