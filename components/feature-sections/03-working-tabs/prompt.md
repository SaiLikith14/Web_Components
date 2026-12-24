# Working Tabs

Build a feature section for Runsheet, a fictional planning app for weddings and other long days. Each of the four features is a tab, and behind each tab is a small tool with sample data that visitors can use at once. It should feel like borrowing the app for a minute.

## Composition

Two columns. The left one, four parts of twelve, holds the headline and the four tabs as big words, one under another, with a sentence under the chosen one. The right one, eight parts, is a solid panel to the top, right and bottom edges, holding the tool. On phones the tabs become a row that scrolls sideways, above the tool.

## Art direction

Soft rose field with deep burgundy type, and a burgundy panel with rose type. Gantari at 800 for the headline and the tab names, 500 for the rest, tabular figures for times and money. Rows are divided by thin lines. Buttons inside the tools are outlined. No icons, cards or shadows.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f8c9d2` bg (page background, fills, text)
- `#4e091d` ink (text, hover, fills)
- `#7f3848` dim (text)
- `#863d4d` line (lines)
- `#6a1d30` over (hover)
- `#4e091d` focus (focus ring)

**Type and sizes**

- Largest words ("Run the day, not after it.") at 1440px wide: Gantari, 66.1px, weight 800, line height 0.95, letter spacing -0.045em. At 390px wide: 50.7px.
- Body text: Gantari, 17px, weight 500, line height 1.45, letter spacing 0, in `#4e091d`.

## Interaction

Timeline: "Running late" adds ten minutes to everything that has not happened, and "Back on time" undoes it. Guests: choose a meal for each guest and the totals for the kitchen change. Seating: press a guest to move them to the other table, which has six chairs at most. Budget: change any amount and the sum left over changes, with a plain warning if it goes below zero.

## Accessibility and fallbacks

Tabs follow the tabs pattern with arrow keys, Home and End. Each panel is labelled by its tab. Totals are status text. Selects and number fields are native with real labels. With scripting off, all four panels are shown one after another.

## Content

Headline: "Run the day, not after it." Tabs: "Timeline", "Guests", "Seating", "Budget". All names, times and sums are samples and are labelled so. Every total is worked out from the sample data.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Gantari comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `wt` class prefix so styles cannot leak. Replace the sample text and data with real content. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Two presses of "Running late" move every later time by twenty minutes.
- Meal totals always add up to the number of guests.
- A full table refuses another guest and says so.
- The money left is always the budget minus the amounts.
- Arrow keys move between tabs.
