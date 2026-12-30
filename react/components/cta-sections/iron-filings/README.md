# Iron Filings

An ending for people who like to touch things. A red horseshoe magnet runs across the paper and pulls thousands of iron filings into the heading. Then it is yours: move it, and the filings turn along its field, jump to its poles and find their way back into the letters.

**Good for:** jobs, an invitation, a contact section, or the end of a playful page.

## Use it

Copy `IronFilings.tsx` and `IronFilings.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { IronFilings } from './IronFilings';

<IronFilings
  title="Come closer"
  text="We need two designers, and one person who can fix anything."
  action={{ label: 'See the jobs', href: '/jobs' }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The heading made of iron. |
| `text` | `ReactNode` | sample | One sentence. |
| `action` | `{ label, href }` | sample | The button. |
| `colors` | `[paper, iron, magnet]` | pink, dark grey, red | The colours. |
| `amount` | `number` | `16000` | How many filings, from 2000 to 20000. Phones get about half. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Two short words work best, the shorter one first. The magnet rests in the free place beside it.
- The heading stays real text, so it can be found and read aloud.
- On touch screens the magnet follows a tap or a sideways drag. Scrolling still works.
- When the pointer reaches the button, the magnet goes back to its place.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the finished heading, and so will you when you test.
- Without JavaScript or WebGL 2, the heading is plain dark text.
- The typefaces are Unbounded and Lexend (SIL Open Font License), from Google Fonts. There are no photos: everything is drawn. `demo.tsx` is only for the preview. The jobs are samples.
