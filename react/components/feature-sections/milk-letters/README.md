# Milk Letters

A few facts about a product, each written in milk on a cup of coffee. While the visitor scrolls, the cup turns, the word is stirred into real swirls, and the next word forms. With every fact the coffee gets a little lighter. The liquid is a small real simulation, and the pointer is a spoon in it: letters that are stirred find their shape again.

**Good for:** coffee, tea and chocolate brands, cafés, bakeries, "what is in it" and "how it is made".

## Use it

Copy `MilkLetters.tsx` and `MilkLetters.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { MilkLetters } from './MilkLetters';

<MilkLetters
  title="Why ours is better"
  facts={[
    { word: 'SLOW', text: 'Dried in the sun for three weeks.' },
    { word: 'FRESH', text: 'Roasted on Monday, with you on Wednesday.' },
    { word: 'FAIR', text: 'Growers set the price, not the market.' },
  ]}
  action={{ label: 'Order a bag', href: '/shop' }}
/>
```

Do not put it inside an element with `overflow: hidden`, because the stage is sticky.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `facts` | four | Two to six of `{ word, text }`. Words of 2 to 9 letters look best. |
| `title` | sample | The heading. |
| `action` | sample | The button, or `null`. |
| `cup` | white mug | Your own photo, see below. |
| `pace` | `1.1` | Screens of scrolling for each fact, 0.7 to 2. |

## Your own cup

Use a photo from straight above, on one plain colour. All measures are parts of the photo's **width**, from the left and the top: `middle` is the centre of the cup, `coffee` the radius of the liquid, `rim` the outer radius, `handle` the left, top, right and bottom of the handle. The handle should point left. `ratio` is width divided by height, and `ground` is the colour behind the cup, which becomes the colour of the section. Photos from another server must allow cross-origin use (CORS); Unsplash does.

## Good to know

- The words are also real headings in the page, for screen readers and search engines.
- With reduced motion, without JavaScript and without WebGL 2, the cup stands still beside a list of all facts.
- The typefaces are Rammetto One and Figtree (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
- The photo is by [lostminute](https://unsplash.com/@lostminute) on Unsplash, under the Unsplash licence. The texts are samples.
