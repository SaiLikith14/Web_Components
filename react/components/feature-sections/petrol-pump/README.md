# Petrol Pump

Key figures on the counters of an old petrol pump. When the section comes into view, the wheels start to spin. The last one is only a red blur, the others click on whenever their neighbour passes nine, and one after another they stop on your numbers. Around them: chrome frames, scratched glass, and mint green paint that has seen forty summers.

**Good for:** a workshop, a garage, a bakery, a charity, a year in review, or any page with three numbers to be proud of.

## Use it

Copy `PetrolPump.tsx` and `PetrolPump.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { PetrolPump } from './PetrolPump';

<PetrolPump
  title="No petrol sold here since we took over"
  readings={[
    { value: 48210, wheels: 6, label: 'Punctures mended', text: 'Most of them on a Monday morning.' },
    { value: 1936, wheels: 6, label: 'Bikes saved from the skip' },
    { value: 27, wheels: 6, label: 'Years on the same corner' },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The heading. |
| `readings` | `{ value, wheels, label, text }[]` | three samples | One to four figures. `value` is a whole number, `wheels` the number of places, at most 7. |
| `again` | `string` | `Run it again` | The button. |
| `metal` | `string` | sample | Photo of painted metal. |
| `wheels` | `[paper, ink, last]` | cream, black, red | Colours of the wheels, and of the last one. |
| `seconds` | `number` | `4.5` | Time until the counters stand still. |
| `className`, `style` | | | Added to the section. |

## Good to know

- The same number of `wheels` in every row looks best. Empty places show a zero, as on a real pump.
- The figures are also in the page as normal text, for screen readers and search engines.
- For a darker photo, change `color` of `.pp` in the CSS.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the final numbers at once, and so will you when you test.
- Without JavaScript or WebGL 2, the figures stand in large type on the paint.
- The typefaces are Antonio and Public Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server: [vaan1287](https://unsplash.com/@vaan1287) (paint). The workshop and its figures are made up.
