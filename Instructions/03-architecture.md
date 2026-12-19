# Architecture

## Components

| Component | Responsibility |
|---|---|
| Frontend | Mobile-first web app (most traffic arrives via QR scan) |
| Backend API | Rating and questionnaire endpoints, draft generation, alert dispatch |
| Database | Restaurants, submissions, alerts |
| LLM service | Draft generation behind a provider interface |
| Telegram bot | Owner alerts |
| Restaurant page | Public SEO page with schema.org markup |

## Stack suggestion (not final)

- Frontend: Next.js (React) with Tailwind
- Backend: FastAPI (Python) or Next.js API routes
- Database: PostgreSQL
- Hosting: AWS (as noted on the whiteboard), e.g. a container service or Lambda behind an API gateway
- Queue (optional, phase 4): SQS for alert retries

## Request flow

```
Browser -> Backend /api/submissions (rating + answers)
        -> Backend /api/drafts (calls LLM provider)
        -> Backend /api/submissions/{id}/complete
        -> Alert worker -> Telegram Bot API
```

## LLM provider interface

```python
class DraftProvider(Protocol):
    def generate_draft(self, context: DraftContext) -> DraftResult: ...

class GeminiProvider:
    ...  # Gemini generateContent API, key from env

class OtherProvider:
    ...  # drop-in replacement later
```

Keep all prompt text and the provider choice in config so the swap is a one-line change.

## Environment variables

```
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
TELEGRAM_BOT_TOKEN=
DATABASE_URL=
APP_BASE_URL=
RATE_LIMIT_PER_HOUR=
```

## Security and abuse

- API keys live server-side only. Never call Gemini or Telegram from the browser.
- Rate limit by IP and device fingerprint; one submission per QR code per few hours.
- Validate the restaurant slug server-side.
- Sanitize free-text before it goes into the LLM prompt (treat it as untrusted input, since it could contain prompt-injection text).
- Sanitize free-text before it appears in Telegram messages.
- Store only what's needed. Don't collect names or phone numbers unless the customer opts in to be contacted.
- Log alert delivery status so failed alerts can be retried.

## Multi-restaurant support

Use `restaurant_id` on every table from day one, even if there is only one restaurant at launch. Each restaurant has its own slug, Place ID, menu list, and owner Telegram chat ID.
