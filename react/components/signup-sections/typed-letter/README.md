# Typed Letter

A newsletter form beside a real green typewriter. The machine types a short letter, then waits. Write your address in the field, and every character lands on the paper in red, while the keys go down and the carriage moves. After sending, it types its thanks.

**Good for:** a newsletter, a writer, a small publisher, a shop with a story, or an invitation.

## Use it

Copy `TypedLetter.tsx` and `TypedLetter.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { TypedLetter } from './TypedLetter';

<TypedLetter
  title="Good mail still exists"
  text="A long letter on the first of every month."
  letter={['Dear reader,', '', 'one good letter a month,', 'nothing else. Send it to:']}
  thanks={['Thank you.', 'See you on the first.']}
  onSubscribe={async (email) => {
    const answer = await fetch('/api/subscribe', { method: 'POST', body: JSON.stringify({ email }) });
    if (!answer.ok) throw new Error('Not saved');
  }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | sample | The heading. |
| `text` | `ReactNode` | sample | One or two short sentences. |
| `letter` | `string[]` | sample | Typed at the start, up to five lines of 25 characters. |
| `thanks` | `string[]` | sample | Typed after sending, up to two lines of 25 characters. |
| `label`, `button` | `string` | samples | The words of the form. |
| `note` | `ReactNode` | sample | A small line below the field. |
| `failed` | `string` | sample | Shown there when sending fails. |
| `onSubscribe` | `(email) => void \| Promise<void>` | | Gets the address. Throw or reject to show the error. |
| `className`, `style` | | | Added to the section. |

## Good to know

- Without `onSubscribe` nothing is sent. The form only shows how it looks.
- The field is a normal email field. Autofill, paste and password managers work, and a long address goes on in the next line.
- The keys of the machine can be clicked as well.
- The thanks and the error are read aloud by screen readers. The typewriter is hidden from them.
- The machine is made for this photo, because every key has its place in the code. Another photo needs new places.
- The brand on the machine belongs to its owner and is only part of the photo.
- Windows and macOS have a switch that turns animation off. Visitors who use it see the finished letter, and their address appears without the movement.
- Without JavaScript, the photo and the form are there.
- The typefaces are Arvo (SIL Open Font License) and Special Elite (Apache License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server, by [du_sable_et_du_vent](https://unsplash.com/@du_sable_et_du_vent). The newsletter is made up.
