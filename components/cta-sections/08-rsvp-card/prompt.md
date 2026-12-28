# RSVP Card

Build a call to action for Room Nine, a fictional gallery holding an opening night. It is a reply card: the visitor circles Yes, No or Maybe, and the card asks only what that answer needs. Saying no is as easy and as friendly as saying yes.

## Composition

One wide card almost fills a powder blue field. A single rule divides it: the left part is the invitation, with the question as the headline and the date, time and place at the bottom; the right part is the reply, set as one close group in the middle of its height: three answers in giant type on one line, then the follow-up question, then the button. On phones the card fills the screen edge to edge and the two parts stack.

## Art direction

Powder blue field, soft white card, midnight ink, and one pen red used only for the ring. Yeseva One for the question and the answers, Commissioner for everything small. The ring is a loose ellipse that overshoots its own start, as if drawn by hand. Square card corners, one flat shadow, no gold and no script lettering.

## Interaction

Choosing an answer draws the ring around it in 420ms. "Yes" asks for a name and how many people are coming, with a stepper from one to four. "Maybe" asks for an email and promises one reminder. "No" asks for nothing, says how long the show runs, and still offers a button. The button always repeats the answer. Sending checks the one field that is needed.

## Accessibility and fallbacks

The three answers are radio buttons in a fieldset named "Your answer", so arrow keys move between them. The hidden follow-up fields are really hidden, not only out of sight. The stepper announces its value. Errors are linked to their field and take focus. Under reduced motion the ring appears complete. The ring is decoration; the choice is also held by the radio.

## Content

Headline: "Will you come?" Event: "Small Paintings, Big Rooms", Friday 14 May 2027, 6 to 9 in the evening, 9 Tanner Lane. Buttons: "Put me on the list for 2", "Remind me on Monday", "Send my regrets". The gallery and the event are samples. All of it is in the HTML: type over the question, the event and the three answers, and change what each answer says in its `data-button`, `data-hint`, `data-missing` and `data-thanks`. It works for a wedding, a school evening, a tasting or a launch.

## Dependencies

Plain HTML, CSS and JavaScript in one file. Yeseva One and Commissioner come from Google Fonts. No libraries or build step.

## Integrating into an existing codebase

Use the project's own component structure, fonts, spacing and colour tokens where they exist. Keep the `rv` class prefix so styles cannot leak. Replace the sample text and data with real content, and connect the main button to the real flow. In React or Vue, keep the sample data in state and let the markup follow it, keep pointer tracking out of state, and remove listeners, timers and observers on unmount.

## Acceptance checks

- Only the fields for the chosen answer are visible and reachable.
- The button text matches the answer and the number of guests.
- The stepper cannot go below one or above four.
- "No" can be sent without typing anything.
- The ring never covers the word it surrounds.
