# Wax Seal

A newsletter sign-up with a pink envelope on a green table. Red wax pours onto the flap while the visitor types. On "Seal it" a brass stamp comes over, presses down and lifts again, and the wax carries the first letter of the address.

**Good for:** newsletters, invitations, waiting lists, wedding pages, a shop with a story.

## Use it

Copy `WaxSeal.tsx` and `WaxSeal.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { WaxSeal } from './WaxSeal';

<WaxSeal
  title="One real letter a month"
  text="Stories from the workshop, written slowly."
  onSubmit={async (email) => {
    const answer = await fetch('/api/newsletter', { method: 'POST', body: JSON.stringify({ email }) });
    if (!answer.ok) throw new Error('That did not work. Please try again.');
  }}
/>
```

Without `onSubmit` nothing is sent anywhere, and the visitor still sees the thank-you text. Connect it before you publish.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title`, `text` | `string`, `ReactNode` | samples | Words beside the envelope. |
| `onSubmit` | `(email) => void \| Promise<void>` | | Gets the address. The stamp waits for the promise. An error you throw is shown below the field. |
| `words` | object | English | Every other text, for translation. |
| `note` | `ReactNode` | | Small print, for example a link to your privacy page. |
| `wax`, `table` | CSS colour | red, green | Colours of the wax and the table. |
| `className`, `style` | | | Added to the section. |

## Good to know

- It is a normal form with a label, `type="email"` and autocomplete. Enter works, and errors are read out by screen readers.
- After sealing, the focus moves to the thank-you text.
- The envelope's outline is measured from this photo, so another photo needs new numbers in the shader.
- White text needs a dark `table` colour.
- Without WebGL 2 the photo of the envelope is shown and the form works the same.
- Windows and macOS have a switch that turns animation off. For visitors who use it the seal is simply there, without the stamp's flight, and so it will be for you when you test.
- The typefaces are Rufina and Carme (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server: [siora18](https://unsplash.com/@siora18). Wax and stamp are drawn by the component.
