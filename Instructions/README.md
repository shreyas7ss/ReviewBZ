# Review Funnel — Biryani Restaurant

A standalone restaurant feedback tool where guests choose either Google review help or a private manager message. The Google path offers an editable AI-assisted draft from guest-selected topics; the manager path sends an optional private message to the manager group.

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

1. **Two equal paths.** Guests choose between public Google review help and private manager feedback before describing their experience.
2. **The LLM suggests, the customer decides.** Drafts use only selected topics, remain editable, and are posted by the customer if they choose.
3. **Private manager messages are voluntary.** Messages go to the configured Telegram group and are independent of Google review selection.
4. **LLM provider is swappable.** Gemini is the current provider, behind a thin interface.

## Open questions

- Restaurant details (see `00-restaurant-context.md`)
- One restaurant or many (multi-tenant from day one?)
- Languages for the questionnaire (English, Kannada, Hindi, Telugu, ...)
- Who owns the Google Business Profile access (needed to configure the official review link)
- Local legal check on AI-assisted reviews (the FTC rule is US law; India-specific rules not verified)
