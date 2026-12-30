# Doorbells

Frequently asked questions as the doorbell panel of an old house. Each question is a name card behind glass, with a brass button beside it. Ring, and the holes of the intercom tremble, a lamp flickers on somewhere, and an arched window throws its light onto the wall with the answer in it.

**Good for:** a guest house, a hotel, a landlord, a neighbourhood shop, or any page with three to six questions.

## Use it

Copy `Doorbells.tsx` and `Doorbells.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { Doorbells } from './Doorbells';

<Doorbells
  title="Somebody is always home"
  bells={[
    { question: 'Can I arrive late?', answer: 'Yes, at any hour. Ring the top bell and Marta comes down in slippers.' },
    { question: 'Is there a lift?', answer: 'No, but there are only two floors, and we carry your bags.' },
  ]}
  action={{ label: 'Ask something else', href: '/contact' }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The heading. |
| `bells` | `{ question, answer }[]` | five samples | Three to six questions fit best. The answer may hold links. |
| `start` | `number` | `0` | The bell rung at the start, counted from 0. `-1` for none. |
| `quiet` | `string` | sample | Stands on the wall while nobody has rung. |
| `action` | `{ label, href }` | sample | The link below. |
| `wall`, `brass` | `string` | samples | The two photos. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Keep answers to about 25 words. They are set large, and a longer one makes the section taller.
- Everything works with the keyboard, and screen readers hear the answer after ringing.
- On phones the page scrolls down a little if the answer would be out of sight.
- The light is a shape that brightens the wall photo with `mix-blend-mode`. For a wall of another colour, adjust `fill` of `.db-light svg`.
- Only the open answer is in the page. If search engines should read all of them, add FAQ data (JSON-LD) to your page.
- Windows and macOS have a switch that turns animation off. For visitors who use it the light is simply on, and so it will be for you when you test.
- The typefaces are Federo and Alegreya Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server: [seamlesstextures](https://unsplash.com/@seamlesstextures) (wall) and [kharp](https://unsplash.com/@kharp) (brass). The house and Marta are made up.
