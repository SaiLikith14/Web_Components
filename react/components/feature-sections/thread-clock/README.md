# Thread Clock

Opening hours that people look at twice. On a felt board stands a ring of 180 brass nails, and coloured threads draw the real time between them. Each full hour leaves a finished pattern with as many petals as the clock would strike, and the next one grows over it, one thread every twenty seconds. Beside it stand the time, and whether you are open.

**Good for:** a shop, a workshop, a museum, a café, a studio, anywhere people ask "are you still open?"

## Use it

Copy `ThreadClock.tsx` and `ThreadClock.css` into the same folder of your project. It needs React 19 and nothing else to install.

```tsx
import { ThreadClock } from './ThreadClock';

<ThreadClock
  timeZone="Europe/Lisbon"
  hours={[null, null, [10, 19], [10, 19], [10, 19], [10, 19], [9, 16]]}
  action={{ label: 'Plan a visit', href: '/visit' }}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `hours` | `([open, close] \| null)[]` | sample | Seven days, Sunday first. `9.5` is half past nine, `null` is a day off. |
| `timeZone` | `string` | the visitor's | Time zone of the shop. Set this on a real site. |
| `locale` | `string` | `en-GB` | Style of times and days. `en-US` gives 7:00 PM. |
| `text` | `ReactNode` | sample | One or two short sentences. |
| `action` | `{ label, href }` | sample | The button. |
| `colors` | `string[]` | four threads | The hours take turns with them. |
| `board` | `string` | sample | Photo of the board. |
| `words` | `{ open, closed, slider, now }` | English | The other texts. `{time}` and `{day}` are filled in. |
| `className`, `style` | | | Added to the section. |

## Good to know

- The slider shows any other time of today, and whether you are open then. The threads wind on or back to it.
- Move the pointer across the threads and they swing like strings.
- Closing time must be later than opening time on the same day. Places that close after midnight can use `24` at most.
- Public holidays are not included. Pass other `hours` for that week.
- The photo of the board can come from any server.
- Windows and macOS have a switch that turns animation off. Visitors who use it get the right time without winding and swinging, and so will you when you test.
- Without WebGL 2, the time, the status and the slider still work, beside a dotted ring.
- The typefaces are Hepta Slab and Afacad (SIL Open Font License), from Google Fonts. `demo.tsx` is only for the preview.

## Sample photo

From Unsplash, under the Unsplash licence, loaded from its server: [enginakyurt](https://unsplash.com/@enginakyurt) (blue board). The shop and its hours are made up.
