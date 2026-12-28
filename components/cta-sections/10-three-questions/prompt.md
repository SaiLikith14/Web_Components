# Three Questions

Build a call to action for Tallyho, a fictional firm of accountants for very small businesses. Instead of claiming that everyone needs them, the section asks three plain questions and gives a verdict. If the answer is no, it says so and offers a free checklist.

## Composition

Two halves that meet in the middle of the page with no gap. The left half is dark and holds the headline and the three questions, each on its own row with Yes and No at the right end. The right half is light and holds the verdict in type as large as the headline, one sentence of reasoning, and the button at the bottom. On phones the verdict follows the questions.

## Art direction

Deep teal and pale apricot, each used as the ink on the other. Vollkorn at 700 for the headline and the verdict, 500 for the questions. Rules between the questions are thin and full width. Yes and No are large outlined blocks at the end of each question, and the chosen one is solid. No ticks, no scores, no progress bar.

## Interaction

Each question takes Yes or No. While any is unanswered, the verdict counts them down: "Two to go." With three answers, no yes gives "No. Keep your money.", one gives "Maybe. Let us talk once.", and two or three give "Yes. You do." The sentence underneath names the answers that decided it. The button changes with the verdict. Any answer can be changed at any time.

## Accessibility and fallbacks

Each question is a fieldset with its text as the legend, and the answers are radio buttons, so arrow keys work. The verdict is a polite live region and reads as one sentence. Focus rings are visible on both halves. The text is above 7:1 in both directions. Nothing animates. With scripting off, the questions remain and the button says "Talk to Tallyho".

## Content

Headline: "Do you need an accountant?" Questions: "Do you pay anyone besides yourself?", "Do you sell to other countries?", "Did your last tax return ruin a weekend?" Buttons: "Get the free checklist", "Book one free call", "Start with Tallyho". Everything is in the HTML: type over the headline and the questions (a longer headline takes up to three lines and shrinks to fit), put the reason a "yes" adds in `data-why`, and write each verdict in its `<template>`. `data-yes` says from how many yes answers a verdict counts, and `{why}` stands for the reasons. Two to four questions fit. It suits a lawyer, a clinic, a repair shop or an insurer.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Vollkorn comes from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `tq` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- All eight sets of answers give the right verdict.
- The reasoning names exactly the questions answered yes.
- The button matches the verdict.
- Changing an answer updates everything at once.
- The headline and the button are visible at 1280 by 800.
