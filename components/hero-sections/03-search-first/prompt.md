# Search First

Build a booking hero for Handy Street, a fictional local repair service. The search is the hero. Choose a job and a day, and the free times of nearby fixers appear right under it, with no results page in between.

## Composition

Two columns from 1100px, `7fr` and `4fr`. The right one is a tall photograph of the chosen job being done, with 24px around it and 20px corners. The left one has a slim top row with the brand and one link, then a large headline, one sentence, and a wide search bar made of three joined parts: the job, the day and the booking button. Directly below is a white panel with one row per fixer: name and skill, the price of this job, and five times. A small sample note closes the screen. Below 1100px the photograph moves under the search as a wide strip. On phones the button takes its own line in the bar, and each fixer has the times below the name.

## Art direction

Warm paper, near-black ink, white panels and one deep sea blue for times and the button. The photographs are close and show hands at work: one each for a tap, a shelf, a lock, a drain and a light, so the page says repair before a word is read. Crop them so the hands stay in view. Set everything in Rethink Sans, 600 for the headline with tight spacing. The search bar has a 2px ink edge so it is the first thing seen. Corners are 16px on panels and 12px on times. Credit every photographer on the page.

## Exact values

Match these values. They were measured from the finished component.

**Colours**

- `#f6f3ee` field (page background, fills)
- `#201914` ink (text, focus ring, lines)
- `#564e48` soft (text)
- `#fffefd` white (fills, text, lines)
- `#dbd7d0` line (lines, fills)
- `#716a65` taken (text)
- `#005161` blue (fills, lines)
- `#003b47` blue deep (hover, text)
- `#ddeff4` blue wash (hover)

**Type and sizes**

- Largest words ("Get it fixed this week.") at 1440px wide: Rethink Sans, 79.4px, weight 600, line height 0.98, letter spacing -0.045em. At 390px wide: 52.7px.
- Body text: Rethink Sans, 20px, weight 500, line height 1.4, letter spacing 0, in `#564e48`.
- Main button "Book Ana at 9:00": 64px tall, corners 12px, side padding 28px, 18px at weight 600, `#fffefd` on `#005161`. Full width on phones.

## Interaction

Changing the job fades in its photograph in 280 milliseconds, shows only the fixers who do it and works out their price from an hourly rate and the length of the job. Changing the day shows different free times. The earliest free time is chosen for the visitor, and the button always says exactly what it will do, such as "Book Ana at 9:00". Booking shows a sample confirmation in the page.

## Accessibility and fallbacks

Both fields are native selects with visible labels. Times are one group of native radio buttons, so arrow keys move between them, and taken times are disabled and crossed out. Every time has a full spoken label with the name of the fixer. Confirmations use a status region. Reduced motion swaps the photograph at once. With scripting off, all fixers and their hourly rates are shown.

## Content

Headline: "Get it fixed this week." Sentence: "Choose the job and a time, and a local fixer turns up." Five jobs, five fixers with first names only, and five times a day. Name the days from the date of the visitor. Say that fixers, times and prices are samples. To use your own words, type over the heading and change the two lists in the HTML: each job is an option with its length in hours, and each person is a row with a name, a skill, a price for an hour, their jobs and their free times. Swap the photos one by one; `data-for` ties a photo to its job, and a job without a photo keeps the last one. It works the same for haircuts, lessons or check-ups.

## Dependencies

Plain HTML, CSS and JavaScript in one file, with Rethink Sans from Google Fonts and five photos linked from `images.unsplash.com`. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real sign-up or booking flow. In React, keep the sample data in state and let the markup follow it, and remove observers and listeners on unmount.

## Acceptance checks

- The button text always matches the chosen time.
- The photograph always matches the chosen job, also after quick changes.
- Every job and day has at least one free time.
- Taken times cannot be chosen.
- The headline, sentence and button are visible at 1280 by 800 without scrolling.
- Times are at least 44px tall on phones and all five fit at 320px.
