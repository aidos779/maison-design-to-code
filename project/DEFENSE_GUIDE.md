# MAISON | Defense Guide

## Presentation plan

Target 12 minutes, followed by the required 5 minutes of questions.

| Time | Topic | Suggested lead |
|---|---|---|
| 0:00–1:00 | Product and problem | Presenter 1 |
| 1:00–3:00 | Research status, audience and JTBD | Presenter 1 |
| 3:00–4:30 | Buyer and owner flows | Presenter 1 |
| 4:30–6:00 | UI Kit and high-fidelity screens | Presenter 2 |
| 6:00–8:30 | Figma prototype and Variables | Presenter 2 |
| 8:30–11:00 | Coded demo | Presenter 2 |
| 11:00–12:00 | Limitations and next steps | Both |

The presenters should replace these suggested roles with their names and actual contributions before submission. Each should be ready to explain their own design and implementation decisions.

## Live demonstration order

1. Open the buyer catalogue and show a destination or price filter.
2. Open a residence and show the enquiry path.
3. In Figma, run the owner flow from details to review to published.
4. Show `listingStep` and `listingPublished` in the Variables collection and explain which click changes each value.
5. Run the coded form, review the listing, publish it, and show the new card in the current browser session.

## Likely questions

- What evidence supports the user needs? State whether the five interviews are complete. Do not report hypotheses as findings.
- Why are there two user roles? The buyer discovers and enquires; the owner creates, reviews and publishes a listing.
- What does the Figma prototype demonstrate? Show the exact variable changes and linked screens.
- What remains outside the coded demo? Accounts, backend persistence, real photo storage and listing moderation.
- What would you improve next? Validate the assumptions, then add secure storage and real image upload.

## Before the defense

- Add both student names and their real individual contributions to the cover or team slide.
- Complete and summarize the interviews if the course expects primary research evidence.
- Complete the Figma path before using the prototype demo: the current file has four Variables and a Publish hotspot, while the details, review and published screen transitions are still unwired. Import the prepared screens and connect the actions in `DESIGN_SYSTEM_AND_PROTOTYPE.md`.
- Check that the Figma file grants viewing access to the instructor.
- Keep the localhost server running on the presentation laptop or deploy the demo.
- Acknowledge photo sources, templates and AI tools used.
