# Seat Map

Build a call to action for The Orpheum Small, a fictional one-screen cinema. "Book now" is replaced by the room: a floor plan with every seat, two good ones already chosen. The visitor can keep them or pick others, and one button holds them. The plan is a few lines of text, so it can be any theatre, comedy club, classroom, boat or coach.

## Composition

The room takes the right two thirds: a wide, slightly curved screen at the top with the word "Screen" under it, seven rows of seats with an aisle on each side of the middle block, row letters at the left, and a key with one sample of each kind of seat. The words take the left third: the headline at the top, then the film and the time, and at the bottom the chosen seats and the button. On phones the words come first, the room next, and the button last.

## Art direction

Dark warm brown like a cinema with the lights down, seats in a lighter brown, taken seats as outlines with a cross through them, chosen seats in amber with a tick. The screen is a pale curved bar. Fjalla One for the headline and Golos Text for the rest. Seats are simple rounded shapes with a flat front edge. No red velvet picture, no popcorn, no film reel.

## Interaction

Pressing a seat takes or frees it, up to the most for one booking. A line above the button counts along: "Two seats, side by side: E6 and E7." It says so only when it is true. The button repeats the number and the price: "Hold 2 seats, $18". "Pick the best two for me" finds the free pair that is closest to the middle, a little behind the centre row. With no seats chosen the main button finds two instead.

## Accessibility and fallbacks

The seats are one group with a single tab stop. Arrow keys move from seat to seat and skip the aisles, Home and End go to the ends of a row, and Space or Enter chooses. Each seat has a full name, such as "Row E, seat 6, free", and a pressed state. Taken seats can be reached and say that they are taken. Colour is never the only sign: taken seats are crossed out and chosen ones carry a tick. On phones the row letters go and every seat gets a tap area of at least 24 by 32 pixels.

## Content

Headline: "Pick your seats for tonight." Film: "The Long Way Back", tonight at 8.40. To make it your own room, edit the attributes in the HTML: `data-plan` is one line of text for each row, with `o` for a free seat, `x` for a taken one, `-` for no seat and a space for an aisle; `data-price` is the price of a seat and `data-most` the most in one booking. Change the word "Screen" to "Stage" or "Driver". Type over the headline and the film line. The sample plan never changes to make the room look full. Do not write "only a few left".

## Dependencies

Plain HTML, CSS and JavaScript in one file. Fjalla One and Golos Text come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `sm` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- The total equals the price times the number of seats.
- Nobody can choose a taken seat or more than the most allowed.
- Arrow keys reach every seat.
- "Side by side" appears only for neighbours with no aisle between them.
- Changing `data-plan` redraws the room with no other change.
- The whole room is visible at 1280 by 800 and at 320px wide.
