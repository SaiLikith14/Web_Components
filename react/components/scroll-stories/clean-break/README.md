# Clean Break

Selected work, one project at a time. Each project is a full-screen pane of glass with its photo and its name printed on it. Scrolling cracks the pane, the splinters fly past the visitor, and the next project stands behind. Scrolling back puts every splinter in its place again.

**Good for:** the work of a studio, architecture, products, any short list with strong wide photos.

## Use it

Copy `CleanBreak.tsx` and `CleanBreak.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { CleanBreak } from './CleanBreak';

<CleanBreak
  title="Our work"
  projects={[
    { name: 'Harbour', text: 'A ferry terminal with a view.', link: { label: 'See the terminal', href: '/harbour' }, photo: { src: '/harbour.jpg' } },
    { name: 'Attic', text: 'Nine rooms under one roof.', link: { label: 'See the rooms', href: '/attic' }, photo: { src: '/attic.jpg', at: '50% 80%' }, ink: '#14202e', hit: [0.3, 0.5] },
  ]}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `projects` | four buildings | Two to eight. See below. |
| `title` | `Recent work` | The label at the top. |
| `pace` | `1.4` | Screens of scrolling for each project, 0.8 to 2.5. |

Each project has a `name` of one or two short words, a `text`, a `link`, a wide `photo` (`src`, and `at` for what stays in view), the colour of the name as `ink`, and `hit`, the point where the glass is struck. The photos must allow use from other sites (CORS).

## Good to know

- A click strikes the glass right where the pointer is and moves on to the next project.
- Names, texts and links are ordinary HTML. Tab moves to the next project.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, it is a list of large photos with their texts.
- The typeface is Host Grotesk (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photos on Unsplash, under the Unsplash licence, by [miguelbso](https://unsplash.com/@miguelbso), [jennatan](https://unsplash.com/@jennatan), [alexlanting](https://unsplash.com/@alexlanting) and [charlesetoroma](https://unsplash.com/@charlesetoroma). Names and texts are samples.
