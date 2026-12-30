# Nine Skips

A footer you can play with. Hold the button or the mouse, let go when the bar is full, and a stone skips across a real mountain lake. Every skip leaves rings, spray and a number. If nobody plays, a stone flies by itself now and then.

**Good for:** hotels, outdoor brands, travel, studios, any page that deserves a last smile.

## Use it

Copy `NineSkips.tsx` and `NineSkips.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { NineSkips } from './NineSkips';

<NineSkips
  title="One more before you go"
  groups={[
    { name: 'Visit', links: [{ label: 'Opening hours', href: '/hours' }, { label: 'Map', href: '/map' }] },
    { name: 'Write', links: [{ label: 'hello@example.com', href: 'mailto:hello@example.com' }] },
  ]}
  legal="© Your company"
/>
```

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `title` | `Skip a stone before you go` | The big words on the water. |
| `button`, `hint` | sample words | The words of the button, and the line beside it before the first throw. |
| `groups` | three | Columns of links, each with a `name` and `links`. |
| `legal` | sample words | The last line. |
| `photo` | a lake in the Dolomites | `src` and `line`, the height at which the water begins (0 is the top, 1 the bottom). Use a photo of still water with its own reflection. It must allow use from other sites (CORS). |
| `onThrow` | none | Receives the number of skips and the best so far. |

## Good to know

- The button works with Space and Enter as well: hold, then let go. The result is read out by screen readers.
- On touch screens only the button throws, so the page still scrolls.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, it is a footer with a photo, and the button is not shown.
- The typefaces are Passion One and Hind (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photo on Unsplash, under the Unsplash licence, by [electerious](https://unsplash.com/@electerious). Names, address and number are samples.
