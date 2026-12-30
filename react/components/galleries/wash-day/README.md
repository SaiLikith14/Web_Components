# Holiday on the Line

A photo feed printed on real cloth and pegged to a washing line under a summer sky. Scrolling pulls the line along, and the sheets swing, fold and flap. A mouse can brush past them or take hold of one and pull.

**Good for:** the photo feed of a brand, travel, a portfolio, an event, a wedding.

## Use it

Copy `WashDay.tsx` and `WashDay.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { WashDay } from './WashDay';

<WashDay
  title="Our week"
  text="Seven days in the studio."
  link={{ label: 'Follow along', href: 'https://example.com' }}
  sheets={[
    { src: '/monday.jpg', alt: 'Paint on a table', caption: 'Monday', href: '/monday', cloth: '#fff8ec', ink: '#143a8c', stripe: '#e8542f' },
    { src: '/tuesday.jpg', alt: 'A cat on a chair', caption: 'Tuesday', href: '/tuesday', cloth: '#ffd23f', ink: '#3a1d00' },
  ]}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `sheets` | eight photos | Four to sixteen. Each has `src`, `alt`, `caption`, `href`, the colour of the `cloth`, the colour of the words as `ink`, and an optional `stripe` for the hem. |
| `title`, `text`, `link` | sample words | The big words behind the line, the small line and the button. |
| `sky` | a blue sky | A wide photo. |
| `wind` | `1` | 0 is a still day, 2 a storm. |

The photos must allow use from other sites (CORS), because they are printed onto the cloth.

## Good to know

- Each sheet is one real link. Tab moves the line to the sheet.
- It rests when it is off screen or the tab is hidden, and only the sheets you can see are calculated.
- With reduced motion, without WebGL 2 or without JavaScript, the photos are a row that scrolls sideways.
- The typefaces are Shrikhand and Instrument Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photos on Unsplash, under the Unsplash licence, by [michelemarchesi](https://unsplash.com/@michelemarchesi), [jackward](https://unsplash.com/@jackward), [nelliakurme](https://unsplash.com/@nelliakurme), [bgoodpic](https://unsplash.com/@bgoodpic), [matobo](https://unsplash.com/@matobo), [yvced](https://unsplash.com/@yvced), [chrisvomradio](https://unsplash.com/@chrisvomradio), [saradarcaj](https://unsplash.com/@saradarcaj) and, for the sky, [bon3xprod](https://unsplash.com/@bon3xprod). Captions are samples.
