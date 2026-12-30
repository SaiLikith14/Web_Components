# Night Road

A story in four steps along a real road. It is night over the vineyards and the road is dark. The visitor scrolls, a van comes round the bend, its headlights sweep over the vines, and the road stays lit behind it. It waits at every stop while that step is read. At the last one the sky turns warm and it is morning.

**Good for:** delivery, a harvest, a process, a journey, or how something gets from you to the customer.

## Use it

Copy `NightRoad.tsx` and `NightRoad.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { NightRoad } from './NightRoad';

<NightRoad
  title="Picked tonight, yours by morning"
  steps={[
    { time: '21:00', title: 'Picked', text: 'We wait until the grapes are cool and firm.' },
    { time: '22:30', title: 'Packed', text: 'Straight into crates, between the rows.' },
    { time: '02:00', title: 'Driven', text: 'One van, one road.' },
    { time: '06:40', title: 'Delivered', text: 'On your doorstep before the coffee is ready.' },
  ]}
/>
```

No parent may have `overflow: hidden`, or the picture will not stay in place while scrolling. Use `overflow: clip` instead.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The headline in the sky. |
| `steps` | `{ time, title, text }[]` | four samples | Three to five steps. `time` can be any short word, such as "Day 1". |
| `photo` | `{ src, road, stops }` | sample | See below. |
| `length` | `number` | `3.4` | How far the section scrolls, in screen heights. |
| `className`, `style` | | | Added to the section. |

## Your own photo

- Take a night photo with long light trails on a road. The trails are in the photo already. The component darkens them and gives them back.
- `road` is a list of points along the trail in driving order, each as `[x, y, size, seen]`. `x` and `y` go from 0 to 1. `size` is the size of the headlights there, about 1 in front and 0.4 far away. `seen` is 0 where the road is hidden behind trees or hills. Thirty points are enough.
- `stops` says where on the road the steps are, from 0 to 1, one for each step. If the number does not match the steps, they are spread evenly.
- The stars, the morning light and the red lamp on the tower are placed for the sample photo. For another one, change those lines at the end of the shader.
- A photo from another server must allow cross-origin use (CORS). Unsplash does.

## Good to know

- All steps are a real ordered list with headings. On wide screens all of them are always visible. On phones one is shown at a time.
- Without JavaScript or WebGL 2 the photo is shown with its lit road, and all steps are listed below the headline.
- Windows and macOS have a switch that turns animation off. For visitors who use it the whole road is lit, all steps are visible and the section has normal height, and so it will be for you when you test.
- The typefaces are Fahkwang and Niramit (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server: [evgenit](https://unsplash.com/@evgenit). The grape delivery is made up and has nothing to do with the place in the photo.
