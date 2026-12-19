# Review Funnel — Biryani Restaurant

A standalone restaurant feedback tool where a customer rates a restaurant, answers a short questionnaire, and gets an optional AI-assisted review draft. Ratings of 3 or below are sent privately to the owner through Telegram; every rating retains the same optional Google review link.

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
3. **Ratings of 3 or below are owner feedback.** They are sent privately through Telegram, while the same optional Google link remains available to everyone.
4. **LLM provider is swappable.** Gemini is the current provider, behind a thin interface.

## Open questions

- Restaurant details (see `00-restaurant-context.md`)
- One restaurant or many (multi-tenant from day one?)
- Languages for the questionnaire (English, Kannada, Hindi, Telugu, ...)
- Who owns the Google Business Profile access (needed to copy the official review link)
- Local legal check on AI-assisted reviews (the FTC rule is US law; India-specific rules not verified)
