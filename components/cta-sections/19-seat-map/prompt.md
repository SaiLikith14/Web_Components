# Seat Map

Build a call to action for The Orpheum Small, a fictional one-screen cinema. "Book now" is replaced by the room: a floor plan with every seat, two good ones already chosen. The visitor can keep them or pick others, and one button holds them.

## Composition

The room takes the right two thirds: a wide, slightly curved screen at the top and seven rows of seats under it, with an aisle on each side of the middle block and row letters at the left. The words take the left third: the headline at the top, then the film and the time, and at the bottom the chosen seats, the total and the button. On phones the words come first, the room next, and the button last.

## Art direction

Dark warm brown like a cinema with the lights down, seats in a lighter brown, taken seats as hollow outlines, chosen seats in amber. The screen is a pale curved bar. Fjalla One for the headline and Golos Text for the rest. Seats are simple rounded shapes with a flat front edge. No red velvet picture, no popcorn, no film reel.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#2b170f` bg (page background, fills, text)
- `#f5e9d9` ink (text, lines)
- `#cebaa7` soft (text)
- `#77503e` seat (fills)
- `#9f6d53` over (hover)
- `#684b3e` line (shadow)
- `#feae39` amber (fills, hover)
- `#ffcd73` lift (hover)
- `#f5e9d9` focus (focus ring)

**Type and sizes**

- Largest words ("Two seats, side by side.") at 1440px wide: Fjalla One, 73.6px, weight 400, line height 1, letter spacing -0.02em. At 390px wide: 44px.
- Body text: Golos Text, 20px, weight 400, line height 1.4, letter spacing 0, in `#f5e9d9`.
- Main button "Hold 2 seats, $18": 68px tall, corners 10px, side padding 20px, 21px at weight 600, `#2b170f` on `#feae39`. Full width on phones.

## Interaction

Pressing a seat takes or frees it, up to six. The headline counts along: "Two seats, side by side." It says so only when it is true. The total is $9 for each seat. "Pick the best two for me" finds the free pair that is closest to the middle of the fifth row. The button repeats everything: "Hold 2 seats, $18". With no seats chosen it finds two instead.

## Accessibility and fallbacks

The seats are one group with a single tab stop. Arrow keys move from seat to seat and skip the aisles, Home and End go to the ends of a row, and Space or Enter chooses. Each seat has a full name, such as "Row E, seat 6, free", and a pressed state. Taken seats can be reached and say that they are taken. Colour is never the only sign: taken seats are hollow and chosen ones carry a tick. On phones the row letters go and every seat gets a tap area of at least 24 by 32 pixels.

## Content

Headline for the start: "Two seats, side by side." Film: "The Long Way Back", tonight at 8.40. Seats cost $9. Taken seats are a fixed sample and never change to make the room look full. Do not write "only a few left".

## Dependencies

Plain HTML, CSS and JavaScript in one file. Fjalla One and Golos Text come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sm` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The total equals $9 times the number of seats.
- Nobody can choose a taken seat or a seventh seat.
- Arrow keys reach all 78 seats.
- "Side by side" appears only for neighbours with no aisle between them.
- The whole room is visible at 1280 by 800 and at 320px wide.
