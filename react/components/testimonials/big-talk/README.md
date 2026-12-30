# Big Talk

Customer quotes on inflated vinyl speech balloons. They drop in one after the other as the visitor scrolls, squash when they land, and pile up under a giant heading. Scrolling back lets them float away. Every balloon can be picked up and thrown.

**Good for:** shops, salons, clubs, schools, children's brands, anyone with short and cheerful reviews.

## Use it

Copy `BigTalk.tsx` and `BigTalk.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { BigTalk } from './BigTalk';

<BigTalk
  title="They said it"
  link={{ label: 'All reviews', href: '/reviews' }}
  voices={[
    { quote: 'Fixed in ten minutes. I had taken the day off.', name: 'Lotte' },
    { quote: 'They even swept the floor.', name: 'Omar' },
  ]}
  colors={['#ff4a2b', '#2446e6', '#ffffff']}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `title` | `People do talk` | The giant heading. Short is best. |
| `link` | a sample | The button under the heading. |
| `voices` | eight quotes | Each has a `quote` and a `name`. Five to nine, up to about 90 letters each. |
| `colors` | five colours | Balloon colours in turn, six hex digits each. The text turns black or white by itself. |

The ground is the `background-color` of `.bt`. The balloons mirror it.

## Good to know

- Balloons are as large as their words need, on every screen.
- When there is no room left below the heading, the oldest balloon floats away as a new one comes in.
- They always try to stand upright, so the quotes stay readable in the pile.
- With a mouse, drag and throw. On a touch screen, swiping up and down still scrolls the page.
- The quotes are real text for screen readers and search engines, whether the balloons have landed or not.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, the quotes are a tidy grid of cards.
- The typefaces are Coiny and Varela Round, from Google Fonts under the SIL Open Font License. `demo.tsx` is only for the preview.
- There are no pictures to load. The people and their quotes are made up.
