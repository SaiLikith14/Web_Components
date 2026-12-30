# Silver Service

A plate on a blue tablecloth, hidden under a silver cover. Scroll, and the cover lifts to show the dish and the service it stands for. It lands again, and next time there is something else below it. A real room shines in the silver and moves with the pointer.

**Good for:** caterers, restaurants, hotels, or any list of three to six services that deserves a small reveal.

## Use it

Copy `SilverService.tsx` and `SilverService.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { SilverService } from './SilverService';

<SilverService
  title="What are we cooking for?"
  action={{ label: 'Plan a menu', href: '/menu' }}
  courses={[
    { name: 'Weddings', text: 'Two hundred plates, all hot.', src: '/starter.jpg', alt: 'A plate of starters', plate: [0.5, 0.5, 0.3] },
    { name: 'Birthdays', text: 'Any age, any theme.', src: '/cake.jpg', alt: 'A cake on a plate', plate: [0.5, 0.5, 0.25], hot: true },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `ReactNode` | sample | The question at the top. |
| `action` | `{ label, href }` | sample | The button. |
| `courses` | `Course[]` | five samples | Three to six services. |
| `room` | `string` | sample | A photo of a bright room, which shines in the silver. |
| `colors` | `[cloth, type]` | blue, cream | The colours. |
| `length` | `number` | `1` | Length of the scroll. |
| `className`, `style` | | | Added to the section. |

## Your own plates

- Use photos of round plates, taken from straight above.
- `plate` says where the plate is: its middle from the left, its middle from the top, and half its width. All three are parts of the photo, from 0 to 1. For the last one, divide by the width of the photo.
- `hot` lets steam rise.

## Good to know

- Keep names to about 18 letters.
- The names at the bottom are buttons that scroll to their dish. They show from 1024px.
- No parent may have `overflow: hidden`, or the section cannot stay in place while you scroll. Use `overflow: clip` instead.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it see an open dish and pick another with the buttons, and so will you when you test. On small screens they see all the dishes in a list.
- Without JavaScript or WebGL 2, all dishes stand in a grid.
- The typefaces are Calistoga and Outfit (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server, by [romainbriaux](https://unsplash.com/@romainbriaux), [danausmx](https://unsplash.com/@danausmx), [bernf](https://unsplash.com/@bernf), [syedmaaz904](https://unsplash.com/@syedmaaz904), [tolgahanakbulut](https://unsplash.com/@tolgahanakbulut) and [jeztimms](https://unsplash.com/@jeztimms) (the room). The cover and the cloth are drawn. The caterer is a sample.
