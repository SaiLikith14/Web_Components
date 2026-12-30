# Beer Mats

Four cardboard beer mats are thrown on a pub table, one for each step. They fly in while you scroll, wobble, bounce and slide to a stop. Click one to turn it over and read the back.

**Good for:** three or four steps on the site of a pub, a restaurant, an event or a game.

## Use it

Copy `BeerMats.tsx` and `BeerMats.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { BeerMats } from './BeerMats';

<BeerMats
  title="How quiz night works"
  edge="The Crooked Pint"
  action={{ label: 'Save us a table', href: '/book' }}
  steps={[
    { word: 'Sit', title: 'Grab a table', text: 'Tuesdays from seven.', back: 'An octopus has three hearts.', colors: ['#e5482d', '#fff0d2'] },
    { word: 'Guess', title: 'Argue quietly', text: 'Forty questions, one pencil.' },
    { word: 'Gloat', title: 'Win the tab', text: 'First place drinks free.' },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` | sample | The heading. |
| `action` | `{ label, href }` | sample | The button. |
| `steps` | `MatStep[]` | four samples | Three or four steps. |
| `steps[].word` | `string` | | One short word, printed large. |
| `steps[].title`, `text` | | | The caption below the mat. |
| `steps[].back` | `string` | | A sentence on the back. Leave it out and the mat cannot be turned. |
| `steps[].colors` | `[mat, print]` | built in | The colours of the mat. |
| `edge` | `string` | sample | Small print along the edge. |
| `table` | `string` | sample | A photo of a table top, taken from above. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Keep words to about 6 letters, and the back to about 45.
- On phones and upright tablets, the mats land on a pile and the caption changes with them.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see all mats on the table, or a plain list on small screens, and so will you when you test.
- Without JavaScript or WebGL 2, the mats are flat circles with their captions.
- The typefaces are Lilita One and Barlow (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

The table is from Unsplash, under the Unsplash licence, loaded from its server, by [nate_dumlao](https://unsplash.com/@nate_dumlao). The mats are drawn. The pub is a sample.
