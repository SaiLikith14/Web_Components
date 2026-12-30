# Sticky Notes

Sticky notes land on the screen until nothing of the view is left, and "So much to do" stands across all of them. Then you scroll, and the wind takes them. They peel off, curl and fly past, and behind them is a green hill, a blue sky and one calm sentence. One note stays.

**Good for:** a planning app, a holiday page, a coach, a studio that takes work off your hands, or any page that turns from noise to quiet.

## Use it

Copy `StickyNotes.tsx` and `StickyNotes.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { StickyNotes } from './StickyNotes';

<StickyNotes
  before="So much to do"
  after="It can all wait"
  text="The hills have no deadline."
  notes={['Reply to Sam', 'Slides!!', 'Dentist?']}
  last="Call mum"
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `before` | `string` | sample | Written across the notes with a thick marker. Two to five words. |
| `after` | `string` | sample | The heading behind them. |
| `text` | `ReactNode` | sample | One or two sentences below it. |
| `notes` | `string[]` | fifteen samples | What stands on the small notes, up to fifteen. |
| `last` | `string` | sample | The note that stays. |
| `photo` | `{ src, srcSet, alt, position }` | sample | The view. `position` is a CSS object-position. |
| `colors` | `string[]` | five | Colours of the notes, up to six. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Good to know

- A photo with plain sky at the top works best, because the text stands there.
- Scroll back up and the notes return to their places.
- The notes lift a little under the pointer.
- Screen readers get both sentences as one heading.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the view, both sentences and the last note, and so will you when you test.
- Without JavaScript or WebGL 2, the photo and both sentences are there.
- The typefaces are Permanent Marker (Apache License) and Wix Madefor Display (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server, by [tdespins](https://unsplash.com/@tdespins). The notes are drawn.
