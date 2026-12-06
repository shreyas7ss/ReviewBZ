# Review Funnel — Biryani Restaurant

A website where a customer rates a restaurant, answers a short questionnaire, gets an AI-assisted draft of their own review, and posts it to Google. Low ratings also alert the owner on Telegram and are stored in our database.

## Files

| File | What it covers |
|---|---|
| `00-restaurant-context.md` | Template for restaurant details (to fill in) |
| `01-compliance-and-policy.md` | Google and FTC rules that shape the design |
| `02-workflow.md` | End-to-end user flow and decision logic |
| `03-architecture.md` | Components, stack suggestion, security |
| `04-data-model.md` | Database schema |
| `05-llm-draft-generation.md` | Prompting, guardrails, SEO approach |
| `06-telegram-alerts.md` | Owner alert flow and message format |
| `07-build-phases.md` | Phased build checklist |
| `08-sources.md` | All source links |

## Key design decisions

1. **Everyone gets the Google review link**, whatever their rating. The rating changes the extra questions and the owner alert, not access to Google.
2. **The LLM drafts, the customer decides.** Drafts are built only from the customer's own answers. They edit and post from their own Google account.
3. **Low ratings add a private channel**, not a replacement for the public one.
4. **LLM provider is swappable.** Grok first, behind a thin interface.

## Open questions

- Restaurant details (see `00-restaurant-context.md`)
- One restaurant or many (multi-tenant from day one?)
- Languages for the questionnaire (English, Kannada, Hindi, Telugu, ...)
- Who owns the Google Business Profile access (needed to copy the official review link)
- Local legal check on AI-assisted reviews (the FTC rule is US law; India-specific rules not verified)
