# Photo Finish

A question, two answers, and what lies behind them. The screen is cut into nine lanes like a running track. Scroll, and the lanes race in from both sides at their own speed, bringing two photographs and two words. They meet with a jagged edge in the middle, then pull apart to show the last picture. Everything smears like a finish line camera while it moves.

**Good for:** sports clubs and gyms, events, shoes and bikes, a campaign with one clear choice, the start of a sign-up.

## Use it

Copy `PhotoFinish.tsx` and `PhotoFinish.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { PhotoFinish } from './PhotoFinish';

<PhotoFinish
  question={{ lines: ['How fast', 'are you?'], photo: { src: '/track.jpg', alt: 'A blue running track' } }}
  answers={[
    { word: 'Faster', photo: { src: '/runners.jpg', alt: 'Runners from above' } },
    { word: 'further', photo: { src: '/road.jpg', alt: 'A long road' }, horizon: [0.49, 0.55] },
  ]}
  finish={{ word: 'Both.', photo: { src: '/stride.jpg', alt: 'A runner in full stride' }, action: { label: 'Run with us', href: '/join' } }}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `question` | sample | `lines` (one or two), `photo`, `ink`. |
| `answers` | sample | Exactly two, each with `word`, `photo` and `ink`. The second can have a `horizon`, the point where a road meets the sky. The ground then runs towards the viewer. |
| `or` | `or` | The small word between them. Use an empty text to hide it. |
| `finish` | sample | `word`, `photo`, `ink`, `text`, `action`. |
| `lanes` | `9` | 5 to 12. |
| `pace` | `3.6` | Screens of scrolling, 2 to 6. |

A photo has `src`, `srcSet`, `alt` and `focus`, the point that stays in view when it is cropped. Keep words short: up to nine letters for a question line, eight for an answer. Photos from another server must allow cross-origin use (CORS); Unsplash does.

## Good to know

- It follows the normal scroll bar. A mouse or finger that moves over a lane pushes it along.
- On tall screens the two answers stand above each other.
- With reduced motion, without JavaScript and without WebGL 2, the three pictures stand below each other with all words and the button.
- Typefaces: Sofia Sans and Sofia Sans Extra Condensed (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photos from Unsplash, under the Unsplash licence: the blue track by [studioshephrd](https://unsplash.com/@studioshephrd), the shadows by [slelham](https://unsplash.com/@slelham), the road by [jodawei](https://unsplash.com/@jodawei), the stride by [kennyleys](https://unsplash.com/@kennyleys). The club and texts are samples.
