# Day Reel

One day told on a giant slide reel, like the paper reels of old toy viewers. Scrolling turns it one slide at a time, with a small knock. The light comes up behind the photo at the top, and the photo colours the whole room.

**Good for:** a day at a hotel, a festival programme, a city guide, or the steps of a visit.

## Use it

Copy `DayReel.tsx` and `DayReel.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { DayReel } from './DayReel';

<DayReel
  title="One day in Naples"
  text="What our guests do between breakfast and the last scooter home."
  action={{ label: 'Book a room', href: '/rooms' }}
  print="Hotel Mezzogiorno"
  slides={[
    { time: '07:30', text: 'First coffee, downstairs.', src: '/coffee.jpg', alt: 'Two cups of coffee' },
    // six to ten slides
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `text` | `ReactNode` | sample | The heading and one sentence. |
| `action` | `{ label, href }` | sample | The button. |
| `slides` | `ReelSlide[]` | sample | Six to ten slides, in order. |
| `print` | `string` | `Hotel Mezzogiorno` | Printed around the middle of the reel, twice. |
| `length` | `number` | `1` | Length of the scroll, 0.5 to 4. |
| `className`, `style` | | | Added to the section. |

A **slide** has `time`, `text`, `src` and `alt`, and optional `srcSet` and `focus` (a CSS `object-position`).

## Good to know

- Visitors can scroll, drag the reel with the mouse, click the next slide, use the two buttons, or press the arrow keys on them.
- Use landscape photos, 4:3 if you can. Keep each text to one or two short sentences.
- `time` can be any short word, such as `Day 1` or `Mon`.
- With fewer than three slides, the still version is shown.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the still version, and so will you when you test.
- With reduced motion or without JavaScript, the slides stand in a plain grid.
- The typefaces are Paytone One and Red Hat Text (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server, by [ahtziri](https://unsplash.com/@ahtziri), [teo](https://unsplash.com/@teo), [alexgoesglobal](https://unsplash.com/@alexgoesglobal), [genet_schneider](https://unsplash.com/@genet_schneider), [barari_photography](https://unsplash.com/@barari_photography), [prtkagarwal35](https://unsplash.com/@prtkagarwal35), [daveslmnca](https://unsplash.com/@daveslmnca) and [sylwiabartyzel](https://unsplash.com/@sylwiabartyzel). The hotel is a sample.
