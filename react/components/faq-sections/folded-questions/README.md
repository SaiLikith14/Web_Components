# Folded Questions

An FAQ printed on yellow directory paper. Each answer is a sheet folded into strips. Press a question and the sheet unfolds with real light and shade on its creases, while the question itself grows wide and bold.

**Good for:** shops, workshops, local services, publishers, any page with four to ten questions.

## Use it

Copy `FoldedQuestions.tsx` and `FoldedQuestions.css` into the same folder of your project. Nothing else to install besides React.

```tsx
import { FoldedQuestions } from './FoldedQuestions';

<FoldedQuestions
  title="Asked at the counter"
  questions={[
    {
      question: 'What does a full service cost?',
      answer: 'Eighty, whatever the bike.\n\nWorn parts come on top.',
      image: { src: '/bike.jpg', alt: 'Bicycle against a white wall' },
      link: { label: 'Read the price list', href: '/prices' },
    },
  ]}
/>
```

The texts, prices and phone number in the file are samples. The photos are from Unsplash.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `lead` | `ReactNode` | | The top of the page. |
| `questions` | `Question[]` | six samples | `question`, `answer` (text or your own elements), and optional `image` (`src`, `alt`, `focus`) and `link`. |
| `defaultOpen` | `number` | `0` | Which one is open at the start. `-1` for none. |
| `multiple` | `boolean` | `false` | Let several stay open. |
| `onOpenChange` | function | | Gets the index, and whether it opened. |
| `end` | object or `null` | Call us | The last lines: `text` and `action`. |
| `paper`, `ink` | CSS colour | `#ffd21f`, `#17130a` | Two strong, distant colours work best. |
| `folds` | `number` | `4` | Strips per answer, 2 to 8. |
| `className`, `style` | | | Added to the section. |

Your own typeface: delete the `@import` line and set `--fq-font`. A variable font with a width axis keeps the swelling letters.

## Good to know

- In a text answer an empty line starts a new paragraph. The first one is set larger.
- Photos become a black dot print through CSS alone. Simple subjects on a plain background look best.
- The browser's page search finds text inside closed answers and opens them, where the browser supports it.
- An answer should not hold forms or videos that must keep running, because copies of it are shown while it moves. The real content comes back when the sheet lies flat.
- With reduced motion answers open at once. Without JavaScript all answers are open.
- The typeface is Roboto Serif (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.
