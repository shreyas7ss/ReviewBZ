# Workflow

## Flow diagram

```mermaid
flowchart TD
    A[Customer scans QR] --> B[Welcome: two equal choices]
    B --> C[Google review path]
    B --> D[Private manager message path]
    C --> E[Select liked and could-be-better topics]
    E --> F[Gemini creates an editable draft]
    F --> G[Customer edits or skips draft]
    G --> H[Copy draft and open Google]
    D --> I[Write required message; name and phone optional]
    I --> J[Save message and notify manager group in Telegram]
    J --> K[Confirmation]
```

## Steps

1. **Entry.** A QR code on a receipt or table opens `/r/{restaurant-slug}`.
2. **Choose a path.** Show two visually identical choices: "Leave a Google Review" and "Message Our Manager." Do not ask for a rating or about the visit before these choices.
3. **Google review path.** Let the guest select any topics from both "What you liked" and "What could be better." Nothing is preselected. Require at least one selection to request a draft.
4. **Draft.** Gemini creates a short first-person suggestion only from selected topics. The guest can edit it, write their own, or skip it. The guest copies the text and posts it themselves; never post automatically.
5. **Manager path.** The guest enters a required message and may add their name and phone number. Save the message and send it to the manager Telegram group, including the restaurant branch and time.
6. **Confirmation.** Confirm the private message was sent. If saving succeeds but Telegram notification fails or is unconfigured, say so and direct the guest to speak to staff.

## Rules

- Both choices appear before collecting any sentiment or visit details; their visual weight stays equal.
- Never ask for a star rating or use rating, sentiment, or selected topics to hide, delay, or change access to Google.
- Topic chips include both positive and improvement groups. The guest controls the selection; no topics are preselected.
- Drafts use only the selected topics, remain editable, and are never posted automatically.
- Manager messages are private, rate-limited, and sent to the configured Telegram group. Name and phone are optional.
- Keep the manager form within one screen on common mobile sizes; allow scrolling on shorter viewports rather than clipping controls.

## Edge cases

- No selected topics: keep "Write my review" disabled and explain how to continue.
- Gemini fails or is not configured: show the error, keep the draft editable for manual writing, offer retry, and leave the Google action available.
- Empty manager message: disable submission and validate again on the server.
- Telegram unavailable: keep the manager message saved, report that automatic notification failed, and advise speaking to staff.
- Honeypot filled: do not save or notify; respond without exposing the spam check.
- Too many manager messages: return a clear rate-limit error and keep the form contents available for retry later.
