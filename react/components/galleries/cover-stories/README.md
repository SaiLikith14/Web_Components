# Cover Stories

A stack of magazines on a coloured table. As the visitor scrolls, the top one peels off from its corner, bends like real paper, and lands on a second pile. The next cover appears, the text beside it changes, and the table takes a new colour.

**Good for:** magazines, blogs, newsletters, case studies, podcasts, yearly reports.

## Use it

Copy `CoverStories.tsx` and `CoverStories.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { CoverStories } from './CoverStories';

<CoverStories
  heading="Our work"
  masthead="Studio"
  issues={[
    {
      title: 'A library with no doors',
      text: 'It is open all night, and nothing has gone missing yet.',
      link: { label: 'Read the story', href: '/library' },
      photo: '/library.jpg',
      table: '#e9b23c',
      ink: '#ffffff',
      date: 'May',
    },
  ]}
/>
```

You only bring the photo. The name, the date, the number and the title are printed on the cover for you. Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `heading` | `Every issue so far` | The small heading of the section. |
| `masthead` | `Facade` | Name of the magazine, large on every cover. Four to eight letters. |
| `issues` | five issues | Three to seven, newest first. |

Each issue has a `title`, a `text`, a `link` with `label` and `href`, a `photo`, a `date`, the colour of the `table`, and if you like the colour of the letters as `ink`. Both colours are six hex digits.

The photos should be upright and calm at the top, where the name goes. They must allow use from other sites (CORS).

## Good to know

- If the title cannot be read on the photo in the colour of `ink`, it is printed in white or black instead.
- Choose table colours on which black text can be read.
- A click on the stack turns to the next issue. The corner lifts when the pointer comes near.
- Tab goes from link to link, and the stack follows.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, all issues are a list with photos.
- The typefaces are Fjalla One and Cantarell, from Google Fonts under the SIL Open Font License. `demo.tsx` is only for the preview.
- Photos on Unsplash, under the Unsplash licence, by [pantonemage](https://unsplash.com/@pantonemage), [chatelp](https://unsplash.com/@chatelp), [helloimnik](https://unsplash.com/@helloimnik), [merittthomas](https://unsplash.com/@merittthomas) and [hngstrm](https://unsplash.com/@hngstrm). The magazine and its stories are made up.
