# Torn Posters

Concert posters, pasted over each other on a concrete wall. While you scroll, the top one comes off in strips that roll up and show the next one below. Scraps stay behind, and with every layer the wall gets more colourful. At the end only the scraps are left, and one sentence on bare concrete.

**Good for:** a music club, a festival, a theatre, a record label, or the story of a few dates or projects in order.

## Use it

Copy `TornPosters.tsx` and `TornPosters.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { TornPosters } from './TornPosters';

<TornPosters
  posters={[
    { title: 'Slow Sax', line: 'Monday, 9 pm', src: '/sax.jpg', alt: 'A saxophone', colors: ['#ffd016', '#14110a'] },
    { title: 'Loud Room', line: 'Friday, 10 pm', src: '/crowd.jpg', alt: 'A crowd', colors: ['#ff6f91', '#1b1146'] },
  ]}
  title="Nothing stays up for long"
  text="Three nights a week, one small cellar."
  action={{ label: 'See who plays tonight', href: '/tonight' }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `posters` | `{ title, line, src, alt, focus, colors }[]` | three samples | Up to four, the first one hangs on top. `focus` is the point of the photo that stays in view, from 0 to 1. `colors` are the paper and the ink. |
| `title` | `string` | sample | The heading on the bare wall. |
| `text` | `ReactNode` | sample | One or two short sentences below it. |
| `action` | `{ label, href }` | sample | The button. |
| `wall` | `string` | sample | A photo of a wall. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Any photo works, also a colourful one. It is printed in one ink on coloured paper.
- Titles of two short words look best. On phones they stand above each other.
- Scroll back up and the posters stick again.
- No scraps stay where the last sentence stands, whatever its length.
- The titles and dates are also in the page as a list, for screen readers and search engines.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the wall at the end, with the list of dates, and so will you when you test.
- Without JavaScript or WebGL 2, the wall, the list and the text are there.
- The typefaces are Big Shoulders and Pathway Extreme (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: [laurar1vera](https://unsplash.com/@laurar1vera) (saxophone), [tijsvl](https://unsplash.com/@tijsvl) (crowd), [gracious_adebayo](https://unsplash.com/@gracious_adebayo) (player) and [bluzninja](https://unsplash.com/@bluzninja) (wall). The club and its evenings are made up.
