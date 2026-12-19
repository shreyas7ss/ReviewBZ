# Stitch design brief

Redesign the attached restaurant review UI for **Biriyani Zone**. Keep it mobile-first because most guests arrive by scanning a table QR code. Make the experience feel composed, trustworthy, and easy to complete in a few taps. Improve hierarchy, spacing, touch targets, accessibility, and responsive behavior without adding unnecessary steps.

## Brand direction

- Keep the restaurant's warm identity: cream `#F4E8D2`, maroon `#6D2D21`, dark brown `#44261E`, terracotta `#B25228`, and restrained brass gold `#B78A2D`.
- Keep the existing DM Sans and DM Serif Display pairing, or suggest a close accessible alternative.
- Use the table-stand line “Good biryani deserves a good word” as the brand cue.
- Avoid generic gradients, glows, decorative emoji, stock food photos, and excessive rounded pills.

## Preserve the four-step flow

1. Select a 1–5 star rating, with a direct “Skip and go straight to Google” option.
2. Select visit details, optionally name the dish, and show optional private-feedback fields for ratings below 3.
3. Show an AI-generated draft for every rating. Make it clearly identified as AI-assisted, editable, and easy to skip or replace with the guest's own writing. Show a clear, calm unavailable state if generation fails.
4. Show the review text and the Google action for every rating. Lower ratings may also see the private-feedback notice, but must never lose or be delayed from the Google option.

## Trust and behavior

- The AI may only use details supplied by the guest. Never invent dishes, service details, or claims.
- Guests control the final wording; nothing is posted automatically.
- Keep “Copy review” and “Open Google” clear and accessible.
- Preserve visible keyboard focus, readable contrast, reduced-motion support, and comfortable mobile touch targets.
- Return the redesigned HTML, CSS, and UI JavaScript separately. Preserve the existing API integration boundary; do not put provider keys or direct LLM calls in frontend code.
