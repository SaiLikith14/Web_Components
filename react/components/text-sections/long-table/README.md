# Long Table

A story that scrolls along one long table, seen from straight above. A lamp hangs over it and swings when the visitor scrolls. Its light picks out what lies there, and everything on the table throws a shadow that moves with the lamp.

**Good for:** restaurants, supper clubs, cooking schools, food makers, "how we work" stories.

## Use it

Copy `LongTable.tsx` and `LongTable.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { LongTable } from './LongTable';

<LongTable
  heading="From the field to your plate"
  intro="It takes us three days."
  courses={[
    { title: 'Monday, we pick', text: 'Before the sun is up.', photo: '/onions.jpg' },
    { title: 'Tuesday, we wait', text: 'Good dough does not hurry.', photo: '/dough.jpg' },
    { title: 'Wednesday, you eat', text: 'The table is set at seven.', photo: '/plates.jpg' },
  ]}
  link={{ label: 'Book a seat', href: '/book' }}
  lamp="#a8321f"
/>
```

The page scrolls as always, nothing is held in place. Do not put it inside an element with `overflow: hidden`.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `heading`, `intro` | a sample | The beginning. |
| `courses` | four passages | Each has a `title`, a `text` and a `photo`. They change sides by themselves. |
| `link` | a sample | The button after the last passage. |
| `lamp` | `#1f5a45` | Colour of the lamp, six hex digits. |

The photos must allow use from other sites (CORS).

## Good to know

- Photos should be wide, taken from straight above, on a dark plain table. Everything clearly lighter or more colourful than the table counts as a thing and gets a shadow.
- The edges of the photos melt into the drawn table, so they look like one.
- The pointer pulls the lamp a little. Move it through the lamp to give it a push.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, the photos stand beside the text on a dark ground.
- The typefaces are Elsie and Noticia Text, from Google Fonts under the SIL Open Font License. `demo.tsx` is only for the preview.
- Photos by [NordWood Themes](https://unsplash.com/@nordwood) on Unsplash, under the Unsplash licence. The supper is made up.
