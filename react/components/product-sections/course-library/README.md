# Course Library

A catalogue that visitors can search and filter. Every card opens a short description, and saved courses stay saved on the device.

**Good for:** online schools, course creators, workshops, libraries, event programmes.

## Use it

Copy `CourseLibrary.tsx` and `CourseLibrary.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { CourseLibrary } from './CourseLibrary';

<CourseLibrary />
```

## Props

All of them are optional.

| Prop | Type | What it does |
| --- | --- | --- |
| `title` | `string` | The heading. |
| `courses` | `Course[]` | Your courses: title, teacher, topic, tool, lessons, text and photo. |
| `first` | `number` | How many cards show before "Load all". |
| `storageKey` | `string` | Name under which the saved list is kept on the device. |
| `onSave` | `(titles: string[]) => void` | Called with all saved titles after each change. |

## Good to know

- The sample photos are AI generated and load from the Foldkit site. Put in your own before you go live.
- All names, prices and quotes in it are examples.
- It follows the reduced-motion setting of the visitor.
- Made with ChatGPT, then checked and packaged for Foldkit. The code is under the Apache License 2.0 of this repository.
