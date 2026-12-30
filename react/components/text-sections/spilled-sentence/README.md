# Spilled Sentence

One big sentence on paper. While you scroll, each marked word spills its photo over the page like tea: with wet, dark edges, drops, and paper that soaks it up. Point at a word and it spills at once.

**Good for:** telling how something is made, what a place is like, or what a brand believes, in one sentence.

## Use it

Copy `SpilledSentence.tsx` and `SpilledSentence.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { SpilledSentence } from './SpilledSentence';

<SpilledSentence
  sentence="We climb into the [fog], pick only the top two [leaves] and hand you the [cup]."
  spills={[
    { src: '/fog.jpg', alt: 'Tea on misty hills', caption: 'The hills are under cloud until ten.' },
    { src: '/leaves.jpg', alt: 'Two leaves in a hand', caption: 'Two leaves and a bud.', focus: [0.6, 0.5] },
    { src: '/cup.jpg', alt: 'Tea in a small bowl', caption: 'Small bowls, so that it is always hot.' },
  ]}
  action={{ label: 'Taste the spring harvest', href: '/shop' }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `sentence` | `string` | sample | The sentence. Square brackets mark the words that spill a photo. |
| `spills` | `Spill[]` | sample | One photo for each marked word, in the same order. Three to six work best. |
| `action` | `{ label, href }` | sample | The button in the lower corner. |
| `colors` | `[paper, type, word]` | cream, dark green, rust | The colours of the page. |
| `length` | `number` | `1` | Length of the scroll, 0.5 to 4. |
| `className`, `style` | | | Added to the section. |

A **spill** has `src` and `alt`, and optional `srcSet`, `caption` (one short sentence) and `focus` (the part of the photo that always stays in view, 0 to 1).

## Good to know

- Keep the sentence to about 25 words, so that it fits on small phones. Mark single words, not groups.
- Photos are darkened behind the words. Photos with a quiet upper half work best.
- The sentence is a real heading. Screen readers get the whole sentence, the photos' text alternatives and the captions.
- Photos from another server must allow cross-origin use (CORS). Unsplash does.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the still version, and so will you when you test.
- With reduced motion, without JavaScript or without WebGL 2, the sentence stands on paper with the photos and captions in a row below.
- The typefaces are Gloock and Commissioner (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photos

From Unsplash, under the Unsplash licence, loaded from its server, by [eskimograher](https://unsplash.com/@eskimograher), [venwardoo](https://unsplash.com/@venwardoo), [tsaiga](https://unsplash.com/@tsaiga), [uiing](https://unsplash.com/@uiing) and [tipod](https://unsplash.com/@tipod). The tea house is a sample.
