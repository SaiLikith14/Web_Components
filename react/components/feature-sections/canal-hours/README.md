# Canal Hours

One street, from seven in the morning to eleven at night. The visitor scrolls through the day: mist lifts from the canal, clouds pass, the evening sun turns the brick to gold, a shadow climbs up the fronts, the sky burns out, and the windows light up one by one with their reflection in the water. A giant clock runs along. Any window lights up when the pointer comes near it.

**Good for:** new homes and property, hotels, restaurants, neighbourhoods, events that run all day.

## Use it

Copy `CanalHours.tsx` and `CanalHours.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { CanalHours } from './CanalHours';

<CanalHours
  moments={[
    { hour: 7, title: 'Quiet at seven.', text: 'The bakery is already open.' },
    { hour: 17.4, title: 'Gold at half past five.' },
    { hour: 23.2, title: 'Yours by eleven.', text: 'Eleven homes, ready in spring.' },
  ]}
  action={{ label: 'See the homes', href: '/homes' }}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `moments` | four | Two to five. `hour` from 6 to 24 (17.5 is half past five), `title`, `text`. The scroll rests at each one. |
| `photo` | the canal | See below. |
| `action` | sample | The button at the last moment, or `null`. |
| `clock` | `24` | `24` or `12`. |
| `pace` | `4` | Screens of scrolling, 2 to 6. |

## Your own street

Use one photo taken in evening sun, with open sky above the houses. All measures are parts of the photo from 0 to 1.

- `roofline`: points where the houses meet the sky, from left to right.
- `windows`: groups of windows. Give the left and right edge of every column, and the top and bottom of every row at the first column.
- `vanish`: for a street seen at an angle, the height at which rows run level, and how steeply they fall. For a front seen straight on use `slope: 0`.
- `water`: the height of the waterline at the left and right edge. Leave it out for a street without water.
- `walk`: on narrow screens the view travels from this point to that one.

Photos from another server must allow cross-origin use (CORS); Unsplash does.

## Good to know

- It follows the normal scroll bar. Tabbing to the button scrolls to the last moment.
- With reduced motion, without JavaScript and without WebGL 2, the photo stands above all moments with their hours and texts.
- The typeface is Jost (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- The photo is by [jmelpri](https://unsplash.com/@jmelpri) on Unsplash, under the Unsplash licence. The homes, texts and price are samples.
