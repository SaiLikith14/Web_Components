# Hot off the Press

A list of your latest articles, printed while the visitor scrolls. A steel cylinder rolls at the top with each page in raised type, upside down and mirrored as on a real press. Salmon newsprint comes out below it, and the ink is still wet.

**Good for:** journals, news pages, studios, schools, restaurants, any site with a few articles to show.

## Use it

Copy `HotOffThePress.tsx` and `HotOffThePress.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { HotOffThePress } from './HotOffThePress';

<HotOffThePress
  title="From the kitchen"
  intro="What we cooked, broke and learned."
  stories={[
    { title: 'We finally fixed the oven', text: 'It took nine weeks and one very patient man.', note: '2 June', href: '/oven', photo: { src: '/oven.jpg', alt: 'The oven with its door open' } },
  ]}
  more={{ label: 'All articles', href: '/journal' }}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `stories` | three samples | One to seven. Each has a `title`, a short `text`, an `href`, a `photo` with `src`, `alt` and `position`, and if you like a `note`. |
| `title` | `Hot off the press` | The first page. Two to four short words fit best. |
| `intro` | one sentence | Text under the title. |
| `more` | `All stories` | The button at the bottom right, or `null`. |
| `paper` | `#fac9a9` | Colour of the paper, as six hex digits. Keep it light. |

The photos must allow use from other sites (CORS).

## Good to know

- The pages are laid out by the browser and then drawn as ink, so the CSS decides how they look. The text can still be selected, and the whole page is a link.
- Tab moves to the next article and prints it.
- It rests when it is off screen or the tab is hidden.
- With reduced motion, without WebGL 2 or without JavaScript, it is a plain list of articles on the same paper.
- The typefaces are UnifrakturCook and Frank Ruhl Libre (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photos on Unsplash, under the Unsplash licence, by [svalenas](https://unsplash.com/@svalenas), [jimmyp9751](https://unsplash.com/@jimmyp9751) and [elishaterada](https://unsplash.com/@elishaterada). The stories are made up.
