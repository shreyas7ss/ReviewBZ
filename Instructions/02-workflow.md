# Workflow

## Flow diagram

```mermaid
flowchart TD
    A[Customer scans QR] --> B[Landing page: /r/restaurant-slug]
    B --> C[Star rating 1-5]
    C --> D[Questionnaire: food, service, ambience, value, dish]
    D --> E{Rating < 3?}
    E -- Yes --> F[Extra free-text: what did you not like?]
    E -- No --> G[Draft step]
    F --> G
    G --> H[LLM drafts from the customer's answers]
    H --> I[Customer edits, rewrites, or skips]
    I --> J[Final screen, same for everyone]
    J --> K[Copy text and open Google review link]
    J --> L{Rating < 3?}
    L -- Yes --> M[Also offer: send privately to owner]
    M --> N[Save to DB + Telegram alert]
    E -- Yes --> N
```

## Steps

1. **Entry.** QR code on receipt/table opens `/r/{restaurant-slug}`.
2. **Rating.** 1 to 5 stars.
3. **Questionnaire.** Tappable options, same for all ratings:
   - How was the food? (great / good / okay / poor)
   - How was the service?
   - Ambience, value, cleanliness (optional)
   - Which dish did you have? (menu list + "other")
   - Visit type: dine-in, takeaway, delivery
4. **Low-rating extra (rating < 3).** Free-text: "What part didn't you like?" Optional tags (slow service, taste, hygiene, price, staff behaviour, other).
5. **Draft.** The LLM writes a short first-person draft from the answers. Customer can edit, rewrite, or skip.
6. **Final screen (identical for all ratings).** Button copies the draft to the clipboard and opens the Google review link. Customer pastes and submits themselves.
7. **Owner alert.** Triggered when rating < 3, or when any customer chooses "send privately." Saved to DB and sent to Telegram.

## Rules

- The rating threshold controls only: (a) the extra free-text question, and (b) the automatic owner alert.
- Nothing in the flow hides, delays, or discourages the Google link.
- Rating 3 sits on the positive side of the threshold for the alert logic (alert only below 3).
- Submissions are saved even if the customer abandons before the final screen (mark `completed = false`).

## Edge cases

- Customer skips the draft: still show the Google link.
- LLM call fails: show the questionnaire answers as plain bullet text to edit, plus the Google link.
- Duplicate submissions: rate limit per device/IP per restaurant.
- Customer closes the page mid-flow: save partial answers, no alert unless the rating is < 3 and free-text was entered.
