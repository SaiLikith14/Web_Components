# Full Deck

Thirteen photo cards slide across a green table in one smooth ribbon. Point at a card and it comes up, click it and it flies out to the front with its name and price. Or let the deck decide: all cards turn over in a wave, one comes forward, and only then you see which one it is.

**Good for:** trips, restaurants, films, gifts, or any list of six to sixteen things people like to choose from.

## Use it

Copy `FullDeck.tsx` and `FullDeck.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { FullDeck } from './FullDeck';

<FullDeck
  title="Pick a weekend"
  action={{ label: 'Book this one', href: '/book' }}
  cards={[
    { corner: 'A', name: 'Third row, blue umbrella', text: 'Two nights in Atrani, from £190', src: '/beach.jpg', alt: 'Umbrellas on a beach' },
    { corner: '2', name: 'Bunk beds, good soup', text: 'Two nights at 2,300 metres, from £95', src: '/hut.jpg', alt: 'A wooden mountain hut' },
    // four to fourteen more
  ]}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | Two to four short words, printed on the table along the curve of the cards. |
| `cards` | `DeckCard[]` | 13 samples | Six to sixteen cards with `name`, `text`, `corner`, `src` and `alt`. |
| `action` | `{ label, href }` | sample | The link. |
| `surprise` | `string` | sample | Label of the button that turns the deck over. Leave it empty to hide the button. |
| `colors` | `[table, print, back]` | green, pale gold, red | The colours. |
| `onPick` | `(index) => void` | | Called when another card is chosen, for example to change where the link goes. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Photos in portrait shape work best, about 5 to 7 and 500 pixels wide.
- With the keyboard, Tab reaches the cards and the arrow keys go through them.
- On touch screens, tap a card or slide a finger along the row.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it can still choose, but nothing flies, and so it will be for you when you test.
- Without JavaScript or WebGL 2, the photos lie in a row under the heading.
- The typefaces are Bevan and Plus Jakarta Sans (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server, by [nelliakurme](https://unsplash.com/@nelliakurme), [joachim_pressl](https://unsplash.com/@joachim_pressl), [kropachev](https://unsplash.com/@kropachev), [daunation](https://unsplash.com/@daunation), [ollivves](https://unsplash.com/@ollivves), [matteo_eria](https://unsplash.com/@matteo_eria), [wesleyphotography](https://unsplash.com/@wesleyphotography), [stanleydai](https://unsplash.com/@stanleydai), [mick_gw](https://unsplash.com/@mick_gw), [raulmermans](https://unsplash.com/@raulmermans), [jamesdant](https://unsplash.com/@jamesdant), [daniel_akserlod](https://unsplash.com/@daniel_akserlod) and [llxvisuals](https://unsplash.com/@llxvisuals). The places, trips and prices are samples and do not describe the photos.
