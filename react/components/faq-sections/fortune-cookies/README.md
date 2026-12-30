# Fortune Cookies

Questions and answers with real fortune cookies. The cookies tumble in and land in front of the questions, each with a corner of paper sticking out. Click one: it shakes, cracks, one half flies to the other side of the page, crumbs jump, and the answer stands on the long slip between the halves.

**Good for:** a restaurant, a delivery service, a game, an event, or any page where the questions should be the fun part.

## Use it

Copy `FortuneCookies.tsx` and `FortuneCookies.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { FortuneCookies } from './FortuneCookies';

<FortuneCookies
  title="Break one open"
  text="Every cookie knows the answer to one question."
  items={[
    { question: 'How hot is hot?', answer: 'One chilli makes you smile, two make you quiet.' },
    { question: 'Do you deliver on Sundays?', answer: 'Yes, from noon to ten.' },
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The heading. |
| `text` | `ReactNode` | sample | One short sentence beside it. |
| `items` | `{ question, answer }[]` | five samples | The questions. Every question must be different. |
| `first` | `number` | `0` | The cookie that breaks by itself after landing, counted from 0. Use `-1` for none. |
| `colors` | `[ground, text, print]` | red, cream, red | The colours. `print` is the text on the slips. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Click an open question and the cookie closes again. Several can be open at the same time.
- Answers can be long. The slip grows with them.
- It works with the keyboard and with screen readers, like any other list of questions.
- The cookie is cut out of a photo in the browser, once for all cookies. No WebGL.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the same cookies without the flying, and so will you when you test.
- Without JavaScript, all answers are open. If the photo does not arrive, the questions work without cookies.
- The typefaces are Lalezar and Mukta (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server, by [lenneek](https://unsplash.com/@lenneek). The restaurant and its answers are made up.
