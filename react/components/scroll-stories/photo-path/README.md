# Photo Path

A journey sideways. Scrolling down carries the visitor past large and small photos under one long sky, which turns from amber through deep teal and snow white to night. A railway track lays itself along the way, with a lamp at its head. It runs under the near photos and over the far ones.

**Good for:** travel companies, hotels, tours, a year in review, the story of a place or a brand.

## Use it

Copy `PhotoPath.tsx` and `PhotoPath.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { PhotoPath } from './PhotoPath';

<PhotoPath
  brand={{ label: 'Norrsken Sleeper', href: '/' }}
  stops={[
    {
      label: 'Friday, 18:10', words: ['Leave', 'after work'], text: 'Bring one bag.', ground: '#e5a336', ink: '#1f1204',
      photos: [{ src: '/bend.jpg', alt: 'A train in a bend', caption: 'The first bend', size: 96, ratio: 1.42, depth: 0.3, life: 'wind' }],
    },
    {
      label: 'Saturday, 22:00', words: ['Stay for', 'the lights'], ground: '#04120f', ink: '#dcf8e8', weather: 'snow',
      photos: [{ src: '/lights.jpg', alt: 'Northern lights', size: 120, life: 'aurora' }],
    },
  ]}
  action={{ label: 'Book a berth', href: '/book' }}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `stops` | `PathStop[]` | four | From left to right. See below. |
| `brand`, `shortcut` | `{ label, href }` or `null` | sample | The two links at the top. They stay in view. |
| `action` | object or `null` | sample | Button at the last stop, with an optional `note`. |
| `hint` | `string` | Scroll to depart | Shown until the journey begins. |
| `speed` | `number` | `1.15` | Pixels of path for one pixel of scrolling. |
| `track` | `boolean` | `true` | The railway track and its lamp. |
| `lamp` | CSS colour | `#ffb14a` | The light at the head of the track. |
| `className`, `style` | | | Added to the section. |

A **stop** has `words` (every string is one line), `ground` and `ink` (the sky and the type), `photos`, and optional `label`, `text` and `weather: 'snow'`. The last stop shows its photos first and its words last, so the journey ends at the button.

A **photo** has `src`, `alt`, and optional `srcSet`, `caption`, `ratio`, `size` (100 is about the height of the screen), `at` (height on the screen, 0 to 1), `gap` (space before it), `depth` (above 0 hangs near and covers the track, below 0 hangs far), `focus`, `life` (`wind`, `water` or `aurora`: what moves while nobody scrolls) and `pane` (for a photo taken through a window: the glass as left, top, right and bottom, 0 to 1, where the land then rushes past).

## Good to know

- Choose an `ink` that reads well on its `ground`. Skies melt into each other between the stops, away from the text.
- Keep each line of `words` to about 12 letters, so it fits on a phone.
- `water` moves the lower third of a photo, `aurora` the sky in the upper half.
- Photos from another server must allow cross-origin use (CORS). Unsplash does. Photos without it are shown as normal images.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the still version, and so will you when you test.
- It follows the normal scroll bar and never takes scrolling over. Tabbing to a link takes the page there.
- With reduced motion, and without JavaScript, the stops lie below each other with their photos. Without WebGL 2 the path still moves, with plain photos and without the track.
- The typefaces are Hedvig Letters Serif and Schibsted Grotesk (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: the train by [lukajzz](https://unsplash.com/@lukajzz), birches by [evil_bumblebee](https://unsplash.com/@evil_bumblebee), the window by [walking_abby](https://unsplash.com/@walking_abby), the ferry by [_wesgrant](https://unsplash.com/@_wesgrant), red cabins by [ansgarscheffold](https://unsplash.com/@ansgarscheffold), reindeer by [kotrynajuskaite](https://unsplash.com/@kotrynajuskaite) and [marcuslofvenberg](https://unsplash.com/@marcuslofvenberg), northern lights by [regardvrai](https://unsplash.com/@regardvrai). The brand, texts, times and price are samples.
