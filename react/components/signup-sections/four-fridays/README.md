# Four Fridays

A subscription sign-up with real flowers. The visitor picks how often, and that many stems shoot up out of the ground, sway in the breeze and bend when the pointer brushes past. When the form is sent, the flowers take a bow.

**Good for:** flowers, food boxes, coffee, newsletters, anything that arrives again and again.

## Use it

Copy `FourFridays.tsx` and `FourFridays.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { FourFridays } from './FourFridays';

<FourFridays
  title="Flowers on Friday"
  plans={[
    { id: 'weekly', label: 'Every week', price: '€18 each', stems: [0, 1, 2, 3] },
    { id: 'monthly', label: 'Once a month', price: '€24 each', stems: [1] },
  ]}
  onSubscribe={async (email, plan) => {
    const answer = await fetch('/api/subscribe', { method: 'POST', body: JSON.stringify({ email, plan: plan.id }) });
    if (!answer.ok) throw new Error();
  }}
/>
```

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `title`, `text` | sample words | Heading and the line below it. |
| `plans` | three | Each has an `id`, `label`, `price` and `stems`, the flowers that arrive, counted from 0. |
| `stems` | four flowers | See below. |
| `button`, `thanks`, `note` | sample words | The button, the words after sending, and the small line. |
| `onSubscribe` | none | Receives the address and the plan. It may return a promise. Throw to show an error. Without it nothing is sent anywhere. |

Each stem has a `name`, a `tall` from 0.3 to 0.9, the `green` of its stem, and a `photo` of one flower on black: `src`, `ratio` (width divided by height), `root` (where the stem leaves the flower, as parts of the photo), `box` (the part that is used), `size`, and if needed `tilt` and `black`. The photo must allow use from other sites (CORS).

## Good to know

- The form is ordinary HTML with radio buttons, labels and an email field, so it works with a keyboard and a screen reader.
- With reduced motion, without WebGL 2 or without JavaScript, the flowers are plain photos.
- The typefaces are Rozha One and Hanken Grotesk (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- Photos on Unsplash, under the Unsplash licence, by [sschusterphotoart](https://unsplash.com/@sschusterphotoart), [zapsizzle](https://unsplash.com/@zapsizzle), [pedrovit](https://unsplash.com/@pedrovit) and [miom_3326](https://unsplash.com/@miom_3326). Prices and words are samples.
