# Working Tabs

Build a feature section for Runsheet, a fictional planner of weddings and other long days. Its four services are tabs, set as big words. Three open a large photo with two sentences on it. The fourth opens a timetable that visitors can push back by ten minutes, to feel what good planning is. One button leads on.

## Composition

Two columns. The left one, five parts of thirteen, holds the headline, the four tabs as big words, one under another, and the main button. The right one, eight parts, is a stage that runs to the top, right and bottom edges. A photo tab fills it with one photo and a solid strip of text at the bottom left. The timetable tab fills it with a solid panel. On phones the tabs stand two by two under the headline, then the stage, then the button.

## Art direction

Soft rose field with deep burgundy type, and burgundy panels with rose type. Gantari at 800 for the headline and the tab names, 500 for the rest, tabular figures for times. Rows are divided by thin lines. The main button is solid burgundy; the buttons inside the timetable are only outlined. No icons, cards or shadows.

## Interaction

Pressing a tab shows its panel; a photo fades in over 300ms. In the timetable, "Running late" adds ten minutes to every row, up to two hours, and "Back on time" undoes it. The line above the rows says how late the day is.

## Accessibility and fallbacks

Tabs follow the tabs pattern with arrow keys, Home and End. Each panel is labelled by its tab. The delay is status text. Photos have alt text. Reduced motion shows the photo at once. With scripting off, all four panels are shown one after another and the two timetable buttons are left out.

## Content

Headline: "Run the day, not after it." Tabs: "The place", "The table", "The music", "The timing". Button: "Plan your day". Names and times are samples and are labelled so. To make it yours, type over the headline, the tabs and the sentences in the HTML and give each img your own src and alt. A photo panel is the simple starting point: copy it for each service. The timetable is optional: delete its tab and its panel, or keep it for classes, tours, deliveries or opening hours. The script reads the times from the rows, so they are typed once, as 1:45 pm or 13:45.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Gantari comes from Google Fonts, and the photos are linked from `images.unsplash.com` at a sensible size, with every photographer credited on the page. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `wt` class prefix so styles cannot leak. Replace the sample photos, names and links with real ones, through the project's image component if it has one, and check the crop of each new photo. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Every tab except the timetable needs only a photo and two sentences.
- Two presses of "Running late" move every time by twenty minutes.
- Deleting the timetable, or adding a fifth tab, breaks nothing.
- Arrow keys move between tabs.
- The text on a photo has a solid ground, so any photo works.
- The main button is in view without scrolling at 1280 by 800.
