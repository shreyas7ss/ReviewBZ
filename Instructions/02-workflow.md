# Workflow

## Flow diagram

```mermaid
flowchart TD
    A[Customer scans QR] --> B[Landing page: /r/restaurant-slug]
    B --> C[Star rating 1-5]
    C --> D[Questionnaire: food, service, ambience, value, dish]
    D --> E{Rating <= 3?}
    E -- Yes --> F[Optional private owner-feedback details]
    E -- No --> G[Select positive aspects]
    F --> H[LLM draft]
    G --> H
    H --> I[Customer edits or skips]
    I --> J[Save submission]
    J --> K{Rating <= 3?}
    K -- Yes --> L[Private Telegram alert to owner]
    J --> M[Same optional Google link for everyone]
```

## Steps

1. **Entry.** QR code on receipt/table opens `/r/{restaurant-slug}`.
2. **Rating.** 1 to 5 stars.
3. **Questionnaire.** For ratings of 4 or 5, guests select the parts they enjoyed; no written details are requested. For ratings of 1 to 3, guests can select areas and optionally enter details, a dish, or tags for private owner feedback.
4. **Draft.** The LLM generates a short first-person draft from the rating and selected options. Writing is optional; the guest may edit or skip the draft. Only treat selected aspects as positive for ratings of 4 or 5; do not invent details.
5. **Owner feedback.** Ratings of 3 or below are saved and sent privately to the owner through Telegram, including selected topics and optional details.
6. **Final screen.** Every guest sees the same Google review link, whatever their rating. If a draft exists, the guest can copy it and submit it themselves.

## Rules

- Ratings of 3 or below trigger the private owner alert and show optional written feedback fields.
- Nothing in the flow hides, delays, or discourages the Google link.
- Rating 3 is included in private owner feedback.
- Submissions are saved even if the customer abandons before the final screen (mark `completed = false`).

## Edge cases

- Customer skips the draft: still show the Google link.
- LLM call fails or is not configured: explain that the AI draft is unavailable; let the customer write their own text or continue without one, and keep the Google link available.
- Duplicate submissions: rate limit per device/IP per restaurant.
- Customer closes the page mid-flow: save partial answers; ratings of 3 or below trigger the owner alert when submitted.
